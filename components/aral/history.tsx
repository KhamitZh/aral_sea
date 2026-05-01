"use client"

import { Droplets, Sprout, Factory, AlertTriangle } from "lucide-react"

const TIMELINE = [
  {
    year: "1960",
    title: "The fourth-largest lake on Earth",
    description:
      "The Aral Sea covers 68,000 km², supports 60,000 fishing jobs, and feeds the cities of Aralsk and Moynaq.",
    icon: Droplets,
    tone: "primary" as const,
  },
  {
    year: "1960s",
    title: "Soviet cotton ambition",
    description:
      "The USSR diverts the Amu Darya and Syr Darya rivers — the sea's only inflows — to irrigate vast cotton plantations in Uzbekistan and Turkmenistan.",
    icon: Sprout,
    tone: "accent" as const,
  },
  {
    year: "1980s",
    title: "Inflows collapse",
    description:
      "Up to 90% of the rivers' water never reaches the sea. The shoreline retreats by tens of kilometers; salinity triples.",
    icon: Factory,
    tone: "primary" as const,
  },
  {
    year: "2000s",
    title: "Two dying lakes",
    description:
      "The sea splits into the North Aral and a rapidly evaporating South Aral. By 2014 the eastern basin is essentially dry — the Aralkum Desert is born.",
    icon: AlertTriangle,
    tone: "accent" as const,
  },
]

export function History() {
  return (
    <section id="history" className="relative scroll-mt-24 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">01 — History &amp; Causes</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            A man-made disaster, planned on paper.
          </h2>
          <p className="mt-5 text-pretty text-lg text-muted-foreground">
            The Aral Sea did not die of natural causes. Its disappearance is the predictable outcome of decades of
            engineered river diversion in pursuit of cotton — &quot;white gold&quot; for a planned economy.
          </p>
        </div>

        <ol className="mt-16 grid gap-6 md:grid-cols-2">
          {TIMELINE.map((item, idx) => {
            const Icon = item.icon
            const tone = item.tone === "primary" ? "text-primary bg-primary/10" : "text-accent bg-accent/10"
            return (
              <li
                key={item.year}
                className="reveal group relative overflow-hidden rounded-2xl border border-border bg-card/60 p-6 backdrop-blur-sm transition-colors hover:bg-card/80"
                style={{ transitionDelay: `${idx * 80}ms` }}
              >
                <div className="flex items-start gap-4">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-lg ${tone}`}>
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div>
                    <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      {item.year}
                    </div>
                    <h3 className="mt-1 text-xl font-semibold text-foreground">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-primary/5 blur-2xl transition-opacity group-hover:opacity-80" />
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
