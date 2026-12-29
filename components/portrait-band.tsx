"use client"

import { Reveal } from "@/components/reveal"
import { PhotoCredit } from "@/components/photo-credit"
import { useLang } from "@/lib/lang-context"

const data = {
  he: { quote: "כי בעיניי, השאלה אינה רק מה נאמר על הבמה, אלא מה אנשים לוקחים איתם כשהם יורדים ממנה.", name: "רוני לוגסי כהן" },
  en: { quote: "For me, the question isn't only what is said on stage, but what people take with them when they walk off it.", name: "Roni Lugasi Cohen" },
}

const photo = "h-full w-full object-cover object-top transition-transform duration-1000 hover:scale-[1.03]"

/* Two studio portraits framing Roni's own closing line from the About text */
export function PortraitBand() {
  const { lang } = useLang()
  const d = data[lang]

  return (
    <section aria-label={d.name} className="relative grid grid-cols-2 lg:grid-cols-[1fr_1.15fr_1fr]" style={{ backgroundColor: "#132E25" }}>
      <div className="aspect-[2/3] overflow-hidden">
        <img src="/media/studio/band-white-blazer.jpg" alt={d.name} loading="lazy" className={photo} />
      </div>
      <Reveal className="order-last col-span-2 flex flex-col items-center justify-center px-5 py-14 text-center md:px-16 md:py-20 lg:order-none lg:col-span-1 lg:px-10 lg:py-10">
        <blockquote>
          <span aria-hidden="true" className="mx-auto mb-8 block h-1 w-16 rounded-full" style={{ backgroundColor: "#C2461A" }} />
          <p className="font-heading text-2xl font-bold leading-snug tracking-[-0.02em] text-balance md:text-4xl lg:text-3xl xl:text-4xl" style={{ color: "#F5F0E8" }}>{d.quote}</p>
          <footer className="mt-6 text-sm font-semibold md:text-base" style={{ color: "#F59E6B" }}>{d.name}</footer>
        </blockquote>
        <PhotoCredit className="mt-8" />
      </Reveal>
      <div className="aspect-[2/3] overflow-hidden">
        <img src="/media/studio/band-white-shirt-bw.jpg" alt="" loading="lazy" className={photo} />
      </div>
    </section>
  )
}
