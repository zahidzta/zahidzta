import { useEffect, useRef, useState } from 'react'
import { media } from '../media'
import { useMediaQuery } from '../hooks/useMediaQuery'

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'
/** Fingertip position inside the 48x48 cursor art. */
const HOTSPOT_X = 3
const HOTSPOT_Y = 7
const TIRED_AFTER_MS = 5000

type CursorMode = 'idle' | 'tired' | 'click'

/**
 * Safari (and some WebKit builds) cannot render VP9 alpha WebM: it would draw an opaque
 * black square. In that case only the static PNG is used.
 */
function supportsAlphaWebm(): boolean {
  if (typeof document === 'undefined') return false
  const ua = navigator.userAgent
  const isSafari = /safari/i.test(ua) && !/chrome|chromium|crios|edg|opr|fxios|firefox|android/i.test(ua)
  if (isSafari) return false
  return document.createElement('video').canPlayType('video/webm; codecs="vp9"') !== ''
}

export function CustomCursor() {
  const finePointer = useMediaQuery(FINE_POINTER_QUERY)
  return finePointer ? <CursorLayer /> : null
}

function CursorLayer() {
  const rootRef = useRef<HTMLDivElement>(null)
  const tiredRef = useRef<HTMLVideoElement>(null)
  const clickRef = useRef<HTMLVideoElement>(null)
  const [animated] = useState(supportsAlphaWebm)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const tired = tiredRef.current
    const click = clickRef.current
    const html = document.documentElement
    html.classList.add('has-custom-cursor')

    let videosUsable = animated && !!tired && !!click
    let mode: CursorMode = 'idle'
    let x = -100
    let y = -100
    let frame = 0
    let tiredTimer = 0

    const applyMode = (next: CursorMode) => {
      mode = next
      root.dataset.mode = next
      if (next !== 'tired') tired?.pause()
      if (next !== 'click') click?.pause()
    }

    const fallbackToStatic = () => {
      videosUsable = false
      applyMode('idle')
    }

    const enterTired = () => {
      if (!videosUsable || !tired || mode !== 'idle') return
      applyMode('tired')
      tired.currentTime = 0
      tired.play().catch(() => applyMode('idle'))
    }

    const restartTiredTimer = () => {
      window.clearTimeout(tiredTimer)
      tiredTimer = window.setTimeout(enterTired, TIRED_AFTER_MS)
    }

    const render = () => {
      frame = 0
      root.style.transform = `translate3d(${x - HOTSPOT_X}px, ${y - HOTSPOT_Y}px, 0)`
    }

    const track = (event: PointerEvent) => {
      x = event.clientX
      y = event.clientY
      if (!frame) frame = requestAnimationFrame(render)
      root.dataset.visible = 'true'
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      track(event)
      if (mode === 'tired') applyMode('idle')
      restartTiredTimer()
    }

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      track(event)
      restartTiredTimer()
      if (!videosUsable || !click) {
        applyMode('idle')
        return
      }
      applyMode('click')
      click.currentTime = 0
      click.play().catch(() => applyMode('idle'))
    }

    const onClickEnded = () => {
      if (mode !== 'click') return
      applyMode('idle')
      restartTiredTimer()
    }

    const onTiredEnded = () => {
      if (mode !== 'tired') return
      applyMode('idle')
      restartTiredTimer()
    }

    const hide = () => {
      root.dataset.visible = 'false'
    }
    const onMouseOut = (event: MouseEvent) => {
      if (!event.relatedTarget) hide()
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('mouseout', onMouseOut)
    html.addEventListener('mouseleave', hide)
    window.addEventListener('blur', hide)
    click?.addEventListener('ended', onClickEnded)
    click?.addEventListener('error', fallbackToStatic)
    tired?.addEventListener('ended', onTiredEnded)
    tired?.addEventListener('error', fallbackToStatic)
    restartTiredTimer()

    return () => {
      html.classList.remove('has-custom-cursor')
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('mouseout', onMouseOut)
      html.removeEventListener('mouseleave', hide)
      window.removeEventListener('blur', hide)
      click?.removeEventListener('ended', onClickEnded)
      click?.removeEventListener('error', fallbackToStatic)
      tired?.removeEventListener('ended', onTiredEnded)
      tired?.removeEventListener('error', fallbackToStatic)
      window.clearTimeout(tiredTimer)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [animated])

  return (
    <div ref={rootRef} className="cursor" data-mode="idle" data-visible="false" aria-hidden="true">
      <img className="cursor__layer cursor__idle" src={media.cursorPng} alt="" width={48} height={48} draggable={false} />
      {animated && (
        <>
          <video
            ref={tiredRef}
            className="cursor__layer cursor__tired"
            src={media.cursorTired}
            muted
            playsInline
            preload="auto"
            width={48}
            height={48}
          />
          <video
            ref={clickRef}
            className="cursor__layer cursor__click"
            src={media.cursorClick}
            muted
            playsInline
            preload="auto"
            width={48}
            height={48}
          />
        </>
      )}
    </div>
  )
}
