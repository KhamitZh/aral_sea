"use client"

import { useEffect, useRef, useState } from "react"
import { useCountUp } from "@/hooks/use-count-up"

interface Stat {
  label: string
  value: number
  decimals?: number
  suffix?: string
  prefix?: string
  caption: string
}

const STATS: Stat[] = [
  {
    label: "Volume lost since 1960",
    value: 92,
    suffix: "%",
    caption: "Of the original ~1,089 km³ of water, only a fraction remains.",
  },
  {
    label: "Surface area lost",
    value: 60_000,
    suffix: " km²",
    caption: "An area larger than Croatia turned into salt and sand.",
  },
  {
    label: "Fishing jobs vanished",
    value: 60_000,
    suffix: "+",
    caption: "Entire port towns like Moynaq are now stranded in desert.",
  },
  {
    label: "Salinity increase",
    value: 10,
    suffix: "×",
    caption: "From ~10 g/L to over 100 g/L — saltier than the ocean.",
  },
  {
    label: "Toxic dust storms / yr",
    value: 75,
    suffix: "M tons",
    caption: "Pesticide-laced dust now blows from the dry seabed.",
  },
  {
    label: "Native fish species lost",
    value: 20,
    suffix: " of 32",
    caption: "Endemic species collapsed as salinity rose.",
  },
]

function StatCard({ stat, active, delay }: { stat: Stat; active: boolean; delay: number }) {
  const value = useCountUp({
    to: stat.value,
    duration: 1800,
    decimals: stat.decimals ?? 0,
    enabled: active,
  })

  const formatted =
    stat.value >= 1000
      ? Math.round(value).toLocaleString("en-US")
      : stat.decimals
        ? value.toFixed(stat.decimals)
        : Math.round(value).toString()

  return (
    <div
      className="reveal relative overflow-hidden rounded-2xl border border-border bg-card/60 p-7 backdrop-blur-sm"
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">{stat.label}</div>
      <div className="mt-3 flex items-baseline gap-1 font-semibold tabular-nums">
        {stat.prefix && <span className="text-2xl text-muted-foreground">{stat.prefix}</span>}
        <span className="text-5xl text-primary sm:text-6xl">{formatted}</span>
        {stat.suffix && <span className="text-2xl text-foreground">{stat.suffix}</span>}
      </div>
      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{stat.caption}</p>
      <div className="pointer-events-none absolute -bottom-12 -right-12 h-36 w-36 rounded-full bg-primary/10 blur-2xl" />
    </div>
  )
}

export function Impact() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [active, setActive] = useState(false)

  // Trigger counter animations only when the section enters the viewport.
  useEffect(() => {
    const node = sectionRef.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(true)
            observer.disconnect()
          }
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="impact"
      className="relative scroll-mt-24 border-y border-border/60 bg-secondary/20 px-6 py-24 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">02 — Ecological Impact</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            The numbers behind the silence.
          </h2>
          <p className="mt-5 text-pretty text-lg text-muted-foreground">
            What was once a thriving ecosystem is now one of the planet&apos;s most documented case studies in
            ecological collapse. These are the figures scientists keep returning to.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {STATS.map((stat, idx) => (
            <StatCard key={stat.label} stat={stat} active={active} delay={idx * 80} />
          ))}
        </div>
      </div>
    </section>
  )
}
