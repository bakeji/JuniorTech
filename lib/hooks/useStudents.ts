import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase.config";
import { courses, coachingPlans } from "@/lib/courses";
import type { Student } from "@/lib/data";

function resolveCourseLabel(program: string): string {
  if (program?.startsWith("coaching-")) {
    const plan = coachingPlans.find((p) => p.id === program.replace("coaching-", ""));
    return plan?.title ?? program;
  }
  const course = courses.find((c) => c.id === program);
  return course?.title ?? program;
}

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function useStudents() {
  const [data, setData] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Only paid enrollments count as "students" — unpaid ones never got dashboard access
    const q = query(
      collection(db, "enrollments"),
      where("paymentStatus", "==", "paid"),
      orderBy("paidAt", "desc")
    );

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const students: Student[] = snap.docs.map((d) => {
          const e = d.data();
          return {
            id: d.id,
            name: e.childName,
            email: e.email,
            course: resolveCourseLabel(e.program),
            age: Number(e.childAge),
            progress: e.progress ?? 0,       // not tracked yet — placeholder until a progress system exists
            enrolledDate: e.paidAt?.toDate?.() ?? e.createdAt?.toDate?.() ?? new Date(),
            status: e.status ?? "Active",     // no completion tracking yet — defaults to Active
            avatar: initials(e.childName ?? "??"),
          } as Student;
        });
        setData(students);
        setLoading(false);
      },
      (err) => {
        console.error("useStudents error:", err);
        setError(err.message);
        setLoading(false);
      }
    );

    return unsubscribe;
  }, []);

  return { data, loading, error };
}