interface SectionHeadingProps {
  label: string;
  title: string | React.ReactNode;
  subtitle?: string;
  center?: boolean;
}

import React from "react";

export default function SectionHeading({ label, title, subtitle, center = false }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      <span className="inline-flex items-center gap-1.5 font-code text-xs text-jblue-light tracking-widest uppercase mb-3 border border-jblue/25 px-3 py-1 rounded-full bg-jblue/8">
        <span className="w-1.5 h-1.5 rounded-full bg-jblue animate-pulse2 inline-block" />
        {label}
      </span>
      <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4 leading-tight">
        {title}
      </h2>
      {subtitle && <p className="text-blue-200/70 text-lg max-w-xl leading-relaxed">{subtitle}</p>}
    </div>
  );
}
