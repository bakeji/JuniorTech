"use client";

import Link from "next/link";
import { formatDate } from "@/lib/data";
import { useStudentDashboard } from "@/lib/hooks/useStudentDashboard";
import { useClasses } from "@/lib/hooks/useClasses";
import { useResources } from "@/lib/hooks/useResources";
import PageHeader from "@/components/pageHeader";
import StatCard from "@/components/statCards";
import Badge from "@/components/badge";
import CourseDetails from "@/components/student/course-details";

export default function StudentOverviewPage() {
  const { data: student, loading: studentLoading } = useStudentDashboard();
  const { data: classes, loading: classesLoading } = useClasses();
  const { data: resources, loading: resourcesLoading } = useResources();

  const loading = studentLoading || classesLoading || resourcesLoading;

  if (loading) {
    return <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>Loading your dashboard...</p>;
  }

  if (!student) {
    return <p className="text-sm text-center py-10" style={{ color: "rgba(148,163,184,0.4)" }}>No enrollment found for this account.</p>;
  }

  // Course level ("Basic"/"Advanced") is embedded in student.program (e.g. "advanced-web-dev")
  const courseLevel: "Basic" | "Advanced" =
  (student.program ?? "").includes("advanced") ? "Advanced" : "Basic";

  const courseClasses = classes.filter((c) => c.course === courseLevel);
  const upcomingClasses = courseClasses.filter((c) => c.status === "Upcoming").slice(0, 2);
  const nextClass = upcomingClasses[0];

  const courseResources = resources.filter((r) => r.course === courseLevel || r.course === "All");
  const recentResources = courseResources.slice(0, 3);

  return (
    <>
     <CourseDetails />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left col */}
        <div className="lg:col-span-2 space-y-6">

          {/* Progress bar */}
          <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-bold text-white">Course Progress</h2>
              <span className="text-sm font-mono" style={{ color: "#F5A623" }}>0%</span>
            </div>
            <div className="h-2.5 rounded-full mb-3" style={{ background: "rgba(43,127,232,0.15)" }}>
              <div className="h-full rounded-full transition-all" style={{ width: `0%`, background: "linear-gradient(90deg,#2B7FE8,#F5A623)" }} />
            </div>
            <div className="flex justify-between text-xs" style={{ color: "rgba(148,163,184,0.5)" }}>
              <span>Month 1 — HTML & CSS</span>
              <span>Month 2 — JavaScript</span>
              <span>Month 3 — Projects</span>
            </div>
          </div>

          {/* Upcoming classes */}
          <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-white">Upcoming Classes</h2>
              <Link href="/dashboard/schedule" className="text-xs" style={{ color: "#2B7FE8" }}>View all →</Link>
            </div>
            {upcomingClasses.length === 0 ? (
              <p className="text-sm" style={{ color: "rgba(148,163,184,0.5)" }}>No upcoming classes scheduled.</p>
            ) : (
              <div className="space-y-3">
                {upcomingClasses.map((cls) => (
                  <div key={cls.id} className="flex items-center justify-between p-4 rounded-lg"
                    style={{ background: "rgba(43,127,232,0.06)", border: "1px solid rgba(43,127,232,0.12)" }}>
                    <div>
                      <p className="font-semibold text-white text-sm">{cls.title}</p>
                      <p className="text-xs mt-1" style={{ color: "rgba(148,163,184,0.6)" }}>
                        {formatDate(cls.date)} · {cls.time} · {cls.duration}
                      </p>
                      <p className="text-xs mt-0.5" style={{ color: "rgba(148,163,184,0.5)" }}>with {cls.instructor}</p>
                    </div>
                    <a href={cls.meetLink} target="_blank" rel="noopener noreferrer"
                      className="shrink-0 text-xs font-bold px-4 py-2 rounded-lg ml-4"
                      style={{ background: "linear-gradient(135deg,#2B7FE8,#1a5fc4)", color: "#fff" }}>
                      Join →
                    </a>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent resources */}
          <div className="rounded-xl p-6" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-white">Recent Resources</h2>
              <Link href="/dashboard/resources" className="text-xs" style={{ color: "#2B7FE8" }}>View all →</Link>
            </div>
            <div className="space-y-3">
              {recentResources.length === 0 ? (
                <p className="text-sm" style={{ color: "rgba(148,163,184,0.5)" }}>No resources yet.</p>
              ) : (
                recentResources.map((res) => (
                  <div key={res.id} className="flex items-center gap-3 p-3 rounded-lg"
                    style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(43,127,232,0.08)" }}>
                    <span className="text-lg">{res.type === "PDF" ? "📄" : res.type === "Video" ? "🎬" : res.type === "Slides" ? "📊" : res.type === "Code" ? "💻" : "🔗"}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{res.title}</p>
                      <p className="text-xs truncate" style={{ color: "rgba(148,163,184,0.5)" }}>{res.description}</p>
                    </div>
                    <Badge label={res.type} variant="blue" />
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right col */}
        <div className="space-y-6">
          {/* Next class card */}
          {nextClass && (
            <div className="rounded-xl p-5" style={{ background: "linear-gradient(160deg,#0e1f3d,#162a52)", border: "1px solid rgba(43,127,232,0.25)" }}>
              <p className="text-xs font-mono mb-3" style={{ color: "#F5A623" }}>🔴 Next Class</p>
              <p className="font-bold text-white mb-1">{nextClass.title}</p>
              <p className="text-xs mb-1" style={{ color: "rgba(148,163,184,0.6)" }}>{formatDate(nextClass.date)}</p>
              <p className="text-xs mb-4" style={{ color: "rgba(148,163,184,0.6)" }}>{nextClass.time} · {nextClass.duration}</p>
              <a href={nextClass.meetLink} target="_blank" rel="noopener noreferrer"
                className="block text-center font-bold text-sm py-2.5 rounded-lg"
                style={{ background: "linear-gradient(135deg,#2B7FE8,#1a5fc4)", color: "#fff" }}>
                Join Live Class →
              </a>
            </div>
          )}

          {/* Quick links */}
          <div className="rounded-xl p-5" style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
            <p className="font-bold text-white mb-4 text-sm">Quick Links</p>
            <div className="space-y-2">
              {[
                { icon: "📅", label: "View Schedule", href: "/dashboard/schedule" },
                { icon: "🎥", label: "Live Classes", href: "/dashboard/classes" },
                { icon: "📚", label: "Resources", href: "/dashboard/resources" },
                { icon: "🧾", label: "My Receipt", href: "/dashboard/payment" },
                { icon: "👤", label: "Edit Profile", href: "/dashboard/profile" },
              ].map(({ icon, label, href }) => (
                <Link key={href} href={href}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors"
                  style={{ color: "rgba(148,163,184,0.7)", background: "rgba(255,255,255,0.02)" }}>
                  <span>{icon}</span>{label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}