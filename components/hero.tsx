"use client"

import { useLang } from "@/lib/lang-context"
import { openChatBot } from "@/lib/chat-bot-events"
import { PhotoCredit } from "@/components/photo-credit"

const t = {
  he: {
    name: "רוני לוגסי כהן",
    subtitle: "אשת תקשורת | מנחת כנסים | מרצה ומראיינת",
    h1a: ["לחבר בין", "עולמות"],
    h1b: "וליצור נקודות מפנה",
    p1: "הנחיית כנסים, פאנלים, הרצאות, ראיונות ואירועי תוכן המחברים בין אנשים, רעיונות והשפעה.",
    p2: "יותר מ־25 שנות ניסיון על הבמה, בעולמות הניהול והתקשורת, בשילוב הבנה עסקית, רגישות אנושית ויכולת להפוך תוכן לחוויה משמעותית.",
    cta: "בואו נדבר על האירוע הבא שלכם",
    secondary: "הכירו אותי על הבמה",
  },
  en: {
    name: "Roni Lugasi Cohen",
    subtitle: "Media Personality | Conference Moderator | Speaker & Interviewer",
    h1a: ["Connecting", "worlds"],
    h1b: "and creating turning points",
    p1: "Hosting conferences, panels, talks, interviews and content events that bring people, ideas and impact together.",
    p2: "More than 25 years on stage and in management and media, combining business insight, a feel for people and the ability to turn content into an experience.",
    cta: "Let's talk about your next event",
    secondary: "See me on stage",
  },
}

/* The page opens on a dark stage: a spotlight finds Roni, who stands between the two halves of
   "connecting | worlds" (tucked behind her), while the second line lands in front of her.
   On phones the whole headline sits in front, so it stays readable. */
export function Hero() {
  const { lang } = useLang()
  const tx = t[lang]
  const isHe = lang === "he"

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden lg:h-[100svh] lg:min-h-[620px]"
      style={{ backgroundColor: "#0F2C23", ["--word" as string]: isHe ? "4.05" : "5.35" }}
    >
      {/* Stage light */}
      <div aria-hidden="true" className="absolute inset-0 z-0" style={{ background: "radial-gradient(ellipse 60% 62% at 50% 36%, #2F6B58 0%, #1B4D3E 45%, rgba(15,44,35,0) 100%)", animation: "stage-glow 1.6s ease 0.35s both" }} />
      <div aria-hidden="true" className="stage-beam absolute inset-x-0 top-0 z-0 h-[92svh]" />

      {/* Roni */}
      <img
        src="/media/studio/hero-cutout.webp"
        alt={tx.name}
        width={832}
        height={1248}
        fetchPriority="high"
        className="absolute left-1/2 top-[9svh] z-20 h-[86svh] w-auto max-w-none -translate-x-[54%] lg:top-[7svh] lg:h-[108svh]"
        style={{ animation: "stage-figure 1.5s ease 0.3s both" }}
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-[34svh] z-20 h-[32svh] lg:top-[52svh] lg:h-[24svh]" style={{ background: "linear-gradient(to bottom, rgba(15,44,35,0), rgba(15,44,35,0.94))" }} />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 top-[66svh] z-20 lg:top-[76svh]" style={{ background: "linear-gradient(to bottom, rgba(15,44,35,0.94), #0F2C23 22%)" }} />

      <div className="relative z-30 px-5 pb-14 pt-[50svh] text-center lg:static lg:z-auto lg:p-0">
        <div className={`lg:absolute lg:top-[20svh] lg:z-30 lg:start-[max(4vw,calc((100vw-84rem)/2))] ${isHe ? "lg:text-right" : "lg:text-left"}`} style={{ animation: "fade-up 0.8s ease 1.5s both" }}>
          <p className="font-heading text-xl font-bold md:text-2xl" style={{ color: "#F5F0E8" }}>{tx.name}</p>
          <p className="mt-1 text-sm font-medium md:text-base lg:max-w-[15rem]" style={{ color: "rgba(245,240,232,0.85)" }}>{tx.subtitle}</p>
        </div>

        <h1 className="mt-5 font-heading text-[clamp(2.5rem,12.4vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] lg:mt-0" style={{ color: "#F5F0E8" }}>
          <span className="stage-word stage-word-a">{tx.h1a[0]}</span>{" "}
          <span className="stage-word stage-word-b">{tx.h1a[1]}</span>
          <span className="block text-balance lg:absolute lg:inset-x-0 lg:top-[60svh] lg:z-30 lg:text-[min(7vw,12.5svh)]" style={{ color: "#F59E6B", animation: "stage-rise 0.9s cubic-bezier(0.16,1,0.3,1) 1.25s both" }}>{tx.h1b}</span>
        </h1>

        <div className="lg:absolute lg:inset-x-0 lg:bottom-[4svh] lg:z-30 lg:mx-auto lg:grid lg:max-w-[88rem] lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-10 lg:px-[4vw]" style={{ animation: "fade-up 0.9s ease 1.6s both" }}>
          <p className={`mt-5 text-base font-medium leading-relaxed lg:mt-0 ${isHe ? "lg:text-right" : "lg:text-left"}`} style={{ color: "#F5F0E8" }}>{tx.p1}</p>
          <p className={`mt-3 text-sm leading-relaxed lg:order-3 lg:mt-0 ${isHe ? "lg:text-right" : "lg:text-left"}`} style={{ color: "rgba(245,240,232,0.82)" }}>{tx.p2}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3 lg:order-2 lg:mt-0 lg:flex-col lg:items-stretch lg:text-center">
            <a href="#contact" onClick={openChatBot} className="inline-flex items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold transition-transform duration-300 hover:scale-105 md:text-base" style={{ backgroundColor: "#C2461A", color: "#FFFFFF" }}>
              {tx.cta}
              <span aria-hidden="true">{isHe ? "←" : "→"}</span>
            </a>
            <a href="#gallery" className="inline-flex items-center justify-center rounded-full px-7 py-3 text-sm font-medium transition-colors duration-300 hover:bg-white/10" style={{ border: "1px solid rgba(245,240,232,0.45)", color: "#F5F0E8" }}>
              {tx.secondary}
            </a>
          </div>
        </div>
      </div>
      <PhotoCredit className="absolute top-[19svh] ltr:right-3 rtl:left-3 z-30 [writing-mode:vertical-rl] lg:top-[24svh]" />
    </section>
  )
}
