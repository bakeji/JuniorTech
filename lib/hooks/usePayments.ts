// import { useEffect, useState } from "react";
// import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
// import { db } from "@/lib/firebase.config";
// import { courses, coachingPlans } from "@/lib/courses";
// import 

// function resolveCourseLabel(program: string): string {
//   if (program?.startsWith("coaching-")) {
//     const plan = coachingPlans.find((p) => p.id === program.replace("coaching-", ""));
//     return plan?.title ?? program;
//   }
//   const course = courses.find((c) => c.id === program);
//   return course?.title ?? program;
// }

// function mapStatus(paymentStatus: string): Payment["status"] {
//   if (paymentStatus === "paid") return "Confirmed";
//   if (paymentStatus === "pending") return "Pending";
//   return "Failed"; // covers "failed" and "mismatch"
// }

// export function usePayments() {
//   const [data, setData] = useState<Payment[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const q = query(collection(db, "enrollments"), orderBy("createdAt", "desc"));

//     const unsubscribe = onSnapshot(
//       q,
//       (snap) => {
//         const payments: Payment[] = snap.docs.map((d) => {
//           const e = d.data();
//           return {
//             id: d.id,
//             studentId: d.id, // enrollment doc IS the student record here
//             course: resolveCourseLabel(e.program),
//             amount: (e.amountKobo ?? 0) / 100,
//             method: "Paystack",
//             reference: d.id,
//             date: e.paidAt?.toDate?.() ?? e.createdAt?.toDate?.() ?? new Date(),
//             status: mapStatus(e.paymentStatus),
//           } as Payment;
//         });
//         setData(payments);
//         setLoading(false);
//       },
//       (err) => {
//         console.error("usePayments error:", err);
//         setError(err.message);
//         setLoading(false);
//       }
//     );

//     return unsubscribe;
//   }, []);

//   return { data, loading, error };
// }