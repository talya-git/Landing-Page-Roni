"use client"

import { useEffect, useRef, useState } from "react"
import { Reveal } from "@/components/reveal"
import { Radio, Tv, Mic2, Headphones, Users, Video, X, ChevronLeft, ChevronRight } from "lucide-react"
import { useLang } from "@/lib/lang-context"

const t = {
  he: {
    tag: "גלריה",
    title: "ככה זה נראה כשהתוכן פוגש את הבמה",
    sub: "רגעים מתוך כנסים, פאנלים, אולפני רדיו, טלוויזיה וראיונות.",
    categories: [
      { id: "radio", label: "רדיו", Icon: Radio },
      { id: "tv", label: "טלוויזיה", Icon: Tv },
      { id: "conferences", label: "כנסים והרצאות", Icon: Mic2 },
      { id: "podcasts", label: "פודקאסטים", Icon: Headphones },
      { id: "panels", label: "פאנלים", Icon: Users },
      { id: "videos", label: "מדיה", Icon: Video },
    ],
    emptyVideos: "סרטונים יתווספו בקרוב",
  },
  en: {
    tag: "Gallery",
    title: "On Stage, On Air, On Camera",
    sub: "Moments from conferences, panels, radio studios, TV and interviews.",
    categories: [
      { id: "radio", label: "Radio", Icon: Radio },
      { id: "tv", label: "Television", Icon: Tv },
      { id: "conferences", label: "Conferences & Talks", Icon: Mic2 },
      { id: "podcasts", label: "Podcasts", Icon: Headphones },
      { id: "panels", label: "Panels", Icon: Users },
      { id: "videos", label: "Media", Icon: Video },
    ],
    emptyVideos: "Videos will be added soon",
  },
}

