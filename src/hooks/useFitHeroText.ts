import { useLayoutEffect, useRef } from 'react'

const REFERENCE_SIZE = 100


/**
 * Fit-to-height typography for the hero: the vertical word spans exactly the frame height,
 * the corner word scales relative to that size (0.7x / 90% width on desktop, 0.36x / 42% width on mobile).
 * Styles are written imperatively to avoid a render per resize.
 */
export function useFitHeroText(contentKey: string) {
  /** Image frame whose height/width drive the typography. */
  const frameRef = useRef<HTMLDivElement>(null)
  /** Vertical (writing-mode: vertical-rl) element whose inline length must match the frame height. */
  const verticalRef = useRef<HTMLParagraphElement>(null)
  /** Inline span inside the vertical element, measured for the text length. */
  const verticalTextRef = useRef<HTMLSpanElement>(null)
  /** Corner label sized relative to the vertical text. */
  const cornerRef = useRef<HTMLParagraphElement>(null)

  useLayoutEffect(() => {
    const frameEl = frameRef.current
    const verticalEl = verticalRef.current
    const verticalTextEl = verticalTextRef.current
    const cornerEl = cornerRef.current
    if (!frameEl || !verticalEl || !verticalTextEl || !cornerEl) return

    let cancelled = false
    let rafId = 0
    let lastWidth = -1
    let lastHeight = -1

    const fit = (force = false) => {
      const { width, height } = frameEl.getBoundingClientRect()
      if (!height || !width) return
      if (!force && Math.abs(width - lastWidth) < 0.5 && Math.abs(height - lastHeight) < 0.5) return
      lastWidth = width
      lastHeight = height

      verticalEl.style.fontSize = `${REFERENCE_SIZE}px`
      const length = verticalTextEl.getBoundingClientRect().height
      // 0.94: the graffiti glyphs' swashes overflow their em box, keep them inside the frame.
      const verticalSize = length ? (REFERENCE_SIZE * height * 0.94) / length : REFERENCE_SIZE
      verticalEl.style.fontSize = `${verticalSize.toFixed(2)}px`

      const isMobile = width < 768
      const widthFactor = isMobile ? 0.42 : 0.9
      const verticalFactor = isMobile ? 0.36 : 0.7

      cornerEl.style.fontSize = `${REFERENCE_SIZE}px`
      const cornerWidth = cornerEl.getBoundingClientRect().width
      const maxByWidth = cornerWidth ? (REFERENCE_SIZE * width * widthFactor) / cornerWidth : REFERENCE_SIZE
      cornerEl.style.fontSize = `${Math.min(verticalSize * verticalFactor, maxByWidth).toFixed(2)}px`
    }

    const scheduleFit = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        rafId = 0
        if (!cancelled) fit()
      })
    }

    const onFontsDone = () => {
      if (!cancelled) fit(true)
    }

    fit(true)
    const observer = new ResizeObserver(scheduleFit)
    observer.observe(frameEl)

    const fonts = document.fonts
    fonts?.ready.then(onFontsDone)
    fonts?.addEventListener('loadingdone', onFontsDone)

    return () => {
      cancelled = true
      if (rafId) cancelAnimationFrame(rafId)
      observer.disconnect()
      fonts?.removeEventListener('loadingdone', onFontsDone)
    }
  }, [contentKey])

  return { frameRef, verticalRef, verticalTextRef, cornerRef }
}
