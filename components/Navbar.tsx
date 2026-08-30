"use client";

import { useEffect, useState } from "react";
const links = {
  en: [
    ["Essence", "#essence"],
    ["Origin", "#origin"],
    ["Ritual", "#ritual"],
    ["Contact", "#contact"],
  ],
  ar: [
    ["الجوهر", "#essence"],
    ["الأصل", "#origin"],
    ["الطقس", "#ritual"],
    ["تواصل", "#contact"],
  ],
} as const;

type Locale = "en" | "ar";

type NavbarProps = {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
};

export default function Navbar({ locale, onLocaleChange }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isArabic = locale === "ar";

  return (
    <header className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <a className="wordmark" href="#essence" aria-label="OULIARIA home">
        <span className="wordmark__latin">OULIARIA</span>
        <span className="wordmark__arabic" lang="ar">أولياريا</span>
      </a>

      <div className="nav__right">
        <nav className="nav__links" aria-label={isArabic ? "التنقل الرئيسي" : "Primary navigation"}>
          {links[locale].map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>

        <button
          className="language-toggle"
          type="button"
          onClick={() => onLocaleChange(isArabic ? "en" : "ar")}
          aria-label={isArabic ? "Switch to English" : "التبديل إلى العربية"}
        >
          {isArabic ? "EN" : "العربية"}
        </button>
      </div>
    </header>
  );
}
