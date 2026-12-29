import { media } from '../media'
import type { Localized } from '../i18n/dictionary'

export type PlatformId = 'windows' | 'macos' | 'linux' | 'android' | 'ios' | 'cli'

export interface Platform {
  id: PlatformId
  soon?: boolean
}

export interface LanguageShare {
  name: string
  percent: number
  color: string
}

export type InfomercialVariant = 'classic' | 'hotline' | 'payments' | 'clouds' | 'promo'

export interface Project {
  id: string
  name: string
  url: string
  version: string
  variant: InfomercialVariant
  orientation: 'landscape' | 'portrait'
  icon: string
  video: string
  platforms: Platform[]
  languages: LanguageShare[]
  tagline: Localized
  description: Localized
  features: Localized<string[]>
}

/** GitHub linguist colors. */
const LANGUAGE_COLORS: Record<string, string> = {
  Rust: '#dea584',
  PowerShell: '#012456',
  Kotlin: '#A97BFF',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  Shell: '#89e051',
  HTML: '#e34c26',
  JavaScript: '#f1e05a',
  CSS: '#663399',
  Swift: '#F05138',
  Dart: '#00B4AB',
  'C++': '#f34b7d',
  Ruby: '#701516',
  Other: '#ededed',
}

function languages(entries: Array<[string, number]>): LanguageShare[] {
  return entries.map(([name, percent]) => ({
    name,
    percent,
    color: LANGUAGE_COLORS[name] ?? LANGUAGE_COLORS.Other,
  }))
}

