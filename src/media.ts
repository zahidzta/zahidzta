// Single entry point for every static asset URL used by the app.
// Root `assets/` is read-only source media; `src/assets/generated/` holds prepared derivatives.
import zahidLogo from '../assets/zahid.webp'
import zahidZtaLogo from '../assets/zahid-zta.webp'
import letterZ from '../assets/z.png'
import letterA from '../assets/a.png'
import letterH from '../assets/h.png'
import letterI from '../assets/i.png'
import letterD from '../assets/d.png'
import graffitiSvg from '../assets/zahidzta-grafiti.svg'
import cursorPng from '../assets/cursor.png'
import cursorTired from '../assets/cursor-tired.webm'
import cursorClick from '../assets/cursor-click.webm'
import tvStatic from '../assets/static2-tv.webm'
import clouds from '../assets/clouds.webp'
import theRing from '../assets/the ring.webm'
import kalusha from '../assets/kalusha.webm'
import dewey from '../assets/dewey.webm'
import zownloadIcon from '../assets/zownload.webp'
import zzztopIcon from '../assets/zzztop.webp'
import ztickyIcon from '../assets/zticky.webp'
import zyncIcon from '../assets/zync.webp'
import azciiIcon from '../assets/azcii.webp'
import photo1 from './assets/generated/photo-1.webp'
import photo3 from './assets/generated/photo-3.webp'
import photo4 from './assets/generated/photo-4.webp'
import photo9 from './assets/generated/photo-9.webp'
import photo10 from './assets/generated/photo-10.webp'
import heroPhotoMobile from './assets/generated/photo-10-hero.webp'
import graffitiMask from './assets/generated/zahidzta-mask.png'
import sonyTv from './assets/generated/sony-tv.webp'
import zownloadVideo from './assets/generated/zownload.mp4'
import zzztopVideo from './assets/generated/zzztop.mp4'
import ztickyVideo from './assets/generated/zticky.mp4'
import zyncVideo from './assets/generated/zync.mp4'
import azciiVideo from '../assets/azcii.mp4'

export const media = {
  zahidLogo,
  zahidZtaLogo,
  letters: [letterZ, letterA, letterH, letterI, letterD],
  heroPhoto: photo3,
  heroPhotoMobile,
  slideshowPhotos: [photo1, photo4, photo9, photo10],
  graffitiSvg,
  graffitiMask,
  sonyTv,
  clouds,
  theRing,
  kalusha,
  dewey,
  cursorPng,
  cursorTired,
  cursorClick,
  tvStatic,
  icons: {
    zownload: zownloadIcon,
    zzztop: zzztopIcon,
    zticky: ztickyIcon,
    zync: zyncIcon,
    azcii: azciiIcon,
  },
  videos: {
    zownload: zownloadVideo,
    zzztop: zzztopVideo,
    zticky: ztickyVideo,
    zync: zyncVideo,
    azcii: azciiVideo,
  },
} as const
