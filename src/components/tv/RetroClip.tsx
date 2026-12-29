import { useRef } from 'react'
import type { ClipChannel } from '../../data/channels'
import { useVideoPlayback } from '../../hooks/useVideoPlayback'

interface RetroClipProps {
  clip: ClipChannel
  playing: boolean
}

/** Full-screen retro analog TV clip channel (interstitial between project channels). */
export function RetroClip({ clip, playing }: RetroClipProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  useVideoPlayback(videoRef, playing)

  return (
    <div className="retro-clip">
      <video
        ref={videoRef}
        src={clip.video}
        muted
        loop
        playsInline
        preload="metadata"
        className="retro-clip__video"
        aria-hidden="true"
      />
    </div>
  )
}
