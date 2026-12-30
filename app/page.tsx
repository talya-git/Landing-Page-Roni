"use client"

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
import { LangWrapper } from "@/components/lang-wrapper"

function PageContent() {
  const { lang } = useLang()
  return (
    <main className="relative overflow-x-clip">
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
