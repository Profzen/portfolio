import { Languages } from 'lucide-react'
import { motion } from 'framer-motion'
import { PROFILE } from '../data/portfolioData'
import { Reveal } from './MotionPrimitives'

export function AboutSection() {
  return (
    <section id="apropos" className="relative overflow-hidden bg-surface py-20 lg:py-28">
      {/* Subtle giant Resume-Nextjs editorial watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute -top-6 left-1/2 -translate-x-1/2 text-[110px] sm:text-[170px] lg:text-[220px] font-extrabold tracking-tight text-black/[0.03] leading-none whitespace-nowrap"
      >
        Portfolio
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 sm:px-8">
        {/* Resume-Nextjs numbered section header */}
        <Reveal>
          <div className="flex items-baseline justify-between border-b border-ink pb-4">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink">À Propos</h2>
            <span className="text-sm sm:text-base font-semibold text-accent">( 01 )</span>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left: Signature Resume-Nextjs overlapping orange-gradient & black geometric emblem */}
          <Reveal delay={0.08} className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative h-64 w-56 sm:h-72 sm:w-64">
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-0 left-2 h-44 w-44 sm:h-48 sm:w-48 rounded-full bg-gradient-to-b from-[#FE4300] via-[#FF7A45] to-[#FFE2D6]"
              />
              <motion.div
                animate={{ y: [0, 6, 0], rotate: [0, -3, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-0 right-2 h-44 w-44 sm:h-48 sm:w-48 rounded-full bg-ink"
              />
              {/* Clean cut overlap illusion matching shot_2.jpg */}
              <div className="absolute top-20 left-20 h-24 w-24 rounded-bl-full bg-gradient-to-tr from-[#FFE2D6] to-[#FF7A45]" />
            </div>
          </Reveal>

          {/* Right: Concise positioning + Languages (zero CV bloat) */}
          <Reveal delay={0.14} className="lg:col-span-7">
            <p className="font-body text-base sm:text-lg leading-relaxed text-ink-muted">
              {PROFILE.aboutSummary}
            </p>

            <div className="mt-10 pt-8 border-t border-neutral-200/80 flex flex-wrap items-center gap-4">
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
