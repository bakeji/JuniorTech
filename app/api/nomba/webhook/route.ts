// app/api/nomba-webhook/route.ts
//
// Nomba POSTs here when a payment_success event fires (virtual account transfer).
// Flow:
//   1. Verify HMAC-SHA256 signature using the "nomba-signature" header
//   2. Confirm event type is payment_success and transaction type is vact_transfer
//   3. Verify the transaction server-side via Nomba's transaction API
//   4. Update the Firestore enrollment document: status → "paid"
//   5. Send the parent a Firebase magic link so they can access the dashboard

import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { db } from "@/lib/firebase.config";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { getAuth, sendSignInLinkToEmail } from "firebase/auth";
import { app } from "@/lib/firebase.config";
import { getNombaToken } from "@/lib/nomba";

const NOMBA_BASE_URL =
  process.env.NODE_ENV === "production"
    ? "https://api.nomba.com"
    : "https://sandbox.nomba.com";

// Magic link will redirect here after the parent clicks it
const ACTION_CODE_SETTINGS = {
  url: `${process.env.NEXT_PUBLIC_APP_URL}/auth/confirm`,
  handleCodeInApp: true,
};

export async function POST(req: NextRequest) {
  // ── 1. Read raw body (required for correct HMAC computation) ──────────────
  const rawBody = await req.text();

  // ── 2. Verify Nomba signature ─────────────────────────────────────────────
  // Header name is "nomba-signature", algorithm is HmacSHA256
  const receivedSignature = req.headers.get("nomba-signature") ?? "";

  const expectedSignature = crypto
    .createHmac("sha256", process.env.NEXT_PUBLIC_NOMBA_WEBHOOK_SECRET!)
    .update(rawBody)
    .digest("hex");

  if (receivedSignature !== expectedSignature) {
    console.warn("[webhook] Signature mismatch — request rejected");
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  // ── 3. Parse and check event ──────────────────────────────────────────────
  const body = JSON.parse(rawBody);

  if (body.event_type !== "payment_success") {
    // We only subscribed to payment_success, but guard anyway
    return NextResponse.json({ received: true }, { status: 200 });
  }

  const transaction = body.data?.transaction;
  const merchant = body.data?.merchant;

  // Virtual account transfers come in as type "vact_transfer"
  if (transaction?.type !== "vact_transfer") {
    return NextResponse.json({ received: true }, { status: 200 });
  }

  // accountRef == enrollmentId (set during virtual account creation)
  // Nomba doesn't send accountRef directly in the webhook payload,
  // but aliasAccountNumber is the virtual account number that received funds.
  // We stored enrollmentId as accountRef when creating the account,
  // so we need to look it up by aliasAccountNumber to get back the enrollmentId.
  //
  // Simpler approach: Nomba's merchantTxRef can carry a custom reference.
  // Since we pass enrollmentId as accountRef, we retrieve it from the transaction lookup below.
  const transactionId = transaction?.transactionId as string;
  const transactionAmount = transaction?.transactionAmount as number;
  const aliasAccountNumber = transaction?.aliasAccountNumber as string; // virtual account number

  if (!transactionId || !aliasAccountNumber) {
    console.error("[webhook] Missing transactionId or aliasAccountNumber");
    return NextResponse.json({ received: true }, { status: 200 });
  }

  // ── 4. Server-side verification via Nomba transaction API ─────────────────
  // Always verify before marking as paid — never trust the webhook alone.
  try {
    const token = await getNombaToken();

    const verifyRes = await fetch(
      `${NOMBA_BASE_URL}/v1/transactions/accounts/single?transactionRef=${transactionId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          // Scoped to sub-account where the virtual account lives
          accountId: process.env.NEXT_PUBLIC_NOMBA_SUB_ACCOUNT_ID!,
        },
      }
    );
    const verified = await verifyRes.json();

    if (verified.data?.status !== "SUCCESS") {
      console.warn("[webhook] Transaction verification failed", verified);
      return NextResponse.json({ received: true }, { status: 200 });
    }

    // The accountRef we set = enrollmentId. Nomba returns it as part of the
    // virtual account lookup. We retrieve it via aliasAccountNumber.
    const lookupRes = await fetch(
      `${NOMBA_BASE_URL}/v1/accounts/virtual/${aliasAccountNumber}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          // Scoped to sub-account where the virtual account lives
          accountId: process.env.NEXT_PUBLIC_NOMBA_SUB_ACCOUNT_ID!,
        },
      }
    );
    const lookup = await lookupRes.json();
    const enrollmentId = lookup.data?.accountRef as string;

    if (!enrollmentId) {
      console.error("[webhook] Could not resolve enrollmentId from accountRef");
      return NextResponse.json({ received: true }, { status: 200 });
    }

    // ── 5. Update Firestore enrollment to "paid" ───────────────────────────
    const enrollmentRef = doc(db, "enrollments", enrollmentId);
    const enrollmentSnap = await getDoc(enrollmentRef);

    if (!enrollmentSnap.exists()) {
      console.error(`[webhook] Enrollment ${enrollmentId} not found in Firestore`);
      return NextResponse.json({ received: true }, { status: 200 });
    }

    const enrollmentData = enrollmentSnap.data();

    // Guard: don't process an already-paid enrollment (idempotency)
    if (enrollmentData.status === "paid") {
      return NextResponse.json({ received: true }, { status: 200 });
    }

    await updateDoc(enrollmentRef, {
      status: "paid",
      transactionId,
      amountPaid: transactionAmount,
      nombaAccountNumber: aliasAccountNumber,
      paidAt: new Date().toISOString(),
    });

    // ── 6. Send Firebase magic link to the parent ──────────────────────────
    const auth = getAuth(app);
    const email = enrollmentData.email as string;

    await sendSignInLinkToEmail(auth, email, ACTION_CODE_SETTINGS);

    console.log(`[webhook] Enrollment ${enrollmentId} marked paid. Magic link sent to ${email}`);
  } catch (err) {
    console.error("[webhook] Error processing payment_success:", err);
    // Return 200 so Nomba doesn't retry — log and investigate manually
    return NextResponse.json({ received: true }, { status: 200 });
  }

  return NextResponse.json({ received: true }, { status: 200 });
}