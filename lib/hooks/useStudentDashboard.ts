import { useEffect, useState } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { collection, query, where, onSnapshot, limit } from "firebase/firestore";
import { app, db } from "@/lib/firebase.config";
import { courses, coachingPlans } from "@/lib/courses";

export type StudentDashboardData = {
  id: string;
  childName: string;
  parentName: string;
  email: string;
  childAge: number;
  experience: string;
  program: string;
  programTitle: string;
  amountPaid: number; // in Naira
  paidAt: Date | null;
  paymentStatus: "pending" | "paid" | "failed" | "mismatch";
};

function resolveProgramTitle(program: string): string {
  if (program?.startsWith("coaching-")) {
    const plan = coachingPlans.find((p) => p.id === program.replace("coaching-", ""));
    return plan?.title ?? program;
  }
  const course = courses.find((c) => c.id === program);
  return course?.title ?? program;
}

export function useStudentDashboard() {
  const [data, setData] = useState<StudentDashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const auth = getAuth(app);

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      if (!user?.email) {
        setData(null);
        setLoading(false);
        return;
      }

      const q = query(
        collection(db, "enrollments"),
        where("email", "==", user.email),
        limit(1)
      );

      const unsubscribeSnapshot = onSnapshot(
        q,
        (snap) => {
          if (snap.empty) {
            setData(null);
            setLoading(false);
            return;
          }

          const d = snap.docs[0];
          const e = d.data();

          setData({
            id: d.id,
            childName: e.childName,
            parentName: e.parentName,
            email: e.email,
            childAge: Number(e.childAge),
            experience: e.experience,
            program: e.program,
            programTitle: resolveProgramTitle(e.program),
            amountPaid: (e.amountKobo ?? 0) / 100,
            paidAt: e.paidAt?.toDate?.() ?? null,
            paymentStatus: e.paymentStatus,
          });
          setLoading(false);
        },
        (err) => {
          console.error("useStudentDashboard error:", err);
          setError(err.message);
          setLoading(false);
        }
      );

      return unsubscribeSnapshot;
    });

    return unsubscribeAuth;
  }, []);

  return { data, loading, error };
}