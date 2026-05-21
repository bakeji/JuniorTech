import EnrollButton from "@/components/shared/EnrollButton";

export default function CallToAction() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 mb-8">
      <div className="relative rounded-2xl overflow-hidden p-10 md:p-16 text-center"
        style={{ background: "linear-gradient(135deg, #0e1f3d 0%, #162a52 50%, #0e1f3d 100%)", border: "1px solid rgba(43,127,232,0.25)" }}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[120px] bg-jblue/12 blur-[60px] pointer-events-none rounded-full" />
        <div className="absolute bottom-0 left-1/4 w-[200px] h-[100px] bg-jgold/8 blur-[50px] pointer-events-none rounded-full" />

        <div className="relative z-10">
          <span className="inline-block font-code text-xs text-jgold tracking-widest uppercase mb-4 border border-jgold/25 px-3 py-1 rounded-full bg-jgold/8">
            🎒 Enroll Today
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            Ready to Start Coding?
          </h2>
          <p className="text-blue-200/70 text-lg max-w-xl mx-auto mb-8">
            Give your child the skills to build the future. Pick a course or book a private coaching session today.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <EnrollButton courseId="basic-web-dev" label="Start Basic Course" size="lg" variant="blue" />
            <EnrollButton courseId="advanced-web-dev" label="Start Advanced Course" size="lg" variant="gold" />
          </div>
          <p className="text-blue-300/40 text-xs mt-5 font-code">
            For students aged 10–16 · 100% Online · Both courses 3 months
          </p>
        </div>
      </div>
    </section>
  );
}