export const projects: Project[] = [
  {
    id: 'zownload_application',
    name: 'zownload',
    url: 'https://zahidzta.github.io/zownload_application/',
    version: '1.2.0',
    variant: 'classic',
    orientation: 'landscape',
    icon: media.icons.zownload,
    video: media.videos.zownload,
    platforms: [{ id: 'windows' }, { id: 'macos' }, { id: 'linux' }, { id: 'android' }, { id: 'cli' }],
    languages: languages([
      ['Rust', 40.3],
      ['PowerShell', 16.5],
      ['Kotlin', 13.3],
      ['TypeScript', 11.5],
      ['Python', 10.2],
      ['Shell', 2.9],
      ['Other', 5.3],
    ]),
    tagline: {
      en: 'Stream nothing. Zownload everything.',
      es: 'Nada de streaming. Zownload para todo.',
    },
    description: {
      en: 'Simple, local, zero-telemetry desktop, Android, and CLI app to download videos, audio, and playlists as MP3 or MP4.',
      es: 'App simple, local y sin telemetría para escritorio, Android y CLI: descarga videos, audio y playlists en MP3 o MP4.',
    },
    features: {
      en: ['Spotify & synced lyrics', 'MP3 / MP4', 'Playlists', 'Desktop + Android + CLI', 'Zero telemetry'],
      es: ['Spotify y letras sincronizadas', 'MP3 / MP4', 'Playlists', 'Escritorio + Android + CLI', 'Sin telemetría'],
    },
  },
  {
    id: 'zzztop',
    name: 'zzztop',
    url: 'https://zahidzta.github.io/zzztop/',
    version: '1.0.0',
    variant: 'hotline',
    orientation: 'portrait',
    icon: media.icons.zzztop,
    video: media.videos.zzztop,
    platforms: [{ id: 'android' }, { id: 'ios', soon: true }],
    languages: languages([
      ['Kotlin', 70.1],
      ['HTML', 12.4],
      ['JavaScript', 9.9],
      ['CSS', 7.1],
      ['Swift', 0.5],
    ]),
    tagline: {
      en: 'Nap now. Wake up at your stop.',
      es: 'Duerme ya. Despierta en tu parada.',
    },
    description: {
      en: 'A GPS wake-up alarm so you can nap on public transit without missing your stop.',
      es: 'Una alarma GPS para que puedas dormir en el transporte público sin pasarte de tu parada.',
    },
    features: {
      en: ['GPS alarm', 'Works offline', 'Battery-friendly', 'Android 8.0+ (API 26+)', 'Kotlin Multiplatform', 'iOS soon'],
      es: ['Alarma GPS', 'Funciona sin conexión', 'Cuida la batería', 'Android 8.0+ (API 26+)', 'Kotlin Multiplatform', 'iOS pronto'],
    },
  },
  {
    id: 'zticky',
    name: 'zticky',
    url: 'https://zahidzta.github.io/zticky/',
    version: '1.0.0',
    variant: 'payments',
    orientation: 'portrait',
    icon: media.icons.zticky,
    video: media.videos.zticky,
    platforms: [{ id: 'android' }],
    languages: languages([
      ['Kotlin', 99.7],
      ['Swift', 0.3],
    ]),
    tagline: {
      en: 'Your notes, right on your wallpaper.',
      es: 'Tus notas, directo en tu fondo de pantalla.',
    },
    description: {
      en: 'Offline-first Kotlin Multiplatform app for customizable sticky notes on Android wallpapers & Glance home-screen widgets.',
      es: 'App Kotlin Multiplatform offline-first de notas adhesivas personalizables en tu fondo de pantalla de Android y widgets Glance.',
    },
    features: {
      en: ['Lock screen & home wallpaper notes', 'Interactive Glance widgets with checklists', 'Calendar sync', 'Offline-first'],
      es: ['Notas en el fondo de bloqueo e inicio', 'Widgets Glance interactivos con checklists', 'Sincronización con calendario', 'Offline-first'],
    },
  },
  {
    id: 'zync',
    name: 'zync',
    url: 'https://zahidzta.github.io/zync/',
    version: '1.0.0',
    variant: 'clouds',
    orientation: 'landscape',
    icon: media.icons.zync,
    video: media.videos.zync,
    platforms: [{ id: 'windows' }, { id: 'linux' }, { id: 'android' }],
    languages: languages([
      ['Dart', 54.1],
      ['C++', 15.3],
      ['Kotlin', 8.5],
      ['HTML', 6.8],
      ['JavaScript', 6.1],
      ['CSS', 5.4],
      ['Other', 3.8],
    ]),
    tagline: {
      en: 'Control every player. From any device.',
      es: 'Controla cualquier reproductor. Desde cualquier dispositivo.',
    },
    description: {
      en: 'Local-network bidirectional media remote control for Windows, Linux, and Android over encrypted full-mesh wss:// — zero cloud, zero accounts, zero telemetry.',
      es: 'Control remoto multimedia bidireccional en red local para Windows, Linux y Android sobre wss:// cifrado en malla completa — sin nube, sin cuentas, sin telemetría.',
    },
    features: {
      en: ['Spotify / browsers / VLC control', 'System volume', 'Encrypted wss:// full mesh', 'Zero cloud', 'Zero accounts'],
      es: ['Control de Spotify / navegadores / VLC', 'Volumen del sistema', 'Malla completa wss:// cifrada', 'Sin nube', 'Sin cuentas'],
    },
  },
  {
    id: 'azcii',
    name: 'azcii',
    url: 'https://zahidzta.github.io/azcii/',
    version: '1.0.0',
    variant: 'promo',
    orientation: 'landscape',
    icon: media.icons.azcii,
    video: media.videos.azcii,
    platforms: [{ id: 'windows' }, { id: 'macos' }, { id: 'linux' }, { id: 'cli' }],
    languages: languages([
      ['Rust', 47.1],
      ['JavaScript', 31.8],
      ['HTML', 9.9],
      ['CSS', 9.9],
      ['PowerShell', 0.6],
      ['Shell', 0.5],
      ['Ruby', 0.2],
    ]),
    tagline: {
      en: 'Your webcam, now in ASCII.',
      es: 'Tu webcam, ahora en ASCII.',
    },
    description: {
      en: 'A terminal camera that renders your webcam feed as live ASCII art — take photos, record MP4/asciicast videos, and play them back in your terminal.',
      es: 'Una cámara de terminal que convierte tu webcam en arte ASCII en vivo — toma fotos, graba videos MP4/asciicast y reprodúcelos en tu terminal.',
    },
    features: {
      en: ['Live ASCII webcam', 'Photos', 'MP4 & asciicast recording', 'Terminal playback', 'Windows / macOS / Linux'],
      es: ['Webcam ASCII en vivo', 'Fotos', 'Grabación MP4 y asciicast', 'Reproducción en terminal', 'Windows / macOS / Linux'],
    },
  },
]
