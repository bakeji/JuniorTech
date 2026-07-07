import Link from "next/link";
import type { Course } from "@/lib/courses";

export default function CourseCard({ course }: { course: Course }) {
  const isBasic = course.level === "Basic";

  return (
    <div className="relative rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 group"
      style={{ background: "var(--navy-mid)", border: `1px solid ${course.borderColor}` }}>
      {/* Top bar */}
      <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${course.color}, transparent)` }} />

      <div className="p-7">
        {/* Header */}
        <div className="flex items-start justify-between mb-5">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-code text-xs px-3 py-1 rounded-full font-bold" style={{ color: course.color, background: course.bgColor, border: `1px solid ${course.borderColor}` }}>
                {course.level}
              </span>
              <span className="font-code text-xs text-blue-300/40 border border-jblue/15 px-2 py-1 rounded-full">
                🎒 Ages {course.ageRange}
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-white leading-tight">{course.title}</h3>
            <p className="text-blue-200/60 text-sm mt-2 leading-relaxed">{course.tagline}</p>
          </div>
          <span className="font-code text-2xl font-bold shrink-0 ml-4" style={{ color: course.color }}>{course.icon}</span>
        </div>

        {/* Meta */}
        <div className="flex flex-wrap gap-4 mb-5">
          {[
            { icon: "⏱", val: course.duration },
            { icon: "📚", val: `${course.topics.length} Topics` },
            { icon: "💻", val: "100% Online" },
          ].map(({ icon, val }) => (
            <div key={val} className="flex items-center gap-1.5">
              <span className="text-xs">{icon}</span>
              <span className="font-code text-xs text-blue-300/60">{val}</span>
            </div>
          ))}
        </div>

        {/* Topics */}
        <div className="flex flex-wrap gap-1.5 mb-6">
          {course.topics.map((t) => (
            <span key={t} className="font-code text-xs bg-navy border border-jblue/15 text-blue-300/70 px-2 py-0.5 rounded">
              {t}
            </span>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-jblue/10">
          <div>
            <span className="font-display text-2xl font-bold text-white">₦ {course.price.toLocaleString()}</span>
            <span className="text-blue-300/40 text-xs ml-1">/ course</span>
          </div>
          <Link
            href={`/courses/${course.slug}`}
            className="font-bold text-sm px-5 py-2.5 rounded-lg transition-all hover:opacity-90"
            style={isBasic ? { background: "linear-gradient(135deg,#2B7FE8,#1a5fc4)", color: "#fff" } : { background: "linear-gradient(135deg,#F5A623,#d4891a)", color: "#0a1628" }}
          >
            Learn More →
          </Link>
        </div>
      </div>
    </div>
  );
}
