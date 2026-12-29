import { useEffect } from 'react'
import { LanguageProvider } from './i18n/LanguageProvider'
import { CustomCursor } from './components/CustomCursor'
import { Header } from './components/Header'
import { Hero } from './sections/Hero'
import { GraffitiSlideshow } from './sections/GraffitiSlideshow'
import { ProjectsTv } from './sections/ProjectsTv'
import { Footer } from './sections/Footer'

export default function App() {
  // Sections are rendered by React, so the browser cannot resolve a URL hash on load by itself.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <LanguageProvider>
      <CustomCursor />
      <Header />
      <main className="overflow-x-clip">
        <Hero />
        <ProjectsTv />
        <GraffitiSlideshow />
      </main>
      <Footer />
    </LanguageProvider>
  )
}
