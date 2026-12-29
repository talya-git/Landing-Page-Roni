"use client"

import { useLang } from "@/lib/lang-context"
import { openChatBot } from "@/lib/chat-bot-events"
import { PhotoCreditOverlay } from "@/components/photo-credit"

const t = {
  he: {
    name: "רוני לוגסי כהן",
    subtitle: "אשת תקשורת | מנחת כנסים | מרצה ומראיינת",
    h1a: "לחבר בין עולמות",
    h1b: "וליצור נקודות מפנה",
    p1: "הנחיית כנסים, פאנלים, הרצאות, ראיונות ואירועי תוכן המחברים בין אנשים, רעיונות והשפעה.",
    p2: "יותר מ־25 שנות ניסיון על הבמה, בעולמות הניהול והתקשורת, בשילוב הבנה עסקית, רגישות אנושית ויכולת להפוך תוכן לחוויה משמעותית.",
    cta: "בואו נדבר על האירוע הבא שלכם",
    secondary: "הכירו אותי על הבמה",
  },
  en: {
    name: "Roni Lugasi Cohen",
    subtitle: "Media Personality | Conference Moderator | Speaker & Interviewer",
    h1a: "Connecting worlds",
    h1b: "and creating turning points",
    p1: "Hosting conferences, panels, talks, interviews and content events that bring people, ideas and impact together.",
    p2: "More than 25 years on stage and in management and media, combining business insight, a feel for people and the ability to turn content into an experience.",
    cta: "Let's talk about your next event",
    secondary: "See me on stage",
  },
}

export function Hero() {
  const { lang } = useLang()
  const tx = t[lang]
  const isHe = lang === "he"

  return (
    <section id="top" className="relative overflow-hidden lg:grid lg:min-h-[100svh] lg:grid-cols-[1.1fr_0.9fr]" style={{ backgroundColor: "#1B4D3E" }}>
      {/* Studio portrait: fills the whole side of the screen on desktop, opens the page on mobile */}
      <div className="relative h-[62svh] min-h-[400px] lg:order-2 lg:h-auto" style={{ animation: "fade-up 0.8s ease both" }}>
        <img src="/media/studio/hero-white-suit.jpg" alt={tx.name} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-top" />
        {/* The studio backdrop is graded to the section green, so the photo melts into the text side */}
        <div className="absolute inset-y-0 start-0 hidden w-1/3 lg:block" style={{ background: `linear-gradient(to ${isHe ? "left" : "right"}, #1B4D3E, rgba(27,77,62,0))` }} aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 h-24 lg:hidden" style={{ background: "linear-gradient(to top, #1B4D3E, rgba(27,77,62,0))" }} aria-hidden="true" />
        <PhotoCreditOverlay shade={false} />
      </div>

      <div className={`relative z-10 flex flex-col items-center justify-center px-5 pb-16 pt-9 text-center md:px-16 lg:order-1 lg:items-start lg:pb-16 lg:pt-28 lg:ps-[max(4rem,calc((100vw-80rem)/2+2rem))] lg:pe-14 ${isHe ? "lg:text-right" : "lg:text-left"}`}>
        <p className="font-heading text-xl font-bold md:text-2xl" style={{ color: "#F5F0E8", animation: "fade-up 0.7s ease 0.05s both" }}>{tx.name}</p>
        <p className="mt-1.5 text-sm font-medium md:text-base" style={{ color: "rgba(245,240,232,0.85)", animation: "fade-up 0.7s ease 0.1s both" }}>{tx.subtitle}</p>

        <h1 className="mt-6 font-heading text-[2.5rem] font-extrabold leading-[1.04] tracking-[-0.03em] text-balance md:text-6xl xl:text-7xl" style={{ animation: "fade-up 0.9s ease 0.15s both" }}>
          <span className="block" style={{ color: "#F5F0E8" }}>{tx.h1a}</span>
          <span className="block" style={{ color: "#F59E6B" }}>{tx.h1b}</span>
        </h1>

        <p className="mt-6 max-w-xl text-base font-medium leading-relaxed md:text-xl" style={{ color: "#F5F0E8", animation: "fade-up 0.9s ease 0.3s both" }}>{tx.p1}</p>
        <p className="mt-3 max-w-xl text-sm leading-relaxed md:text-base" style={{ color: "rgba(245,240,232,0.8)", animation: "fade-up 0.9s ease 0.4s both" }}>{tx.p2}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start" style={{ animation: "fade-up 0.9s ease 0.45s both" }}>
          <a href="#contact" onClick={openChatBot} className="group inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform duration-300 hover:scale-105 md:px-8 md:py-4 md:text-base" style={{ backgroundColor: "#C2461A", color: "#FFFFFF" }}>
            {tx.cta}
            <span aria-hidden="true">{isHe ? "←" : "→"}</span>
          </a>
          <a href="#gallery" className="inline-flex items-center rounded-full px-6 py-3 text-sm font-medium transition-colors duration-300 hover:bg-white/10 md:px-8 md:py-4 md:text-base" style={{ border: "1px solid rgba(245,240,232,0.45)", color: "#F5F0E8" }}>
            {tx.secondary}
          </a>
        </div>
      </div>
    </section>
  )
}
