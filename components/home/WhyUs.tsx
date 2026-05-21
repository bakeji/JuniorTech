import SectionHeading from "@/components/shared/SectionHeading";

const features = [
  { icon: "🎯", title: "Practical Learning", desc: "Every lesson is tied to something the student can see, click, and show off. No boring theory — just real outcomes." },
  { icon: "🌐", title: "Build Real Websites", desc: "By the end of each course, students have a real website live on the internet that they built themselves." },
  { icon: "⚡", title: "Future-Ready Skills", desc: "We teach the exact tools that real companies use — HTML, CSS, JavaScript, React, and Next.js." },
  { icon: "🌍", title: "Learn from Anywhere", desc: "100% online. Classes are accessible from anywhere with a computer and internet connection." },
  { icon: "👶", title: "Designed for Kids", desc: "Curriculum is paced and explained in a way that's perfect for 10–16 year olds. No jargon, just fun coding." },
  { icon: "🤝", title: "Private Coaching Available", desc: "Need 1-on-1 help? Our private coaching sessions give students dedicated instructor time on their schedule." },
];

export default function WhyUs() {
  return (
    <section className="relative py-24 border-y border-jblue/10 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-14">
          <SectionHeading
            label="Why JuniorTech"
            title={<>Built for <span className="text-jgold">Young Builders</span></>}
            subtitle="We believe every kid deserves to understand how the internet works — and how to build it."
            center
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon, title, desc }) => (
            <div key={title} className="bg-navy-mid border border-jblue/15 hover:border-jblue/35 rounded-xl p-6 transition-all duration-300 group">
              <span className="text-3xl block mb-4">{icon}</span>
              <h3 className="font-display font-bold text-white text-lg mb-2">{title}</h3>
              <p className="text-blue-200/60 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
