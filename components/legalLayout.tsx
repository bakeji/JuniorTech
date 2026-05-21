import Link from "next/link";

interface LegalSection {
  heading: string;
  content: React.ReactNode;
}

interface LegalLayoutProps {
  badge: string;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: LegalSection[];
  relatedLinks: { label: string; href: string }[];
}

import React from "react";

export default function LegalLayout({
  badge,
  title,
  subtitle,
  lastUpdated,
  sections,
  relatedLinks,
}: LegalLayoutProps) {
  return (
    <div className="pt-24 pb-24 min-h-screen">
      {/* Hero */}
      <section className="relative py-14 border-b border-jblue/15 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse 70% 60% at 50% 100%, rgba(43,127,232,0.07), transparent)" }} />
        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <span className="inline-block font-code text-xs text-jblue-light tracking-widest uppercase mb-4 border border-jblue/25 px-3 py-1 rounded-full bg-jblue/8">
            {badge}
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-extrabold text-white mt-2 mb-4 leading-tight">
            {title}
          </h1>
          <p className="text-blue-200/60 text-base leading-relaxed mb-4">{subtitle}</p>
          <p className="font-code text-xs text-blue-300/35">Last updated: {lastUpdated}</p>
        </div>
      </section>

      {/* Body */}
      <div className="max-w-7xl mx-auto px-6 pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

          {/* Sidebar TOC */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24">
              <p className="font-code text-xs text-jgold tracking-widest uppercase mb-4">Contents</p>
              <nav className="space-y-1">
                {sections.map(({ heading }, i) => (
                  <a
                    key={heading}
                    href={`#section-${i}`}
                    className="flex items-center gap-2 text-blue-200/50 hover:text-white text-sm py-1.5 transition-colors group"
                  >
                    <span className="font-code text-xs text-jblue/50 group-hover:text-jblue w-5">{String(i + 1).padStart(2, "0")}</span>
                    {heading}
                  </a>
                ))}
              </nav>

              {/* Related links */}
              <div className="mt-10">
                <p className="font-code text-xs text-jgold tracking-widest uppercase mb-4">Related Policies</p>
                <nav className="space-y-2">
                  {relatedLinks.map(({ label, href }) => (
                    <Link
                      key={label}
                      href={href}
                      className="block text-jblue-light hover:text-white text-sm transition-colors"
                    >
                      → {label}
                    </Link>
                  ))}
                </nav>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="lg:col-span-3 space-y-10">
            {sections.map(({ heading, content }, i) => (
              <section
                key={heading}
                id={`section-${i}`}
                className="bg-navy-mid border border-jblue/12 rounded-2xl p-7 scroll-mt-28"
              >
                <div className="flex items-center gap-3 mb-5">
                  <span className="font-code text-xs text-jblue/50 bg-jblue/8 border border-jblue/15 rounded px-2 py-0.5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="font-display text-xl font-bold text-white">{heading}</h2>
                </div>
                <div className="text-blue-200/65 text-sm leading-relaxed space-y-3">
                  {content}
                </div>
              </section>
            ))}

            {/* Bottom CTA */}
            <div className="rounded-2xl p-7 text-center"
              style={{ background: "linear-gradient(135deg, #0e1f3d, #162a52)", border: "1px solid rgba(43,127,232,0.2)" }}>
              <p className="font-code text-xs text-jgold mb-2">Questions about this policy?</p>
              <p className="text-blue-200/60 text-sm mb-4">
                If anything is unclear or you have concerns, our team is happy to help.
              </p>
              <Link
                href="/contact"
                className="inline-block font-bold text-sm px-5 py-2.5 rounded-lg text-white transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg,#2B7FE8,#1a5fc4)" }}
              >
                Contact Us →
              </Link>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}