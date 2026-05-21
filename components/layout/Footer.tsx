import Link from "next/link";
import Logo from "@/components/shared/Logo";

const links = {
  Courses: [
    { label: "Basic Web Development", href: "/courses/basic-web-dev" },
    { label: "Advanced Web Development", href: "/courses/advanced-web-dev" },
    { label: "Private Coaching", href: "/private-coaching" },
    { label: "All Courses", href: "/courses" },
  ],
  School: [
    { label: "About JuniorTech", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Enroll Now", href: "/enroll" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/Privacy-Policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
    { label: "Parental Consent", href: "/parental-Consent" },
    { label: "Refund Policy", href: "/refund-policy" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-jblue/15 bg-navy-mid mt-20">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link href="/"><Logo /></Link>
            <p className="text-blue-200/60 text-sm mt-4 leading-relaxed">
              Empowering kids aged 10–16 to build real tech skills through fun, project-based web development courses.
            </p>
            {/* Age badge */}
            <div className="mt-4 inline-flex items-center gap-2 bg-jgold/10 border border-jgold/25 rounded-full px-3 py-1.5">
              <span className="text-jgold text-xs">🎒</span>
              <span className="font-code text-xs text-jgold">Ages 10–16</span>
            </div>
            <div className="flex gap-3 mt-5">
              
                <a href="https://www.facebook.com/share/1DrWnKHmZ5/?mibextid=wwXIfr" className="w-8 h-8 rounded-md border border-jblue/25 flex items-center justify-center text-blue-300/60 hover:text-jblue hover:border-jblue/50 transition-colors text-xs font-code">
                  F
                </a>
             
            </div>
          </div>

          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="font-code text-xs text-jgold tracking-widest uppercase mb-4">{section}</h4>
              <ul className="space-y-3">
                {items.map(({ label, href }) => (
                  <li key={label}>
                    <Link href={href} className="text-blue-200/60 text-sm hover:text-white transition-colors">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-jblue/10 mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-blue-300/40 text-sm font-code">
            © {new Date().getFullYear()} JuniorTech Virtual Tech School. All rights reserved.
          </p>
          <p className="text-blue-300/30 text-xs">
            Learn Today. <span className="text-jgold/60">Build Tomorrow.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
