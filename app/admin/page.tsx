"use client"
import Link from "next/link";
import { formatDate } from "@/lib/data";
import PageHeader from "@/components/pageHeader";
import StatCard from "@/components/statCards";
import Badge from "@/components/badge";
import { useStudents } from "@/lib/hooks/useStudents";
import { usePayments } from "@/lib/hooks/usePayments";
import { useClasses } from "@/lib/hooks/useClasses";

export default function AdminOverviewPage() {
  const{studentsData} =useStudents()
  const {data:allPayments} = usePayments()
  const {data:classes} = useClasses()
  const active = studentsData.filter((s) => s.status === "Active").length;
  const totalRevenue = allPayments.filter((p) => p.status === "Confirmed").reduce((sum, p) => sum + p.amount, 0);
  const pending = allPayments.filter((p) => p.status === "Pending").length;
  const upcomingClasses = classes.filter((c) => c.status === "Upcoming");

  return (
    <>
      <PageHeader title="Admin Overview" subtitle={`JuniorTech Virtual Tech School · ${new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}`} />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon="🎒" label="Total Students" value={studentsData.length} sub={`${active} active`} color="#2B7FE8" />
        <StatCard icon="💰" label="Total Revenue" value={`₦${totalRevenue}`} sub="confirmed payments" color="#F5A623" />
        <StatCard icon="⏳" label="Pending Payments" value={pending} sub="awaiting confirmation" color="#f87171" />
        <StatCard icon="📅" label="Upcoming Classes" value={upcomingClasses.length} sub="scheduled" color="#4ade80" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent students */}
        <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.12)" }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-white">Recent Students</h2>
            <Link href="/admin/students" className="text-xs" style={{ color: "#F5A623" }}>View all →</Link>
          </div>
          <div className="space-y-3">
            {studentsData.slice(0, 4).map((s) => (
              <div key={s.id} className="flex items-center gap-3 p-3 rounded-lg"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(245,166,35,0.07)" }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
                  style={{ background: "rgba(43,127,232,0.18)", color: "#60AAFF", border: "1px solid rgba(43,127,232,0.25)" }}>
                  {s.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-sm font-medium truncate">{s.name}</p>
                  <p className="text-xs truncate" style={{ color: "rgba(148,163,184,0.5)" }}>{s.course} · Age {s.age}</p>
                </div>
                <Badge label={s.status} variant={s.status === "Active" ? "green" : s.status === "Completed" ? "blue" : "red"} />
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming classes */}
        <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.12)" }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-white">Upcoming Classes</h2>
            <Link href="/admin/classes" className="text-xs" style={{ color: "#F5A623" }}>Manage →</Link>
          </div>
          <div className="space-y-3">
            {upcomingClasses.map((cls) => (
              <div key={cls.id} className="p-3 rounded-lg"
                style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(245,166,35,0.07)" }}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-white text-sm font-medium">{cls.title}</p>
                    <p className="text-xs mt-0.5" style={{ color: "rgba(148,163,184,0.5)" }}>
                      {formatDate(cls.date)} · {cls.time} · {cls.instructor}
                    </p>
                  </div>
                  <Badge label={cls.course} variant={cls.course === "Basic" ? "blue" : "gold"} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment summary */}
        <div className="rounded-xl p-6 lg:col-span-2" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.12)" }}>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-bold text-white">Recent Payments</h2>
            <Link href="/admin/payments" className="text-xs" style={{ color: "#F5A623" }}>View all →</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(245,166,35,0.1)" }}>
                  {["Receipt ID", "Student", "Course", "Amount", "Method", "Date", "Status"].map((h) => (
                    <th key={h} className="text-left py-2 pr-4 text-xs font-mono" style={{ color: "rgba(148,163,184,0.4)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y" style={{ borderColor: "rgba(245,166,35,0.06)" }}>
                {allPayments.slice(0, 4).map((p) => {
                  const student = studentsData.find((s) => s.id === p.studentId);
                  return (
                    <tr key={p.id}>
                      <td className="py-3 pr-4 font-mono text-xs" style={{ color: "#F5A623" }}>{p.id}</td>
                      <td className="py-3 pr-4 text-white">{student?.name}</td>
                      <td className="py-3 pr-4"><Badge label={p.course}/></td>
                      <td className="py-3 pr-4 text-white font-semibold">₦{p.amount.toLocaleString()}</td>
                      <td className="py-3 pr-4 text-xs" style={{ color: "rgba(148,163,184,0.6)" }}>{p.method}</td>
                      <td className="py-3 pr-4 text-xs" style={{ color: "rgba(148,163,184,0.6)" }}>{formatDate(p.date)}</td>
                      <td className="py-3"><Badge label={p.status} variant={p.status === "Confirmed" ? "green" : p.status === "Pending" ? "gold" : "red"} /></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
