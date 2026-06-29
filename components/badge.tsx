interface BadgeProps {
  label: string;
  variant?: "blue" | "gold" | "green" | "red" | "gray";
}

const styles: Record<string, { color: string; bg: string; border: string }> = {
  blue:  { color: "#60AAFF", bg: "rgba(43,127,232,0.12)",  border: "rgba(43,127,232,0.25)"  },
  gold:  { color: "#F5A623", bg: "rgba(245,166,35,0.12)",  border: "rgba(245,166,35,0.25)"  },
  green: { color: "#4ade80", bg: "rgba(74,222,128,0.10)",  border: "rgba(74,222,128,0.25)"  },
  red:   { color: "#f87171", bg: "rgba(248,113,113,0.10)", border: "rgba(248,113,113,0.25)" },
  gray:  { color: "#94a3b8", bg: "rgba(148,163,184,0.10)", border: "rgba(148,163,184,0.2)"  },
};

export default function Badge({ label, variant = "blue" }: BadgeProps) {
  const s = styles[variant];
  return (
    <span className="inline-block text-xs font-mono px-2 py-0.5 rounded-full border"
      style={{ color: s.color, background: s.bg, borderColor: s.border }}>
      {label}
    </span>
  );
}
