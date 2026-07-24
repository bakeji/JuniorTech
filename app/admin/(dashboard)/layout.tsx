"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { app, db } from "@/lib/firebase.config";
import DashboardShell from "@/components/dashboardShell";

const navItems = [
  { href: "/admin",             label: "Overview",   icon: "📊" },
  { href: "/admin/students",    label: "Students",   icon: "🎒" },
  { href: "/admin/classes",     label: "Classes",    icon: "📅" },
  { href: "/admin/payments",    label: "Payments",   icon: "💳" },
  { href: "/admin/resources",   label: "Resources",  icon: "📚" },
  { href: "/admin/settings",    label: "Settings",   icon: "⚙️" },
];

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const auth = getAuth(app);
    return onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/admin/login");
        return;
      }

      const snap = await getDoc(doc(db, "admins", user.uid));
      if (!snap.exists()) {
        router.replace("/admin/login");
        return;
      }

      setChecking(false);
    });
  }, [router]);

  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#09111f" }}>
        <p className="text-sm" style={{ color: "rgba(148,163,184,0.5)" }}>Checking access...</p>
      </div>
    );
  }

  return (
    <DashboardShell navItems={navItems} title="Admin Panel" accentColor="#F5A623">
      {children}
    </DashboardShell>
  );
}