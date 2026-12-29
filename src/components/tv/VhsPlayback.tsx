import { useEffect, useRef, useState } from 'react'
import { useVideoPlayback } from '../../hooks/useVideoPlayback'
import { useI18n } from '../../i18n/useI18n'

interface VhsPlaybackProps {
  name: string
  video: string
  playing: boolean
  onOpenProject?: () => void
}

function formatCounter(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600)
  const m = Math.floor((totalSeconds % 3600) / 60)
  const s = totalSeconds % 60
  return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`
}

/** "VIDEO 1" input: the channel's video played back like a VHS tape. */
export function VhsPlayback({ name, video, playing, onOpenProject }: VhsPlaybackProps) {
  const { t } = useI18n()
  const videoRef = useRef<HTMLVideoElement>(null)
  const [seconds, setSeconds] = useState(0)
  useVideoPlayback(videoRef, playing)

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000)
    return () => window.clearInterval(timer)
  }, [playing])

  return (
    <div
      className="vhs"
      data-interactive={onOpenProject ? 'true' : undefined}
      onClick={onOpenProject}
    >
      {onOpenProject ? (
        <button
          type="button"
          className="vhs__trigger"
          onClick={(event) => {
            event.stopPropagation()
            onOpenProject()
          }}
          aria-label={`${t.tv.expandVideo}: ${name}`}
        >
          <video ref={videoRef} src={video} muted loop playsInline preload="metadata" aria-hidden="true" />
        </button>
      ) : (
        <video ref={videoRef} src={video} muted loop playsInline preload="metadata" aria-hidden="true" />
      )}
      <div className="vhs__tracking" aria-hidden="true" />
      <div className="vhs__noise" aria-hidden="true" />
      <p className="vhs__osd vhs__counter">SP {formatCounter(seconds)}</p>
      <p className="vhs__osd vhs__play">{playing ? '▶ PLAY' : '❚❚ PAUSE'}</p>
      <p className="vhs__osd vhs__title">{name.toUpperCase()}.VHS</p>
      {onOpenProject && (
        <p className="vhs__hint" aria-hidden="true">
          {t.tv.vhsExpandHint}
        </p>
      )}
    </div>
  )
}
