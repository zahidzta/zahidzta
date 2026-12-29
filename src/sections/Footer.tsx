import { FaGithub } from 'react-icons/fa'
import { MdEmail } from 'react-icons/md'
import { media } from '../media'
import { projects } from '../data/projects'
import { useI18n } from '../i18n/useI18n'
import { useReducedMotion } from '../hooks/useMediaQuery'

const CURRENT_YEAR = new Date().getFullYear()
const EMAIL = 'zahidduron@gmail.com'
const GITHUB_URL = 'https://github.com/zahidzta'
const NAV_IDS = ['inicio', 'proyectos', 'zahidzta', 'contacto'] as const

const headingClass = 'mb-4 text-xs font-bold tracking-[0.3em] text-smoke uppercase'
const linkClass = 'rounded-sm text-fog transition-colors hover:text-white'

export function Footer() {
  const { t } = useI18n()
  const reducedMotion = useReducedMotion()

  const backToTop = () => window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' })

  return (
    <footer id="contacto" className="border-t border-white/10 px-6 pt-20 pb-10 lg:px-10">
      <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <p className="font-tag text-5xl leading-none text-white">zahidzta</p>
          <p className="mt-5 max-w-sm leading-relaxed text-ash">{t.footer.bio}</p>
        </div>

        <div>
          <h2 className={headingClass}>{t.footer.contact}</h2>
          <ul className="space-y-3">
            <li>
              <a href={`mailto:${EMAIL}`} className={`${linkClass} inline-flex items-center gap-2 break-all`}>
                <MdEmail aria-hidden="true" className="shrink-0 text-lg" />
                <span className="sr-only">{t.footer.email}: </span>
                {EMAIL}
              </a>
            </li>
            <li>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={`${linkClass} inline-flex items-center gap-2`}
              >
                <FaGithub aria-hidden="true" className="shrink-0 text-lg" />
                <span className="sr-only">GitHub: </span>
                zahidzta
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className={headingClass}>{t.footer.projects}</h2>
          <ul className="space-y-3">
            {projects.map((project) => (
              <li key={project.id}>
                <a href={project.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  {project.name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label={t.footer.navigation}>
          <h2 className={headingClass}>{t.footer.navigation}</h2>
          <ul className="space-y-3">
            {NAV_IDS.map((id) => (
              <li key={id}>
                <a href={`#${id}`} className={linkClass}>
                  {t.footer.nav[id]}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={backToTop}
                className="mt-2 rounded-full border border-white/20 px-4 py-1.5 text-sm text-fog transition-colors hover:border-white/50 hover:text-white"
              >
                ↑ {t.footer.backToTop}
              </button>
            </li>
          </ul>
        </nav>
      </div>

      <div className="mx-auto mt-16 flex max-w-6xl flex-col gap-2 border-t border-white/10 pt-6 text-sm text-smoke sm:flex-row sm:justify-between">
        <p>© {CURRENT_YEAR} zahidzta</p>
        <p>{t.footer.madeWith}</p>
      </div>

      <img
        src={media.zahidZtaLogo}
        alt={t.footer.logoAlt}
        width={512}
        height={288}
        loading="lazy"
        className="mx-auto mt-12 block w-[min(70vw,340px)] invert"
      />
    </footer>
  )
}
