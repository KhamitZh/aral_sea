"use client"

import Image from "next/image"
import { useEffect, useState } from "react"
import { ArrowDown } from "lucide-react"

/**
 * Hero with parallax background, animated headline reveal,
 * and a live "water lost since 1960" counter that ticks every second.
 */
export function Hero() {
  // Approximate water-volume loss in cubic kilometers since 1960.
  // The Aral Sea has lost ~1,000 km³ of water (≈ 90%+) over ~65 years.
  // We translate that into a "liters lost per second" figure that ticks live.
  // 1,000 km³ ≈ 1.0e15 liters ÷ (65 years × 365.25 × 86400 s) ≈ 488,000 L/s.
  const LITERS_PER_SECOND = 488_000

  const startEpoch = new Date("1960-01-01T00:00:00Z").getTime()
  const [litersLost, setLitersLost] = useState<number>(() => {
    return Math.max(0, ((Date.now() - startEpoch) / 1000) * LITERS_PER_SECOND)
  })

  useEffect(() => {
    const tick = () => {
      setLitersLost(((Date.now() - startEpoch) / 1000) * LITERS_PER_SECOND)
    }
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [startEpoch])

  return (
    <section
      id="top"
      className="relative isolate flex min-h-[100svh] w-full items-end overflow-hidden grain"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/aral-hero.jpg"
          alt="A rusted fishing ship stranded on the cracked dry seabed of the former Aral Sea at sunset."
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Vignette + tint to keep text legible on a dark theme */}
        <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/40 to-background" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,oklch(0.16_0.02_240/0.85)_100%)]" />
      </div>

      <div className="mx-auto w-full max-w-6xl px-6 pb-20 pt-32 sm:pb-28 sm:pt-40">
        <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.25em] text-primary">
          <span className="h-px w-8 bg-primary" />
          An environmental obituary
        </div>

        <h1 className="mt-6 max-w-4xl text-balance text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          A sea the size of <span className="text-primary">Ireland</span>{" "}
          <span className="text-muted-foreground">vanished</span> in a single lifetime.
        </h1>

        <p className="mt-6 max-w-2xl text-pretty text-lg text-muted-foreground sm:text-xl">
          Once the world&apos;s fourth-largest inland body of water, the Aral Sea has lost more than{" "}
          <span className="text-foreground font-medium">90% of its volume</span> since 1960. This is the story of how
          it disappeared — and the fight to bring it back.
        </p>

        {/* Live ticker */}
        <div className="mt-10 inline-flex flex-col gap-1 rounded-xl border border-border bg-card/60 px-5 py-4 backdrop-blur-md">
          <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground">
            Water lost since 1960
          </span>
          <div className="flex items-baseline gap-2 font-mono">
            <span
              aria-live="polite"
              className="text-3xl font-semibold tabular-nums text-foreground sm:text-4xl"
            >
              {Math.floor(litersLost).toLocaleString("en-US")}
            </span>
            <span className="text-sm text-muted-foreground">liters &amp; counting</span>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#history"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector("#history")?.scrollIntoView({ behavior: "smooth" })
            }}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Read the story
            <ArrowDown className="h-4 w-4" aria-hidden />
          </a>
          <a
            href="#take-action"
            onClick={(e) => {
              e.preventDefault()
              document.querySelector("#take-action")?.scrollIntoView({ behavior: "smooth" })
            }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3 text-sm font-medium text-foreground hover:bg-secondary/70"
          >
            Take action
          </a>
        </div>
      </div>

      {/* Decorative scroll indicator */}
      <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-muted-foreground">
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1">
          <span className="block h-2 w-1 animate-bounce rounded-full bg-primary" />
        </div>
      </div>
    </section>
  )
}
