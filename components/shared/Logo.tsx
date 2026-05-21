interface LogoProps {
  size?: "sm" | "md" | "lg";
  showText?: boolean;
}

export default function Logo({ size = "md", showText = true }: LogoProps) {
  const sizes = { sm: 32, md: 40, lg: 52 };
  const px = sizes[size];

  return (
    <div className="flex items-center gap-2.5">
      {/* JT Badge */}
      <svg width={px} height={px} viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Outer circle */}
        <circle cx="26" cy="26" r="25" fill="#0e1f3d" stroke="#2B7FE8" strokeWidth="1.5" />
        {/* Code brackets */}
        <text x="4" y="34" fontFamily="Fira Code, monospace" fontSize="12" fill="#2B7FE8" fontWeight="600">&lt;/&gt;</text>
        {/* J */}
        <text x="16" y="32" fontFamily="Baloo 2, cursive" fontSize="18" fill="#2B7FE8" fontWeight="800">J</text>
        {/* T */}
        <text x="27" y="32" fontFamily="Baloo 2, cursive" fontSize="18" fill="#F5A623" fontWeight="800">T</text>
        {/* dots decoration */}
        <circle cx="38" cy="14" r="2" fill="#F5A623" opacity="0.8"/>
        <circle cx="42" cy="10" r="1.5" fill="#F5A623" opacity="0.5"/>
        <circle cx="44" cy="16" r="1" fill="#2B7FE8" opacity="0.6"/>
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span
            className="font-display font-extrabold tracking-tight"
            style={{
              fontSize: size === "lg" ? "1.5rem" : size === "md" ? "1.25rem" : "1rem",
              background: "linear-gradient(90deg, #fff 30%, #4A9BFF 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            junior<span style={{ WebkitTextFillColor: "#F5A623" }}>tech</span>
          </span>
          <span className="font-code text-[9px] tracking-[0.18em] text-blue-300/60 uppercase">
            Virtual Tech School
          </span>
        </div>
      )}
    </div>
  );
}