const images: Record<string, { src: string; alt: string }[]> = {
  radio: [
    { src: "/media/gallery/radio-1.jpg", alt: "רדיו 1" },
    { src: "/media/gallery/radio-2.jpg", alt: "רדיו 2" },
    { src: "/media/gallery/radio-3.jpg", alt: "רדיו 3" },
    { src: "/media/gallery/radio-4.jpg", alt: "רדיו 4" },
    { src: "/media/gallery/radio-5.jpg", alt: "רדיו 5" },
    { src: "/media/gallery/radio-6.jpg", alt: "רדיו 6" },
    { src: "/media/gallery/radio-7.jpg", alt: "רדיו 7" },
    { src: "/media/gallery/radio-8.jpg", alt: "רדיו 8" },
    { src: "/media/gallery/radio-9.jpg", alt: "רדיו 9" },
    { src: "/media/gallery/radio-10.jpg", alt: "רדיו 10" },
    { src: "/media/gallery/radio-11.jpg", alt: "רדיו 11" },
  ],
  tv: [
    { src: "/media/gallery/tv-1.jpg", alt: "טלוויזיה 1" },
    { src: "/media/gallery/tv-2.jpg", alt: "טלוויזיה 2" },
    { src: "/media/gallery/tv-3.jpg", alt: "טלוויזיה 3" },
    { src: "/media/gallery/tv-4.jpg", alt: "טלוויזיה 4" },
    { src: "/media/gallery/tv-5.jpg", alt: "טלוויזיה 5" },
    { src: "/media/gallery/tv-6.jpg", alt: "טלוויזיה 6" },
    { src: "/media/gallery/tv-7.jpg", alt: "טלוויזיה 7" },
    { src: "/media/gallery/tv-8.jpg", alt: "רוני לוגסי כהן באולפן הטלוויזיה" },
    { src: "/media/gallery/tv-9.jpg", alt: "רוני לוגסי כהן באולפן הטלוויזיה" },
    { src: "/media/gallery/tv-10.jpg", alt: "רוני לוגסי כהן באולפן הטלוויזיה" },
    { src: "/media/gallery/tv-11.jpg", alt: "רוני לוגסי כהן באולפן הטלוויזיה" },
    { src: "/media/gallery/tv-12.jpg", alt: "רוני לוגסי כהן באולפן הטלוויזיה" },
    { src: "/media/gallery/tv-13.jpg", alt: "רוני לוגסי כהן באולפן הטלוויזיה" },
    { src: "/media/gallery/tv-14.jpg", alt: "רוני לוגסי כהן באולפן הטלוויזיה" },
  ],
  conferences: [
    { src: "/media/gallery/conf-10.jpg", alt: "רוני לוגסי כהן בהרצאה" },
    { src: "/media/gallery/conf-1.jpg", alt: "כנס 1" },
    { src: "/media/gallery/conf-8.jpg", alt: "רוני לוגסי כהן בהרצאה" },
    { src: "/media/gallery/conf-9.jpg", alt: "רוני לוגסי כהן בהרצאה" },
    { src: "/media/gallery/conf-2.jpg", alt: "כנס 2" },
    { src: "/media/gallery/conf-3.jpg", alt: "כנס 3" },
    { src: "/media/gallery/conf-4.jpg", alt: "כנס 4" },
    { src: "/media/gallery/conf-5.jpg", alt: "כנס 5" },
    { src: "/media/gallery/conf-6.jpg", alt: "כנס 6" },
    { src: "/media/gallery/conf-7.jpg", alt: "כנס 7" },
  ],
  podcasts: [
    { src: "/media/gallery/pod-1.jpg", alt: "פודקאסט 1" },
    { src: "/media/gallery/pod-3.jpg", alt: "פודקאסט 3" },
    { src: "/media/gallery/pod-4.jpg", alt: "פודקאסט 4" },
    { src: "/media/gallery/pod-5.jpg", alt: "פודקאסט 5" },
    { src: "/media/gallery/pod-7.jpg", alt: "רוני לוגסי כהן בצילומי פודקאסט" },
    { src: "/media/gallery/pod-8.jpg", alt: "רוני לוגסי כהן בצילומי פודקאסט" },
    { src: "/media/gallery/pod-9.jpg", alt: "רוני לוגסי כהן בצילומי פודקאסט" },
    { src: "/media/gallery/pod-10.jpg", alt: "רוני לוגסי כהן בצילומי פודקאסט" },
    { src: "/media/gallery/pod-11.jpg", alt: "רוני לוגסי כהן בצילומי פודקאסט" },
    { src: "/media/gallery/pod-12.jpg", alt: "רוני לוגסי כהן בצילומי פודקאסט" },
    { src: "/media/gallery/pod-13.jpg", alt: "רוני לוגסי כהן בצילומי פודקאסט" },
    { src: "/media/gallery/pod-14.jpg", alt: "רוני לוגסי כהן בצילומי פודקאסט" },
  ],
  panels: [
    { src: "/media/gallery/panel-1.jpg", alt: "פאנל 1" },
    { src: "/media/gallery/panel-2.jpg", alt: "פאנל 2" },
    { src: "/media/gallery/panel-3.jpg", alt: "פאנל 3" },
    { src: "/media/gallery/panel-4.jpg", alt: "פאנל 4" },
    { src: "/media/gallery/panel-5.jpg", alt: "פאנל 5" },
    { src: "/media/gallery/panel-6.jpg", alt: "פאנל 6" },
    { src: "/media/gallery/panel-7.jpg", alt: "פאנל 7" },
    { src: "/media/gallery/panel-8.jpg", alt: "פאנל 8" },
  ],
  behind: [
    { src: "/media/gallery/behind-1.jpg", alt: "מאחורי הקלעים 1" },
    { src: "/media/gallery/behind-2.jpg", alt: "מאחורי הקלעים 2" },
  ],
}

const videosHe: { youtubeId: string; title: string }[] = [
  { youtubeId: "vBwvYnmsUZw", title: "הפינה של רוני" },
  { youtubeId: "dNalqIGV3E8", title: "ריל 4" },
  { youtubeId: "bAjC2O4GyMU", title: "סרטון ללינקדאין" },
  { youtubeId: "RvASn1YO2V8", title: "" },
]

// סרטונים אופקיים מקומיים (16:9), מוצגים ברוחב מלא מעל הגריד
const featuredVideosHe: { src: string; title: string }[] = [
  { src: "/media/roni-corner-ep83.mp4", title: "תבנו על זה פרק 83: אולי אתם עדיין מתמחרים לפי השוק של לפני שנתיים" },
  { src: "/media/roni-corner-ep75.mp4", title: "פינת ההשבחה פרק 75: הנחה טובה לא הופכת עסקה לטובה" },
]

