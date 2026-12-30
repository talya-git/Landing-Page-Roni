"use client"

import { useEffect, useRef, useState } from "react"
import { Mail, MessageCircle, Phone, X } from "lucide-react"
import { useLang } from "@/lib/lang-context"

const label = {
  he: { open: "דברו איתי", close: "סגירה", chat: "צ'אט באתר", wa: "וואטסאפ", phone: "050-777-0071", mail: "מייל" },
  en: { open: "Talk to me", close: "Close", chat: "Chat here", wa: "WhatsApp", phone: "050-777-0071", mail: "Email" },
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.82 9.82 0 001.523 5.26l-.999 3.648 3.965-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
    </svg>
  )
}

/* One button that opens into chat, WhatsApp, phone and email */
export function ContactDock({ onChat, onToggle }: { onChat: () => void; onToggle: () => void }) {
  const { lang } = useLang()
  const l = label[lang]
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setOpen(false)
      trigger.current?.focus()
    }
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false) }
    window.addEventListener("keydown", onKey)
    window.addEventListener("pointerdown", onDown)
    return () => {
      window.removeEventListener("keydown", onKey)
      window.removeEventListener("pointerdown", onDown)
    }
  }, [open])

  const item = "flex min-h-12 w-full items-center gap-3 rounded-xl px-3 text-start text-base font-semibold transition-colors duration-200 hover:bg-[#EDE8DF]"
  const icon = "h-5 w-5 shrink-0 text-[#C2461A]"

  return (
    <div ref={root} className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 rtl:items-start lg:bottom-8 lg:right-8" style={{ animation: "fade-up 0.4s ease both" }}>
      {open && (
        <div id="contact-dock" className="w-56 rounded-2xl p-2" style={{ backgroundColor: "#F5F0E8", color: "#1B4D3E", boxShadow: "0 16px 48px rgba(15,44,35,0.35)", animation: "fade-up 0.25s ease both" }}>
          <button type="button" onClick={onChat} className={item}><MessageCircle className={icon} aria-hidden="true" />{l.chat}</button>
          <a href="https://wa.me/972507770071" target="_blank" rel="noopener noreferrer" className={item}><WhatsAppIcon className={icon} />{l.wa}</a>
          <a href="tel:+972507770071" className={item}><Phone className={icon} aria-hidden="true" /><bdi>{l.phone}</bdi></a>
          <a href="mailto:ritmo.roni@gmail.com" className={item}><Mail className={icon} aria-hidden="true" />{l.mail}</a>
        </div>
      )}
      <button
        ref={trigger}
        type="button"
        onClick={() => { setOpen((o) => !o); onToggle() }}
        aria-expanded={open}
        aria-controls={open ? "contact-dock" : undefined}
        className="inline-flex h-14 items-center gap-2.5 rounded-full px-6 text-base font-semibold transition-transform duration-300 hover:scale-105"
        style={{ backgroundColor: "#C2461A", color: "#FFFFFF", boxShadow: "0 8px 28px rgba(15,44,35,0.35)" }}
      >
        {open ? <X className="h-5 w-5" aria-hidden="true" /> : <MessageCircle className="h-5 w-5" aria-hidden="true" />}
        {open ? l.close : l.open}
      </button>
    </div>
  )
}
