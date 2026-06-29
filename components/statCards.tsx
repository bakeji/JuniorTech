interface StatCardProps {
  label: string;
  value: string | number;
  sub?: string;
  icon: string;
  color?: string;
}

export default function StatCard({ label, value, sub, icon, color = "#2B7FE8" }: StatCardProps) {
  return (
    <div className="rounded-xl p-5 flex items-start gap-4"
      style={{ background: "#0d1a2e", border: "1px solid rgba(43,127,232,0.12)" }}>
      <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg shrink-0"
        style={{ background: `${color}18`, border: `1px solid ${color}25` }}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-white leading-none">{value}</p>
        <p className="text-xs mt-1" style={{ color: "rgba(148,163,184,0.6)" }}>{label}</p>
        {sub && <p className="text-xs mt-0.5" style={{ color }}>{sub}</p>}
      </div>
    </div>
  );
}
