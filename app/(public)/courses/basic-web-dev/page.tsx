import type { Metadata } from "next";
import { getCourseBySlug } from "@/lib/courses";
import { notFound } from "next/navigation";
import CourseHero from "@/components/courses/CourseHero";
import EnrollButton from "@/components/shared/EnrollButton";

export const metadata: Metadata = { title: "Basic Web Development", description: "Learn HTML, CSS & JavaScript in 3 months. For kids aged 10–16." };

export default function BasicWebDevPage() {
  const course = getCourseBySlug("basic-web-dev");
  if (!course) notFound();

  return (
    <div className="min-h-screen">
      <CourseHero course={course} />

      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-white mb-10">Course Curriculum</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {course.modules.map((module, i) => (
            <div key={module.month} className="bg-navy-mid border border-jblue/20 rounded-xl p-6 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-0.5" style={{ background: "linear-gradient(90deg, #2B7FE8 0%, transparent 100%)" }} />
              <span className="font-code text-xs text-jblue-light tracking-widest">{module.month}</span>
              <h3 className="font-display font-bold text-white text-lg mt-2 mb-4">{module.title}</h3>
              <ul className="space-y-2.5">
                {module.lessons.map((l) => (
                  <li key={l} className="flex items-start gap-2.5">
                    <span className="text-jblue mt-0.5 text-xs">▸</span>
                    <span className="text-blue-200/65 text-sm">{l}</span>
                  </li>
                ))}
              </ul>
              <span className="absolute bottom-4 right-4 font-display text-5xl font-black text-jblue/5 select-none">0{i + 1}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-navy-mid border border-jblue/20 rounded-xl p-6">
            <h3 className="font-display font-bold text-white text-lg mb-4">Requirements</h3>
            <ul className="space-y-3">
              {course.requirements.map((r) => (
                <li key={r} className="flex items-start gap-2.5">
                  <span className="text-jblue mt-0.5">✓</span>
                  <span className="text-blue-200/65 text-sm">{r}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl p-6 flex flex-col justify-between" style={{ background: "rgba(43,127,232,0.08)", border: "1px solid rgba(43,127,232,0.25)" }}>
            <div>
              <h3 className="font-display font-bold text-white text-lg mb-2">No Experience? No Problem.</h3>
              <p className="text-blue-200/60 text-sm mb-6">This course starts from absolute zero. If your child can use a computer and browser, they&apos;re ready to start.</p>
            </div>
            <EnrollButton courseId={course.id} label="Enroll in Basic Course" size="lg" variant="blue" />
          </div>
        </div>
      </section>
    </div>
  );
}
