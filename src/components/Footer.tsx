import { ArrowUp, Github, Mail, Phone } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export function Footer() {
  return (
    <footer className="bg-surface py-10">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="flex items-center gap-3">
            <a
              href="#accueil"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-extrabold text-white"
            >
              {PROFILE.initial}
            </a>
            <p className="font-body text-xs sm:text-sm text-ink-muted">
              © {new Date().getFullYear()} {PROFILE.fullName} · {PROFILE.location}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-colors hover:bg-accent hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-colors hover:bg-accent hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.phoneHref}
              aria-label="Téléphone"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-ink shadow-sm transition-colors hover:bg-accent hover:text-white"
            >
              <Phone className="h-4 w-4" />
            </a>
            <a
              href="#accueil"
              aria-label="Retour en haut"
              className="ml-2 flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-accent"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
