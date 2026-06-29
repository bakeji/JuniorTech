import type { Metadata } from "next";
import SectionHeading from "@/components/shared/SectionHeading";
import EnrollButton from "@/components/shared/EnrollButton";

export const metadata: Metadata = { title: "About", description: "About JuniorTech Virtual Tech School — mission, team & values." };

// const team = [
//   { name: "Kofi Asante", role: "Lead Instructor — Web Fundamentals", bio: "10 years of frontend engineering. Former senior dev at a leading fintech. Kofi built our Basic Web Dev curriculum from scratch, designed to be fun for 10–16 year olds.", initials: "KA", color: "#2B7FE8" },
//   { name: "Ngozi Williams", role: "Lead Instructor — React & Next.js", bio: "Full-stack engineer and open-source contributor. 7 years building React apps for startups and enterprise. Ngozi leads the Advanced Web Dev curriculum.", initials: "NW", color: "#F5A623" },
//   { name: "Emeka Obi", role: "Head of Student Success", bio: "Former bootcamp student turned educator. Emeka oversees coaching quality, student mentorship and curriculum improvements to make sure every student thrives.", initials: "EO", color: "#60a5fa" },
// ];

const values = [
  { icon: "🎯", title: "Kids First", desc: "Every decision — from lesson pacing to curriculum depth — is made with our 10–16 year old students at the centre." },
  // { icon: "🌍", title: "Built in Africa, for the World", desc: "We're proudly African, training the next generation of young African developers to compete and create globally." },
   { icon: "🛠️", title: "Always Building", desc: "We believe learning by doing is the only real way to learn. Students ship projects from week one." },
  { icon: "🤝", title: "Community Matters", desc: "Learning in community makes better developers. Our student network, peer reviews, and group projects make the difference." },
];

export default function AboutPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      {/* Header */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <SectionHeading
            label="Our Story"
            title={<>A School Built for <span className="text-jgold">Young Coders</span></>}
            subtitle="JuniorTech was created because we believe every child deserves to understand how the internet works and how to build it."
          />
          <p className="text-blue-200/60 leading-relaxed mb-4 text-sm">
            We started with one observation: most coding education for kids is either too boring, too basic, or too expensive. So we built JuniorTech two intensive courses and a private coaching program, all designed specifically for the 10–16 age group.
          </p>
          <p className="text-blue-200/60 leading-relaxed mb-8 text-sm">
            Every lesson is tied to something a student can show their family, share with their friends, or add to their portfolio. We believe real outcomes, not just knowledge are what matter.
          </p>
          <EnrollButton size="lg" label="Join JuniorTech" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          {[
            { value: "10–16", label: "Age Range" },
            { value: "2", label: "Courses" },
            { value: "3mo", label: "Per Course" },
            { value: "100%", label: "Online" },
          ].map(({ value, label }) => (
            <div key={label} className="bg-navy-mid border border-jblue/15 rounded-xl p-6 text-center">
              <p className="font-display text-3xl font-extrabold" style={{ color: "#F5A623" }}>{value}</p>
              <p className="text-blue-300/50 text-sm mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-jblue/10 py-20 bg-navy-mid/30">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeading label="Values" title="What We Stand For" center />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {values.map(({ icon, title, desc }) => (
              <div key={title} className="bg-navy border border-jblue/15 rounded-xl p-5">
                <span className="text-2xl block mb-3">{icon}</span>
                <h3 className="font-display font-bold text-white mb-2">{title}</h3>
                <p className="text-blue-200/55 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      {/* <section className="max-w-7xl mx-auto px-6 py-20">
        <SectionHeading label="Team" title="The Instructors" center />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {team.map(({ name, role, bio, initials, color }) => (
            <div key={name} className="bg-navy-mid border border-jblue/15 rounded-xl p-6">
              <div className="w-14 h-14 rounded-full flex items-center justify-center font-code font-bold text-lg mb-4" style={{ background: `${color}20`, color, border: `1px solid ${color}30` }}>
                {initials}
              </div>
              <h3 className="font-display font-bold text-white text-lg">{name}</h3>
              <p className="font-code text-xs text-jgold mt-1 mb-3">{role}</p>
              <p className="text-blue-200/55 text-sm leading-relaxed">{bio}</p>
            </div>
          ))}
        </div>
      </section> */}
    </div>
  );
}
