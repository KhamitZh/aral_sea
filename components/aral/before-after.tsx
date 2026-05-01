"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef, useState } from "react"

/**
 * Interactive before/after image comparator.
 * - Drag the handle, click anywhere on the image, or use the keyboard
 *   (←/→ or Home/End) to move the divider.
 * - Fully accessible via role="slider" with ARIA values.
 */
export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const [position, setPosition] = useState(50) // percentage 0–100
  const draggingRef = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const node = containerRef.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.max(0, Math.min(100, pct)))
  }, [])

  // Pointer events: works for mouse + touch + pen
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      if (!draggingRef.current) return
      updateFromClientX(e.clientX)
    }
    const onUp = () => {
      draggingRef.current = false
    }
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onUp)
    return () => {
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
    }
  }, [updateFromClientX])

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true
    updateFromClientX(e.clientX)
  }

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const step = e.shiftKey ? 10 : 2
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      setPosition((p) => Math.max(0, p - step))
    } else if (e.key === "ArrowRight") {
      e.preventDefault()
      setPosition((p) => Math.min(100, p + step))
    } else if (e.key === "Home") {
      e.preventDefault()
      setPosition(0)
    } else if (e.key === "End") {
      e.preventDefault()
      setPosition(100)
    }
  }

  return (
    <section id="compare" className="relative scroll-mt-24 px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="reveal max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">03 — Then &amp; Now</p>
          <h2 className="mt-4 text-balance text-4xl font-semibold tracking-tight sm:text-5xl">
            Drag to see what was lost.
          </h2>
          <p className="mt-5 text-pretty text-lg text-muted-foreground">
            Two satellite snapshots, separated by ~35 years. On the left: the Aral Sea in 1989, already shrinking
            but still a continent-scale lake. On the right: the same coordinates today.
          </p>
        </div>

        <div
          ref={containerRef}
          onPointerDown={onPointerDown}
          className="reveal relative mt-12 aspect-[16/10] w-full select-none overflow-hidden rounded-2xl border border-border bg-card touch-none"
        >
          {/* Base layer: NOW */}
          <Image
            src="/aral-2024.jpg"
            alt="Satellite view of the Aral Sea today, mostly dry seabed."
            fill
            sizes="(min-width: 1024px) 1024px, 100vw"
            className="object-cover"
            priority
          />
          <div className="pointer-events-none absolute bottom-3 right-4 rounded-md bg-background/70 px-3 py-1 font-mono text-xs uppercase tracking-widest text-muted-foreground backdrop-blur">
            2024
          </div>

          {/* Top layer: THEN, clipped from the left */}
          <div
            className="absolute inset-0 will-change-[clip-path]"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            aria-hidden
          >
            <Image
              src="/aral-1989.jpg"
              alt="Satellite view of the Aral Sea in 1989, fully filled with water."
              fill
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="object-cover"
              priority
            />
            <div className="absolute bottom-3 left-4 rounded-md bg-background/70 px-3 py-1 font-mono text-xs uppercase tracking-widest text-primary backdrop-blur">
              1989
            </div>
          </div>

          {/* Divider + handle */}
          <div
            role="slider"
            aria-label="Compare 1989 and 2024 satellite imagery of the Aral Sea"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            tabIndex={0}
            onKeyDown={onKeyDown}
            className="absolute top-0 bottom-0 -ml-px w-px bg-foreground/80 outline-none"
            style={{ left: `${position}%` }}
          >
            <span className="absolute inset-y-0 -left-2 w-4 cursor-ew-resize" />
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize place-items-center rounded-full border border-border bg-background/80 text-foreground shadow-lg backdrop-blur"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 18 2 12l6-6" />
                <path d="m16 6 6 6-6 6" />
              </svg>
            </span>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Tip: drag the handle, tap anywhere on the image, or use the arrow keys to compare.
        </p>
      </div>
    </section>
  )
}
