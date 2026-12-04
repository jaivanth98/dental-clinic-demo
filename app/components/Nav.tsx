"use client";

import { useEffect, useState } from "react";
import business from "@/config/business";

const links = [
  { href: "#services", label: "Services" },
  { href: "#doctors", label: "Doctors" },
  { href: "#reviews", label: "Reviews" },
  { href: "#contact", label: "Visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors ${
        scrolled ? "border-b border-line" : "border-b border-transparent"
      }`}
      style={{ background: "rgba(239,243,241,0.82)", backdropFilter: "blur(12px)" }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2.5 min-w-0">
          <span className="w-9 h-9 rounded-xl bg-spruce flex items-center justify-center flex-shrink-0">
            <svg width="20" height="12" viewBox="0 0 26 14" fill="none" aria-hidden="true">
              <path d="M2 2 C 3 13, 23 13, 24 2" stroke="var(--color-mint)" strokeWidth={2.4} strokeLinecap="round" />
            </svg>
          </span>
          <span className="font-display text-lg sm:text-xl text-spruce truncate">{business.businessName}</span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] px-3.5 py-2 rounded-full text-muted hover:text-spruce transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 flex-shrink-0 pl-3">
          <a href={business.phoneHref} className="hidden sm:block text-[15px] font-medium text-spruce hover:text-mint-ink transition-colors">
            {business.phoneDisplay}
          </a>
          <a
            href="#book"
            className="inline-flex items-center text-[15px] font-semibold text-porcelain bg-spruce px-5 py-2.5 rounded-full transition-all hover:-translate-y-0.5 hover:bg-spruce-700"
          >
            Book now
          </a>
        </div>
      </div>
    </header>
  );
}
