import { MAX_VOLUME, type TvInput } from '../../hooks/useTvState'

interface TvOsdProps {
  channel: string
  input: TvInput
  volume: number
  showChannel: boolean
  showVolume: boolean
  showInput: boolean
}

const BARS = Array.from({ length: MAX_VOLUME }, (_, i) => i)

/** Green analog-TV on-screen display (channel, input and volume). */
export function TvOsd({ channel, input, volume, showChannel, showVolume, showInput }: TvOsdProps) {
  return (
    <div className="osd" data-input={input} aria-hidden="true">
      {showChannel && <p className="osd__channel">{channel}</p>}
      {showInput && <p className="osd__input">{input === 'tv' ? 'TV' : 'VIDEO 1'}</p>}
      {showVolume && (
        <div className="osd__volume">
          <span>VOLUME</span>
          <div className="osd__bars">
            {BARS.map((i) => (
              <i key={i} data-on={i < volume} />
            ))}
          </div>
          <span className="osd__level">{String(volume).padStart(2, '0')}</span>
        </div>
      )}
    </div>
  )
}
