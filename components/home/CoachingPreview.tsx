import Link from "next/link";
import SectionHeading from "@/components/shared/SectionHeading";

export default function CoachingPreview() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        <div>
          <SectionHeading
            label="Private Coaching"
            title={<>1-on-1 <span className="text-jgold">Personal Coaching</span></>}
            subtitle="For students who want dedicated instructor time, faster progress, and a fully personalised learning experience."
          />

          <div className="space-y-4 mb-8">
            {[
              { icon: "👨‍🏫", text: "Dedicated expert instructor, just for your child" },
              { icon: "📅", text: "Flexible session scheduling — fit around your family" },
              { icon: "🎯", text: "Personalised curriculum based on goals and level" },
              { icon: "📹", text: "All sessions recorded for review" },
              { icon: "💬", text: "Priority support between sessions" },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-3">
                <span className="text-xl">{icon}</span>
                <span className="text-blue-200/75 text-sm">{text}</span>
              </div>
            ))}
          </div>

          <Link
            href="/private-coaching"
            className="inline-block font-bold text-sm px-6 py-3 rounded-lg text-navy hover:opacity-90 transition-opacity"
            style={{ background: "linear-gradient(135deg, #F5A623, #d4891a)" }}
          >
            View Coaching Plans →
          </Link>
        </div>

        {/* Right — plan cards preview */}
        <div className="space-y-4">
          {[
           { label: "Basic Coaching", sessions: "24 Sessions", price: "₦200,000", desc: "Full 3-month 1-on-1 mentorship journey.", highlight: true },
            { label: "Advanced Coaching", sessions: "24 Sessions", price: "₦300,000", desc: "Full 3-month 1-on-1 Advanced mentorship journey.", highlight: false },
          ].map(({ label, sessions, price, desc, highlight }) => (
            <div
              key={label}
              className={`flex items-center justify-between p-4 rounded-xl border transition-all ${
                highlight
                  ? "border-jgold/40 bg-jgold/8"
                  : "border-jblue/15 bg-navy-mid"
              }`}
            >
              <div>
                {highlight && (
                  <span className="font-code text-xs text-jgold bg-jgold/15 border border-jgold/25 px-2 py-0.5 rounded-full mb-1 inline-block">
                    Most Popular
                  </span>
                )}
                <p className="font-display font-bold text-white">{label}</p>
                <p className="text-blue-200/50 text-xs mt-0.5">{sessions} · {desc}</p>
              </div>
              <div className="text-right">
                <p className="font-display font-bold text-2xl" style={{ color: highlight ? "#F5A623" : "#fff" }}>{price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
