import type { Metadata } from "next";
import { courses } from "@/lib/courses";
import CourseCard from "@/components/courses/CourseCard";
import SectionHeading from "@/components/shared/SectionHeading";

export const metadata: Metadata = { title: "Courses", description: "JuniorTech web development courses for kids aged 10–16." };

export default function CoursesPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-16 text-center">
        <SectionHeading
          label="Our Programs"
          title={<>Web Dev Courses <span className="text-jgold">for Kids</span></>}
          subtitle="Two project-based courses designed for curious young minds aged 10–16. Start from zero or level up."
          center
        />
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {courses.map((course) => <CourseCard key={course.id} course={course} />)}
        </div>

        {/* Pathway */}
        <div className="border border-jblue/20 rounded-2xl p-8 md:p-12 bg-navy-mid/60">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex items-center gap-4 shrink-0">
              <div className="text-center">
                <div className="w-14 h-14 rounded-xl bg-jblue/10 border border-jblue/25 flex items-center justify-center font-code text-xl text-jblue font-bold mb-1">&lt;/&gt;</div>
                <span className="font-code text-xs text-jblue">Basic</span>
              </div>
              <span className="text-jgold text-xl font-bold">→</span>
              <div className="text-center">
                <div className="w-14 h-14 rounded-xl bg-jgold/10 border border-jgold/25 flex items-center justify-center font-code text-xl text-jgold font-bold mb-1">JS</div>
                <span className="font-code text-xs text-jgold">Advanced</span>
              </div>
              <span className="text-jgold text-xl font-bold">→</span>
              <div className="text-center">
                <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/15 flex items-center justify-center text-2xl mb-1">🚀</div>
                <span className="font-code text-xs text-blue-300/50">Career</span>
              </div>
            </div>
            <div>
              <h3 className="font-display font-bold text-white text-xl mb-2">The Recommended Learning Path</h3>
              <p className="text-blue-200/60 text-sm leading-relaxed">
                We recommend starting with <strong className="text-white">Basic Web Development</strong> for any student new to coding, regardless of age. Once complete, the <strong className="text-white">Advanced course</strong> builds directly on those skills to produce a job-ready or freelance-ready young developer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
