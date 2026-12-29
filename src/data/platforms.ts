import type { IconType } from 'react-icons'
import { FaAndroid, FaApple, FaLinux, FaWindows } from 'react-icons/fa'
import { BsTerminalFill } from 'react-icons/bs'
import type { PlatformId } from './projects'

export const PLATFORM_ICONS: Record<PlatformId, IconType> = {
  windows: FaWindows,
  macos: FaApple,
  ios: FaApple,
  linux: FaLinux,
  android: FaAndroid,
  cli: BsTerminalFill,
}

export const PLATFORM_LABELS: Record<PlatformId, string> = {
  windows: 'Windows',
  macos: 'macOS',
  ios: 'iOS',
  linux: 'Linux',
  android: 'Android',
  cli: 'CLI',
}
