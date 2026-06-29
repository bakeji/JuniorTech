import DashboardShell from "@/components/dashboardShell";
import { currentStudent } from "@/lib/data";

const navItems = [
  { href: "/dashboard",           label: "Overview",     icon: "🏠" },
  { href: "/dashboard/schedule",  label: "Class Schedule", icon: "📅" },
  { href: "/dashboard/classes",   label: "Live Classes", icon: "🎥" },
  { href: "/dashboard/resources", label: "Resources",    icon: "📚" },
  { href: "/dashboard/payment",   label: "Payment",      icon: "🧾" },
  { href: "/dashboard/profile",   label: "My Profile",   icon: "👤" },
];

export default function StudentDashboardLayout({ children }: { children: React.ReactNode }) {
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
