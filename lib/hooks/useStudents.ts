import { useEffect, useState } from "react";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "@/lib/firebase.config";
import type { Student } from "@/lib/data";

function resolveCourseLevel(program: string): Student["course"] {
  // Coaching plans and courses both encode level via id/prefix conventions
  if (program === "advanced-web-dev" || program === "coaching-sprint") return "Advanced";
  return "Basic";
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
  const [studentsData, setStudentsData] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const q = query(
      collection(db, "enrollments"),
      where("paymentStatus", "==", "paid")
    );

    const unsubscribe = onSnapshot(
      q,
      (snap) => {
        const students: Student[] = snap.docs.map((d) => {
          const e = d.data();
          const enrolledDate: Date = e.paidAt?.toDate?.() ?? e.createdAt?.toDate?.() ?? new Date();

          return {
            id: d.id,
            name: e.childName,
            email: e.email,
            age: Number(e.childAge),
            parentName: e.parentName ?? "",
            parentEmail: e.email, // form only collects one email — parent's
            phone: e.phone ?? "",
            avatar: initials(e.childName ?? "??"),
            course: resolveCourseLevel(e.program),
            enrolledDate: enrolledDate.toISOString(),
            status: e.status ?? "Active",
            progress: e.progress ?? 0,
          };
        });

        students.sort(
          (a, b) => new Date(b.enrolledDate).getTime() - new Date(a.enrolledDate).getTime()
        );

        setStudentsData(students);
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

  return { studentsData, loading, error };
}