// סרטוני יוטיוב אופקיים (16:9), לפי שפה
const wideVideosByLang: Record<"he" | "en", { youtubeId: string; title: string }[]> = {
  he: [
    { youtubeId: "kxlZwjcDTZ4", title: "סרטון 5" },
    { youtubeId: "qUs5OmCp6v0", title: "סרטון 1" },
    { youtubeId: "3T-s35uC2-8", title: "סרטון 2" },
    { youtubeId: "9YGwqwJiaN4", title: "סרטון 3" },
    { youtubeId: "WseOYmrAzds", title: "סרטון 4" },
  ],
  en: [
    { youtubeId: "9kSpou1zx2Q", title: "Video 1" },
    { youtubeId: "Dp20ukeGy58", title: "Video 2" },
    { youtubeId: "WBnz6V6d3dA", title: "Video 3" },
    { youtubeId: "XJ5YH7wOiUs", title: "Video 4" },
    { youtubeId: "XaVlGmn1IAY", title: "Video 5" },
  ],
}

export function Gallery() {
  const { lang } = useLang()
  const tx = t[lang]
  const wideVideos = wideVideosByLang[lang]
  // הסרטונים הקיימים בעברית מוצגים רק בגרסה העברית
  const featuredVideos = lang === "he" ? featuredVideosHe : []
  const videos = lang === "he" ? videosHe : []

  const [active, setActive] = useState("conferences")
  const [lightbox, setLightbox] = useState<number | null>(null)
  const current = images[active] ?? []
  const isVideos = active === "videos"

  const prev = () => setLightbox((i) => (i! - 1 + current.length) % current.length)
  const next = () => setLightbox((i) => (i! + 1) % current.length)

  const isHe = lang === "he"
  const rail = useRef<HTMLUListElement>(null)
  // step: 1 = onward, -1 = back. Hebrew scrolls to the left.
  const move = (step: 1 | -1) => rail.current?.scrollBy({ left: step * (isHe ? -1 : 1) * rail.current.clientWidth * 0.8, behavior: "smooth" })
  useEffect(() => { rail.current?.scrollTo({ left: 0 }) }, [active, lang])

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null)
      if (e.key === "ArrowRight") prev()
      if (e.key === "ArrowLeft") next()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lightbox, active])

  const frame = "h-[17rem] shrink-0 snap-start overflow-hidden rounded-xl md:h-[23rem]"
  const arrow = "flex h-12 w-12 items-center justify-center rounded-full transition-colors duration-300 hover:bg-[#F5F0E8] hover:text-[#1B4D3E]"
  const embed = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"

  return (
    <section id="gallery" className="relative pb-14 md:pb-20" style={{ backgroundColor: "#0F2C23" }}>
      {/* Opening frame: Roni on stage, edge to edge */}
      <div className="relative h-[68svh] min-h-[26rem] overflow-hidden md:h-[88svh]">
        <picture>
          <source media="(min-width: 48rem)" srcSet="/media/gallery/panel-3.jpg" />
          <img src="/media/gallery/conf-8.jpg" alt={isHe ? "רוני לוגסי כהן על הבמה מול קהל" : "Roni Lugasi Cohen on stage in front of an audience"} loading="lazy" className="h-full w-full object-cover object-[50%_20%] md:object-[50%_92%]" />
        </picture>
        <div aria-hidden="true" className="absolute inset-0" style={{ background: "linear-gradient(to top, #0F2C23 2%, rgba(15,44,35,0.72) 28%, rgba(15,44,35,0) 62%)" }} />
        <Reveal className="absolute inset-x-0 bottom-0 mx-auto max-w-7xl px-5 pb-8 md:px-16 md:pb-10">
          <h2 className="max-w-4xl font-heading text-[clamp(2.25rem,6vw,5rem)] font-extrabold leading-[1.02] tracking-[-0.035em] text-balance" style={{ color: "#F5F0E8" }}>{tx.title}</h2>
          <p className="mt-4 text-base md:text-lg" style={{ color: "rgba(245,240,232,0.88)" }}>{tx.sub}</p>
        </Reveal>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 pb-6 pt-2 md:px-16">
        <div className="flex flex-wrap gap-2">
          {tx.categories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={active === c.id}
              onClick={() => setActive(c.id)}
              className="inline-flex min-h-10 items-center gap-1.5 rounded-full px-3.5 text-sm font-medium transition-colors sm:px-5"
              style={{
                backgroundColor: active === c.id ? "#C2461A" : "rgba(245,240,232,0.08)",
                color: active === c.id ? "#FFFFFF" : "rgba(245,240,232,0.88)",
              }}
            >
              <c.Icon className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              {c.label}
            </button>
          ))}
        </div>
        <div className="hidden shrink-0 gap-2 md:flex" style={{ color: "#F5F0E8" }}>
          <button type="button" onClick={() => move(-1)} aria-label={isHe ? "הקודם" : "Previous"} className={arrow} style={{ border: "1px solid rgba(245,240,232,0.5)" }}>
            {isHe ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </button>
          <button type="button" onClick={() => move(1)} aria-label={isHe ? "הבא" : "Next"} className={arrow} style={{ border: "1px solid rgba(245,240,232,0.5)" }}>
            {isHe ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Film strip: every frame keeps its own proportions */}
      <ul
        ref={rail}
        tabIndex={0}
        aria-label={tx.categories.find((c) => c.id === active)?.label}
        className="flex snap-x gap-3 overflow-x-auto scroll-px-5 px-5 [scrollbar-width:none] md:gap-4 md:scroll-px-16 md:px-16 2xl:scroll-px-[calc((100vw-80rem)/2+4rem)] 2xl:px-[calc((100vw-80rem)/2+4rem)] [&::-webkit-scrollbar]:hidden"
      >
        {isVideos ? (
          <>
            {featuredVideos.map((v) => (
              <li key={v.src} className={frame} style={{ aspectRatio: "16/9", maxWidth: "88vw", backgroundColor: "#1B4D3E" }}>
                <video className="h-full w-full" controls playsInline preload="metadata" title={v.title}>
                  <source src={`${v.src}#t=0.1`} type="video/mp4" />
                </video>
              </li>
            ))}
            {[...wideVideos.map((v) => ({ ...v, ratio: "16/9" })), ...videos.map((v) => ({ ...v, ratio: "9/16" }))].map((v) => (
              <li key={v.youtubeId} className={frame} style={{ aspectRatio: v.ratio, maxWidth: "88vw", backgroundColor: "#1B4D3E" }}>
                <iframe src={`https://www.youtube.com/embed/${v.youtubeId}`} title={v.title || (isHe ? "סרטון" : "Video")} loading="lazy" allow={embed} allowFullScreen className="h-full w-full" />
              </li>
            ))}
            {featuredVideos.length + wideVideos.length + videos.length === 0 && (
              <li className="py-16 text-sm" style={{ color: "rgba(245,240,232,0.8)" }}>{tx.emptyVideos}</li>
            )}
          </>
        ) : (
          current.map((img, i) => (
            <li key={img.src} className={frame} style={{ backgroundColor: "#1B4D3E" }}>
              <button type="button" onClick={() => setLightbox(i)} aria-label={`${isHe ? "הגדלת תמונה" : "Enlarge photo"}: ${img.alt}`} className="group block h-full">
                <img src={img.src} alt="" loading="lazy" className="h-full w-auto min-w-[9rem] max-w-none object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </button>
            </li>
          ))
        )}
      </ul>

      {/* Lightbox: only for images */}
      {!isVideos && lightbox !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          style={{ backgroundColor: "rgba(0,0,0,0.92)" }}
          onClick={() => setLightbox(null)}
        >
          <button
            aria-label={isHe ? "התמונה הקודמת" : "Previous photo"}
            onClick={(e) => { e.stopPropagation(); prev() }}
            className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-2 transition-colors hover:bg-white/10"
            style={{ color: "#F5F0E8" }}
          >
            <ChevronRight className="h-8 w-8" />
          </button>

          <img
            src={current[lightbox].src}
            alt={current[lightbox].alt}
            className="max-h-[85vh] max-w-[90vw] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            aria-label={isHe ? "התמונה הבאה" : "Next photo"}
            onClick={(e) => { e.stopPropagation(); next() }}
            className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full p-2 transition-colors hover:bg-white/10"
            style={{ color: "#F5F0E8" }}
          >
            <ChevronLeft className="h-8 w-8" />
          </button>

          <button
            aria-label={isHe ? "סגירה" : "Close"}
            onClick={() => setLightbox(null)}
            className="absolute top-4 left-4 rounded-full p-2 transition-colors hover:bg-white/10"
            style={{ color: "#F5F0E8" }}
          >
            <X className="h-6 w-6" />
          </button>

          <span className="absolute bottom-4 text-sm" style={{ color: "rgba(245,240,232,0.8)" }}>
            {lightbox + 1} / {current.length}
          </span>
        </div>
      )}
    </section>
  )
}