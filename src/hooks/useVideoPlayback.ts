import { useEffect, type RefObject } from 'react'

/** Plays or pauses a (muted) video element according to `playing`. */
export function useVideoPlayback(ref: RefObject<HTMLVideoElement | null>, playing: boolean): void {
  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (playing) {
      video.muted = true
      video.play().catch(() => {
        /* autoplay blocked or source unavailable: keep the poster frame */
      })
    } else {
      video.pause()
    }
  }, [ref, playing])
}
