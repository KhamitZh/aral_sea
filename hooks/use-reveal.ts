"use client"

import { useEffect } from "react"

/**
 * Adds an IntersectionObserver that toggles `.is-visible` on every element
 * with the `.reveal` class once it scrolls into view. One-shot per element.
 */
export function useReveal() {
  useEffect(() => {
    if (typeof window === "undefined") return

    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"))
    if (elements.length === 0) return

    // Respect users who prefer reduced motion: just show everything immediately.
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) {
      elements.forEach((el) => el.classList.add("is-visible"))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    )

    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])
}
