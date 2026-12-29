import { useState } from 'react'
import { FaEye, FaEyeSlash } from 'react-icons/fa'
import { MdSettingsRemote } from 'react-icons/md'
import type { Power, TvInput } from '../../hooks/useTvState'
import { useI18n } from '../../i18n/useI18n'

interface TvControlsProps {
  power: Power
  input: TvInput
  onPower: () => void
  onChannelDown: () => void
  onChannelUp: () => void
  onVolumeDown: () => void
  onVolumeUp: () => void
  onToggleInput: () => void
}

/** Authentic Sony RM-Y180 remote shell with the 6 core TV controls. */
export function TvControls({
  power,
  input,
  onPower,
  onChannelDown,
  onChannelUp,
  onVolumeDown,
  onVolumeUp,
  onToggleInput,
}: TvControlsProps) {
  const { t } = useI18n()
  const [remoteVisible, setRemoteVisible] = useState(true)
  const isOn = power === 'on'
  const isPowered = power !== 'off'

  if (!remoteVisible) {
    return (
      <button
        type="button"
        onClick={() => setRemoteVisible(true)}
        aria-label={t.tv.remote.show}
        title={t.tv.remote.show}
        className="z-20 mr-3 inline-flex items-center gap-2 self-end rounded-full border border-white/30 bg-night/95 px-3.5 py-2.5 text-white shadow-[0_10px_30px_rgba(0,0,0,0.85)] transition hover:border-white hover:bg-coal active:scale-95 lg:absolute lg:top-1/2 lg:right-4 lg:mr-0 lg:-translate-y-1/2"
      >
        <FaEye className="text-base" aria-hidden="true" />
        <MdSettingsRemote className="text-lg" aria-hidden="true" />
      </button>
    )
  }

  return (
    <aside aria-label={t.tv.controlsLabel} className="sony-remote-aside mx-auto flex flex-col items-center lg:mx-0 lg:shrink-0">
      <button
        type="button"
        onClick={() => setRemoteVisible(false)}
        aria-label={t.tv.remote.hide}
        title={t.tv.remote.hide}
        className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-night/90 px-3 py-1.5 text-xs font-medium text-fog shadow-md transition hover:border-white/60 hover:text-white active:scale-95"
      >
        <FaEyeSlash className="text-sm" aria-hidden="true" />
        <span>{t.tv.remote.hide}</span>
      </button>

      <div className="sony-remote">
        <div className="sony-remote__ir" aria-hidden="true" />

        <div role="group" aria-label={t.tv.controlsLabel} className="sony-remote__face">
          <div className="sony-remote__top">
            <div className="sony-remote__control">
              <span className="sony-remote__label" aria-hidden="true">
                TV/VIDEO
              </span>
              <button
                type="button"
                className="sony-remote__pill-btn"
                data-active={input === 'video' && isOn}
                onClick={onToggleInput}
                disabled={!isOn}
                aria-pressed={input === 'video'}
                aria-label={t.tv.buttons.input}
              />
            </div>

            <div className="sony-remote__control">
              <div className="sony-remote__power-head" aria-hidden="true">
                <span className="sony-remote__label">POWER</span>
                <span className="sony-remote__led" data-on={isPowered} />
              </div>
              <button
                type="button"
                className="sony-remote__power-btn"
                data-on={isPowered}
                onClick={onPower}
                aria-pressed={isPowered}
                aria-label={t.tv.buttons.power}
              >
                <span aria-hidden="true">TV</span>
              </button>
            </div>
          </div>

          <div className="sony-remote__rockers">
            <div className="sony-remote__rocker-col">
              <span className="sony-remote__label" aria-hidden="true">
                VOL
              </span>
              <div className="sony-remote__rocker-well">
                <button
                  type="button"
                  className="sony-remote__rocker-btn sony-remote__rocker-btn--up"
                  onClick={onVolumeUp}
                  disabled={!isOn}
                  aria-label={t.tv.buttons.volumeUp}
                >
                  <span aria-hidden="true">+</span>
                </button>
                <button
                  type="button"
                  className="sony-remote__rocker-btn sony-remote__rocker-btn--down"
                  onClick={onVolumeDown}
                  disabled={!isOn}
                  aria-label={t.tv.buttons.volumeDown}
                >
                  <span aria-hidden="true">&minus;</span>
                </button>
              </div>
            </div>

            <div className="sony-remote__rocker-col">
              <span className="sony-remote__label" aria-hidden="true">
                CH
              </span>
              <div className="sony-remote__rocker-well">
                <button
                  type="button"
                  className="sony-remote__rocker-btn sony-remote__rocker-btn--up"
                  onClick={onChannelUp}
                  disabled={!isOn}
                  aria-label={t.tv.buttons.channelUp}
                >
                  <span className="sony-remote__tactile-dot" aria-hidden="true" />
                  <span aria-hidden="true">+</span>
                </button>
                <button
                  type="button"
                  className="sony-remote__rocker-btn sony-remote__rocker-btn--down"
                  onClick={onChannelDown}
                  disabled={!isOn}
                  aria-label={t.tv.buttons.channelDown}
                >
                  <span aria-hidden="true">&minus;</span>
                </button>
              </div>
            </div>
          </div>

          <div className="sony-remote__brand" aria-hidden="true">
            <span className="sony-remote__model">RM-Y180</span>
            <span className="sony-remote__wordmark">SONY</span>
            <span className="sony-remote__badge">TV</span>
          </div>
        </div>
      </div>

      <p className="mt-3 max-w-[236px] text-center text-xs leading-relaxed text-ash">{t.tv.hint}</p>
    </aside>
  )
}
