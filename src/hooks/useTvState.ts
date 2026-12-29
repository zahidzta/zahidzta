import { useEffect, useMemo, useReducer } from 'react'

export type Power = 'off' | 'turningOn' | 'on' | 'turningOff'
export type TvInput = 'tv' | 'video'
type OsdKey = 'osdChannel' | 'osdVolume' | 'osdInput'

export const MAX_VOLUME = 30

/** Durations (ms) of every transient TV state. */
export const TV_TIMING = {
  powerOn: 800,
  powerOff: 700,
  staticChannel: 650,
  staticInput: 350,
  osdChannel: 3500,
  osdVolume: 2000,
  osdInput: 2500,
} as const

export interface TvState {
  power: Power
  /** Zero-based channel index. */
  channel: number
  input: TvInput
  volume: number
  staticOn: boolean
  staticReason: 'channel' | 'input'
  staticId: number
  /** OSD visibility: 0 = hidden, otherwise a unique id used to restart its hide timer. */
  osdChannel: number
  osdVolume: number
  osdInput: number
  seq: number
}

type TvAction =
  | { type: 'POWER' }
  | { type: 'AUTO_POWER_ON' }
  | { type: 'POWER_DONE' }
  | { type: 'CHANNEL'; step: 1 | -1; count: number }
  | { type: 'VOLUME'; step: 1 | -1 }
  | { type: 'INPUT' }
  | { type: 'STATIC_END'; id: number }
  | { type: 'HIDE_OSD'; osd: OsdKey; id: number }

const initialState: TvState = {
  power: 'off',
  channel: 0,
  input: 'tv',
  volume: 15,
  staticOn: false,
  staticReason: 'channel',
  staticId: 0,
  osdChannel: 0,
  osdVolume: 0,
  osdInput: 0,
  seq: 0,
}

const clearedOverlays = { staticOn: false, osdChannel: 0, osdVolume: 0, osdInput: 0 } as const

function tvReducer(state: TvState, action: TvAction): TvState {
  switch (action.type) {
    case 'POWER':
      if (state.power === 'off') return { ...state, power: 'turningOn', ...clearedOverlays }
      if (state.power === 'on') return { ...state, power: 'turningOff', ...clearedOverlays }
      return state // ignore presses mid-transition
    case 'AUTO_POWER_ON':
      return state.power === 'off' ? { ...state, power: 'turningOn', ...clearedOverlays } : state
    case 'POWER_DONE': {
      if (state.power === 'turningOn') {
        const seq = state.seq + 1
        return { ...state, power: 'on', osdChannel: seq, seq }
      }
      if (state.power === 'turningOff') return { ...state, power: 'off', ...clearedOverlays }
      return state
    }
    case 'CHANNEL': {
      if (state.power !== 'on') return state
      const seq = state.seq + 1
      return {
        ...state,
        channel: (state.channel + action.step + action.count) % action.count,
        staticOn: true,
        staticReason: 'channel',
        staticId: seq,
        osdChannel: 0,
        seq,
      }
    }
    case 'VOLUME': {
      if (state.power !== 'on') return state
      const seq = state.seq + 1
      const volume = Math.min(MAX_VOLUME, Math.max(0, state.volume + action.step))
      return { ...state, volume, osdVolume: seq, seq }
    }
    case 'INPUT': {
      if (state.power !== 'on') return state
      const seq = state.seq + 1
      return {
        ...state,
        input: state.input === 'tv' ? 'video' : 'tv',
        staticOn: true,
        staticReason: 'input',
        staticId: seq,
        osdInput: seq,
        seq,
      }
    }
    case 'STATIC_END': {
      if (!state.staticOn || state.staticId !== action.id) return state
      if (state.staticReason === 'channel') {
        const seq = state.seq + 1
        return { ...state, staticOn: false, osdChannel: seq, seq }
      }
      return { ...state, staticOn: false }
    }
    case 'HIDE_OSD':
      return state[action.osd] === action.id ? { ...state, [action.osd]: 0 } : state
  }
}

/** Hides an OSD layer after `delay` ms; restarts whenever its id changes. */
function useOsdTimeout(id: number, osd: OsdKey, delay: number, dispatch: (action: TvAction) => void) {
  useEffect(() => {
    if (!id) return
    const timer = window.setTimeout(() => dispatch({ type: 'HIDE_OSD', osd, id }), delay)
    return () => window.clearTimeout(timer)
  }, [id, osd, delay, dispatch])
}

/**
 * Finite state machine of the interactive TV. All timers are derived from state in effects,
 * so they are restarted/cancelled automatically and cleared on unmount.
 */
export function useTvState(channelCount: number) {
  const [state, dispatch] = useReducer(tvReducer, initialState)

  useEffect(() => {
    if (state.power !== 'turningOn' && state.power !== 'turningOff') return
    const delay = state.power === 'turningOn' ? TV_TIMING.powerOn : TV_TIMING.powerOff
    const timer = window.setTimeout(() => dispatch({ type: 'POWER_DONE' }), delay)
    return () => window.clearTimeout(timer)
  }, [state.power])

  useEffect(() => {
    if (!state.staticOn) return
    const delay = state.staticReason === 'channel' ? TV_TIMING.staticChannel : TV_TIMING.staticInput
    const id = state.staticId
    const timer = window.setTimeout(() => dispatch({ type: 'STATIC_END', id }), delay)
    return () => window.clearTimeout(timer)
  }, [state.staticOn, state.staticId, state.staticReason])

  useOsdTimeout(state.osdChannel, 'osdChannel', TV_TIMING.osdChannel, dispatch)
  useOsdTimeout(state.osdVolume, 'osdVolume', TV_TIMING.osdVolume, dispatch)
  useOsdTimeout(state.osdInput, 'osdInput', TV_TIMING.osdInput, dispatch)

  const actions = useMemo(
    () => ({
      power: () => dispatch({ type: 'POWER' }),
      autoPowerOn: () => dispatch({ type: 'AUTO_POWER_ON' }),
      channelUp: () => dispatch({ type: 'CHANNEL', step: 1, count: channelCount }),
      channelDown: () => dispatch({ type: 'CHANNEL', step: -1, count: channelCount }),
      volumeUp: () => dispatch({ type: 'VOLUME', step: 1 }),
      volumeDown: () => dispatch({ type: 'VOLUME', step: -1 }),
      toggleInput: () => dispatch({ type: 'INPUT' }),
    }),
    [channelCount],
  )

  return { state, actions }
}

export type TvActions = ReturnType<typeof useTvState>['actions']
