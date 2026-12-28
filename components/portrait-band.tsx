"use client"

import { Reveal } from "@/components/reveal"
import { PhotoCredit } from "@/components/photo-credit"
import { useLang } from "@/lib/lang-context"

const photos = [
  { src: "/media/studio/burgundy-bw.jpg", className: "col-span-2 md:col-span-1" },
  { src: "/media/studio/white-blazer-bw.jpg", className: "" },
  { src: "/media/studio/white-shirt-bw.jpg", className: "" },
]

const data = {
  he: { quote: "כי בעיניי, השאלה אינה רק מה נאמר על הבמה, אלא מה אנשים לוקחים איתם כשהם יורדים ממנה.", name: "רוני לוגסי כהן" },
  en: { quote: "For me, the question isn't only what is said on stage, but what people take with them when they walk off it.", name: "Roni Lugasi Cohen" },
}

/* Black and white studio portraits, edge to edge, with Roni's own closing line from the About text */
export function PortraitBand() {
  const { lang } = useLang()
  const d = data[lang]

  return (
    <section aria-label={d.name} className="relative" style={{ backgroundColor: "#132E25" }}>
      <div className="grid grid-cols-2 gap-1 md:grid-cols-3">
        {photos.map((p) => (
          <div key={p.src} className={`overflow-hidden ${p.className}`} style={{ aspectRatio: "4/5" }}>
            <img src={p.src} alt={d.name} loading="lazy" className="h-full w-full object-cover object-top transition-transform duration-1000 hover:scale-[1.03]" />
          </div>
        ))}
      </div>
      <div className="px-5 pt-3 md:px-8">
        <PhotoCredit />
      </div>
      <Reveal className="mx-auto max-w-5xl px-5 pb-16 pt-10 text-center md:px-16 md:pb-28 md:pt-16">
        <blockquote>
          <p className="font-heading text-2xl font-bold leading-snug tracking-[-0.02em] text-balance md:text-4xl lg:text-5xl" style={{ color: "#F5F0E8" }}>{d.quote}</p>
          <footer className="mt-6 text-sm font-semibold md:text-base" style={{ color: "#F59E6B" }}>{d.name}</footer>
        </blockquote>
      </Reveal>
    </section>
  )
}
