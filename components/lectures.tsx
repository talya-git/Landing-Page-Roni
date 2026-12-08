"use client"

import { MessageCircle, Users } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { useLang } from "@/lib/lang-context"
import { openChatBot } from "@/lib/chat-bot-events"

// Temporary photos until the new shoot arrives: replace the image paths below.
// Direct links for campaigns: /#lecture-tabu and /#lecture-twist
const IMAGES = {
  tabu: "/media/gallery/conf-10.jpg", // business portrait (new shoot)
  twist: "/media/gallery/tv-10.jpg", // artistic portrait (new shoot)
}

type Lecture = {
  id: "lecture-tabu" | "lecture-twist"
  kind: string
  title: string
  tagline: string
  intro: string[]
  listTitle: string
  points: string[]
  closing: string[]
  audienceLabel: string
  audience: string
  cta: string
}

const data: Record<"he" | "en", { tag: string; title: string; lectures: [Lecture, Lecture] }> = {
  he: {
    tag: "הרצאות",
    title: "שתי הרצאות, שתי חוויות",
    lectures: [
      {
        id: "lecture-tabu",
        kind: "הרצאה עסקית",
        title: "לא הכל בטאבו",
        tagline: "על הנכסים שאי אפשר לרשום, אבל אפשר להשביח.",
        intro: [
          "כשאנחנו מדברים על נכסים, אנחנו נוטים לחשוב על נדל״ן, השקעות וכסף. אבל מה לגבי הנכסים שאינם רשומים בשום מקום, ובכל זאת משפיעים על ההצלחה שלנו?",
          "הידע, הניסיון, המוניטין, מערכות היחסים, היצירתיות והיכולת לזהות הזדמנויות הם נכסים שבכוחנו להשביח ולהפוך ליתרון משמעותי.",
          "בעידן שבו הבינה המלאכותית משנה את כללי המשחק, השאלה אינה רק אילו נכסים יש לנו, אלא כיצד אנחנו יודעים למנף אותם וליצור באמצעותם ערך חדש.",
          "הרצאה המחברת בין שלושה עולמות: אנשים, נכסים ובינה מלאכותית, ומציעה נקודת מבט חדשנית על יצירת ערך אישי, מקצועי ועסקי.",
        ],
        listTitle: "במהלך ההרצאה נעסוק ב:",
        points: [
          "זיהוי והשבחת הנכסים האישיים והמקצועיים שלנו.",
          "הפיכת מערכות יחסים, ידע ומוניטין ליתרון עסקי.",
          "זיהוי הזדמנויות בעולם משתנה.",
          "מינוף הבינה המלאכותית ליצירת ערך.",
          "חיזוק היתרון האנושי בעידן הטכנולוגי.",
        ],
        closing: ["לא כל נכס רשום בטאבו, ולא כל ערך אפשר למדוד בכסף."],
        audienceLabel: "קהל יעד",
        audience: "מנהלים, יזמים, בעלי עסקים, חברות, ארגונים, אנשי נדל״ן ופורומים עסקיים.",
        cta: "להזמנת ההרצאה",
      },
      {
        id: "lecture-twist",
        kind: "הרצאה חווייתית",
        title: "הטוויסט בעלילה שלי",
        tagline: "להמציא את עצמך מחדש, בלי להתחיל מחדש.",
        intro: [
          "מי אמר שאנחנו חייבים לבחור בין יציבות לתשוקה, בין היגיון לאינטואיציה, בין הצלחה מקצועית לחופש אישי?",
          "בעולם שמרגיל אותנו להגדיר את עצמנו באמצעות תפקידים, תארים ומסלולים קבועים מראש, אני מציעה תפיסת עולם אחרת: לא לבחור בין העולמות, אלא לייצר ערך חדש דווקא מהחיבור ביניהם.",
          "״הטוויסט בעלילה שלי״ היא הרצאה חווייתית המשלבת חשיבה עסקית, תהליכי שינוי, יצירתיות ואמנות, בפורמט בימתי ששובר את כללי ההרצאה המקובלים.",
          "הרצאה המאתגרת את ההגדרות שהתרגלנו לחיות לפיהן ואת הגבולות שאנחנו מציבים לעצמנו, ומציעה דרך אחרת לחשוב על הצלחה, התפתחות ומימוש הפוטנציאל שלנו.",
        ],
        listTitle: "במהלך ההרצאה נבחן כיצד אפשר:",
        points: [
          "להשתחרר מתבניות חשיבה שמגבילות אותנו.",
          "להפוך את ריבוי הכישורים והזהויות שלנו ליתרון.",
          "לזהות אפשרויות שאינן נמצאות במסלול המוכר.",
          "לפתח גמישות מחשבתית בעולם של שינויים.",
          "להפוך את המתח בין עולמות שונים למקור של יצירתיות וחדשנות.",
          "ליזום את נקודת המפנה הבאה במקום להמתין לה.",
        ],
        closing: [
          "זו אינה עוד הרצאה על שינוי. זו חוויה שמאתגרת את הדרך שבה אנחנו חושבים על שינוי.",
          "הטוויסט האמיתי מתחיל כשמפסיקים לבחור בין האפשרויות ומתחילים ליצור אפשרויות חדשות.",
        ],
        audienceLabel: "קהל יעד",
        audience: "חברות, ארגונים, מנהלים, צוותי הנהלה, יזמים, כנסים, קהילות ופורומים מקצועיים.",
        cta: "להזמנת ההרצאה",
      },
    ],
  },
  en: {
    tag: "Talks",
    title: "Two talks, two experiences",
    lectures: [
      {
        id: "lecture-tabu",
        kind: "Business talk",
        title: "Not Everything Is in the Land Registry",
        tagline: "On the assets you can't register, but can grow in value.",
        intro: [
          "When we talk about assets, we tend to think of real estate, investments and money. But what about the assets that aren't registered anywhere, yet still shape our success?",
          "Knowledge, experience, reputation, relationships, creativity and the ability to spot opportunities are all assets we can develop and turn into a real advantage.",
          "At a time when artificial intelligence is changing the rules of the game, the question isn't only which assets we have, but how we leverage them to create new value.",
          "A talk that brings three worlds together: people, assets and artificial intelligence, and offers a fresh perspective on creating personal, professional and business value.",
        ],
        listTitle: "In this talk we'll cover:",
        points: [
          "Identifying and growing our personal and professional assets.",
          "Turning relationships, knowledge and reputation into a business advantage.",
          "Spotting opportunities in a changing world.",
          "Leveraging artificial intelligence to create value.",
          "Strengthening the human advantage in a technological age.",
        ],
        closing: ["Not every asset is in the land registry, and not every value can be measured in money."],
        audienceLabel: "For",
        audience: "Managers, entrepreneurs, business owners, companies, organizations, real estate professionals and business forums.",
        cta: "Book this talk",
      },
      {
        id: "lecture-twist",
        kind: "Experiential talk",
        title: "My Plot Twist",
        tagline: "Reinventing yourself, without starting over.",
        intro: [
          "Who says we have to choose between stability and passion, logic and intuition, professional success and personal freedom?",
          "In a world that teaches us to define ourselves by roles, titles and fixed career paths, I offer a different view: not choosing between worlds, but creating new value from the connection between them.",
          "\"My Plot Twist\" is an experiential talk that combines business thinking, change processes, creativity and art, in a stage format that breaks the usual rules of a talk.",
          "It challenges the definitions we've grown used to living by and the limits we set for ourselves, and offers a different way to think about success, growth and realizing our potential.",
        ],
        listTitle: "In this talk we'll explore how to:",
        points: [
          "Break free of thinking patterns that hold us back.",
          "Turn our many skills and identities into an advantage.",
          "Spot possibilities outside the familiar path.",
          "Build mental flexibility in a changing world.",
          "Turn the tension between different worlds into a source of creativity and innovation.",
          "Initiate the next turning point instead of waiting for it.",
        ],
        closing: [
          "This isn't another talk about change. It's an experience that challenges the way we think about change.",
          "The real twist begins when we stop choosing between options and start creating new ones.",
        ],
        audienceLabel: "For",
        audience: "Companies, organizations, managers, executive teams, entrepreneurs, conferences, communities and professional forums.",
        cta: "Book this talk",
      },
    ],
  },
}

