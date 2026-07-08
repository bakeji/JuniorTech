import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { fulfillEnrollment } from "@/lib/fufilEnrollment"

export async function POST(req: NextRequest) {
  const rawBody = await req.text();

  const signature = req.headers.get("x-paystack-signature");
  const expected = crypto
    .createHmac("sha512", process.env.NEXT_PUBLIC_PAYSTACK_SECRET_KEY!)
    .update(rawBody)
    .digest("hex");

  if (signature !== expected) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = JSON.parse(rawBody);

  if (event.event === "charge.success") {
    try {
      await fulfillEnrollment(event.data.reference);
    } catch (err) {
      console.error("Webhook fulfillment error:", err);
    }
  }

  return NextResponse.json({ received: true });
}