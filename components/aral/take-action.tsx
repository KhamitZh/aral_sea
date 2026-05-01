"use client"

import { useEffect, useRef, useState } from "react"
import QRCode from "qrcode"
import { Check, Copy, ExternalLink, Heart } from "lucide-react"

const DONATION_URL = "https://ecifas.kz/en/"

/**
 * Take-action section. Renders a real, scannable QR code on a <canvas>
 * via the `qrcode` library. The QR code points to the EC IFAS —
 * the Executive Committee of the International Fund for Saving the Aral Sea.
 */
export function TakeAction() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    QRCode.toCanvas(canvas, DONATION_URL, {
      width: 280,
      margin: 1,
      errorCorrectionLevel: "H",
      color: {
        dark: "#e6f6ff",
        light: "#0f1a2b",
      },
    }).catch((err: unknown) => {
      console.error("[v0] QR generation failed:", err)
      setError("Could not render QR code.")
    })
  }, [])

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(DONATION_URL)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("[v0] Clipboard write failed:", err)
    }
  }

  return (
    <section
      id="take-action"
      className="relative scroll-mt-24 overflow-hidden border-t border-border bg-gradient-to-b from-background to-secondary/30 px-6 py-24 sm:py-32"
    >
      {/* Decorative ambient glow */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 mx-auto h-64 max-w-3xl bg-primary/10 blur-3xl" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        {/* Copy column */}
        <div className="reveal">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">05 — Take Action</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Scan. Support. Save the Aral Sea.
          </h2>
          <p className="mt-5 text-pretty text-lg text-muted-foreground">
            The Executive Committee of the International Fund for Saving the Aral Sea (EC IFAS) coordinates
            regional efforts to restore the Aral Sea basin — from water management research to environmental
            programs across Central Asia. Scan the QR code or follow the link to learn more and get involved.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={DONATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              <Heart className="h-4 w-4" aria-hidden />
              Visit EC IFAS
              <ExternalLink className="h-4 w-4 opacity-70" aria-hidden />
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-5 py-3 text-sm text-foreground hover:bg-secondary/80"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-primary" aria-hidden />
                  Link copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden />
                  Copy link
                </>
              )}
            </button>
          </div>

          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                Founded
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-foreground">1993</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                Member states
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-foreground">5 countries</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-widest text-muted-foreground">
                Basin area
              </dt>
              <dd className="mt-2 text-2xl font-semibold text-foreground">700k km²</dd>
            </div>
          </dl>
        </div>

        {/* QR column */}
        <div className="reveal flex justify-center lg:justify-end">
          <div className="relative w-full max-w-sm rounded-3xl border border-border bg-card/80 p-6 shadow-2xl backdrop-blur sm:p-8">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                Scan to visit
              </span>
              <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
                ecifas.kz
              </span>
            </div>

            <div className="mt-5 grid place-items-center rounded-2xl border border-border bg-[#0f1a2b] p-4">
              <canvas
                ref={canvasRef}
                aria-label={`QR code linking to ${DONATION_URL}`}
                role="img"
                className="h-[280px] w-[280px] max-w-full"
              />
            </div>

            {error && <p className="mt-3 text-center text-xs text-destructive">{error}</p>}

            <p className="mt-5 text-center text-sm text-muted-foreground">
              Point your camera at the code or visit{" "}
              <a
                href={DONATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline-offset-4 hover:underline"
              >
                ecifas.kz
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
