import { Mail, Phone, MapPin, Github, Download, UserRound, ArrowDownRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { PROFILE } from '../data/portfolioData'

export function Hero() {
  return (
    <section id="accueil" className="relative bg-white overflow-hidden">
      {/* Main 50/50 split editorial hero (exact Resume-Nextjs layout) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[640px] lg:min-h-[700px]">
        {/* Left editorial half */}
        <div className="lg:col-span-6 flex flex-col justify-between px-6 sm:px-12 lg:pl-16 xl:pl-24 lg:pr-12 pt-8 pb-12 lg:py-10">
          {/* Top bar: Orange circle initial + Download PDF Resume pill + clean nav */}
          <motion.header
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="flex flex-wrap items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <a
                href="#accueil"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-accent text-xl font-extrabold text-white shadow-sm transition-transform hover:scale-105"
                aria-label={PROFILE.fullName}
              >
                {PROFILE.initial}
              </a>

              <a
                href={PROFILE.cvUrl}
                download="CV_KOUMAI_Abdel-Aziz.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-accent px-5 py-2.5 text-xs sm:text-sm font-medium text-ink transition-all hover:bg-accent hover:text-white"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Télécharger mon CV (PDF)</span>
              </a>
            </div>

            <nav className="hidden sm:flex items-center gap-6 text-sm font-medium text-ink-muted">
              <a href="#technologies" className="transition-colors hover:text-accent">
                Technologies
              </a>
              <a href="#projets" className="transition-colors hover:text-accent">
                Projets
              </a>
              <a href="#contact" className="transition-colors hover:text-accent">
                Contact
              </a>
            </nav>
          </motion.header>

          {/* Center-left bold Bricolage Grotesque typography */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="my-14 lg:my-auto py-4"
          >
            <h1 className="text-3xl sm:text-5xl xl:text-[3.5rem] font-bold leading-[1.1] tracking-tight text-ink">
              <span className="inline-flex items-center gap-3 flex-wrap">
                <span>Je suis {PROFILE.fullName}</span>
                <span className="animate-wave text-3xl sm:text-5xl" aria-hidden="true">
                  👋
                </span>
              </span>
              <span className="block mt-2 text-ink">
                Ingénieur <span className="text-accent">Infra &amp; DevOps</span>
              </span>
            </h1>

            <p className="mt-6 max-w-lg font-body text-[15px] sm:text-base leading-relaxed text-ink-muted">
              {PROFILE.heroSummary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projets"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent hover:-translate-y-0.5"
              >
                <span>Voir mes plateformes</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#technologies"
                className="inline-flex items-center gap-2 rounded-full bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-soft hover:text-accent"
              >
                <span>Technologies utilisées</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right half — Full-bleed editorial portrait panel (exact Resume-Nextjs style, clean placeholder) */}
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 relative min-h-[380px] sm:min-h-[460px] lg:min-h-full bg-[#111114] overflow-hidden"
        >
          {PROFILE.photoUrl ? (
            <img
              src={PROFILE.photoUrl}
              alt={PROFILE.fullName}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-center p-10 text-center text-white">
              {/* Warm vermilion editorial studio lighting */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 accent-glow-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 accent-glow-bottom"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-[0.07]"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.8) 1px, transparent 0)',
                  backgroundSize: '26px 26px',
                }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <div className="flex h-28 w-28 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-md">
                  <UserRound className="h-12 w-12 text-white/90 stroke-[1.4]" />
                </div>
                <div className="mt-6 text-3xl font-bold tracking-tight">KOUMAI Abdel-Aziz</div>
                <p className="mt-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                  Photo professionnelle
                </p>
                <p className="mt-2 max-w-xs font-body text-xs leading-relaxed text-neutral-400">
                  Emplacement réservé pour votre portrait professionnel
                </p>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Bottom Contact Strip (exact Resume-Nextjs ribbon under the hero) */}
      <div className="border-t border-neutral-100 bg-white">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 py-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 text-sm font-medium text-ink">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2.5 transition-colors hover:text-accent"
            >
              <Mail className="h-4 w-4 text-accent" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.phoneHref}
              className="inline-flex items-center gap-2.5 transition-colors hover:text-accent"
            >
              <Phone className="h-4 w-4 text-accent" />
              <span>{PROFILE.phone}</span>
            </a>
            <span className="inline-flex items-center gap-2.5 text-ink-muted">
              <MapPin className="h-4 w-4 text-accent" />
              <span>{PROFILE.location}</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-accent"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-accent"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.phoneHref}
              aria-label="Téléphone"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-colors hover:bg-accent"
            >
              <Phone className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
