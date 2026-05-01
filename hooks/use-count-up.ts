"use client"

import { useEffect, useRef, useState } from "react"

interface UseCountUpOptions {
  /** Final value to count to. */
  to: number
  /** Duration of the animation in ms. */
  duration?: number
  /** Number of decimal places to render. */
  decimals?: number
  /** When false the counter will stay at 0 until enabled. */
  enabled?: boolean
}

/**
 * Animates a numeric value from 0 → `to` using requestAnimationFrame
 * and an ease-out cubic curve. Starts when `enabled` becomes true.
 */
export function useCountUp({ to, duration = 2000, decimals = 0, enabled = true }: UseCountUpOptions) {
  const [value, setValue] = useState(0)
  const startedRef = useRef(false)

  useEffect(() => {
    if (!enabled || startedRef.current) return
    startedRef.current = true

    let raf = 0
    const start = performance.now()

    const tick = (now: number) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      // ease-out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(to * eased)
      if (t < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setValue(to)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [to, duration, enabled])

  const factor = Math.pow(10, decimals)
  return Math.round(value * factor) / factor
}
