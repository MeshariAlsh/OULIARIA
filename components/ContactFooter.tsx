"use client";

import { FormEvent, useState } from "react";
const copy = {
  en: {
    section: "04 / PRESENCE",
    location: "Riyadh · Saudi Arabia",
    kicker: "A final trace",
    title: (
      <>
        What remains
        <br />
        after the smoke.
      </>
    ),
    lede:
      "A fictional fragrance house created as a cinematic digital experience — oud, perfume and bakhoor interpreted through material, ritual and atmosphere.",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    message: "Message",
    messagePlaceholder: "Tell us what you have in mind",
    send: "Send enquiry",
    status: "Demo form captured locally — connect your preferred form service before launch.",
    oud: "Oud",
    parfum: "Parfum",
    bakhoor: "Bakhoor",
    concept: "Portfolio concept · 2026",
  },
  ar: {
    section: "04 / الحضور",
    location: "الرياض · المملكة العربية السعودية",
    kicker: "الأثر الأخير",
    title: (
      <>
        ما يبقى
        <br />
        بعد انقشاع الدخان.
      </>
    ),
    lede:
      "دار عطور افتراضية صُممت كتجربة رقمية سينمائية — العود والعطر والبخور من خلال المادة والطقس والأجواء.",
    name: "الاسم",
    namePlaceholder: "اسمك",
    email: "البريد الإلكتروني",
    message: "الرسالة",
    messagePlaceholder: "أخبرنا بما يدور في ذهنك",
    send: "إرسال الاستفسار",
    status: "هذا نموذج تجريبي محلي — يمكن ربط خدمة النماذج المفضلة لديك قبل الإطلاق.",
    oud: "عود",
    parfum: "عطر",
    bakhoor: "بخور",
    concept: "مشروع تجريبي للمحفظة · 2026",
  },
} as const;

type Locale = "en" | "ar";

type ContactFooterProps = {
  locale: Locale;
};

export default function ContactFooter({ locale }: ContactFooterProps) {
  const [submitted, setSubmitted] = useState(false);
  const t = copy[locale];

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <footer id="contact" className={`contact ${locale === "ar" ? "contact--ar" : ""}`}>
      <div className="contact__glow" aria-hidden="true" />
      <div className="contact__header">
        <span>{t.section}</span>
        <p>{t.location}</p>
      </div>

      <div className="contact__grid">
        <div className="contact__statement">
          <p className="kicker">{t.kicker}</p>
          <h2>{t.title}</h2>
          <p className="contact__lede">{t.lede}</p>
        </div>

        <form className="contact-form" onSubmit={onSubmit}>
          <label>
            <span>{t.name}</span>
            <input name="name" autoComplete="name" placeholder={t.namePlaceholder} required />
          </label>
          <label>
            <span>{t.email}</span>
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              required
            />
          </label>
          <label>
            <span>{t.message}</span>
            <textarea name="message" rows={3} placeholder={t.messagePlaceholder} required />
          </label>
          <button type="submit">
            <span>{t.send}</span>
            <span aria-hidden="true">↗</span>
          </button>
          {submitted ? (
            <p className="contact-form__status" role="status">
              {t.status}
            </p>
          ) : null}
        </form>
      </div>

      <div className="contact__footerline">
        <a href="#essence" className="footer-wordmark">
          <span>OULIARIA</span>
          <small lang="ar">أولياريا</small>
        </a>
        <div>
          <a href="#origin">{t.oud}</a>
          <a href="#essence">{t.parfum}</a>
          <a href="#ritual">{t.bakhoor}</a>
        </div>
        <span>{t.concept}</span>
      </div>
    </footer>
  );
}
