"use client"

import { Reveal } from "@/components/reveal"
import { PhotoCreditOverlay } from "@/components/photo-credit"
import { useLang } from "@/lib/lang-context"

const data = {
  he: {
    tag: "למה דווקא רוני?",
    title: "מה הופך את הבמה שלי לאחרת?",
    name: "רוני לוגסי כהן",
    points: [
      { num: "01", title: "אני מבינה את מה שקורה גם מאחורי הקלעים", body: "כמנכ״לית וכאשת עסקים, אני מבינה את מטרות הארגון, את האתגרים שלו ואת המסרים שהוא מבקש להעביר. ההנחיה שלי מתחילה הרבה לפני העלייה לבמה." },
      { num: "02", title: "אני יודעת לשאול את השאלה הנכונה", body: "להקשיב באמת, לזהות את הרגע המדויק, להעמיק את השיחה וליצור מרחב המאפשר לאנשים להביא את עצמם במלואם." },
      { num: "03", title: "אני מחברת בין תוכן, אנשים ורגש", body: "השילוב בין ניסיון בימתי, חשיבה עסקית ועולם התקשורת מאפשר לי להוביל אירועים מקצועיים, אינטליגנטיים, דינמיים ואנושיים." },
      { num: "04", title: "כל במה מקבלת תשומת לב אישית", body: "מתחקיר מקדים והיכרות עם המשתתפים ועד להתאמת השפה, הקצב והמסרים לקהל ולמטרות האירוע." },
    ],
  },
  en: {
    tag: "Why Roni?",
    title: "What makes my stage different?",
    name: "Roni Lugasi Cohen",
    points: [
      { num: "01", title: "I understand what happens behind the scenes", body: "As a CEO and businesswoman, I understand an organization's goals, its challenges and the messages it wants to deliver. My moderating starts long before I step on stage." },
      { num: "02", title: "I know how to ask the right question", body: "Really listening, catching the right moment, taking the conversation deeper and making room for people to bring their whole selves." },
      { num: "03", title: "I connect content, people and emotion", body: "Stage experience, business thinking and a media background let me run events that are professional, smart, lively and human." },
      { num: "04", title: "Every stage gets personal attention", body: "From research and getting to know the participants in advance, to adapting the language, pace and messages to the audience and the event's goals." },
    ],
  },
}

export function WhyRoni() {
  const { lang } = useLang()
  const d = data[lang]

  return (
    <section id="why" className="relative py-14 md:py-24 lg:py-36" style={{ backgroundColor: "#1B4D3E" }}>
      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 md:px-16 lg:grid-cols-[5fr_7fr] lg:gap-20">
        <Reveal className="order-2 lg:order-1">
          <div className="relative overflow-hidden rounded-3xl lg:sticky lg:top-28" style={{ aspectRatio: "2/3" }}>
            <img src="/media/studio/why-navy-closeup.jpg" alt={d.name} loading="lazy" className="h-full w-full object-cover" />
            <PhotoCreditOverlay />
          </div>
        </Reveal>

        <div className="order-1 lg:order-2 lg:self-center">
          <Reveal>
            <div className="mb-4 flex items-center gap-4">
              <div className="h-px w-12" style={{ backgroundColor: "#C2461A" }} />
              <span className="text-xs font-semibold uppercase tracking-[0.4em]" style={{ color: "#F59E6B" }}>{d.tag}</span>
            </div>
            <h2 className="font-heading text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-balance md:text-5xl" style={{ color: "#F5F0E8" }}>{d.title}</h2>
          </Reveal>

          <div className="mt-8 md:mt-12">
            {d.points.map((p, i) => (
              <Reveal key={p.num} delay={i * 80}>
                <div className="grid grid-cols-[3.25rem_1fr] gap-4 py-6 md:grid-cols-[5rem_1fr] md:py-8" style={{ borderTop: "1px solid rgba(245,240,232,0.18)" }}>
                  <span aria-hidden="true" className="font-heading text-3xl font-extrabold leading-none md:text-5xl" style={{ color: "#F59E6B" }}>{p.num}</span>
                  <div>
                    <h3 className="font-heading text-lg font-bold leading-snug md:text-2xl" style={{ color: "#F5F0E8" }}>{p.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed md:text-base" style={{ color: "rgba(245,240,232,0.82)" }}>{p.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
