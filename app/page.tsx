"use client"

import { useEffect, useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { ScrollProgress } from "@/components/scroll-progress"
import { Hero } from "@/components/hero"
import { VideoSection } from "@/components/video-section"
import { Stats } from "@/components/stats"
import { About } from "@/components/about"
import { PortraitBand } from "@/components/portrait-band"
import { WhyRoni } from "@/components/why-roni"
import { Services } from "@/components/services"
import { Logos } from "@/components/logos"
import { Gallery } from "@/components/gallery"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { HowItWorks } from "@/components/how-it-works"
import { Lectures } from "@/components/lectures"
import { Faq } from "@/components/faq"
import { SiteFooter } from "@/components/site-footer"
import { ChatBot } from "@/components/chat-bot"
import { LangProvider, useLang } from "@/lib/lang-context"
import { openChatBot } from "@/lib/chat-bot-events"
import { MessageCircle, Phone, Mail } from "lucide-react"
import { LangWrapper } from "@/components/lang-wrapper"

function PageContent() {
  const { lang } = useLang()
  // The floating buttons wait for the first scroll wherever they would cover the opening text (mobile, and English on desktop)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 200)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <main className="relative overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 z-[55] bg-grain opacity-[0.03] mix-blend-soft-light" />
      <a
        href="#numbers"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:right-3 focus:z-[70] focus:rounded-full focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold"
        style={{ backgroundColor: "#F5F0E8", color: "#1B4D3E" }}
      >
        {lang === "he" ? "דילוג לתוכן הראשי" : "Skip to main content"}
      </a>
      <ScrollProgress />
      <SiteHeader />
      <Hero />
      <Stats />
      <Services />
      <VideoSection />
      <Lectures />
      <About />
      <PortraitBand />
      <WhyRoni />
      <Testimonials />
      <Logos />
      <Gallery />
      <HowItWorks />
      <Faq />
      <Contact />
      <SiteFooter />
      <ChatBot />

      {/* Mobile sticky CTA */}
      <a
        href="#contact"
        onClick={openChatBot}
        className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold shadow-2xl lg:hidden"
        style={{ backgroundColor: "#C2461A", color: "#FFFFFF", boxShadow: "0 8px 32px rgba(212,82,26,0.45)" }}
      >
        <MessageCircle className="h-4 w-4" />
        {lang === "he" ? "לפנייה בצ'אט" : "Chat with me"}
      </a>

      {/* Floating contact buttons: email, phone, WhatsApp */}
      <div className={`fixed bottom-20 left-4 z-40 flex flex-col items-center gap-3 transition-[opacity,visibility] duration-300 lg:bottom-8 lg:left-8 ${lang === "he" ? "lg:visible lg:opacity-100" : ""} ${scrolled ? "visible opacity-100" : "invisible opacity-0"}`}>
        <a
          href="mailto:ritmo.roni@gmail.com"
          className="flex h-12 w-12 items-center justify-center rounded-full shadow-xl transition-transform duration-300 hover:scale-110"
          style={{ backgroundColor: "#F5F0E8", color: "#1B4D3E", border: "2px solid #1B4D3E", boxShadow: "0 6px 24px rgba(27,77,62,0.3)" }}
          aria-label={lang === "he" ? "שליחת מייל לרוני" : "Email Roni"}
          title={lang === "he" ? "שליחת מייל" : "Email"}
        >
          <Mail className="h-5 w-5" />
        </a>
        <a
          href="tel:+972507770071"
          className="flex h-12 w-12 items-center justify-center rounded-full shadow-xl transition-transform duration-300 hover:scale-110"
          style={{ backgroundColor: "#1B4D3E", color: "#F5F0E8", border: "2px solid #F5F0E8", boxShadow: "0 6px 24px rgba(27,77,62,0.35)" }}
          aria-label={lang === "he" ? "חיוג לרוני" : "Call Roni"}
          title="050-777-0071"
        >
          <Phone className="h-5 w-5" />
        </a>
        <a
          href="https://wa.me/972507770071"
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 w-14 items-center justify-center rounded-full shadow-2xl transition-transform duration-300 hover:scale-110"
          style={{ backgroundColor: "#25D366", boxShadow: "0 8px 32px rgba(37,211,102,0.45)" }}
          aria-label="WhatsApp"
        >
          <svg viewBox="0 0 24 24" fill="white" className="h-7 w-7">
          <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.82 9.82 0 001.523 5.26l-.999 3.648 3.965-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z" />
        </svg>
        </a>
      </div>
    </main>
  )
}

export default function Page() {
  return (
    <LangProvider>
      <LangWrapper>
        <PageContent />
      </LangWrapper>
    </LangProvider>
  )
}
