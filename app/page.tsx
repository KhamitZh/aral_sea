"use client"

import { useReveal } from "@/hooks/use-reveal"
import { SiteNav } from "@/components/aral/site-nav"
import { Hero } from "@/components/aral/hero"
import { History } from "@/components/aral/history"
import { Impact } from "@/components/aral/impact"
import { BeforeAfter } from "@/components/aral/before-after"
import { Restoration } from "@/components/aral/restoration"
import { TakeAction } from "@/components/aral/take-action"
import { Footer } from "@/components/aral/footer"

export default function AralSeaPage() {
  // Single IntersectionObserver wired up at the page level.
  useReveal()

  return (
    <main className="relative">
      <SiteNav />
      <Hero />
      <History />
      <Impact />
      <BeforeAfter />
      <Restoration />
      <TakeAction />
      <Footer />
    </main>
  )
}
