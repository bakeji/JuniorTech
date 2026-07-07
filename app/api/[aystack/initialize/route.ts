import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase.config";
import { collection, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { getAmountKobo, initializePaystackTransaction } from "@/lib/paystack";

export async function POST(req: NextRequest) {
  try {
    const { program, parentName, childName, email, childAge, experience, additionalInfo, consent } = await req.json();

    if (!email || !program) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const amountKobo = getAmountKobo(program); // price decided server-side, never trust client amount

    const enrollmentRef = doc(collection(db, "enrollments"));
    await setDoc(enrollmentRef, {
      program,
      parentName,
      childName,
      email,
      childAge,
      experience,
      additionalInfo: additionalInfo ?? null,
      consent,
      amountKobo,
      paymentStatus: "pending",
      createdAt: serverTimestamp(),
    });

    const tx = await initializePaystackTransaction({
      email,
      amountKobo,
      reference: enrollmentRef.id, // Firestore doc id doubles as Paystack reference
      callbackUrl: `${process.env.NEXT_PUBLIC_APP_URL}/enroll/callback`,
    });

    return NextResponse.json({ authorizationUrl: tx.authorization_url });
  } catch (err) {
    console.error("Paystack init error:", err);
    return NextResponse.json({ error: "Could not start payment" }, { status: 500 });
  }
}