"use client";

import { useState } from "react";
import { formatDate } from "@/lib/data";
import { useStudents } from "@/lib/hooks/useStudents";
import { usePayments } from "@/lib/hooks/usePayments";
import PageHeader from "@/components/pageHeader";
import Badge from "@/components/badge";

export default function AdminPaymentsPage() {
  const { data: allPayments, loading, error } = usePayments();
  const { studentsData: allStudents } = useStudents();
  const [filter, setFilter] = useState<"All" | "Confirmed" | "Pending" | "Failed">("All");

  const confirmed = allPayments.filter((p) => p.status === "Confirmed");
  const totalRevenue = confirmed.reduce((sum, p) => sum + p.amount, 0);
  const pending = allPayments.filter((p) => p.status === "Pending");

  const filtered = filter === "All" ? allPayments : allPayments.filter((p) => p.status === filter);

  return (
    <>
      <PageHeader title="Payment Records" subtitle="All payments received from students via Paystack." />

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <div className="rounded-xl p-5" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.15)" }}>
          <p className="text-xs font-mono mb-1" style={{ color: "rgba(148,163,184,0.5)" }}>Total Revenue</p>
          <p className="text-3xl font-bold text-white">₦{totalRevenue.toLocaleString()}</p>
          <p className="text-xs mt-1" style={{ color: "#4ade80" }}>{confirmed.length} confirmed payments</p>
        </div>
        <div className="rounded-xl p-5" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.15)" }}>
          <p className="text-xs font-mono mb-1" style={{ color: "rgba(148,163,184,0.5)" }}>Pending Payments</p>
          <p className="text-3xl font-bold text-white">{pending.length}</p>
          <p className="text-xs mt-1" style={{ color: "#F5A623" }}>awaiting confirmation</p>
        </div>
        <div className="rounded-xl p-5" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.15)" }}>
          <p className="text-xs font-mono mb-1" style={{ color: "rgba(148,163,184,0.5)" }}>Total Payments</p>
          <p className="text-3xl font-bold text-white">{allPayments.length}</p>
          <p className="text-xs mt-1" style={{ color: "rgba(148,163,184,0.5)" }}>all time</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-5 flex-wrap">
        {(["All", "Confirmed", "Pending", "Failed"] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold transition-all"
            style={{
              background: filter === f ? "rgba(245,166,35,0.15)" : "rgba(255,255,255,0.03)",
              border: filter === f ? "1px solid rgba(245,166,35,0.4)" : "1px solid rgba(245,166,35,0.1)",
              color: filter === f ? "#F5A623" : "rgba(148,163,184,0.6)",
            }}>
            {f}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.12)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(245,166,35,0.1)", background: "rgba(245,166,35,0.04)" }}>
                {["Receipt ID", "Student", "Course", "Amount", "Method", "Reference", "Date", "Status"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-mono whitespace-nowrap" style={{ color: "rgba(148,163,184,0.5)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-sm" style={{ color: "rgba(148,163,184,0.4)" }}>
                    Loading payments...
                  </td>
                </tr>
              )}

              {!loading && error && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-sm" style={{ color: "#f87171" }}>
                    Failed to load payments: {error}
                  </td>
                </tr>
              )}

              {!loading && !error && filtered.map((p) => {
                const student = allStudents.find((s) => s.id === p.studentId);
                return (
                  <tr key={p.id} style={{ borderBottom: "1px solid rgba(245,166,35,0.05)" }}>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: "#F5A623" }}>{p.id}</td>
                    <td className="px-4 py-3">
                      <p className="text-white text-sm">{student?.name ?? "—"}</p>
                      <p className="text-xs" style={{ color: "rgba(148,163,184,0.45)" }}>{student?.email ?? "—"}</p>
                    </td>
                    <td className="px-4 py-3"><Badge label={p.course} /></td>
                    <td className="px-4 py-3 font-semibold text-white">₦{p.amount.toLocaleString()}</td>
                    <td className="px-4 py-3 text-xs" style={{ color: "rgba(148,163,184,0.6)" }}>{p.method}</td>
                    <td className="px-4 py-3 font-mono text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>{p.reference}</td>
                    <td className="px-4 py-3 text-xs whitespace-nowrap" style={{ color: "rgba(148,163,184,0.6)" }}>{formatDate(p.date)}</td>
                    <td className="px-4 py-3"><Badge label={p.status} variant={p.status === "Confirmed" ? "green" : p.status === "Pending" ? "gold" : "red"} /></td>
                  </tr>
                );
              })}

              {!loading && !error && filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-sm" style={{ color: "rgba(148,163,184,0.4)" }}>
                    No payments found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}