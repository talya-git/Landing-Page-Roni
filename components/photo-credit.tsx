"use client"

import { useLang } from "@/lib/lang-context"

const label = { he: "צילום: טל עבודי", en: "Photo: Tal Avudi" }

/* Small photographer credit shown next to every photo from the studio shoot */
export function PhotoCredit({ className = "", color = "rgba(245,240,232,0.85)" }: { className?: string; color?: string }) {
  const { lang } = useLang()
  return (
    <span className={`text-[11px] leading-none tracking-wide ${className}`} style={{ color }}>
      {label[lang]}
    </span>
  )
}

/* Credit laid over a photo's bottom corner, on a soft shade so it stays readable. shade={false} where the photo blends into the section */
export function PhotoCreditOverlay({ shade = true }: { shade?: boolean }) {
  return (
    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex px-4 pb-3 pt-14" style={shade ? { background: "linear-gradient(to top, rgba(10,20,16,0.7), transparent)" } : undefined}>
      <PhotoCredit />
    </span>
  )
}
