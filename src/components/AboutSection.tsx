import { Languages } from 'lucide-react'
import { motion } from 'framer-motion'
import { PROFILE } from '../data/portfolioData'
import { Reveal } from './MotionPrimitives'

export function AboutSection() {
  return (
    <section id="apropos" className="relative overflow-hidden bg-surface py-16 sm:py-20 lg:py-28">
      {/* Subtle giant Resume-Nextjs editorial watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-4 left-1/2 -translate-x-1/2 text-[88px] sm:text-[150px] lg:text-[210px] font-extrabold tracking-tight text-black/[0.03] leading-none whitespace-nowrap"
      >
        Portfolio
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Resume-Nextjs numbered section header */}
        <Reveal>
          <div className="flex items-baseline justify-between border-b border-ink pb-4">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink">À Propos</h2>
            <span className="shrink-0 whitespace-nowrap text-sm sm:text-base font-semibold text-accent">( 01 )</span>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: Clean SVG signature Resume-Nextjs overlapping orange-gradient & black geometric mark */}
          <Reveal delay={0.08} className="lg:col-span-5 flex justify-center lg:justify-start">
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="w-48 sm:w-56 lg:w-64 shrink-0"
            >
              <svg
                viewBox="0 0 260 310"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-auto drop-shadow-sm"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="resumeOrangeGrad" x1="130" y1="10" x2="130" y2="210" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#FE4300" />
                    <stop offset="65%" stopColor="#FF7A45" />
                    <stop offset="100%" stopColor="#FFE5DA" />
                  </linearGradient>
                  <clipPath id="topCircleClip">
                    <circle cx="130" cy="110" r="100" />
                  </clipPath>
                </defs>
                {/* Bottom black circle */}
                <circle cx="130" cy="200" r="100" fill="#0E0E10" />
                {/* Top gradient circle */}
                <circle cx="130" cy="110" r="100" fill="url(#resumeOrangeGrad)" />
                {/* Clean sculptural black quarter overlap matching Resume-Nextjs */}
                <path
                  d="M130 110 H230 V210 H130 Z"
                  fill="#0E0E10"
                  clipPath="url(#topCircleClip)"
                  opacity="0.92"
                />
              </svg>
            </motion.div>
          </Reveal>

          {/* Right: Concise positioning + Languages */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <p className="font-body text-base sm:text-lg leading-relaxed text-ink-muted">
              {PROFILE.aboutSummary}
            </p>

            <div className="mt-8 sm:mt-10 pt-7 border-t border-neutral-200/80 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-ink">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
                  <Languages className="h-4 w-4" />
                </span>
                <span>Langues</span>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {PROFILE.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full bg-white px-5 py-2 text-sm font-medium text-ink shadow-sm"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