export function Lectures() {
  const { lang } = useLang()
  const d = data[lang]
  const [tabu, twist] = d.lectures

  return (
    <section id="lectures" className="relative py-14 md:py-24" style={{ backgroundColor: "#F5F0E8" }}>
      <div className="mx-auto max-w-6xl px-5 md:px-12">
        <Reveal className="text-center">
          <div className="mb-4 flex items-center justify-center gap-4">
            <div className="h-px w-12" style={{ backgroundColor: "#C2461A" }} />
            <span className="text-xs font-semibold uppercase tracking-[0.4em]" style={{ color: "#BF4417" }}>{d.tag}</span>
            <div className="h-px w-12" style={{ backgroundColor: "#C2461A" }} />
          </div>
          <h2 className="font-heading text-2xl font-bold tracking-[-0.03em] md:text-4xl lg:text-5xl" style={{ color: "#1B4D3E" }}>{d.title}</h2>
        </Reveal>

        <div className="mt-10 space-y-10 md:mt-14 md:space-y-14">
          <BusinessLecture l={tabu} image={IMAGES.tabu} />
          <ExperientialLecture l={twist} image={IMAGES.twist} />
        </div>
      </div>
    </section>
  )
}

function BookButton({ l }: { l: Lecture }) {
  return (
    <button
      onClick={() => openChatBot(undefined, l.id)}
      className="inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-transform duration-300 hover:scale-105"
      style={{ backgroundColor: "#C2461A", color: "#FFFFFF", boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {l.cta}
    </button>
  )
}

/* Business talk: dark green, structured, clean lines */
function BusinessLecture({ l, image }: { l: Lecture; image: string }) {
  return (
    <article
      id={l.id}
      className="scroll-mt-24 overflow-hidden rounded-3xl md:grid md:grid-cols-[2fr_3fr]"
      style={{ backgroundColor: "#1B4D3E", color: "#F5F0E8", boxShadow: "0 20px 60px rgba(27,77,62,0.25)" }}
    >
      <div className="relative h-80 md:h-full md:min-h-[520px]">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(27,77,62,0.85), transparent 55%)" }} aria-hidden="true" />
      </div>

      <div className="p-6 md:p-10 lg:p-12">
        <span className="inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-[0.15em]" style={{ border: "1px solid rgba(245,240,232,0.4)", color: "#F5F0E8" }}>
          {l.kind}
        </span>
        <h3 className="mt-4 font-heading text-3xl font-bold tracking-[-0.02em] md:text-4xl">{l.title}</h3>
        <p className="mt-2 text-lg font-semibold md:text-xl" style={{ color: "#F59E6B" }}>{l.tagline}</p>

        <div className="mt-5 space-y-3 text-base leading-relaxed" style={{ color: "rgba(245,240,232,0.85)" }}>
          {l.intro.map((p) => <p key={p}>{p}</p>)}
        </div>

        <p className="mt-6 text-base font-bold">{l.listTitle}</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {l.points.map((p) => (
            <li key={p} className="flex items-start gap-2 text-base leading-snug" style={{ color: "rgba(245,240,232,0.9)" }}>
              <span className="mt-2 h-2 w-2 shrink-0 rounded-sm" style={{ backgroundColor: "#F59E6B" }} aria-hidden="true" />
              {p}
            </li>
          ))}
        </ul>

        <p className="mt-6 border-s-4 ps-4 font-heading text-lg font-bold md:text-xl" style={{ borderColor: "#C2461A" }}>
          {l.closing[0]}
        </p>

        <p className="mt-5 flex items-start gap-2 text-sm md:text-base" style={{ color: "rgba(245,240,232,0.85)" }}>
          <Users className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
          <span><strong style={{ color: "#F5F0E8" }}>{l.audienceLabel}:</strong> {l.audience}</span>
        </p>

        <div className="mt-7">
          <BookButton l={l} />
        </div>
      </div>
    </article>
  )
}

/* Experiential talk: warm white, bold orange, more expressive layout */
function ExperientialLecture({ l, image }: { l: Lecture; image: string }) {
  return (
    <article
      id={l.id}
      className="relative scroll-mt-24 overflow-hidden rounded-3xl md:grid md:grid-cols-[3fr_2fr]"
      style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D6", boxShadow: "0 20px 60px rgba(194,70,26,0.12)" }}
    >
      <div className="relative h-80 md:order-2 md:h-full md:min-h-[520px]">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(194,70,26,0.3), transparent 60%)" }} aria-hidden="true" />
      </div>

      <div className="relative p-6 md:order-1 md:p-10 lg:p-12">
        <span className="inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-[0.15em] text-white" style={{ backgroundColor: "#C2461A" }}>
          {l.kind}
        </span>
        <h3 className="mt-4 font-heading text-3xl font-black tracking-[-0.02em] md:text-5xl" style={{ color: "#BF4417" }}>{l.title}</h3>
        <p className="mt-2 text-lg font-semibold md:text-xl" style={{ color: "#1B4D3E" }}>{l.tagline}</p>

        <p className="mt-5 font-heading text-xl font-bold leading-snug md:text-2xl" style={{ color: "#2A2620" }}>{l.intro[0]}</p>
        <div className="mt-4 space-y-3 text-base leading-relaxed" style={{ color: "#4A443A" }}>
          {l.intro.slice(1).map((p) => <p key={p}>{p}</p>)}
        </div>

        <p className="mt-6 text-base font-bold" style={{ color: "#1B4D3E" }}>{l.listTitle}</p>
        <ol className="mt-3 space-y-2">
          {l.points.map((p, i) => (
            <li key={p} className="flex items-start gap-3 text-base leading-snug" style={{ color: "#2A2620" }}>
              <span className="font-heading text-base font-black leading-6" style={{ color: "#BF4417" }} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              {p}
            </li>
          ))}
        </ol>

        <div className="mt-7 rounded-2xl p-5 md:p-6" style={{ backgroundColor: "#1B4D3E" }}>
          <p className="text-base leading-relaxed" style={{ color: "rgba(245,240,232,0.85)" }}>{l.closing[0]}</p>
          <p className="mt-2 font-heading text-lg font-bold md:text-xl" style={{ color: "#F59E6B" }}>{l.closing[1]}</p>
        </div>

        <p className="mt-5 flex items-start gap-2 text-sm md:text-base" style={{ color: "#4A443A" }}>
          <Users className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
          <span><strong style={{ color: "#1B4D3E" }}>{l.audienceLabel}:</strong> {l.audience}</span>
        </p>

        <div className="mt-7">
          <BookButton l={l} />
        </div>
      </div>
    </article>
  )
}
