import { NextRequest, NextResponse } from "next/server";
import { fulfillEnrollment } from "@/lib/fufilEnrollment"

export async function GET(req: NextRequest) {
  const reference = req.nextUrl.searchParams.get("reference");
  if (!reference) return NextResponse.json({ success: false }, { status: 400 });

  try {
    const result = await fulfillEnrollment(reference);
    return NextResponse.json({ success: result.success ?? result.alreadyFulfilled });
  } catch (err) {
    console.error("Verify error:", err);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}