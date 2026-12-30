"use client"

import { useRef } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { useLang } from "@/lib/lang-context"

const t = {
  he: {
    tag: "המלצות",
    title: "מה אומרים עליי",
    testimonials: [
      { name: "מאיה משה", role: "אורחת בריטמו", text: "תודה רבה לפאנל הנשים ולחיבורים המרגשים הרגשתי שהגעתי למרחב חם ומחבק ❤️ תודה רבה לרוני המקסימה על ההנחיה המקצועית על החיבוק על הבמה לדבר ולהביא את המסרים והשיטה של לפרונט. תודה רבה לרונה על קבלת הפנים והצילומים ותודה לחברות המדהימות שהכרתי היום. יום מקסים ושנמשיך לעשות הרבה דברים טובים בריטמו שלנו", initials: "מ" },
      { name: "ורד כהן ברזילי", role: "אורחת בריטמו", text: "תודה על האירוח, היה לי בוקר בהחלט מיוחד ונעים. תודה לרוני המצוינת ששאלה את השאלות הכי מדויקות", initials: "ו" },
      { name: "יניב", role: "אורח בריטמו", text: "למרות שאני בדרך כלל נמנע מראיונות ומשעות בוקר מוקדמות, הבוקר הזה באולפן היה קסום במיוחד. האולפן הקטן התמלא בעוצמות של השראה ושליחות שגרמו לי להודות על שלא הצלחתי להתחמק מהמפגש... שכן מדובר בהזדמנות נדירה. תודה ענקית לרוני על ההזמנה.", initials: "י" },
      { name: "איריס גרנות", role: "אורחת בריטמו", text: "תודה רבה רוני מקסימה ואהובה, על תוכנית שהועברה ברגישות ובהקשבה לכולם.", initials: "א" },
      { name: "מיטל אזרי", role: "אורחת בריטמו", text: "תודה על האירוח החם המרחיב והפותח אפשרויות חדשות. רוני את אור וחוכמה גבוהה, יצירתית בצורה פנומנלית! תמשיכי להיות בנוכחות הקוסמית שלך ושתבורכי חזרה בשפע ואושר גדול.", initials: "מ" },
      { name: "תפארת קורנפלד", role: "אורחת בריטמו", text: "הייתה חוויה שהותירה אותי עם חיוך ענק שעדיין מרוח על הפנים. רוני מהממת - את אור, לב, השראה ותודה על הזכות לבלות את הבוקר במחיצתך.", initials: "ת" },
    ],
  },
  en: {
    tag: "Testimonials",
    title: "What People Say About Me",
    testimonials: [
      { name: "Maya Moshe", role: "Ritmo Guest", text: "Thank you so much to the women's panel and the touching connections. I felt like I arrived in a warm and embracing space ❤️ Thank you so much to the lovely Roni for the professional guidance, the embrace on stage, and bringing the 'LeFront' method forward. Thank you Rona for the warm welcome and photography, and to the amazing friends I met today. Have a wonderful day, and may we continue doing great things in our Ritmo!", initials: "M" },
      { name: "Vered Cohen Barzilai", role: "Ritmo Guest", text: "Thank you for the hospitality, it was a truly special and pleasant morning. Thank you to the excellent Roni who asked the most precise questions.", initials: "V" },
      { name: "Yaniv", role: "Ritmo Guest", text: "Although I usually avoid interviews and early morning hours, this morning in the studio was particularly magical. The small studio filled with powers of inspiration and mission that made me grateful I couldn't escape this meeting... as it is a rare opportunity. Huge thanks to Roni for the invitation.", initials: "Y" },
      { name: "Iris Granot", role: "Ritmo Guest", text: "Thank you very much lovely and beloved Roni, for a program delivered with sensitivity and attentiveness to everyone.", initials: "I" },
      { name: "Meital Azari", role: "Ritmo Guest", text: "Thank you for the warm, expanding hospitality that opens new possibilities. Roni, you are light and high wisdom, phenomenally creative! Continue to be in your cosmic presence and may you be blessed back with abundance and great happiness.", initials: "M" },
      { name: "Tiferet Kornfeld", role: "Ritmo Guest", text: "It was an experience that left me with a huge smile still smeared across my face. Stunning Roni, you are light, heart, inspiration, and thank you for the privilege of spending the morning in your presence.", initials: "T" },
    ],
  },
}

