"use client";

import { useState } from "react";
import { formatDate } from "@/lib/data";
import { useStudents } from "@/lib/hooks/useStudents";
import PageHeader from "@/components/pageHeader";
import Badge from "@/components/badge";

export default function AdminStudentsPage() {
  const { studentsData: allStudents, loading, error } = useStudents();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"All" | "Basic" | "Advanced" | "Active" | "Completed">("All");

  const filtered = allStudents.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter =
      filter === "All" ? true :
      filter === "Active" || filter === "Completed" ? s.status === filter :
      s.course === filter;
    return matchSearch && matchFilter;
  });

  return (
    <>
      <PageHeader title="Students" subtitle={`${allStudents.length} enrolled students`} />

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          placeholder="Search by name or email..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 px-4 py-2.5 rounded-lg text-sm outline-none"
          style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.2)", color: "#fff" }}
        />
        <div className="flex gap-2 flex-wrap">
          {(["All", "Active", "Completed", "Basic", "Advanced"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className="px-3 py-2 rounded-lg text-xs font-semibold transition-all"
              style={{
                background: filter === f ? "rgba(245,166,35,0.15)" : "rgba(255,255,255,0.03)",
                border: filter === f ? "1px solid rgba(245,166,35,0.4)" : "1px solid rgba(245,166,35,0.1)",
                color: filter === f ? "#F5A623" : "rgba(148,163,184,0.6)",
              }}>
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl overflow-hidden" style={{ background: "#0d1a2e", border: "1px solid rgba(245,166,35,0.12)" }}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(245,166,35,0.1)", background: "rgba(245,166,35,0.04)" }}>
                {["Student", "Course", "Age", "Progress", "Enrolled", "Status", "Actions"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-mono" style={{ color: "rgba(148,163,184,0.5)" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {loading && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm" style={{ color: "rgba(148,163,184,0.4)" }}>
                    Loading students...
                  </td>
                </tr>
              )}

              {!loading && error && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm" style={{ color: "#f87171" }}>
                    Failed to load students: {error}
                  </td>
                </tr>
              )}

              {!loading && !error && filtered.map((s) => (
                <tr key={s.id} style={{ borderBottom: "1px solid rgba(245,166,35,0.05)" }}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0"
                        style={{ background: "rgba(43,127,232,0.15)", color: "#60AAFF", border: "1px solid rgba(43,127,232,0.2)" }}>
                        {s.avatar}
                      </div>
                      <div>
                        <p className="font-medium text-white">{s.name}</p>
                        <p className="text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3"><Badge label={s.course} variant={s.course === "Basic" ? "blue" : "gold"} /></td>
                  <td className="px-4 py-3 text-white">{s.age}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-20 h-1.5 rounded-full" style={{ background: "rgba(43,127,232,0.15)" }}>
                        <div className="h-full rounded-full" style={{ width: `${s.progress}%`, background: s.progress === 100 ? "#4ade80" : "linear-gradient(90deg,#2B7FE8,#F5A623)" }} />
                      </div>
                      <span className="text-xs" style={{ color: "rgba(148,163,184,0.6)" }}>{s.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs" style={{ color: "rgba(148,163,184,0.6)" }}>{formatDate(s.enrolledDate)}</td>
                  <td className="px-4 py-3"><Badge label={s.status} variant={s.status === "Active" ? "green" : s.status === "Completed" ? "blue" : "red"} /></td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <button className="text-xs px-2.5 py-1 rounded-md"
                        style={{ background: "rgba(43,127,232,0.1)", border: "1px solid rgba(43,127,232,0.2)", color: "#60AAFF" }}>
                        View
                      </button>
                      <button className="text-xs px-2.5 py-1 rounded-md"
                        style={{ background: "rgba(245,166,35,0.08)", border: "1px solid rgba(245,166,35,0.15)", color: "#F5A623" }}>
                        Edit
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {!loading && !error && filtered.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-10 text-center text-sm" style={{ color: "rgba(148,163,184,0.4)" }}>
                    No students found.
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