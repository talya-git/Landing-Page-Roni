"use client"

import { useEffect, useRef, useState } from "react"
import { Reveal } from "@/components/reveal"
import { useLang } from "@/lib/lang-context"

const statsData = {
  he: [
    { value: 25, suffix: "+", label: "שנות ניסיון מול קהל" },
    { value: 500, suffix: "+", label: "ראיונות" },
    { value: 100, suffix: "+", label: "כנסים ופאנלים" },
    { value: 7, suffix: "", label: "שנים של שידורי רדיו שבועיים" },
  ],
  en: [
    { value: 25, suffix: "+", label: "Years in front of audiences" },
    { value: 500, suffix: "+", label: "Interviews" },
    { value: 100, suffix: "+", label: "Conferences and panels" },
    { value: 7, suffix: "", label: "Years of weekly radio broadcasts" },
  ],
}

const headings = {
  he: { tag: "רוני במספרים", title: "ניסיון שמביא ערך לבמה" },
  en: { tag: "Roni by the Numbers", title: "Experience that adds value on stage" },
}

function useCountUp(target: number, run: boolean, duration = 1800) {
  // Start at the real number so the static HTML (Google, Facebook previews) shows it, not 0.
  // The count-up runs only in the browser, while the card is still hidden.
  const [value, setValue] = useState(target)
  useEffect(() => {
    if (!run) return
    setValue(0)
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(Math.round(eased * target))
      if (t < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, target, duration])
  return value
}

function StatCard({ value, suffix, label, run, delay }: { value: number; suffix: string; label: string; run: boolean; delay: number }) {
  const count = useCountUp(value, run)
  const display = value >= 1000 ? count.toLocaleString("he-IL") : count

  return (
    <div
      className="flex flex-col px-2 md:px-6 md:[&:not(:first-child)]:border-s md:[&:not(:first-child)]:border-[#D8D0C0]"
      style={{
        animation: run ? `count-in 0.6s ease ${delay}ms both` : undefined,
        opacity: run ? undefined : 0,
      }}
    >
      <p className="font-heading text-6xl font-extrabold leading-none tracking-[-0.04em] tabular-nums md:text-7xl lg:text-8xl" style={{ color: "#C2461A" }}>
        <bdi>{display}{suffix}</bdi>
      </p>
      <p className="mt-3 max-w-[12rem] text-sm font-medium leading-snug md:text-base" style={{ color: "#1B4D3E" }}>{label}</p>
    </div>
  )
}

export function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(false)
  const { lang } = useLang()
  const stats = statsData[lang]
  const h = headings[lang]

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setRun(true); observer.disconnect() } },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="numbers" className="relative py-14 md:py-20 lg:py-28 overflow-hidden" style={{ backgroundColor: "#F5F0E8" }}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="text-center mb-10 md:mb-14">
          <span className="inline-flex items-center justify-center gap-3 text-xs md:text-sm font-semibold uppercase tracking-[0.3em]" style={{ color: "#BF4417" }}>
            <span className="h-px w-6" style={{ backgroundColor: "#C2461A" }} />
            {h.tag}
            <span className="h-px w-6" style={{ backgroundColor: "#C2461A" }} />
          </span>
          <h2 className="mt-3 font-heading text-2xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-[-0.03em]" style={{ color: "#1B4D3E" }}>
            {h.title}
          </h2>
        </Reveal>

        <div ref={ref} className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard key={s.label} value={s.value} suffix={s.suffix} label={s.label} run={run} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  )
}
