import { useEffect, useRef, useState, type RefObject } from 'react'

/** Tracks whether an element intersects the viewport (by at least `threshold`). */
export function useInView(ref: RefObject<Element | null>, threshold = 0, rootMargin = '0px'): boolean {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting && entry.intersectionRatio >= threshold),
      { threshold, rootMargin },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, threshold, rootMargin])

  return inView
}

/** Calls `onEnter` exactly once, the first time the element is at least `threshold` visible. */
export function useOnceInView(ref: RefObject<Element | null>, threshold: number, onEnter: () => void): void {
  const callbackRef = useRef(onEnter)
  const firedRef = useRef(false)

  useEffect(() => {
    callbackRef.current = onEnter
  })

  useEffect(() => {
    const el = ref.current
    if (!el || firedRef.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((e) => e.isIntersecting && e.intersectionRatio >= threshold)
        if (!visible || firedRef.current) return
        firedRef.current = true
        observer.disconnect()
        callbackRef.current()
      },
      { threshold },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref, threshold])
}
