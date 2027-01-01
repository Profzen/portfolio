import { Github, Mail, Phone, ArrowUp } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export function Footer() {
  return (
    <footer className="border-t border-slate-100 bg-raven-surface py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <a href="#accueil" className="inline-flex items-baseline gap-1">
              <span className="text-xl font-extrabold tracking-tight text-raven-blue">
                {PROFILE.brandPrefix}
              </span>
              <span className="border-b-2 border-raven-blue text-[11px] font-semibold uppercase tracking-widest text-raven-blue pb-0.5">
                {PROFILE.brandSuffix}
              </span>
            </a>
            <p className="mt-1.5 text-xs text-raven-slate">
              © {new Date().getFullYear()} {PROFILE.fullName} — {PROFILE.title} ·{' '}
              {PROFILE.shortLocation}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-raven-slate shadow-sm border border-slate-100 transition-colors hover:text-raven-blue"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.phoneHref}
              aria-label="Téléphone"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-raven-slate shadow-sm border border-slate-100 transition-colors hover:text-raven-blue"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-raven-slate shadow-sm border border-slate-100 transition-colors hover:text-raven-blue"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="#accueil"
              aria-label="Retour en haut"
              className="ml-2 flex h-9 w-9 items-center justify-center rounded-lg bg-raven-blueSoft text-raven-blue transition-colors hover:bg-raven-blue hover:text-white"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