const videoFrame = { aspectRatio: "9/16", boxShadow: "0 4px 24px rgba(27,77,62,0.1)", border: "1px solid rgba(212,82,26,0.15)", backgroundColor: "#132E25" }

export function Testimonials() {
  const { lang } = useLang()
  const d = t[lang]
  const isHe = lang === "he"
  const rail = useRef<HTMLUListElement>(null)

  // step: 1 = next quote, -1 = previous. Hebrew scrolls to the left.
  const move = (step: 1 | -1) => {
    const el = rail.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return
    el.scrollBy({ left: step * (isHe ? -1 : 1) * (card.offsetWidth + 16), behavior: "smooth" })
  }
  const arrow = "flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300 hover:bg-[#1B4D3E] hover:text-[#F5F0E8]"

  return (
    <section id="testimonials" className="relative overflow-hidden py-12 md:py-20" style={{ backgroundColor: "#F5F0E8" }}>
      <div className="relative mx-auto max-w-7xl px-5 md:px-16">
        <Reveal className="mb-8 flex items-end justify-between gap-6 md:mb-10">
          <div>
            <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] md:text-sm" style={{ color: "#BF4417" }}>
              <span className="h-px w-6" style={{ backgroundColor: "#C2461A" }} />
              {d.tag}
            </span>
            <h2 className="mt-3 font-heading text-2xl font-bold leading-tight tracking-[-0.03em] md:text-4xl" style={{ color: "#1B4D3E" }}>{d.title}</h2>
          </div>
          <div className="flex shrink-0 gap-2" style={{ color: "#1B4D3E" }}>
            <button type="button" onClick={() => move(-1)} aria-label={isHe ? "להמלצה הקודמת" : "Previous testimonial"} className={arrow} style={{ border: "1px solid #1B4D3E" }}>
              {isHe ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
            </button>
            <button type="button" onClick={() => move(1)} aria-label={isHe ? "להמלצה הבאה" : "Next testimonial"} className={arrow} style={{ border: "1px solid #1B4D3E" }}>
              {isHe ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
            </button>
          </div>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-8">
          <Reveal className="min-w-0">
            <ul
              ref={rail}
              tabIndex={0}
              aria-label={d.title}
              className="-mx-5 flex h-full snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 [scrollbar-width:none] md:mx-0 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden"
            >
              {d.testimonials.map((item) => (
                <li key={item.name} className="w-[82%] shrink-0 snap-start sm:w-[20rem]">
                  <blockquote className="flex h-full flex-col rounded-2xl p-6" style={{ backgroundColor: "#FFFFFF", border: "1px solid #E8E2D6" }}>
                    <span aria-hidden="true" className="h-8 select-none font-heading text-6xl font-black leading-none" style={{ color: "#F59E6B" }}>&ldquo;</span>
                    <p className={`mt-2 flex-1 text-sm leading-relaxed ${isHe ? "md:text-base" : ""}`} style={{ color: "#4A4035" }}>{item.text}</p>
                    <footer className="mt-5 flex items-center gap-3">
                      <span aria-hidden="true" className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold" style={{ backgroundColor: "#1B4D3E", color: "#F5F0E8" }}>{item.initials}</span>
                      <span className="flex flex-col">
                        <span className="font-heading text-sm font-bold" style={{ color: "#1B4D3E" }}>{item.name}</span>
                        <span className="mt-0.5 text-xs" style={{ color: "#6B6355" }}>{item.role}</span>
                      </span>
                    </footer>
                  </blockquote>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={120}>
            <div className="mx-auto grid max-w-[26rem] grid-cols-2 gap-4">
              <iframe
                src="https://www.youtube.com/embed/979I99GGg0Q"
                title={isHe ? "סרטון המלצה" : "Testimonial video"}
                loading="lazy"
                className="block w-full overflow-hidden rounded-2xl"
                style={videoFrame}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <video className="block w-full rounded-2xl object-cover" controls playsInline preload="metadata" style={videoFrame}>
                <source src="/media/testimonial-2.mp4" type="video/mp4" />
              </video>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
