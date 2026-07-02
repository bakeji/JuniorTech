// app/api/nomba/create-virtual-account/route.ts
//
// Called by the payment page on load.
// Creates a dynamic virtual account locked to the exact enrollment price.
// Uses the enrollmentId as accountRef so the webhook can identify the enrollment.

import { NextRequest, NextResponse } from "next/server";
import { getNombaToken, NOMBA_BASE_URL } from "@/lib/nomba";

export async function POST(req: NextRequest) {
  try {
    const { enrollmentId, amount, parentName } = await req.json();

    if (!enrollmentId || !amount || !parentName) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const token = await getNombaToken();

    const res = await fetch(`${NOMBA_BASE_URL}/v1/accounts/virtual`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        accountId: process.env.NEXT_PUBLIC_NOMBA_SUB_ACCOUNT_ID!,
      },
      body: JSON.stringify({
        // accountRef ties this virtual account back to the Firestore enrollment doc.
        // The webhook will receive this as accountRef to look up the enrollment.
        accountRef: enrollmentId,
        accountName: parentName,
        currency: "NGN",
        expectedAmount: amount,
        // Optional: expire the account after 24 hours to avoid stale accounts
        // expiryDate: new Date(Date.now() + 86_400_000)
        //   .toISOString()
        //   .replace("T", " ")
        //   .slice(0, 19),
      }),
    });

    const data = await res.json();

    if (data.code !== "00") {
      console.error("Nomba virtual account error:", data);
      return NextResponse.json(
        { error: "Failed to create virtual account" },
        { status: 500 }
      );
    }

    // Return only what the payment page needs to display
    return NextResponse.json({
      bankName: data.data.bankName,
      bankAccountNumber: data.data.bankAccountNumber,
      bankAccountName: data.data.bankAccountName,
    });
  } catch (err) {
    console.error("create-virtual-account error:", err);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}