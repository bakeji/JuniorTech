"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/shared/Logo";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/private-coaching", label: "Private Coaching" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-navy/95 backdrop-blur-md border-b border-jblue/20 shadow-lg shadow-navy/50"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/"><Logo /></Link>

        {/* Desktop */}
        <ul className="hidden lg:flex items-center gap-7">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`font-sans font-700 text-sm transition-colors duration-200 ${
                  pathname === href ? "text-jgold" : "text-blue-200/80 hover:text-white"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/enroll"
            className="relative font-display font-bold text-sm px-5 py-2.5 rounded-lg overflow-hidden group"
            style={{ background: "linear-gradient(135deg, #2B7FE8, #1a5fc4)" }}
          >
            <span className="relative z-10 text-white">Enroll Now</span>
            <span className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>
        </div>

        {/* Hamburger */}
        <button className="lg:hidden flex flex-col gap-1.5 p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${open ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block h-0.5 w-5 bg-white transition-opacity duration-300 ${open ? "opacity-0" : ""}`} />
          <span className={`block h-0.5 w-5 bg-white transition-transform duration-300 ${open ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${open ? "max-h-96 border-b border-jblue/20" : "max-h-0"} bg-navy-mid/98 backdrop-blur-md`}>
        <ul className="flex flex-col px-6 py-5 gap-4">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} className={`font-sans text-sm font-semibold ${pathname === href ? "text-jgold" : "text-blue-200"}`}>
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/enroll" className="inline-block bg-jblue text-white font-bold text-sm px-5 py-2.5 rounded-lg">
              Enroll Now
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}
