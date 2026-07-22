"use client";

import Badge from "@/components/badge";
import PageHeader from "@/components/pageHeader";
import { formatDate } from "@/lib/data";
import type { Resource } from "@/lib/data";
import { useStudentDashboard } from "@/lib/hooks/useStudentDashboard";
import { useResources } from "@/lib/hooks/useResources";

const typeIcon: Record<Resource["type"], string> = {
  PDF: "📄", Video: "🎬", Slides: "📊", Code: "💻", Link: "🔗",
};
const typeVariant: Record<Resource["type"], "blue" | "gold" | "green" | "red" | "gray"> = {
  PDF: "blue", Video: "gold", Slides: "green", Code: "blue", Link: "gray",
};

export default function ResourcesPage() {
  const { data: student, loading: studentLoading } = useStudentDashboard();
  const { data: resources, loading: resourcesLoading } = useResources();

  const loading = studentLoading || resourcesLoading;

  if (loading) {
    return <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>Loading resources...</p>;
  }

  if (!student) {
    return <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>No enrollment found for this account.</p>;
  }

   const courseLevel: "Basic" | "Advanced" =
  (student?.program ?? "").includes("advanced") ? "Advanced" : "Basic";
 const all = resources.filter((r) => r.course === courseLevel || r.course === "All");

  const byMonth: Record<number, Resource[]> = { 1: [], 2: [], 3: [] };
  all.forEach((r) => { byMonth[r.month]?.push(r); });

  const monthLabels: Record<number, string> = {
    1: "Month 1 — HTML & CSS",
    2: "Month 2 — JavaScript",
    3: "Month 3 — Projects & Launch",
  };

  return (
    <>
      <PageHeader
        title="Resources"
        subtitle="All course materials, references and tools organised by month."
      />

      {/* Summary badges */}
      <div className="flex flex-wrap gap-3 mb-8">
        {(["PDF","Video","Slides","Code","Link"] as Resource["type"][]).map((type) => {
          const count = all.filter((r) => r.type === type).length;
          if (!count) return null;
          return (
            <div key={type} className="flex items-center gap-2 px-3 py-1.5 rounded-full"
              style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.15)" }}>
              <span>{typeIcon[type]}</span>
              <span className="text-xs text-white">{count} {type}{count > 1 ? "s" : ""}</span>
            </div>
          );
        })}
      </div>

      {/* Grouped by month */}
      <div className="space-y-10">
        {([1, 2, 3] as const).map((month) => {
          const items = byMonth[month];
          if (!items || items.length === 0) return null;
          return (
            <section key={month}>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold"
                  style={{ background: "rgba(43,127,232,0.15)", color: "#2B7FE8" }}>
                  {month}
                </div>
                <h2 className="font-bold text-white">{monthLabels[month]}</h2>
                <span className="text-xs font-mono" style={{ color: "rgba(148,163,184,0.4)" }}>
                  {items.length} item{items.length > 1 ? "s" : ""}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {items.map((res) => (
                  <div key={res.id} className="flex items-start gap-4 p-4 rounded-xl transition-all"
                    style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.1)" }}>
                    <div className="w-10 h-10 rounded-lg flex items-center justify-center text-xl shrink-0"
                      style={{ background: "rgba(43,127,232,0.08)", border: "1px solid rgba(43,127,232,0.12)" }}>
                      {typeIcon[res.type]}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <p className="font-semibold text-white text-sm">{res.title}</p>
                        <Badge label={res.type} variant={typeVariant[res.type]} />
                      </div>
                      <p className="text-xs mt-1 mb-3" style={{ color: "rgba(148,163,184,0.55)" }}>{res.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono" style={{ color: "rgba(148,163,184,0.35)" }}>
                          Added {formatDate(res.uploadedDate)}
                        </span>
                        <a href={res.url} target="_blank" rel="noopener noreferrer"
                          className="text-xs font-bold px-3 py-1.5 rounded-lg"
                          style={{ background: "rgba(43,127,232,0.12)", border: "1px solid rgba(43,127,232,0.2)", color: "#60AAFF" }}>
                          {res.type === "Link" ? "Open →" : "Download ↓"}
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {all.length === 0 && (
        <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>No resources available yet.</p>
      )}
    </>
  );
}