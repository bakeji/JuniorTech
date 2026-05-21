import SectionHeading from "@/components/shared/SectionHeading";

const testimonials = [
  {
    name: "Chidi O.",
    role: "Student, Age 14",
    course: "Basic Web Dev",
    quote: "I built my first website in month one and showed it to all my friends. I never thought coding could be this fun!",
    avatar: "CO",
    color: "#2B7FE8",
  },
  {
    name: "Mrs. Adeyemi",
    role: "Parent",
    course: "Basic → Advanced",
    quote: "My daughter completed both courses and is now freelancing small projects for family. JuniorTech changed her life direction completely.",
    avatar: "MA",
    color: "#F5A623",
  },
  {
    name: "Temi F.",
    role: "Student, Age 16",
    course: "Advanced Web Dev",
    quote: "The React section blew my mind. My capstone project is a full app that my classmates actually use. The instructor is so patient.",
    avatar: "TF",
    color: "#2B7FE8",
  },
  {
    name: "Mr. Okafor",
    role: "Parent (Private Coaching)",
    course: "Private Coaching",
    quote: "The 1-on-1 coaching was perfect for my son. He moved at his own pace and the instructor tailored everything to his interests.",
    avatar: "MO",
    color: "#F5A623",
  },
];

export default function Testimonials() {
  return (
    <section className="border-y border-jblue/10 py-24 bg-navy-mid/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <SectionHeading
            label="Student Stories"
            title={<>Real Kids. <span className="text-jblue-light">Real Builds.</span></>}
            subtitle="Hear from our students and their parents about what JuniorTech meant to them."
            center
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {testimonials.map(({ name, role, course, quote, avatar, color }) => (
            <div key={name} className="bg-navy border border-jblue/15 rounded-xl p-6 flex flex-col">
              <div className="flex gap-0.5 text-jgold mb-4 text-sm">★★★★★</div>
              <p className="text-blue-200/75 text-sm leading-relaxed flex-1 mb-5">&ldquo;{quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-4 border-t border-jblue/10">
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-code text-xs font-bold shrink-0"
                  style={{ background: `${color}22`, color, border: `1px solid ${color}40` }}>
                  {avatar}
                </div>
                <div>
                  <p className="text-white text-sm font-semibold">{name}</p>
                  <p className="text-blue-300/40 text-xs">{role}</p>
                </div>
              </div>
              <span className="font-code text-xs mt-2" style={{ color }}>{course}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
