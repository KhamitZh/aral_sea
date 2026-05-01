"use client"

import { CheckCircle2, Sprout, Waves, ShieldCheck } from "lucide-react"

const EFFORTS = [
  {
    icon: Waves,
    title: "The Kok-Aral Dam",
    description:
      "Completed in 2005, this 13-km dike separates the North Aral Sea from the dry South. Funded by the World Bank and the Government of Kazakhstan.",
    progress: 78,
    metric: "Water level: +4 m",
  },
  {
    icon: Sprout,
    title: "Saxaul reforestation",
    description:
      "Over 1.7 million hectares of drought-tolerant saxaul trees have been planted on the exposed seabed to stabilize toxic dust.",
    progress: 55,
    metric: "1.7M ha planted",
  },
  {
    icon: ShieldCheck,
    title: "International coordination",
    description:
      "The International Fund for Saving the Aral Sea (IFAS) brings together Kazakhstan, Uzbekistan, Tajikistan, Turkmenistan and Kyrgyzstan.",
    progress: 40,
    metric: "5 nations engaged",
  },
]

const WINS = [
  "North Aral Sea volume has nearly doubled since 2005",
  "Native fish species like pike-perch and bream have returned",
  "Aralsk port reopened to limited fishing in 2016",
  "Salinity in the North Aral has fallen by more than 60%",
]

export function Restoration() {
  return (
    <section id="restoration" className="relative scroll-mt-24 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">04 — Restoration Efforts</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Not gone yet — there is real, measurable hope.
          </h2>
          <p className="mt-5 text-pretty text-lg text-muted-foreground">
            The story isn&apos;t over. In the northern basin, decades of engineering, reforestation and
            international cooperation are bringing water — and life — back to the Aral.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {EFFORTS.map((effort, idx) => {
            const Icon = effort.icon
            return (
              <article
                key={effort.title}
                className="reveal relative flex flex-col rounded-2xl border border-border bg-card/60 p-7 backdrop-blur-sm"
                style={{ transitionDelay: `${idx * 90}ms` }}
              >
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-primary/10 text-primary">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-xl font-semibold text-foreground">{effort.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{effort.description}</p>

                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="font-mono uppercase tracking-widest">{effort.metric}</span>
                    <span className="tabular-nums">{effort.progress}%</span>
                  </div>
                  <div
                    role="progressbar"
                    aria-valuenow={effort.progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label={`${effort.title} progress`}
                    className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-secondary"
                  >
                    <div
                      className="h-full rounded-full bg-primary transition-[width] duration-1000 ease-out"
                      style={{ width: `${effort.progress}%` }}
                    />
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        <div className="reveal mt-14 rounded-2xl border border-border bg-gradient-to-br from-primary/10 via-card/60 to-card/60 p-8 backdrop-blur-sm sm:p-10">
          <div className="flex items-start gap-4">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-primary/15 text-primary">
              <CheckCircle2 className="h-5 w-5" aria-hidden />
            </span>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">What&apos;s already working</h3>
              <p className="mt-2 text-muted-foreground">
                The North Aral is the world&apos;s most encouraging proof that an &quot;extinct&quot; sea can come
                back — if we choose to keep funding it.
              </p>
            </div>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {WINS.map((win) => (
              <li key={win} className="flex items-start gap-3 text-sm text-foreground/90">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                {win}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
