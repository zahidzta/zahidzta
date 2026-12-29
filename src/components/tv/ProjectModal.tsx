import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { FaChevronLeft, FaChevronRight, FaExpand, FaExternalLinkAlt, FaTimes } from 'react-icons/fa'
import type { Project } from '../../data/projects'
import { PLATFORM_ICONS, PLATFORM_LABELS } from '../../data/platforms'
import { useI18n } from '../../i18n/useI18n'
import { useMediaQuery, useReducedMotion } from '../../hooks/useMediaQuery'
import { useVideoPlayback } from '../../hooks/useVideoPlayback'

interface ProjectModalProps {
  projectIndex: number | null
  projects: Project[]
  onClose: () => void
  onSelectIndex: (index: number) => void
}

const navButtonClass =
  'items-center justify-center rounded-full border border-white/25 bg-black/85 text-white transition hover:border-white hover:bg-coal active:scale-95'

interface ProjectSlideContentProps {
  project: Project
  playing: boolean
  titleId?: string
  onOpenFullscreen: () => void
}

function ProjectSlideContent({ project, playing, titleId, onOpenFullscreen }: ProjectSlideContentProps) {
  const { t, lang } = useI18n()
  const videoRef = useRef<HTMLVideoElement>(null)
  useVideoPlayback(videoRef, playing)

  const isPortrait = project.orientation === 'portrait'

  return (
    <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start lg:gap-6">
      <div className="flex w-full shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black p-2 sm:p-3">
        <button
          type="button"
          onClick={onOpenFullscreen}
          aria-label={`${t.tv.modal.fullscreenVideo}: ${project.name}`}
          title={t.tv.modal.fullscreenVideo}
          className={
            isPortrait
              ? 'group relative mx-auto block aspect-[9/16] h-[50svh] max-h-[460px] w-auto max-w-full cursor-pointer overflow-hidden rounded-lg bg-black sm:h-[58svh] sm:max-h-[540px]'
              : 'group relative block aspect-video w-full cursor-pointer overflow-hidden rounded-lg bg-black'
          }
        >
          <video
            ref={videoRef}
            src={project.video}
            muted
            loop
            playsInline
            autoPlay={playing}
            preload="metadata"
            aria-hidden="true"
            className="h-full w-full object-contain"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/30 bg-black/75 text-xs text-white/90 backdrop-blur-sm transition group-hover:scale-105 group-hover:border-white group-hover:bg-black"
          >
            <FaExpand />
          </span>
        </button>
      </div>

      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex items-center gap-3.5">
          <img
            src={project.icon}
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 shrink-0 rounded-xl border border-white/15 bg-black p-1.5 object-contain"
            draggable={false}
          />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 id={titleId} className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {project.name}
              </h3>
              <span className="rounded-full border border-white/25 bg-black px-2.5 py-0.5 text-xs font-bold tracking-wider text-fog">
                v{project.version}
              </span>
            </div>
            <p className="mt-1 text-sm font-medium text-fog sm:text-base">{project.tagline[lang]}</p>
          </div>
        </div>

        <p className="text-sm leading-relaxed text-ash sm:text-base">{project.description[lang]}</p>

        <div>
          <h4 className="mb-2 text-xs font-bold tracking-[0.22em] text-smoke uppercase">{t.tv.modal.features}</h4>
          <ul className="flex flex-wrap gap-2">
            {project.features[lang].map((feature) => (
              <li
                key={feature}
                className="rounded-full border border-white/15 bg-black/70 px-3 py-1 text-xs font-medium text-fog"
              >
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-2 text-xs font-bold tracking-[0.22em] text-smoke uppercase">{t.tv.languages}</h4>
          <div
            className="flex h-2.5 w-full overflow-hidden rounded-full border border-white/15 bg-black"
            role="img"
            aria-label={project.languages.map((l) => `${l.name} ${l.percent}%`).join(', ')}
          >
            {project.languages.map((language) => (
              <span key={language.name} style={{ width: `${language.percent}%`, background: language.color }} />
            ))}
          </div>
          <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-fog">
            {project.languages.map((language) => (
              <li key={language.name} className="inline-flex items-center gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full border border-black/50"
                  style={{ background: language.color }}
                  aria-hidden="true"
                />
                <span>{language.name}</span>
                <span className="text-ash">{language.percent}%</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="mb-2 text-xs font-bold tracking-[0.22em] text-smoke uppercase">{t.tv.availableOn}</h4>
          <ul className="flex flex-wrap gap-2.5">
            {project.platforms.map((platform) => {
              const Icon = PLATFORM_ICONS[platform.id]
              const label = PLATFORM_LABELS[platform.id]
              return (
                <li
                  key={platform.id}
                  className={`inline-flex items-center gap-2 rounded-lg border border-white/15 bg-black/70 px-3 py-1.5 text-xs font-medium ${
                    platform.soon ? 'text-ash opacity-70' : 'text-white'
                  }`}
                >
                  <Icon aria-hidden="true" className="text-sm" />
                  <span>{label}</span>
                  {platform.soon && (
                    <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] tracking-wider text-fog uppercase">
                      {t.tv.soon}
                    </span>
                  )}
                </li>
              )
            })}
          </ul>
        </div>

        <div className="pt-1">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3 text-sm font-bold tracking-[0.14em] text-black uppercase transition hover:bg-fog sm:w-auto"
          >
            <span>{t.tv.modal.visitSite}</span>
            <FaExternalLinkAlt aria-hidden="true" className="text-xs" />
          </a>
        </div>
      </div>
    </div>
  )
}

export function ProjectModal({ projectIndex, projects, onClose, onSelectIndex }: ProjectModalProps) {
  const { t } = useI18n()
  const isDesktop = useMediaQuery('(min-width: 768px)')
  const reducedMotion = useReducedMotion()
  const [fullscreenProjectId, setFullscreenProjectId] = useState<string | null>(null)

  const trackRef = useRef<HTMLDivElement>(null)
  const wasOpenRef = useRef(false)
  const scrollRafRef = useRef(0)
  const programmaticTargetRef = useRef<number | null>(null)

  const isOpen = projectIndex !== null
  const project = isOpen ? projects[projectIndex] : null
  const isFullscreen = project !== null && fullscreenProjectId === project.id

  const handleClose = useCallback(() => {
    setFullscreenProjectId(null)
    onClose()
  }, [onClose])

  const handleSelectIndex = useCallback(
    (index: number) => {
      setFullscreenProjectId(null)
      onSelectIndex(index)
    },
    [onSelectIndex],
  )

  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useLayoutEffect(() => {
    if (!isOpen || projectIndex === null) {
      wasOpenRef.current = false
      programmaticTargetRef.current = null
      return
    }
    const track = trackRef.current
    if (!wasOpenRef.current) {
      wasOpenRef.current = true
      if (track && track.clientWidth > 0) {
        track.scrollLeft = projectIndex * track.clientWidth
      }
      return
    }
    if (!isDesktop && track && track.clientWidth > 0 && programmaticTargetRef.current === null) {
      const expected = projectIndex * track.clientWidth
      if (Math.abs(track.scrollLeft - expected) > track.clientWidth * 0.5) {
        track.scrollLeft = expected
      }
    }
  }, [isOpen, isDesktop, projectIndex])

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current)
    }
  }, [])

  useEffect(() => {
    if (projectIndex === null) return
    const count = projects.length
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        if (isFullscreen) {
          setFullscreenProjectId(null)
        } else {
          handleClose()
        }
      } else if (isFullscreen) {
        return
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        handleSelectIndex((projectIndex - 1 + count) % count)
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        handleSelectIndex((projectIndex + 1) % count)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [projectIndex, projects.length, isFullscreen, handleClose, handleSelectIndex])

  const handleTrackScroll = () => {
    if (projectIndex === null) return
    if (scrollRafRef.current) cancelAnimationFrame(scrollRafRef.current)
    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = 0
      const track = trackRef.current
      if (!track || track.clientWidth <= 0) return
      const width = track.clientWidth
      const target = programmaticTargetRef.current
      if (target !== null) {
        if (Math.abs(track.scrollLeft - target * width) <= 2) {
          programmaticTargetRef.current = null
        }
        return
      }
      const next = Math.max(0, Math.min(projects.length - 1, Math.round(track.scrollLeft / width)))
      if (next !== projectIndex) {
        handleSelectIndex(next)
      }
    })
  }

  const handleSelectDot = (index: number) => {
    const track = trackRef.current
    handleSelectIndex(index)
    if (track && track.clientWidth > 0) {
      programmaticTargetRef.current = index
      track.scrollTo({
        left: index * track.clientWidth,
        behavior: reducedMotion ? 'auto' : 'smooth',
      })
    }
  }

  if (projectIndex === null || !project) return null

  const prevIndex = (projectIndex - 1 + projects.length) % projects.length
  const nextIndex = (projectIndex + 1) % projects.length
  const indexLabel = `${String(projectIndex + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
      onClick={handleClose}
    >
      <div className="relative flex max-h-[94svh] w-full max-w-6xl items-center justify-center gap-3 md:gap-5">
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            handleSelectIndex(prevIndex)
          }}
          aria-label={t.tv.modal.previous}
          className={`${navButtonClass} hidden h-12 w-12 shrink-0 text-lg md:inline-flex`}
        >
          <FaChevronLeft aria-hidden="true" />
        </button>

        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={(event) => event.stopPropagation()}
          className="flex max-h-[94svh] w-full flex-col overflow-hidden rounded-2xl border border-white/20 bg-night text-white shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
        >
          <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:px-6">
            <span className="font-osd shrink-0 text-lg tracking-[0.18em] text-fog">{indexLabel}</span>

            <div className="flex min-w-0 flex-col items-center gap-1 md:hidden">
              <div className="flex items-center gap-1">
                {projects.map((item, idx) => {
                  const active = idx === projectIndex
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectDot(idx)}
                      aria-label={`${t.tv.modal.selectProject} ${idx + 1}: ${item.name}`}
                      aria-current={active ? 'true' : undefined}
                      className="flex h-6 items-center justify-center px-1"
                    >
                      <span
                        aria-hidden="true"
                        className={`block h-1.5 rounded-full transition-all ${
                          active ? 'w-5 bg-white' : 'w-1.5 bg-white/35'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
              <span className="text-[11px] leading-none font-medium tracking-wider text-ash">
                {t.tv.modal.swipeHint}
              </span>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label={t.tv.modal.close}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-black/70 text-fog transition hover:border-white hover:text-white"
            >
              <FaTimes aria-hidden="true" />
            </button>
          </div>

          <div
            ref={trackRef}
            onScroll={handleTrackScroll}
            onTouchStart={() => {
              programmaticTargetRef.current = null
            }}
            onPointerDown={() => {
              programmaticTargetRef.current = null
            }}
            className="flex min-h-0 w-full flex-1 snap-x snap-mandatory overflow-x-auto [scrollbar-width:none] md:hidden [&::-webkit-scrollbar]:hidden"
          >
            {projects.map((item, idx) => (
              <div key={item.id} className="w-full shrink-0 snap-center snap-always overflow-y-auto p-4 sm:p-6">
                <ProjectSlideContent
                  project={item}
                  playing={!isDesktop && idx === projectIndex && !isFullscreen}
                  titleId={!isDesktop && idx === projectIndex ? 'project-modal-title' : undefined}
                  onOpenFullscreen={() => setFullscreenProjectId(item.id)}
                />
              </div>
            ))}
          </div>

          <div className="hidden min-h-0 flex-1 overflow-y-auto p-6 md:block">
            <ProjectSlideContent
              project={project}
              playing={isDesktop && !isFullscreen}
              titleId={isDesktop ? 'project-modal-title' : undefined}
              onOpenFullscreen={() => setFullscreenProjectId(project.id)}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation()
            handleSelectIndex(nextIndex)
          }}
          aria-label={t.tv.modal.next}
          className={`${navButtonClass} hidden h-12 w-12 shrink-0 text-lg md:inline-flex`}
        >
          <FaChevronRight aria-hidden="true" />
        </button>
      </div>

      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${t.tv.modal.fullscreenVideo}: ${project.name}`}
          onClick={(event) => {
            event.stopPropagation()
            setFullscreenProjectId(null)
          }}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black p-2 sm:p-6"
        >
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              setFullscreenProjectId(null)
            }}
            aria-label={t.tv.modal.closeFullscreen}
            className="fixed top-4 right-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/80 text-white transition hover:border-white hover:bg-coal"
          >
            <FaTimes aria-hidden="true" className="text-lg" />
          </button>
          <video
            key={project.id}
            src={project.video}
            muted
            loop
            playsInline
            autoPlay
            controls
            onClick={(event) => event.stopPropagation()}
            className="h-auto max-h-[96svh] w-auto max-w-[96vw] rounded-lg object-contain"
          />
        </div>
      )}
    </div>
  )
}
