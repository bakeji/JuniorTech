import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/firebase.config";
import {
  collection,
  doc,
  setDoc,
  updateDoc,
  serverTimestamp,
  query,
  where,
  getDocs,
} from "firebase/firestore";
import { getAmountKobo, initializePaystackTransaction } from "@/lib/paystack";

export async function POST(req: NextRequest) {
  try {
    const { program, parentName, childName, email, childAge, experience, additionalInfo, consent } = await req.json();

    if (!email || !program) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const amountKobo = getAmountKobo(program);

    const existingQuery = query(collection(db, "enrollments"), where("email", "==", email));
    const existingSnap = await getDocs(existingQuery);

    const paidDoc = existingSnap.docs.find((d) => d.data().paymentStatus === "paid");
    if (paidDoc) {
      return NextResponse.json(
        { error: "ALREADY_ENROLLED" },
        { status: 409 }
      );
    }

    // Any non-paid doc (pending, failed, mismatch) gets reused — one doc per email, ever
    const reusableDoc = existingSnap.docs[0];

    let enrollmentRef;
    if (reusableDoc) {
      enrollmentRef = doc(db, "enrollments", reusableDoc.id);
      await updateDoc(enrollmentRef, {
        program,
        parentName,
        childName,
        childAge,
        experience,
        additionalInfo: additionalInfo ?? null,
        consent,
        amountKobo,
        paymentStatus: "pending", // reset in case it was previously failed/mismatch
        updatedAt: serverTimestamp(),
      });
    } else {
      enrollmentRef = doc(collection(db, "enrollments"));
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
    }

    const tx = await initializePaystackTransaction({
      email,
      amountKobo,
      reference: enrollmentRef.id,
      callbackUrl: `${process.env.NEXT_PUBLIC_APP_URL}/enroll/callback`,
    });

    return NextResponse.json({ authorizationUrl: tx.authorization_url });
  } catch (err) {
    console.error("Paystack init error:", err);
    return NextResponse.json({ error: "Could not start payment" }, { status: 500 });
  }
}