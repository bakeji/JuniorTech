import Link from "next/link";
import EnrollButton from "@/components/shared/EnrollButton";

const floatingTags = [
  { label: "HTML", color: "#F5A623", bg: "rgba(245,166,35,0.12)", x: "right-8 top-28", delay: "0s" },
  { label: "JS\n</>", color: "#F5A623", bg: "rgba(245,166,35,0.12)", x: "right-40 top-52", delay: "1s" },
  { label: "CSS\n{ }", color: "#2B7FE8", bg: "rgba(43,127,232,0.12)", x: "right-4 top-64", delay: "1.5s" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-16 dots-bg">
      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/3 w-[500px] h-[400px] rounded-full bg-jblue/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] rounded-full bg-jgold/8 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            {/* Age badge */}
            <div className="inline-flex items-center gap-2 border border-jgold/30 bg-jgold/8 rounded-full px-4 py-1.5 mb-6">
              <span className="text-sm">🎒</span>
              <span className="font-code text-xs text-jgold tracking-wide">For Kids Aged 10–16</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-5xl md:text-6xl font-extrabold text-white leading-[1.05] mb-3">
              Learn Today.
            </h1>
            <h1 className="font-display text-5xl md:text-6xl font-extrabold leading-[1.05] mb-6" style={{ color: "#F5A623" }}>
              Build Tomorrow.
            </h1>

            <p className="text-blue-200/75 text-lg leading-relaxed mb-4 max-w-lg">
              Practical tech education that builds real skills for the future. Our web development courses are designed for curious kids who want to create things on the internet.
            </p>

            {/* Features row */}
            <div className="flex flex-wrap gap-3 mb-8">
              {["Practical Learning", "Build Real Websites", "Future-Ready Skills", "Learn from Anywhere"].map((f) => (
                <span key={f} className="flex items-center gap-1.5 text-xs text-blue-200/70 bg-navy-mid border border-jblue/20 px-3 py-1.5 rounded-full">
                  <span className="text-jblue">✓</span> {f}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <EnrollButton size="lg" label="Get Started Today" variant="blue" />
              <EnrollButton size="lg" label="Private Coaching" variant="gold" courseId="coaching" />
            </div>

            {/* Course buttons */}
            <div className="flex items-center gap-3 p-4 bg-navy-mid border border-jblue/20 rounded-xl w-fit">
              <div className="flex items-center gap-2 text-blue-200/60">
                <span className="font-code text-xs text-jblue">&lt;/&gt;</span>
                <span className="text-xs font-semibold">Web Dev Classes:</span>
              </div>
              <Link
                href="/courses/basic-web-dev"
                className="bg-jblue text-white font-bold text-xs px-4 py-2 rounded-lg hover:bg-jblue-light transition-colors"
              >
                BASIC · Start Strong
              </Link>
              <Link
                href="/courses/advanced-web-dev"
                className="font-bold text-xs px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
                style={{ background: "linear-gradient(135deg, #F5A623, #d4891a)", color: "#0a1628" }}
              >
                ADVANCED · Build Beyond
              </Link>
            </div>
          </div>

          {/* Right — code card illustration */}
          <div className="hidden lg:flex items-center justify-center relative">
            <div className="relative w-full max-w-md">
              {/* Main code card */}
              <div className="card-navy rounded-2xl p-6 blue-glow animate-float relative">
                <div className="flex items-center gap-1.5 mb-4">
                  <span className="w-3 h-3 rounded-full bg-red-500/70" />
                  <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <span className="w-3 h-3 rounded-full bg-green-500/70" />
                  <span className="ml-2 font-code text-xs text-blue-300/40">index.html</span>
                </div>
                <div className="font-code text-sm space-y-1.5">
                  <p><span className="text-blue-400">&lt;!DOCTYPE html&gt;</span></p>
                  <p><span className="text-blue-400">&lt;html</span> <span className="text-jgold">lang</span><span className="text-blue-200">=</span><span className="text-green-400">"en"</span><span className="text-blue-400">&gt;</span></p>
                  <p className="pl-4"><span className="text-blue-400">&lt;h1</span> <span className="text-jgold">class</span><span className="text-blue-200">=</span><span className="text-green-400">"hero"</span><span className="text-blue-400">&gt;</span></p>
                  <p className="pl-8 text-blue-100">We Build the Web</p>
                  <p className="pl-4"><span className="text-blue-400">&lt;/h1&gt;</span></p>
                  <p className="pl-4"><span className="text-blue-300/50">{"/* Clean Code."}</span></p>
                  <p className="pl-4"><span className="text-blue-300/50">{"   Creative Design."}</span></p>
                  <p className="pl-4"><span className="text-blue-300/50">{"   Real Impact. */"}</span></p>
                  <p className="pl-4 flex items-center gap-1">
                    <span className="text-blue-400">&lt;a</span>
                    <span className="text-jgold">href</span><span className="text-blue-200">=</span><span className="text-green-400">"#"</span>
                    <span className="text-jgold">class</span><span className="text-blue-200">=</span><span className="text-green-400">"btn"</span>
                    <span className="text-blue-400">&gt;</span>
                  </p>
                  <p className="pl-8 text-jgold font-bold">Get Started</p>
                  <p className="pl-4"><span className="text-blue-400">&lt;/a&gt;</span></p>
                </div>
              </div>

              {/* Floating tech badges */}
              <div className="absolute -top-4 -right-4 card-navy rounded-xl px-4 py-2.5 border border-jgold/30 animate-float" style={{ animationDelay: "0.5s" }}>
                <p className="font-code text-xs font-bold text-jgold text-center">HTML</p>
                <p className="font-code text-lg font-bold text-jgold text-center">&lt;/&gt;</p>
              </div>

              <div className="absolute -bottom-4 -right-8 card-navy rounded-xl px-4 py-2.5 border border-jblue/30 animate-float" style={{ animationDelay: "1.2s" }}>
                <p className="font-code text-xs font-bold text-jblue text-center">CSS</p>
                <p className="font-code text-lg font-bold text-jblue text-center">{"{ }"}</p>
              </div>

              <div className="absolute top-1/2 -left-8 card-navy rounded-xl px-4 py-2.5 border border-jgold/30 animate-float" style={{ animationDelay: "2s" }}>
                <p className="font-code text-xs font-bold text-jgold text-center">JS</p>
                <p className="font-code text-lg font-bold text-jgold text-center">&lt;/&gt;</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-navy to-transparent pointer-events-none" />
    </section>
  );
}
