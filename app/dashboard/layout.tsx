
"use client"
import DashboardShell from "@/components/dashboardShell";
import { currentStudent } from "@/lib/data";
import { app, db } from "@/lib/firebase.config";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { collection, getDocs, limit, query, where } from "firebase/firestore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/dashboard",           label: "Overview",     icon: "🏠" },
  { href: "/dashboard/schedule",  label: "Class Schedule", icon: "📅" },
  { href: "/dashboard/classes",   label: "Live Classes", icon: "🎥" },
  { href: "/dashboard/resources", label: "Resources",    icon: "📚" },
  { href: "/dashboard/payment",   label: "Payment",      icon: "🧾" },
  { href: "/dashboard/profile",   label: "My Profile",   icon: "👤" },
];



export default function StudentDashboardLayout({ children }: { children: React.ReactNode }) {

   const router = useRouter();
  const [checking, setChecking] = useState(true);

  // useEffect(() => {
  //   const auth = getAuth(app);
  //   return onAuthStateChanged(auth, async (user) => {
  //     if (!user || !user.email) {
  //       router.replace("/login");
  //       return;
  //     }

  //     const q = query(
  //       collection(db, "enrollments"),
  //       where("email", "==", user.email),
  //       where("paymentStatus", "==", "paid"),
  //       limit(1)
  //     );
  //     const snap = await getDocs(q);

  //     if (snap.empty) {
  //       router.replace("/enroll");
  //       return;
  //     }

  //     setChecking(false);
  //   });
  // }, [router]);

  // if (checking) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <DashboardShell
      navItems={navItems}
      title="Student Portal"
      userLabel={currentStudent.name}
      userSub={`${currentStudent.course} Web Dev`}
      userAvatar={currentStudent.avatar}
      accentColor="#2B7FE8"
    >
      {children}
    </DashboardShell>
  );
}
