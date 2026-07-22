import { useStudentDashboard } from "@/lib/hooks/useStudentDashboard";
import PageHeader from "../pageHeader";
import StatCard from "../statCards";
import { formatDate } from "@/lib/data";
import { useResources } from "@/lib/hooks/useResources";
import { useClasses } from "@/lib/hooks/useClasses";

export default function CourseDetails(){
    const {data:student} = useStudentDashboard()
    const { data: classes} = useClasses();
    const { data: resources } = useResources();

     // Course level ("Basic"/"Advanced") is embedded in student.program (e.g. "advanced-web-dev")
  const courseLevel: "Basic" | "Advanced" =
  (student?.program ?? "").includes("advanced") ? "Advanced" : "Basic";


  const courseClasses = classes.filter((c) => c.course === courseLevel);
  const upcomingClasses = courseClasses.filter((c) => c.status === "Upcoming").slice(0, 2);
  const nextClass = upcomingClasses[0];

  const courseResources = resources.filter((r) => r.course === courseLevel || r.course === "All");
  const recentResources = courseResources.slice(0, 3);
    return(
        <>
         <PageHeader
                title={`Welcome back, ${student?.childName.split(" ")[0]} 👋`}
                subtitle={`${courseLevel} Web Development · Enrolled ${student?.paidAt ? formatDate(student.paidAt.toISOString()) : "—"}`}
              />
        
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard icon="📚" label="Course" value={courseLevel} sub="Web Development" color="#2B7FE8" />
                {/* <StatCard icon="⚡" label="Progress" value={`0%`} sub="of course complete" color="#F5A623" /> */}
                <StatCard icon="📅" label="Upcoming Classes" value={upcomingClasses.length} sub="this week" color="#4ade80" />
                <StatCard icon="📄" label="Resources" value={courseResources.length} sub="available" color="#a78bfa" />
              </div></>
    )
} 