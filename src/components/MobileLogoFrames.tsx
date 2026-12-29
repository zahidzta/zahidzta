import { useEffect, useState } from 'react'
import { media } from '../media'

const FRAME_MS = 420
const HOLD_MS = 900

/** Frame-by-frame "zahid" spelled with hand-drawn letters, one visible at a time. */
export function MobileLogoFrames({ className = '' }: { className?: string }) {
  const [frame, setFrame] = useState(0)
  const letters = media.letters

  useEffect(() => {
    const isLast = frame === letters.length - 1
    const timer = window.setTimeout(
      () => setFrame((current) => (current + 1) % letters.length),
      isLast ? FRAME_MS + HOLD_MS : FRAME_MS,
    )
    return () => window.clearTimeout(timer)
  }, [frame, letters.length])

  return (
    <span role="img" aria-label="zahid" className={`relative block h-12 w-24 ${className}`}>
      {letters.map((src, index) => (
        <img
          key={src}
          src={src}
          alt=""
          width={80}
          height={45}
          className={`absolute inset-0 h-full w-full object-contain invert ${index === frame ? 'opacity-100' : 'opacity-0'}`}
        />
      ))}
    </span>
  )
}
