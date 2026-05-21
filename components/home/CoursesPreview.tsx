import { courses } from "@/lib/courses";
import CourseCard from "@/components/courses/CourseCard";
import SectionHeading from "@/components/shared/SectionHeading";
import Link from "next/link";

export default function CoursesPreview() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <SectionHeading
          label="Our Courses"
          title={<>Two Paths. <span style={{ color: "#F5A623" }}>One Goal.</span></>}
          subtitle="Whether your child is just starting out or ready to go deeper, we have the right course for them."
        />
        <Link href="/courses" className="text-jblue-light hover:text-white font-code text-sm transition-colors whitespace-nowrap mb-2">
          See all courses →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        {courses.map((course) => <CourseCard key={course.id} course={course} />)}
      </div>

      {/* Pathway arrow */}
      <div className="flex items-center justify-center gap-4 p-5 bg-navy-mid border border-jblue/15 rounded-xl">
        <span className="font-code text-xs text-blue-300/50">Recommended path:</span>
        <div className="flex items-center gap-2">
          <span className="font-bold text-sm text-jblue bg-jblue/10 border border-jblue/25 px-3 py-1 rounded-full">Basic</span>
          <span className="text-jgold">→</span>
          <span className="font-bold text-sm text-jgold bg-jgold/10 border border-jgold/25 px-3 py-1 rounded-full">Advanced</span>
          <span className="text-jgold">→</span>
          <span className="font-bold text-sm text-white bg-navy border border-jblue/20 px-3 py-1 rounded-full">🚀 Career Ready</span>
        </div>
      </div>
    </section>
  );
}
