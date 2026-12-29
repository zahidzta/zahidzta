import { useRef, type CSSProperties, type MouseEvent } from 'react'
import { media } from '../../media'
import type { Project } from '../../data/projects'
import { PLATFORM_ICONS, PLATFORM_LABELS } from '../../data/platforms'
import { useVideoPlayback } from '../../hooks/useVideoPlayback'
import { useI18n } from '../../i18n/useI18n'

interface InfomercialProps {
  project: Project
  playing: boolean
  onOpenProject: () => void
}

/** Builds a CSS `clip-path` polygon for a starburst with `points` spikes. */
function starburst(points: number, outer = 50, inner = 40): string {
  const vertices: string[] = []
  for (let i = 0; i < points * 2; i++) {
    const radius = i % 2 === 0 ? outer : inner
    const angle = (Math.PI * i) / points - Math.PI / 2
    const x = 50 + radius * Math.cos(angle)
    const y = 50 + radius * Math.sin(angle)
    vertices.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`)
  }
  return `polygon(${vertices.join(', ')})`
}

const BURST_16_STYLE: CSSProperties = { clipPath: starburst(16) }
const BURST_12_STYLE: CSSProperties = { clipPath: starburst(12, 50, 38) }
const BURST_14_STYLE: CSSProperties = { clipPath: starburst(14, 50, 39) }

function shortDomain(url: string): string {
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '')
}

interface DemoVideoButtonProps {
  project: Project
  playing: boolean
  onOpenProject: () => void
  className: string
}

function handleSurfaceClick(event: MouseEvent<HTMLDivElement>, onOpenProject: () => void) {
  if ((event.target as HTMLElement).closest('a')) return
  onOpenProject()
}

function DemoVideoButton({ project, playing, onOpenProject, className }: DemoVideoButtonProps) {
  const { t } = useI18n()
  const videoRef = useRef<HTMLVideoElement>(null)
  useVideoPlayback(videoRef, playing)

  return (
    <button
      type="button"
      className={`info-video-btn ${className}`}
      onClick={(event) => {
        event.stopPropagation()
        onOpenProject()
      }}
      aria-label={`${t.tv.expandVideo}: ${project.name}`}
      title={t.tv.expandVideo}
    >
      <video ref={videoRef} src={project.video} muted loop playsInline preload="metadata" aria-hidden="true" />
    </button>
  )
}

interface LanguageStatsProps {
  project: Project
  className?: string
  showLabel?: boolean
}

function LanguageStats({ project, className = '', showLabel = false }: LanguageStatsProps) {
  const { t } = useI18n()

  return (
    <div className={`info-langs ${className}`}>
      {showLabel && <p className="info__label">{t.tv.languages}</p>}
      <div
        className="info__bar"
        role="img"
        aria-label={project.languages.map((l) => `${l.name} ${l.percent}%`).join(', ')}
      >
        {project.languages.map((language) => (
          <span key={language.name} style={{ width: `${language.percent}%`, background: language.color }} />
        ))}
      </div>
      <ul className="info__chips">
        {project.languages.map((language) => (
          <li key={language.name}>
            <i style={{ background: language.color }} aria-hidden="true" />
            {language.name} <b>{language.percent}%</b>
          </li>
        ))}
      </ul>
    </div>
  )
}

interface PlatformRowProps {
  project: Project
  className?: string
  showLabels?: boolean
}

function PlatformRow({ project, className = 'info__platforms', showLabels = true }: PlatformRowProps) {
  const { t } = useI18n()

  return (
    <ul className={className}>
      {project.platforms.map((platform) => {
        const Icon = PLATFORM_ICONS[platform.id]
        const label = PLATFORM_LABELS[platform.id]
        return (
          <li key={platform.id} data-soon={platform.soon || undefined} title={label}>
            <Icon aria-hidden="true" />
            {showLabels && <span>{platform.soon ? `${label} · ${t.tv.soon}` : label}</span>}
          </li>
        )
      })}
    </ul>
  )
}

function ClassicInfomercial({ project, playing, onOpenProject }: InfomercialProps) {
  const { t, lang } = useI18n()
  const ticker = [...project.features[lang], t.tv.price].join('  ✦  ')

  return (
    <div className="info info--classic" onClick={(event) => handleSurfaceClick(event, onOpenProject)}>
      <div className="info__marquee info__marquee--top" aria-hidden="true">
        <div className="marquee-track">
          <span>{`${t.tv.marquee} ${t.tv.marquee}`}</span>
          <span>{`${t.tv.marquee} ${t.tv.marquee}`}</span>
        </div>
      </div>

      <div className="info__main">
        <div className="info__media">
          <DemoVideoButton
            project={project}
            playing={playing}
            onOpenProject={onOpenProject}
            className={`info__frame info__frame--${project.orientation}`}
          />
          <span className="info__sticker" style={BURST_12_STYLE}>
            {t.tv.demoSticker}
          </span>
          <p className="info__phone">
            {t.tv.callLabel} <strong>1-800-ZAHIDZTA</strong>
          </p>
        </div>

        <div className="info__copy">
          <div className="info__title">
            <img src={project.icon} alt="" className="info__icon" draggable={false} />
            <h3 className="info__name">{project.name}</h3>
          </div>
          <p className="info__tagline">{project.tagline[lang]}</p>
          <p className="info__desc">{project.description[lang]}</p>

          <LanguageStats project={project} showLabel />

          <div className="info__bottom">
            <div className="info__actions">
              <div>
                <p className="info__label">{t.tv.availableOn}</p>
                <PlatformRow project={project} />
              </div>

              <a
                className="info__cta"
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
              >
                <span>{t.tv.ctaLead}</span>
                <span aria-hidden="true">→</span>
                <span>{t.tv.ctaAction}</span>
              </a>
            </div>

            <div className="info__badge-wrap">
              <div className="info__badge" style={BURST_16_STYLE}>
                <span>v{project.version}</span>
                <small>{t.tv.newBadge}</small>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="info__marquee info__marquee--bottom" aria-hidden="true">
        <div className="marquee-track marquee-track--reverse">
          <span>{`${ticker}  ✦  ${ticker}  ✦  `}</span>
          <span>{`${ticker}  ✦  ${ticker}  ✦  `}</span>
        </div>
      </div>
    </div>
  )
}

function HotlineInfomercial({ project, playing, onOpenProject }: InfomercialProps) {
  const { t, lang } = useI18n()

  return (
    <div className="info info--hotline" onClick={(event) => handleSurfaceClick(event, onOpenProject)}>
      <div className="hotline__top">
        <div className="hotline__media">
          <ul className="hotline__tags" aria-hidden="true">
            {t.tv.variants.hotlineTags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
          <DemoVideoButton
            project={project}
            playing={playing}
            onOpenProject={onOpenProject}
            className="hotline__stamp"
          />
        </div>

        <div className="hotline__head">
          <div className="hotline__brand">
            <img src={project.icon} alt="" className="hotline__icon" draggable={false} />
            <h3 className="hotline__title">{project.name}</h3>
          </div>
          <p className="hotline__tagline">{project.tagline[lang]}</p>
          <div className="hotline__bursts">
            <div className="hotline__burst-wrap hotline__burst-wrap--pink">
              <div className="hotline__burst hotline__burst--pink" style={BURST_14_STYLE}>
                <span>v{project.version}</span>
                <small>{t.tv.newBadge}</small>
              </div>
            </div>
            <div className="hotline__burst-wrap hotline__burst-wrap--yellow">
              <div className="hotline__burst hotline__burst--yellow" style={BURST_12_STYLE}>
                <span>{t.tv.demoSticker}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <a
        className="hotline__banner"
        href={project.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={(event) => event.stopPropagation()}
      >
        <strong className="hotline__number">1-800-{project.name.toUpperCase()}</strong>
        <span className="hotline__cta">
          {t.tv.ctaLead} <span aria-hidden="true">→</span> {t.tv.ctaAction}
        </span>
      </a>

      <div className="hotline__footer">
        <p className="hotline__desc">{project.description[lang]}</p>
        <div className="hotline__meta">
          <LanguageStats project={project} className="hotline__langs" />
          <PlatformRow project={project} className="hotline__platforms" />
        </div>
      </div>
    </div>
  )
}

function PaymentsInfomercial({ project, playing, onOpenProject }: InfomercialProps) {
  const { t, lang } = useI18n()
  const domain = shortDomain(project.url).toUpperCase()
  const primaryPlatform = PLATFORM_LABELS[project.platforms[0]?.id ?? 'android'].toUpperCase()

  return (
    <div className="info info--payments" onClick={(event) => handleSurfaceClick(event, onOpenProject)}>
      <div className="payments__top">
        <div className="payments__media">
          <DemoVideoButton
            project={project}
            playing={playing}
            onOpenProject={onOpenProject}
            className="payments__studio"
          />
          <span className="payments__demo-tag">{t.tv.demoSticker}</span>
        </div>

        <div className="payments__offer">
          <div className="payments__eyebrow">
            <p className="payments__lead">{t.tv.variants.paymentsLead}</p>
            <h3 className="payments__name">{project.name}</h3>
          </div>

          <div className="payments__price">
            <span className="payments__dollar">$0</span>
            <sup className="payments__cents">00</sup>
            <span className="payments__free">{t.tv.variants.freeWord}</span>
          </div>

          <div className="payments__card-strip">
            <span className="payments__mini-badge payments__mini-badge--ver">v{project.version}</span>
            <span className="payments__mini-badge payments__mini-badge--icon">
              <img src={project.icon} alt="" draggable={false} />
            </span>
            <PlatformRow project={project} className="payments__mini-platforms" showLabels={false} />
          </div>

          <p className="payments__desc">{project.description[lang]}</p>
          <LanguageStats project={project} className="payments__langs" />
        </div>
      </div>

      <div className="payments__bottom">
        <div className="payments__tv-badge" aria-hidden="true">
          <small>{t.tv.variants.asSeenOn}</small>
          <strong>{primaryPlatform}</strong>
        </div>

        <div className="payments__call">
          <p className="payments__domain">{domain}</p>
          <a
            className="payments__cta"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => event.stopPropagation()}
          >
            <span>{t.tv.ctaLead}</span>
            <span aria-hidden="true">→</span>
            <span>{t.tv.ctaAction}</span>
          </a>
          <p className="payments__tagline">{project.tagline[lang]}</p>
        </div>
      </div>
    </div>
  )
}

function CloudsInfomercial({ project, playing, onOpenProject }: InfomercialProps) {
  const { t, lang } = useI18n()
  const bgStyle: CSSProperties = {
    backgroundImage: `linear-gradient(180deg, rgba(24, 10, 56, 0.56) 0%, rgba(36, 18, 72, 0.42) 50%, rgba(18, 8, 42, 0.72) 100%), url("${media.clouds}")`,
  }

  return (
    <div className="info info--clouds" style={bgStyle} onClick={(event) => handleSurfaceClick(event, onOpenProject)}>
      <div className="clouds__top">
        <div className="clouds__media">
          <DemoVideoButton
            project={project}
            playing={playing}
            onOpenProject={onOpenProject}
            className="clouds__sleeve"
          />
          <span className="clouds__demo">{t.tv.demoSticker}</span>
        </div>

        <div className="clouds__hero">
          <p className="clouds__only">{t.tv.variants.cloudsOnly}</p>
          <h3 className="clouds__title">{project.name}</h3>
          <p className="clouds__version">v{project.version}</p>
          <p className="clouds__order">{t.tv.variants.cloudsOrderCall}</p>
        </div>

        <div className="clouds__side">
          <div className="clouds__stamp-row">
            <img src={project.icon} alt="" className="clouds__icon" draggable={false} />
            <span className="clouds__free">{t.tv.variants.freeExclaim}</span>
          </div>
          <LanguageStats project={project} className="clouds__langs" />
        </div>
      </div>

      <div className="clouds__chrome-bar">
        <a
          className="clouds__cta"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          <span>{t.tv.ctaLead}</span>
          <span aria-hidden="true">→</span>
          <span>{t.tv.ctaAction}</span>
        </a>
      </div>

      <div className="clouds__bottom">
        <PlatformRow project={project} className="clouds__cards" />
        <p className="clouds__tagline">{project.tagline[lang]}</p>
        <p className="clouds__desc">{project.description[lang]}</p>
      </div>
    </div>
  )
}

function PromoInfomercial({ project, playing, onOpenProject }: InfomercialProps) {
  const { t, lang } = useI18n()
  const domain = shortDomain(project.url)

  return (
    <div className="info info--promo" onClick={(event) => handleSurfaceClick(event, onOpenProject)}>
      <div className="promo__banner promo__banner--top">
        <p className="promo__headline">{t.tv.variants.promoBanner}</p>
      </div>

      <div className="promo__split">
        <div className="promo__left">
          <DemoVideoButton
            project={project}
            playing={playing}
            onOpenProject={onOpenProject}
            className="promo__video"
          />
          <div className="promo__pill">
            <img src={project.icon} alt="" className="promo__icon" draggable={false} />
            <h3 className="promo__name">{project.name}</h3>
          </div>
          <p className="promo__tagline">{project.tagline[lang]}</p>
        </div>

        <div className="promo__right">
          <div className="promo__free-block">
            <p className="promo__free">{t.tv.variants.freeExclaim}</p>
            <p className="promo__sub">
              (v{project.version} {t.tv.variants.openSource})
            </p>
          </div>
          <p className="promo__desc">{project.description[lang]}</p>
          <LanguageStats project={project} className="promo__langs" />
          <PlatformRow project={project} className="promo__platforms" />
        </div>
      </div>

      <div className="promo__banner promo__banner--bottom">
        <span className="promo__url">{domain}</span>
        <a
          className="promo__cta"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => event.stopPropagation()}
        >
          <span>{t.tv.ctaLead}</span>
          <span aria-hidden="true">→</span>
          <span>{t.tv.ctaAction}</span>
        </a>
      </div>
    </div>
  )
}

/** "Call now!" style infomercial for one project (TV input), styled per project variant. */
export function Infomercial(props: InfomercialProps) {
  switch (props.project.variant) {
    case 'classic':
      return <ClassicInfomercial {...props} />
    case 'hotline':
      return <HotlineInfomercial {...props} />
    case 'payments':
      return <PaymentsInfomercial {...props} />
    case 'clouds':
      return <CloudsInfomercial {...props} />
    case 'promo':
      return <PromoInfomercial {...props} />
  }
}
