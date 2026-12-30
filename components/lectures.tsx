"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronDown, MessageCircle, Users } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { PhotoCreditOverlay } from "@/components/photo-credit"
import { useLang } from "@/lib/lang-context"
import { openChatBot } from "@/lib/chat-bot-events"

// Studio shoot portraits (photographer: Tal Avudi).
// Direct links for campaigns: /#lecture-tabu and /#lecture-twist
const IMAGES = {
  tabu: "/media/studio/lecture-black-suit.jpg", // business portrait
  twist: "/media/studio/lecture-lace-blazer.jpg", // artistic portrait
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
        listTitle: "במהלך ההרצאה:",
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
        listTitle: "במהלך ההרצאה:",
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
        listTitle: "In this talk:",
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
        listTitle: "In this talk:",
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

  // Campaign links (/#lecture-tabu, /#lecture-twist) land on a talk with its details already open
  useEffect(() => {
    const openLinked = () => {
      const id = window.location.hash.slice(1)
      if (!id.startsWith("lecture-")) return
      const details = document.getElementById(id)?.querySelector("details")
      if (details) details.open = true
    }
    openLinked()
    window.addEventListener("hashchange", openLinked)
    return () => window.removeEventListener("hashchange", openLinked)
  }, [])

  return (
    <section id="lectures" className="relative py-12 md:py-20" style={{ backgroundColor: "#F5F0E8" }}>
      <div className="mx-auto max-w-6xl px-5 md:px-12">
        <Reveal className="text-center">
          <div className="mb-4 flex items-center justify-center gap-4">
            <div className="h-px w-12" style={{ backgroundColor: "#C2461A" }} />
            <span className="text-xs font-semibold uppercase tracking-[0.4em]" style={{ color: "#BF4417" }}>{d.tag}</span>
            <div className="h-px w-12" style={{ backgroundColor: "#C2461A" }} />
          </div>
          <h2 className="font-heading text-2xl font-bold tracking-[-0.03em] md:text-4xl lg:text-5xl" style={{ color: "#1B4D3E" }}>{d.title}</h2>
        </Reveal>

        <div className="mt-8 grid items-start gap-6 md:mt-12 md:grid-cols-2 lg:gap-8">
          <LectureCard l={tabu} image={IMAGES.tabu} />
          <LectureCard l={twist} image={IMAGES.twist} />
        </div>
      </div>
    </section>
  )
}

/* Each talk has its own character: the business one is calm and green, the plot twist is hot and off-axis */
const LOOK = {
  "lecture-tabu": { bg: "#1B4D3E", text: "rgba(245,240,232,0.88)", accent: "#F59E6B", line: "rgba(245,240,232,0.2)", bar: "#C2461A", btn: "#C2461A", btnText: "#FFFFFF" },
  "lecture-twist": { bg: "#A83A12", text: "#FBEFE4", accent: "#FFD9BD", line: "rgba(255,255,255,0.3)", bar: "#FFD9BD", btn: "#F5F0E8", btnText: "#8A2D0C" },
}

/* The word that literally twists in the title */
function TwistTitle({ title }: { title: string }) {
  const m = title.match(/^(.*?)(הטוויסט|Twist)(.*)$/)
  if (!m) return <>{title}</>
  return <>{m[1]}<span className="twist-word">{m[2]}</span>{m[3]}</>
}

function BookButton({ l }: { l: Lecture }) {
  return (
    <button
      onClick={() => openChatBot(undefined, l.id)}
      className="inline-flex min-h-12 items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold transition-transform duration-300 hover:scale-105"
      style={{ backgroundColor: LOOK[l.id].btn, color: LOOK[l.id].btnText, boxShadow: "0 8px 24px rgba(0,0,0,0.2)" }}
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {l.cta}
    </button>
  )
}

/* One shared design for both talks: the essentials are always visible, the rest opens on demand */
function LectureCard({ l, image }: { l: Lecture; image: string }) {
  const { lang } = useLang()
  const [lead, ...rest] = l.intro
  const look = LOOK[l.id]
  const twist = l.id === "lecture-twist"
  const card = useRef<HTMLElement>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (!twist || !card.current) return
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.5 })
    io.observe(card.current)
    return () => io.disconnect()
  }, [twist])
  const closingLead = l.closing.slice(0, -1)
  const closingMain = l.closing[l.closing.length - 1]
  return (
    <article
      id={l.id}
      ref={card}
      className={`scroll-mt-24 overflow-clip rounded-3xl ${twist ? `twist-card ${seen ? "is-twisting" : ""}` : ""}`}
      style={{ backgroundColor: look.bg, color: "#F5F0E8" }}
    >
      <div className="relative aspect-[5/4] overflow-hidden" style={twist ? { clipPath: "polygon(0 0, 100% 0, 100% 86%, 0 100%)" } : undefined}>
        <img src={image} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-top" />
        <PhotoCreditOverlay />
      </div>

      <div className="p-6 lg:p-8">
        <span className="inline-block rounded-full px-3 py-1 text-xs font-semibold tracking-[0.15em]" style={{ border: "1px solid rgba(245,240,232,0.4)", color: "#F5F0E8" }}>
          {l.kind}
        </span>
        <h3 className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.03em] lg:text-4xl"><TwistTitle title={l.title} /></h3>
        <p className="mt-1.5 text-base font-semibold lg:text-lg" style={{ color: look.accent }}>{l.tagline}</p>
        <p className="mt-3 text-base leading-relaxed lg:min-h-[4.875rem]" style={{ color: look.text }}>{lead}</p>

        <div className="mt-5">
          <BookButton l={l} />
        </div>

        <details className="group mt-5" style={{ borderTop: `1px solid ${look.line}` }}>
          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 pt-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
            {lang === "he" ? "לפרטים על ההרצאה" : "More about this talk"}
            <ChevronDown className="h-5 w-5 shrink-0 transition-transform duration-300 group-open:rotate-180" style={{ color: look.accent }} aria-hidden="true" />
          </summary>

          <div className="mt-3 space-y-3 text-base leading-relaxed" style={{ color: look.text }}>
            {rest.map((p) => <p key={p}>{p}</p>)}
          </div>

          <p className="mt-6 text-base font-bold">{l.listTitle}</p>
          <ol className="mt-3 space-y-2">
            {l.points.map((p, i) => (
              <li key={p} className="flex items-start gap-3 text-base leading-snug" style={{ color: look.text }}>
                <span className="font-heading text-base font-black leading-6" style={{ color: look.accent }} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {p}
              </li>
            ))}
          </ol>

          <div className="mt-6 border-s-4 ps-4" style={{ borderColor: look.bar }}>
            {closingLead.map((p) => (
              <p key={p} className="mb-2 text-base leading-relaxed" style={{ color: look.text }}>{p}</p>
            ))}
            <p className="font-heading text-lg font-bold">{closingMain}</p>
          </div>

          <p className="mt-5 flex items-start gap-2 text-sm md:text-base" style={{ color: look.text }}>
            <Users className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
            <span><strong style={{ color: "#F5F0E8" }}>{l.audienceLabel}:</strong> {l.audience}</span>
          </p>
        </details>
      </div>
    </article>
  )
}
