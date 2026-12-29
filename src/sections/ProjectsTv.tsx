import { useRef, useState } from 'react'
import { media } from '../media'
import { projects } from '../data/projects'
import { channels } from '../data/channels'
import { useI18n } from '../i18n/useI18n'
import { useInView, useOnceInView } from '../hooks/useInView'
import { useTvState } from '../hooks/useTvState'
import { TvScreen } from '../components/tv/TvScreen'
import { TvControls } from '../components/tv/TvControls'
import { ProjectModal } from '../components/tv/ProjectModal'
import '../components/tv/tv.css'

type HotspotId = 'input' | 'volumeDown' | 'volumeUp' | 'channelDown' | 'channelUp' | 'power'

/** Button centers measured on the TV photo, as % of its width. */
const HOTSPOTS: Array<{ id: HotspotId; left: number }> = [
  { id: 'input', left: 40.29 },
  { id: 'volumeDown', left: 42.4 },
  { id: 'volumeUp', left: 44.12 },
  { id: 'channelDown', left: 46.34 },
  { id: 'channelUp', left: 48.06 },
  { id: 'power', left: 50.69 },
]

export function ProjectsTv() {
  const { t } = useI18n()
  const tvRef = useRef<HTMLDivElement>(null)
  const visible = useInView(tvRef)
  const { state, actions } = useTvState(channels.length)
  const [modalProjectIndex, setModalProjectIndex] = useState<number | null>(null)
  useOnceInView(tvRef, 0.4, actions.autoPowerOn)

  const isOn = state.power === 'on'
  const ledOn = state.power === 'on' || state.power === 'turningOn'

  const handlers: Record<HotspotId, () => void> = {
    input: actions.toggleInput,
    volumeDown: actions.volumeDown,
    volumeUp: actions.volumeUp,
    channelDown: actions.channelDown,
    channelUp: actions.channelUp,
    power: actions.power,
  }

  return (
    <section id="proyectos" className="overflow-x-clip px-2 pt-8 pb-20 sm:px-4 sm:pt-14 sm:pb-[88px] lg:pt-20 lg:pb-[88px]">
      <header className="mx-auto mb-5 max-w-6xl px-2 text-center sm:mb-10">
        <h2 className="font-street text-[clamp(4.6rem,19.5vw,12.5rem)] leading-[0.88] tracking-wide text-white uppercase">
          {t.tv.heading}
        </h2>
        <p className="mt-4 text-sm text-ash sm:text-base">{t.tv.subtitle}</p>
      </header>

      <div className="tv-stage relative mx-auto flex max-w-[1440px] flex-col items-center justify-center gap-6 lg:flex-row lg:items-center lg:justify-center lg:gap-8">
        <div className="tv-wrap flex w-full justify-center overflow-x-clip lg:w-auto lg:overflow-visible">
          <div ref={tvRef} className="tv">
            <img src={media.sonyTv} alt={t.tv.tvAlt} width={2400} height={2064} className="tv__image" draggable={false} />
            <TvScreen
              state={state}
              channel={channels[state.channel]}
              visible={visible && modalProjectIndex === null}
              onOpenProject={setModalProjectIndex}
              onChannelNext={actions.channelUp}
              onChannelPrev={actions.channelDown}
            />
            {HOTSPOTS.map(({ id, left }) => {
              const disabled = id !== 'power' && !isOn
              return (
                <button
                  key={id}
                  type="button"
                  className="tv__btn"
                  style={{ left: `${left}%` }}
                  aria-label={t.tv.buttons[id]}
                  title={t.tv.buttons[id]}
                  aria-disabled={disabled || undefined}
                  onClick={disabled ? undefined : handlers[id]}
                />
              )
            })}
            <span className="tv__led" data-on={ledOn} aria-hidden="true" />
          </div>
        </div>

        <TvControls
          power={state.power}
          input={state.input}
          onPower={actions.power}
          onChannelDown={actions.channelDown}
          onChannelUp={actions.channelUp}
          onVolumeDown={actions.volumeDown}
          onVolumeUp={actions.volumeUp}
          onToggleInput={actions.toggleInput}
        />
      </div>

      <ProjectModal
        projectIndex={modalProjectIndex}
        projects={projects}
        onClose={() => setModalProjectIndex(null)}
        onSelectIndex={setModalProjectIndex}
      />
    </section>
  )
}
