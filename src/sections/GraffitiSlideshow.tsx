import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { media } from '../media'
import { useI18n } from '../i18n/useI18n'
import { useInView } from '../hooks/useInView'
import { useReducedMotion } from '../hooks/useMediaQuery'

const SLIDE_MS = 1000
const SLIDE_MS_REDUCED = 2500

export function GraffitiSlideshow() {
  const { t } = useI18n()
  const boxRef = useRef<HTMLDivElement>(null)
  const inView = useInView(boxRef)
  const reducedMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const photos = media.slideshowPhotos

  useEffect(() => {
    if (!inView) return
    const interval = window.setInterval(
      () => setActive((index) => (index + 1) % photos.length),
      reducedMotion ? SLIDE_MS_REDUCED : SLIDE_MS,
    )
    return () => window.clearInterval(interval)
  }, [inView, reducedMotion, photos.length])

  const maskStyle = { '--mask': `url("${media.graffitiMask}")` } as CSSProperties

  return (
    <section id="zahidzta" className="flex justify-center px-4 pt-14 pb-20 sm:pt-[88px] sm:pb-28">
      <h2 className="sr-only">{t.graffiti.heading}</h2>
      <div ref={boxRef} className="graffiti-box">
        <div className="graffiti-mask" style={maskStyle} aria-hidden="true">
          {photos.map((src, index) => (
            <img
              key={src}
              src={src}
              alt=""
              width={980}
              height={551}
              loading="lazy"
              decoding="async"
              data-active={index === active}
              className="graffiti-photo"
            />
          ))}
          <div className="graffiti-vignette" />
        </div>
        <img src={media.graffitiSvg} alt="" aria-hidden="true" className="graffiti-outline" draggable={false} />
      </div>
    </section>
  )
}
