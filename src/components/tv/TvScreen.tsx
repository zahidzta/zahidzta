import { useEffect, useRef, useState, type TouchEvent } from 'react'
import { media } from '../../media'
import type { Channel } from '../../data/channels'
import type { TvState } from '../../hooks/useTvState'
import { useVideoPlayback } from '../../hooks/useVideoPlayback'
import { useI18n } from '../../i18n/useI18n'
import { Infomercial } from './Infomercial'
import { RetroClip } from './RetroClip'
import { VhsPlayback } from './VhsPlayback'
import { TvOsd } from './TvOsd'
import { PowerStar } from './PowerStar'

const RING_DELAY_MS = 5000
const SWIPE_THRESHOLD_PX = 45

interface TvScreenProps {
  state: TvState
  channel: Channel
  /** Whether the TV is inside the viewport and unobscured (videos pause when false). */
  visible: boolean
  onOpenProject: (projectIndex: number) => void
  onChannelNext?: () => void
  onChannelPrev?: () => void
}

export function TvScreen({ state, channel, visible, onOpenProject, onChannelNext, onChannelPrev }: TvScreenProps) {
  const { t } = useI18n()
  const staticRef = useRef<HTMLVideoElement>(null)
  const ringRef = useRef<HTMLVideoElement>(null)
  const touchStartRef = useRef<{ x: number; y: number } | null>(null)
  const suppressClickRef = useRef(false)
  const [ringActive, setRingActive] = useState(false)

  useVideoPlayback(staticRef, state.staticOn && visible)

  const ringEligible = state.power === 'off' && visible
  const ringPlaying = ringEligible && ringActive

  // Reset easter-egg state immediately whenever the TV turns on or leaves the viewport.
  useEffect(() => {
    if (!ringEligible) return
    const video = ringRef.current
    return () => {
      setRingActive(false)
      if (video) {
        video.pause()
        video.currentTime = 0
      }
    }
  }, [ringEligible])

  // Wait 5s on black screen, then play `the ring.webm` once; when it ends, repeat the 5s cycle.
  useEffect(() => {
    const video = ringRef.current
    if (!ringEligible) {
      if (video) {
        video.pause()
        video.currentTime = 0
      }
      return
    }

    if (!ringActive) {
      const timer = window.setTimeout(() => setRingActive(true), RING_DELAY_MS)
      return () => window.clearTimeout(timer)
    }

    if (video) {
      video.currentTime = 0
      video.muted = true
      video.play().catch(() => setRingActive(false))
    }

    return () => {
      if (video) {
        video.pause()
        video.currentTime = 0
      }
    }
  }, [ringEligible, ringActive])

  const handleRingEnded = () => {
    const video = ringRef.current
    if (video) {
      video.pause()
      video.currentTime = 0
    }
    setRingActive(false)
  }

  const showPicture = state.power !== 'off'
  const playing = state.power === 'on' && visible && !state.staticOn
  const canOpenProject = state.power === 'on' && !state.staticOn
  const channelLabel = String(state.channel + 1).padStart(2, '0')
  const channelName = channel.kind === 'project' ? channel.project.name : channel.title

  const handleOpenProject = (projectIndex: number) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false
      return
    }
    if (!canOpenProject) return
    onOpenProject(projectIndex)
  }

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    suppressClickRef.current = false
    if (state.power !== 'on' || event.touches.length !== 1) {
      touchStartRef.current = null
      return
    }
    const touch = event.touches[0]
    touchStartRef.current = { x: touch.clientX, y: touch.clientY }
  }

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current
    touchStartRef.current = null
    if (!start || state.power !== 'on') return
    const touch = event.changedTouches[0]
    if (!touch) return
    const dx = touch.clientX - start.x
    const dy = touch.clientY - start.y
    if (Math.abs(dx) > SWIPE_THRESHOLD_PX && Math.abs(dy) < Math.abs(dx)) {
      suppressClickRef.current = true
      if (dx < 0) {
        onChannelNext?.()
      } else {
        onChannelPrev?.()
      }
    }
  }

  return (
    <div
      className="tv-screen"
      data-power={state.power}
      data-ring={ringPlaying}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {showPicture && (
        <div className="tv-picture">
          <div className="tv-picture__content">
            {state.input === 'tv' ? (
              channel.kind === 'project' ? (
                <Infomercial
                  key={channel.project.id}
                  project={channel.project}
                  playing={playing}
                  onOpenProject={() => handleOpenProject(channel.projectIndex)}
                />
              ) : (
                <RetroClip key={channel.id} clip={channel} playing={playing} />
              )
            ) : channel.kind === 'project' ? (
              <VhsPlayback
                key={channel.project.id}
                name={channel.project.name}
                video={channel.project.video}
                playing={playing}
                onOpenProject={() => handleOpenProject(channel.projectIndex)}
              />
            ) : (
              <VhsPlayback key={channel.id} name={channel.title} video={channel.video} playing={playing} />
            )}
          </div>
        </div>
      )}

      <video
        ref={ringRef}
        className="tv-ring"
        data-on={ringPlaying}
        src={media.theRing}
        muted
        playsInline
        preload="metadata"
        onEnded={handleRingEnded}
        aria-hidden="true"
      />

      <video
        ref={staticRef}
        className="tv-static"
        data-on={state.staticOn}
        src={media.tvStatic}
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {state.power === 'on' && (
        <TvOsd
          channel={channelLabel}
          input={state.input}
          volume={state.volume}
          showChannel={state.osdChannel > 0}
          showVolume={state.osdVolume > 0}
          showInput={state.osdInput > 0}
        />
      )}

      <div className="crt" aria-hidden="true">
        <div className="crt__scanlines" />
        <div className="crt__roll" />
        <div className="crt__flicker" />
        <div className="crt__vignette" />
        <div className="crt__glare" />
      </div>

      <PowerStar power={state.power} />

      <p className="sr-only" aria-live="polite">
        {state.power === 'off' ? t.tv.screenOff : `${t.tv.channel} ${channelLabel}: ${channelName}`}
      </p>
    </div>
  )
}
