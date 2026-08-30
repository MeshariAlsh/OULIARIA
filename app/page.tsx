"use client";

import { useEffect, useState } from "react";
import ContactFooter from "@/components/ContactFooter";
import Navbar from "@/components/Navbar";
import ScrollVideo from "@/components/ScrollVideo";

export type Locale = "en" | "ar";

const copy = {
  en: {
    essence: {
      eyebrow: "Essence",
      title: (
        <>
          The art of
          <br />
          presence.
        </>
      ),
      body: "Oud · Parfum · Bakhoor",
    },
    origin: {
      eyebrow: "Origin",
      title: (
        <>
          Before fragrance,
          <br />
          there is wood.
        </>
      ),
      body: "Resin, grain and time — the material before the memory.",
    },
    ritual: {
      eyebrow: "Ritual",
      title: (
        <>
          Some fragrances are worn.
          <br />
          Others inhabit a room.
        </>
      ),
      body: "Heat releases what the wood has held in silence.",
    },
    scrollCue: "Scroll to discover",
  },
  ar: {
    essence: {
      eyebrow: "الجوهر",
      title: <>فن الحضور</>,
      body: "عود · عطر · بخور",
    },
    origin: {
      eyebrow: "الأصل",
      title: (
        <>
          قبل العطر،
          <br />
          هناك العود.
        </>
      ),
      body: "راتنج، نسيج، وزمن — المادة قبل أن تصبح ذاكرة.",
    },
    ritual: {
      eyebrow: "الطقس",
      title: (
        <>
          بعض العطور تُرتدى.
          <br />
          وأخرى تسكن المكان.
        </>
      ),
      body: "تكشف الحرارة ما احتفظ به العود في صمت.",
    },
    scrollCue: "مرّر للاكتشاف",
  },
} as const;

export default function Home() {
  const [locale, setLocale] = useState<Locale>("en");
  const t = copy[locale];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  return (
    <main className={locale === "ar" ? "site site--ar" : "site site--en"}>
      <Navbar locale={locale} onLocaleChange={setLocale} />

      <ScrollVideo
        id="essence"
        index="01"
        eyebrow={t.essence.eyebrow}
        hero
        videoSrc="/videos/perfume.mp4"
        posterSrc="/posters/perfume.jpg"
        objectPosition="54% center"
        title={t.essence.title}
        body={t.essence.body}
        scrollCue={t.scrollCue}
        locale={locale}
      />

      <ScrollVideo
        id="origin"
        index="02"
        eyebrow={t.origin.eyebrow}
        videoSrc="/videos/box.mp4"
        posterSrc="/posters/box.jpg"
        objectPosition="center 58%"
        title={t.origin.title}
        body={t.origin.body}
        scrollCue={t.scrollCue}
        locale={locale}
      />

      <ScrollVideo
        id="ritual"
        index="03"
        eyebrow={t.ritual.eyebrow}
        align="right"
        videoSrc="/videos/burner.mp4"
        posterSrc="/posters/burner.jpg"
        objectPosition="center 60%"
        title={t.ritual.title}
        body={t.ritual.body}
        scrollCue={t.scrollCue}
        locale={locale}
      />

      <ContactFooter locale={locale} />
    </main>
  );
}
