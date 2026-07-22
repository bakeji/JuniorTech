"use client";

import Badge from "@/components/badge";
import PageHeader from "@/components/pageHeader";
import { formatDate } from "@/lib/data";
import { useStudentDashboard } from "@/lib/hooks/useStudentDashboard";
import { useClasses } from "@/lib/hooks/useClasses";

export default function SchedulePage() {
  const { data: student, loading: studentLoading } = useStudentDashboard();
  const { data: classes, loading: classesLoading } = useClasses();

  const loading = studentLoading || classesLoading;

  if (loading) {
    return <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>Loading your schedule...</p>;
  }

  if (!student) {
    return <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>No enrollment found for this account.</p>;
  }

  const courseLevel: "Basic" | "Advanced" =
  (student?.program ?? "").includes("advanced") ? "Advanced" : "Basic";
 const allClasses = classes.filter((c) => c.course === courseLevel);
  const upcoming = allClasses.filter((c) => c.status === "Upcoming");
  const completed = allClasses.filter((c) => c.status === "Completed");

  return (
    <>
      <PageHeader title="Class Schedule" subtitle="All your upcoming and past classes in one place." />

      {/* Upcoming */}
      <section className="mb-10">
        <h2 className="font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-400 inline-block" />
          Upcoming Classes ({upcoming.length})
        </h2>
        {upcoming.length === 0 ? (
          <div className="rounded-xl p-8 text-center" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <p style={{ color: "rgba(148,163,184,0.5)" }} className="text-sm">No upcoming classes right now. Check back soon!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {upcoming.map((cls) => (
              <div key={cls.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl"
                style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.18)" }}>
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-14 h-14 rounded-xl flex flex-col items-center justify-center text-center"
                    style={{ background: "rgba(43,127,232,0.12)", border: "1px solid rgba(43,127,232,0.2)" }}>
                    <span className="text-xs font-mono" style={{ color: "#2B7FE8" }}>
                      {new Date(cls.date).toLocaleString("en-GB", { month: "short" }).toUpperCase()}
                    </span>
                    <span className="font-bold text-white text-lg leading-none">
                      {new Date(cls.date).getDate()}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{cls.title}</p>
                    <p className="text-xs mt-1" style={{ color: "rgba(148,163,184,0.6)" }}>
                      {cls.time} · {cls.duration} · with {cls.instructor}
                    </p>
                    <Badge label="Upcoming" variant="green" />
                  </div>
                </div>
                <a href={cls.meetLink} target="_blank" rel="noopener noreferrer"
                  className="shrink-0 text-sm font-bold px-5 py-2.5 rounded-lg text-center"
                  style={{ background: "linear-gradient(135deg,#2B7FE8,#1a5fc4)", color: "#fff" }}>
                  🎥 Join Class
                </a>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Completed */}
      <section>
        <h2 className="font-bold text-white mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400 inline-block" />
          Past Classes ({completed.length})
        </h2>
        {completed.length === 0 ? (
          <div className="rounded-xl p-8 text-center" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <p style={{ color: "rgba(148,163,184,0.5)" }} className="text-sm">No past classes yet.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {completed.map((cls) => (
              <div key={cls.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-xl"
                style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.08)", opacity: 0.8 }}>
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-14 h-14 rounded-xl flex flex-col items-center justify-center text-center"
                    style={{ background: "rgba(148,163,184,0.06)", border: "1px solid rgba(148,163,184,0.12)" }}>
                    <span className="text-xs font-mono" style={{ color: "rgba(148,163,184,0.5)" }}>
                      {new Date(cls.date).toLocaleString("en-GB", { month: "short" }).toUpperCase()}
                    </span>
                    <span className="font-bold text-white text-lg leading-none">
                      {new Date(cls.date).getDate()}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-white">{cls.title}</p>
                    <p className="text-xs mt-1" style={{ color: "rgba(148,163,184,0.5)" }}>
                      {formatDate(cls.date)} · {cls.time} · with {cls.instructor}
                    </p>
                    <Badge label="Completed" variant="gray" />
                  </div>
                </div>
                {cls.recordingUrl && (
                  <a href={cls.recordingUrl} target="_blank" rel="noopener noreferrer"
                    className="shrink-0 text-sm font-semibold px-5 py-2.5 rounded-lg text-center"
                    style={{ background: "rgba(148,163,184,0.08)", border: "1px solid rgba(148,163,184,0.15)", color: "#94a3b8" }}>
                    ▶ Watch Recording
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}