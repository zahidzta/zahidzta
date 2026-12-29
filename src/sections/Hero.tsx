import { media } from '../media'
import { useI18n } from '../i18n/useI18n'
import { useFitHeroText } from '../hooks/useFitHeroText'

export function Hero() {
  const { t } = useI18n()
  const { frameRef, verticalRef, verticalTextRef, cornerRef } = useFitHeroText(t.hero.portfolio)

  return (
    <section id="inicio" className="relative w-full overflow-x-clip pt-[var(--header-height)] pb-4 md:min-h-svh md:pb-10">
      <h1 className="sr-only">{t.hero.heading}</h1>
      <div ref={frameRef} className="hero-frame reveal relative w-full">
        <picture className="absolute inset-0 block h-full w-full">
          <source media="(max-width: 767px)" srcSet={media.heroPhotoMobile} />
          <img
            src={media.heroPhoto}
            alt={t.hero.photoAlt}
            width={1380}
            height={776}
            fetchPriority="high"
            decoding="async"
            className="h-full w-full object-cover object-center"
          />
        </picture>
        <p ref={verticalRef} aria-hidden="true" className="hero-vertical reveal-fade font-tag text-white">
          <span ref={verticalTextRef}>{t.hero.portfolio}</span>
        </p>
        <p ref={cornerRef} aria-hidden="true" className="hero-corner reveal-fade font-tag text-white">
          ZAHIDZTA
        </p>
      </div>
    </section>
  )
}
