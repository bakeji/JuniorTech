import Link from "next/link";

interface EnrollButtonProps {
  courseId?: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  variant?: "blue" | "gold" | "outline";
}

export default function EnrollButton({ courseId, label = "Enroll Now", size = "md", variant = "blue" }: EnrollButtonProps) {
  const href = courseId ? `/enroll?course=${courseId}` : "/enroll";

  const sizeStyles = { sm: "px-4 py-2 text-sm", md: "px-5 py-2.5 text-sm", lg: "px-7 py-3.5 text-base" };

  const variantStyles = {
    blue:    "text-white font-bold shadow-lg shadow-jblue/25 hover:shadow-jblue/40 transition-all",
    gold:    "text-navy font-bold shadow-lg shadow-jgold/25 hover:shadow-jgold/40 transition-all",
    outline: "border border-jblue/40 hover:border-jblue text-jblue-light hover:bg-jblue/10 font-semibold transition-all",
  };

  const bgStyles = {
    blue:    "background: linear-gradient(135deg, #2B7FE8, #1a5fc4)",
    gold:    "background: linear-gradient(135deg, #F5A623, #d4891a)",
    outline: "",
  };

  return (
    <Link
      href={href}
      className={`inline-block rounded-lg font-sans ${sizeStyles[size]} ${variantStyles[variant]}`}
      style={variant !== "outline" ? { background: variant === "blue" ? "linear-gradient(135deg,#2B7FE8,#1a5fc4)" : "linear-gradient(135deg,#F5A623,#d4891a)" } : {}}
    >
      {label}
    </Link>
  );
}
