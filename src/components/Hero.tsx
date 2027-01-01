import { Download, MapPin, Terminal, ShieldCheck, ArrowRight, UserRound } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const STACK_STRIP = [
  'Linux & Nginx',
  'Oracle DBA',
  'Docker & CI/CD',
  'Apache Airflow',
  'Grafana',
  'PostgreSQL & MongoDB',
  'Python · FastAPI',
  'Next.js · React',
  'LLM & RAG',
]

export function Hero() {
  return (
    <section id="accueil" className="relative overflow-hidden bg-white pt-8 pb-20 lg:pt-14 lg:pb-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left column — Raven typography & CTAs */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full bg-raven-blueSoft px-3.5 py-1.5 text-xs font-medium text-raven-blue mb-6">
              <span className="h-2 w-2 rounded-full bg-raven-mint animate-pulse" />
              <span>Disponible · {PROFILE.shortLocation}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.1] tracking-tight text-raven-blue">
              <span className="font-light">Koumai</span>{' '}
              <span className="font-extrabold">Abdel-Aziz</span>
            </h1>

            <p className="mt-5 text-2xl sm:text-[1.75rem] font-light leading-snug text-raven-ink">
              Ingénieur Infrastructure,{' '}
              <span className="font-bold text-raven-blue">Data &amp; DevOps.</span>
            </p>

            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-raven-slate">
              {PROFILE.summary}
            </p>

            {/* Signature Raven dual CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#projets"
                className="inline-flex items-center gap-2 rounded-md bg-raven-blueSoft px-6 py-3.5 text-sm font-semibold text-raven-blue transition-all hover:bg-raven-blue hover:text-white shadow-sm"
              >
                <span>Projets Déployés</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PROFILE.cvUrl}
                download="CV_KOUMAI_Abdel-Aziz.pdf"
                className="group inline-flex items-center gap-3 text-sm font-medium text-raven-blue transition-colors hover:text-raven-blueDark"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-raven-mintSoft text-raven-mint transition-transform duration-300 group-hover:scale-105 group-hover:bg-raven-mint group-hover:text-white">
                  <Download className="h-4 w-4" />
                </span>
                <span>Télécharger mon CV</span>
              </a>
            </div>

            {/* Quick metrics */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 border-t border-slate-100 pt-7">
              {PROFILE.stats.map((stat) => (
                <div key={stat.label}>
                  <div className="text-xl font-extrabold text-raven-ink">{stat.value}</div>
                  <div className="text-xs text-raven-slate mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right column — Raven organic blob portrait frame (photo placeholder ready to swap) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[440px] aspect-square flex items-center justify-center">
              {/* Outer soft gray organic blob (signature Raven backdrop) */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-[#F4F7FB] raven-blob-outer scale-105 -rotate-6"
              />

              {/* Subtle mint decorative ring */}
              <div
                aria-hidden="true"
                className="absolute -left-3 bottom-10 h-16 w-16 rounded-full border-2 border-raven-mint/40 animate-float-slow"
              />

              {/* Floating Raven dots */}
              <span
                aria-hidden="true"
                className="absolute right-4 top-8 h-3.5 w-3.5 rounded-full bg-raven-blue shadow-sm"
              />
              <span
                aria-hidden="true"
                className="absolute right-12 bottom-6 h-3 w-3 rounded-full border-2 border-amber-400 bg-white"
              />

              {/* Main organic blob frame */}
              <div className="relative z-10 w-[86%] h-[86%] raven-blob overflow-hidden shadow-raven-lg bg-gradient-to-br from-[#1B263B] via-[#233863] to-[#1D63ED]">
                {PROFILE.photoUrl ? (
                  <img
                    src={PROFILE.photoUrl}
                    alt={PROFILE.fullName}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  /* Elegant professional photo placeholder — easy to replace via PROFILE.photoUrl */
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center text-white">
                    {/* Subtle architectural grid pattern */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 opacity-15"
                      style={{
                        backgroundImage:
                          'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)',
                        backgroundSize: '22px 22px',
                      }}
                    />

                    {/* Ambient mint & blue glow */}
                    <div
                      aria-hidden="true"
                      className="absolute -top-12 -right-12 h-44 w-44 rounded-full bg-raven-mint/25 blur-2xl"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-14 -left-10 h-44 w-44 rounded-full bg-sky-400/20 blur-2xl"
                    />

                    <div className="relative z-10 flex flex-col items-center">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md shadow-inner">
                        <UserRound className="h-11 w-11 text-white/90 stroke-[1.5]" />
                      </div>

                      <div className="mt-5 text-2xl font-extrabold tracking-tight">KA</div>
                      <p className="mt-1 text-xs font-medium uppercase tracking-[0.2em] text-raven-mint">
                        Photo professionnelle
                      </p>
                      <p className="mt-2 max-w-[210px] text-xs leading-relaxed text-slate-200/80">
                        Emplacement réservé pour le portrait professionnel
                      </p>

                      <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm">
                        <MapPin className="h-3 w-3 text-raven-mint" />
                        <span>Lomé, Togo</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Floating info chip bottom-left */}
              <div className="absolute -bottom-1 left-2 sm:left-4 z-20 flex items-center gap-2.5 rounded-xl bg-white px-4 py-2.5 shadow-raven border border-slate-100">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-raven-mintSoft text-raven-mint">
                  <Terminal className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-raven-ink">Linux · Oracle · Airflow</div>
                  <div className="text-[11px] text-raven-slate">Infra, Data &amp; Full-Stack</div>
                </div>
              </div>

              {/* Floating info chip top-left */}
              <div className="hidden sm:flex absolute top-8 -left-2 z-20 items-center gap-2 rounded-xl bg-white px-3.5 py-2 shadow-raven border border-slate-100">
                <ShieldCheck className="h-4 w-4 text-raven-blue" />
                <span className="text-xs font-semibold text-raven-ink">Fiabilité &amp; Sécurité</span>
              </div>
            </div>
          </div>
        </div>

        {/* Raven-style bottom Recognition / Stack Strip */}
        <div className="mt-20 text-center">
          <span className="inline-block rounded-full bg-raven-blueSoft px-4 py-1.5 text-xs font-medium text-raven-blue">
            Stack &amp; Technologies clés
          </span>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {STACK_STRIP.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-slate-200/80 bg-raven-surface px-4 py-2 text-xs sm:text-[13px] font-medium text-raven-slate transition-all hover:border-raven-blue/40 hover:bg-white hover:text-raven-blue hover:shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
