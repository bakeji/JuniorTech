import type { Metadata } from "next";
import { Suspense } from "react";
import EnrollForm from "@/components/enroll/EnrollForm";

export const metadata: Metadata = { title: "Enroll", description: "Enroll your child in a JuniorTech web development course." };

export default function EnrollPage() {
  return (
    <div className="pt-24 pb-20 min-h-screen">
      <div className="max-w-2xl mx-auto px-6 py-16">
        <div className="text-center mb-12">
          <span className="inline-block font-code text-xs text-jgold tracking-widest uppercase mb-4 border border-jgold/25 px-3 py-1 rounded-full bg-jgold/8">
            🎒 Apply Now
          </span>
          <h1 className="font-display text-4xl font-extrabold text-white mt-2 mb-3">Start Your Application</h1>
          <p className="text-blue-200/60">Fill out the form below and our team will reach out within 24 hours.</p>
        </div>

        <div className="bg-navy-mid border border-jblue/20 rounded-2xl p-8">
          <Suspense fallback={<div className="text-blue-300/40 text-sm text-center py-8 font-code">Loading form...</div>}>
            <EnrollForm />
          </Suspense>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mt-8">
          {[
            { icon: "🔒", text: "Secure & Private" },
            { icon: "💳", text: "Flexible Payment" },
            { icon: "↩️", text: "7-Day Refund" },
            { icon: "🎒", text: "Ages 10–16 Only" },
          ].map(({ icon, text }) => (
            <div key={text} className="flex items-center gap-2">
              <span className="text-sm">{icon}</span>
              <span className="text-blue-300/40 text-xs font-code">{text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
