import { Download, ArrowRight, UserRound, MapPin, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { PROFILE } from '../data/portfolioData'
import { Tilt3DCard } from './MotionPrimitives'

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

const FLOATING_BADGES = [
  {
    label: 'React & Next.js',
    icon: `${DEVICON}/react/react-original.svg`,
    pos: '-top-2 -left-2 sm:left-0',
    delay: 0,
  },
  {
    label: 'Docker & Linux',
    icon: `${DEVICON}/docker/docker-original.svg`,
    pos: 'top-10 -right-3 sm:-right-4',
    delay: 0.6,
  },
  {
    label: 'Oracle & Postgres',
    icon: `${DEVICON}/postgresql/postgresql-original.svg`,
    pos: '-bottom-2 left-2 sm:left-4',
    delay: 1.2,
  },
]

export function Hero() {
  return (
    <section
      id="accueil"
      className="relative overflow-hidden bg-gradient-to-b from-white via-white to-raven-surface/70 pt-10 pb-20 lg:pt-16 lg:pb-28"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-raven-blue/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[360px] w-[360px] rounded-full bg-raven-mint/[0.07] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full bg-raven-blueSoft px-4 py-1.5 text-xs font-semibold text-raven-blue mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-raven-mint animate-pulse" />
              <span>Disponible pour missions &amp; projets · {PROFILE.location}</span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.08] tracking-tight text-raven-blue">
              <span className="font-light">Koumai</span>{' '}
              <span className="font-extrabold">Abdel-Aziz</span>
            </h1>

            <p className="mt-5 text-2xl sm:text-[1.85rem] font-light leading-snug text-raven-ink">
              Ingénieur Infrastructure,{' '}
              <span className="font-bold text-raven-blue">Data &amp; DevOps.</span>
            </p>

            <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-raven-slate">
              {PROFILE.summary}
            </p>

            {/* Signature Raven dual CTA */}
            <div className="mt-9 flex flex-wrap items-center gap-5">
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#projets"
                className="inline-flex items-center gap-2.5 rounded-xl bg-raven-blue px-6 py-3.5 text-sm font-semibold text-white shadow-raven-card transition-colors hover:bg-raven-blueDark"
              >
                <span>Explorer mes projets</span>
                <ArrowRight className="h-4 w-4" />
              </motion.a>

              <motion.a
                whileHover={{ x: 3 }}
                href={PROFILE.cvUrl}
                download="CV_KOUMAI_Abdel-Aziz.pdf"
                className="group inline-flex items-center gap-3 text-sm font-semibold text-raven-blue transition-colors hover:text-raven-blueDark"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-raven-mintSoft text-raven-mint transition-all duration-300 group-hover:scale-110 group-hover:bg-raven-mint group-hover:text-white shadow-sm">
                  <Download className="h-4 w-4" />
                </span>
                <span>Télécharger mon CV</span>
              </motion.a>
            </div>

            {/* Clean minimal pillars (not a CV list) */}
            <div className="mt-11 grid grid-cols-3 gap-5 max-w-md">
              {PROFILE.pillars.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35 + i * 0.1, duration: 0.5 }}
                >
                  <div className="text-xl sm:text-2xl font-extrabold text-raven-ink">
                    {item.value}
                  </div>
                  <div className="text-xs text-raven-slate mt-0.5">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right column — Interactive 3D Raven Organic Blob Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[430px] aspect-square flex items-center justify-center">
              {/* Soft rotating backdrop blob */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: [0, 5, 0, -5, 0] }}
                transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 bg-[#EDF4FF] raven-blob-outer scale-105"
              />

              {/* Subtle mint decorative orbit ring */}
              <div
                aria-hidden="true"
                className="absolute -left-4 bottom-12 h-20 w-20 rounded-full border-2 border-raven-mint/35 animate-float-slow"
              />

              {/* Interactive 3D Tilt Portrait Blob */}
              <Tilt3DCard maxTilt={10} glare={false} className="w-[86%] h-[86%] z-10">
                <div className="relative h-full w-full raven-blob overflow-hidden shadow-raven-lg bg-gradient-to-br from-[#0E1F3D] via-[#1C3B70] to-[#2C7BE5]">
                  {PROFILE.photoUrl ? (
                    <img
                      src={PROFILE.photoUrl}
                      alt={PROFILE.fullName}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="relative flex h-full w-full flex-col items-center justify-center p-8 text-center text-white">
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 opacity-20"
                        style={{
                          backgroundImage:
                            'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.65) 1px, transparent 0)',
                          backgroundSize: '22px 22px',
                        }}
                      />
                      <div
                        aria-hidden="true"
                        className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-raven-mint/30 blur-2xl"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute -bottom-14 -left-10 h-48 w-48 rounded-full bg-sky-400/25 blur-2xl"
                      />

                      <div className="relative z-10 flex flex-col items-center">
                        <div className="flex h-24 w-24 items-center justify-center rounded-full border border-white/25 bg-white/10 backdrop-blur-md shadow-inner">
                          <UserRound className="h-11 w-11 text-white/95 stroke-[1.5]" />
                        </div>
                        <div className="mt-5 text-2xl font-extrabold tracking-tight">KA</div>
                        <div className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-raven-mint">
                          <Sparkles className="h-3 w-3" />
                          <span>Photo professionnelle</span>
                        </div>
                        <p className="mt-2 max-w-[205px] text-xs leading-relaxed text-slate-200/80">
                          Emplacement prêt pour votre portrait
                        </p>
                        <div className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-sm">
                          <MapPin className="h-3 w-3 text-raven-mint" />
                          <span>{PROFILE.location}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </Tilt3DCard>

              {/* Floating 3D tech badges with official icons */}
              {FLOATING_BADGES.map((badge) => (
                <motion.div
                  key={badge.label}
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4.5,
                    delay: badge.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  className={`hidden sm:flex absolute ${badge.pos} z-20 items-center gap-2.5 rounded-2xl bg-white/95 px-3.5 py-2.5 shadow-raven backdrop-blur-md`}
                >
                  <img src={badge.icon} alt={badge.label} className="h-5 w-5" />
                  <span className="text-xs font-bold text-raven-ink">{badge.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
