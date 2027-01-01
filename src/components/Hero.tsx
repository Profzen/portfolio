import { useRef } from 'react'
import { Download, ArrowRight, UserRound, MapPin, Sparkles } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { PROFILE } from '../data/portfolioData'
import { Tilt3DCard } from './MotionPrimitives'

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const textY = useTransform(scrollYProgress, [0, 1], [0, 48])
  const visualY = useTransform(scrollYProgress, [0, 1], [0, -32])
  const visualScale = useTransform(scrollYProgress, [0, 1], [1, 0.94])

  return (
    <section
      ref={sectionRef}
      id="accueil"
      className="relative overflow-hidden bg-gradient-to-b from-white via-white to-raven-surface/80 pt-10 pb-20 lg:pt-16 lg:pb-28"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[440px] w-[440px] rounded-full bg-raven-blue/[0.06] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[380px] w-[380px] rounded-full bg-raven-mint/[0.07] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Left column — clean Raven typography & CTAs */}
          <motion.div
            style={{ y: textY }}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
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

            <h1 className="text-4xl sm:text-5xl lg:text-[3.7rem] leading-[1.08] tracking-tight text-raven-blue">
              <span className="font-light">Koumai</span>{' '}
              <span className="font-extrabold">Abdel-Aziz</span>
            </h1>

            <p className="mt-5 text-2xl sm:text-[1.9rem] font-light leading-snug text-raven-ink">
              Ingénieur Infrastructure,{' '}
              <span className="font-bold text-raven-blue">Data &amp; DevOps.</span>
            </p>

            <p className="mt-6 max-w-lg text-[15.5px] leading-relaxed text-raven-slate">
              {PROFILE.summary}
            </p>

            {/* Signature Raven dual CTA */}
            <div className="mt-10 flex flex-wrap items-center gap-5">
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
          </motion.div>

          {/* Right column — Clean Raven Organic Blob Portrait Frame (no floating tech icons) */}
          <motion.div
            style={{ y: visualY, scale: visualScale }}
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[430px] aspect-square flex items-center justify-center">
              {/* Soft rotating backdrop blob */}
              <motion.div
                aria-hidden="true"
                animate={{ rotate: [0, 6, 0, -6, 0] }}
                transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 bg-[#EDF4FF] raven-blob-outer scale-105"
              />

              {/* Subtle mint decorative ring */}
              <div
                aria-hidden="true"
                className="absolute -left-3 bottom-12 h-16 w-16 rounded-full border-2 border-raven-mint/35 animate-float-slow"
              />

              {/* Interactive 3D Tilt Portrait Blob */}
              <Tilt3DCard maxTilt={9} glare={false} className="w-[86%] h-[86%] z-10">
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
                        <p className="mt-2 max-w-[210px] text-xs leading-relaxed text-slate-200/80">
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
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
