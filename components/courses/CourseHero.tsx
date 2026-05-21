import type { Course } from "@/lib/courses";
import EnrollButton from "@/components/shared/EnrollButton";

export default function CourseHero({ course }: { course: Course }) {
  const isBasic = course.level === "Basic";
  return (
    <section className="relative pt-32 pb-16 border-b border-jblue/15 overflow-hidden dots-bg">
      <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse 60% 50% at 70% 50%, ${course.bgColor}, transparent)` }} />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="font-code text-xs px-3 py-1 rounded-full font-bold" style={{ color: course.color, background: course.bgColor, border: `1px solid ${course.borderColor}` }}>
                {course.level}
              </span>
              <span className="font-code text-xs text-blue-300/50 border border-jblue/15 px-3 py-1 rounded-full">
                🎒 Ages {course.ageRange}
              </span>
              <span className="font-code text-xs text-blue-300/50 border border-jblue/15 px-3 py-1 rounded-full">
                ⏱ {course.duration}
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white mt-3 mb-3 leading-tight">
              {course.title}
            </h1>
            <p className="text-blue-200/70 text-lg leading-relaxed mb-8">{course.tagline}</p>

            <div className="flex flex-wrap items-center gap-4">
              <EnrollButton courseId={course.id} label={course.btnLabel} size="lg" variant={isBasic ? "blue" : "gold"} />
              <div>
                <span className="font-display text-3xl font-bold text-white">${course.price}</span>
                <span className="text-blue-300/40 text-sm ml-1">one-time</span>
              </div>
            </div>
          </div>

          <div className="bg-navy-mid border rounded-2xl p-6" style={{ borderColor: course.borderColor }}>
            <p className="font-code text-xs tracking-widest uppercase mb-4" style={{ color: course.color }}>
              What You&apos;ll Be Able to Do
            </p>
            <ul className="space-y-3">
              {course.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: course.color }} />
                  <span className="text-blue-200/80 text-sm">{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
