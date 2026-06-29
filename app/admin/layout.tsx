import DashboardShell from "@/components/dashboardShell";

const navItems = [
  { href: "/admin",             label: "Overview",   icon: "📊" },
  { href: "/admin/students",    label: "Students",   icon: "🎒" },
  { href: "/admin/classes",     label: "Classes",    icon: "📅" },
  { href: "/admin/payments",    label: "Payments",   icon: "💳" },
  { href: "/admin/resources",   label: "Resources",  icon: "📚" },
];

export default function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardShell
      navItems={navItems}
      title="Admin Panel"
      userLabel="Admin"
      userSub="JuniorTech School"
      userAvatar="AD"
      accentColor="#F5A623"
    >
      {children}
    </DashboardShell>
  );
}
