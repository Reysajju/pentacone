import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollReveal<T extends HTMLElement>(
  options?: {
    y?: number
    x?: number
    duration?: number
    delay?: number
    stagger?: number
    start?: string
    childSelector?: string
  }
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const {
      y = 30,
      duration = 0.6,
      delay = 0,
      stagger = 0.08,
      start = 'top 80%',
      childSelector,
    } = options || {}

    const targets = childSelector ? el.querySelectorAll(childSelector) : el

    const ctx = gsap.context(() => {
      gsap.from(targets, {
        y,
        opacity: 0,
        duration,
        delay,
        stagger,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start,
          toggleActions: 'play none none reset',
        },
      })
    }, el)

    return () => ctx.revert()
  }, [])

  return ref
}
