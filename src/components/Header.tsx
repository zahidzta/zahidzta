import type { MouseEvent } from 'react'
import { media } from '../media'
import { useI18n } from '../i18n/useI18n'
import { useReducedMotion } from '../hooks/useMediaQuery'
import { LanguageSwitch } from './LanguageSwitch'
import { MobileLogoFrames } from './MobileLogoFrames'

export function Header() {
  const { t } = useI18n()
  const reducedMotion = useReducedMotion()

  const scrollToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })
  }

  return (
    <header className="site-header pointer-events-none fixed inset-x-0 top-0 z-50 h-20 md:h-[108px]">
      <div className="mx-auto flex h-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:px-10">
        <a
          href="#inicio"
          onClick={scrollToTop}
          aria-label={t.header.home}
          className="pointer-events-auto flex items-center rounded-sm drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]"
        >
          <img
            src={media.zahidLogo}
            alt=""
            width={250}
            height={141}
            className="header-logo-wiggle hidden h-[84px] w-auto invert md:block"
          />
          <MobileLogoFrames className="md:hidden" />
        </a>
        <div className="pointer-events-auto">
          <LanguageSwitch />
        </div>
      </div>
    </header>
  )
}
