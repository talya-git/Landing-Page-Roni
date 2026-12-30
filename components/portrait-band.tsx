"use client"

import { useEffect, useRef } from "react"
import { PhotoCredit } from "@/components/photo-credit"
import { useLang } from "@/lib/lang-context"

const data = {
  he: { quote: "כי בעיניי, השאלה אינה רק מה נאמר על הבמה, אלא מה אנשים לוקחים איתם כשהם יורדים ממנה.", name: "רוני לוגסי כהן" },
  en: { quote: "For me, the question isn't only what is said on stage, but what people take with them when they walk off it.", name: "Roni Lugasi Cohen" },
}

/* Roni's own closing line, held on a full screen: the words light up one by one as you scroll,
   and the two portraits brighten with them. Without JS or with reduced motion everything is simply lit. */
export function PortraitBand() {
  const { lang } = useLang()
  const d = data[lang]
  const words = d.quote.split(" ")
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const spans = [...el.querySelectorAll<HTMLElement>("[data-word]")]
    let raf = 0
    const paint = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      if (r.bottom < -vh || r.top > vh * 2) return
      // starts as the screen settles, done a little before it lets go
      const p = Math.min(1, Math.max(0, (vh * 0.35 - r.top) / (r.height - vh * 0.8)))
      el.style.setProperty("--lit", String(p))
      spans.forEach((s, i) => { s.style.opacity = String(Math.min(1, Math.max(0.2, 0.2 + (p * (spans.length + 1) - i) * 0.8))) })
    }
    const onScroll = () => { raf ||= requestAnimationFrame(paint) }
    paint()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [lang])

  const photo = "h-full w-full object-cover object-top"
  const light = { filter: "brightness(calc(0.35 + 0.65 * var(--lit, 1)))" }

  return (
    <section ref={root} aria-label={d.name} className="relative h-[165svh] motion-reduce:h-auto" style={{ backgroundColor: "#0F2C23" }}>
      <div className="sticky top-0 grid h-[100svh] grid-cols-2 grid-rows-[38svh_1fr] overflow-hidden motion-reduce:static lg:grid-cols-[1fr_1.5fr_1fr] lg:grid-rows-1">
        <div className="overflow-hidden" style={light}>
          <img src="/media/studio/band-white-blazer.jpg" alt={d.name} loading="lazy" className={photo} />
        </div>
        <div className="order-last col-span-2 flex flex-col items-center justify-center px-5 pb-16 text-center lg:order-none lg:col-span-1 lg:px-12 lg:pb-0">
          <blockquote>
            <p className="font-heading text-[clamp(1.75rem,7.6vw,2.75rem)] font-extrabold leading-[1.18] tracking-[-0.025em] text-balance lg:text-[clamp(2.25rem,3.7vw,4rem)]" style={{ color: "#F5F0E8" }}>
              {words.map((w, i) => (
                <span key={`${lang}-${i}`} data-word>{w}{i < words.length - 1 ? " " : ""}</span>
              ))}
            </p>
            <footer className="mt-7 text-base font-semibold" style={{ color: "#F59E6B" }}>{d.name}</footer>
          </blockquote>
          <PhotoCredit className="mt-6" />
        </div>
        <div className="overflow-hidden" style={light}>
          <img src="/media/studio/band-white-shirt-bw.jpg" alt="" loading="lazy" className={photo} />
        </div>
      </div>
    </section>
  )
}
