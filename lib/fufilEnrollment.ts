import { db, app } from "@/lib/firebase.config";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { getAuth, sendSignInLinkToEmail } from "firebase/auth";
import { verifyPaystackTransaction } from "@/lib/paystack";

export async function fulfillEnrollment(reference: string) {
  const enrollmentRef = doc(db, "enrollments", reference);
  const snap = await getDoc(enrollmentRef);

  if (!snap.exists()) {
    throw new Error(`No enrollment found for reference ${reference}`);
  }

  const enrollment = snap.data();

  if (enrollment.paymentStatus === "paid") {
    return { alreadyFulfilled: true }; // idempotent — webhook + callback verify can both fire
  }

  const verified = await verifyPaystackTransaction(reference);

  if (verified.status !== "success") {
    await updateDoc(enrollmentRef, { paymentStatus: "failed" });
    return { success: false };
  }

  if (verified.amount !== enrollment.amountKobo) {
    await updateDoc(enrollmentRef, { paymentStatus: "mismatch" });
    throw new Error(`Amount mismatch for reference ${reference}`);
  }

  await updateDoc(enrollmentRef, {
    paymentStatus: "paid",
    paidAt: new Date(),
  });

  const email = enrollment.email as string;
  const auth = getAuth(app);

  await sendSignInLinkToEmail(auth, email, {
    url: `${process.env.NEXT_PUBLIC_APP_URL}/login?email=${encodeURIComponent(email)}`,
    handleCodeInApp: true,
  });

  return { success: true };
}