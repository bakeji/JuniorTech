import type { Metadata } from "next";
import { coachingPlans } from "@/lib/courses";
import SectionHeading from "@/components/shared/SectionHeading";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Private Coaching",
  description: "1-on-1 private coding coaching for kids aged 10–16 at JuniorTech.",
};

export default function PrivateCoachingPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      {/* Hero */}
      <section className="relative py-16 border-b border-jblue/15 dots-bg overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-75 rounded-full bg-jgold/6 blur-[100px] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <span className="inline-block font-code text-xs text-jgold tracking-widest uppercase mb-4 border border-jgold/25 px-3 py-1 rounded-full bg-jgold/8">
            👨‍🏫 1-on-1 Coaching
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-extrabold text-white mb-5 leading-tight">
            Private Coaching<br />
            <span style={{ color: "#F5A623" }}>Just for Your Child</span>
          </h1>
          <p className="text-blue-200/70 text-lg max-w-2xl mx-auto">
            When a student needs dedicated attention, flexible scheduling, and a personalised learning plan — our private coaching sessions deliver exactly that.
          </p>
        </div>
      </section>

      {/* How it Works */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <SectionHeading label="The Process" title="How Private Coaching Works" center />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
          {[
            { step: "01", icon: "📋", title: "Book a Plan", desc: "Choose your session package and complete the enrollment form." },
            { step: "02", icon: "🤝", title: "Meet Your Instructor", desc: "We match your child with the best instructor for their goals and level." },
            { step: "03", icon: "📅", title: "Set Your Schedule", desc: "Book sessions at times that work for your family — fully flexible." },
            { step: "04", icon: "🚀", title: "Start Building", desc: "Every session is hands-on. Your child leaves each one having built something." },
          ].map(({ step, icon, title, desc }) => (
            <div key={step} className="bg-navy-mid border border-jblue/15 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="font-code text-xs text-jblue/50">{step}</span>
                <span className="text-2xl">{icon}</span>
              </div>
              <h3 className="font-display font-bold text-white mb-2">{title}</h3>
              <p className="text-blue-200/55 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Plans */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <SectionHeading label="Plans" title={<>Pick Your <span className="text-jgold">Coaching Plan</span></>} center />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {coachingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-2xl p-7 relative overflow-hidden transition-all ${
                plan.highlight
                  ? "border-2 border-jgold/50"
                  : "border border-jblue/20 bg-navy-mid"
              }`}
              style={plan.highlight ? { background: "linear-gradient(160deg, #1a2e4a, #0e1f3d)" } : {}}
            >
              {plan.highlight && (
                <>
                  <div className="absolute top-0 left-0 right-0 h-1" style={{ background: "linear-gradient(90deg, #F5A623, #d4891a)" }} />
                  <span className="absolute top-4 right-4 font-code text-xs text-jgold bg-jgold/15 border border-jgold/25 px-2 py-0.5 rounded-full">
                    Most Popular
                  </span>
                </>
              )}

              <h3 className="font-display text-xl font-bold text-white mb-1">{plan.title}</h3>
              <p className="text-blue-200/55 text-sm mb-5 leading-relaxed">{plan.description}</p>

              <div className="flex items-end gap-1 mb-1">
                <span className="font-display text-4xl font-extrabold" style={{ color: plan.highlight ? "#F5A623" : "#fff" }}>
                 ₦{plan.price.toLocaleString()}
                </span>
                <span className="text-blue-300/40 text-sm mb-1">/ package</span>
              </div>
              <p className="font-code text-xs text-blue-300/50 mb-6">{plan.sessions} · {plan.duration}</p>

              <ul className="space-y-2.5 mb-7">
                {plan.perks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5">
                    <span style={{ color: plan.highlight ? "#F5A623" : "#2B7FE8" }} className="mt-0.5 shrink-0">✓</span>
                    <span className="text-blue-200/70 text-sm">{perk}</span>
                  </li>
                ))}
              </ul>

              <Link
                href={`/enroll?course=coaching-${plan.id}`}
                className="block text-center font-bold text-sm py-3 rounded-lg transition-all hover:opacity-90"
                style={
                  plan.highlight
                    ? { background: "linear-gradient(135deg,#F5A623,#d4891a)", color: "#0a1628" }
                    : { background: "linear-gradient(135deg,#2B7FE8,#1a5fc4)", color: "#fff" }
                }
              >
                Book {plan.title} →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <SectionHeading label="FAQ" title="Common Questions" center />
        <div className="space-y-4 mt-10">
          {[
            { q: "What age is private coaching for?", a: "Our private coaching is available for students aged 10–16, just like our group courses." },
            { q: "Can I combine a course with private coaching?", a: "Absolutely — many students take a group course and add coaching sessions for extra support on top." },
            { q: "How are sessions delivered?", a: "All sessions are online via video call. You'll use tools like VS Code and a shared screen to code together in real time." },
            { q: "Are session recordings available?", a: "Yes — all sessions are recorded and shared with the student/parent after each call." },
          ].map(({ q, a }) => (
            <div key={q} className="bg-navy-mid border border-jblue/15 rounded-xl p-5">
              <h4 className="font-display font-bold text-white mb-2">{q}</h4>
              <p className="text-blue-200/60 text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
