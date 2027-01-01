import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { TECH_STACK, type TechItem } from '../data/portfolioData'
import { Reveal, Tilt3DCard } from './MotionPrimitives'

type CategoryFilter = 'all' | TechItem['category']

const CATEGORIES: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'Toutes les technos' },
  { key: 'frontend', label: 'Frontend & Mobile' },
  { key: 'backend', label: 'Backend & APIs' },
  { key: 'infra', label: 'Infra & DevOps' },
  { key: 'data', label: 'Data, Bases & IA' },
]

export function TechStackSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all')

  const filtered =
    activeCategory === 'all'
      ? TECH_STACK
      : TECH_STACK.filter((t) => t.category === activeCategory)

  const marqueeItems = [...TECH_STACK, ...TECH_STACK]

  return (
    <section
      id="technologies"
      className="relative overflow-hidden bg-raven-surface/70 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-raven-blueSoft px-4 py-1.5 text-xs font-semibold text-raven-blue">
            Écosystème &amp; Maîtrise Technique
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl tracking-tight text-raven-ink">
            <span className="raven-heading-highlight">
              <span className="font-light text-raven-slate">Technologies </span>
              <span className="font-bold text-raven-blue">&amp; Outils Maîtrisés</span>
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-raven-slate">
            Du développement d&apos;interfaces modernes 3D jusqu&apos;à l&apos;administration
            Oracle, la conteneurisation Docker, l&apos;orchestration Airflow et les systèmes IA.
          </p>
        </Reveal>

        {/* Smooth infinite icon marquee */}
        <div className="relative mt-10 overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="animate-marquee gap-4">
            {marqueeItems.map((tech, idx) => (
              <div
                key={`${tech.id}-${idx}`}
                className="flex items-center gap-2.5 rounded-full bg-white px-4 py-2 shadow-sm mx-1.5"
              >
                <img
                  src={tech.iconUrl}
                  alt={tech.name}
                  loading="lazy"
                  className="h-5 w-5 object-contain"
                />
                <span className="text-xs font-semibold text-raven-ink whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Category Tabs with Framer Motion spring pill */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.key
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`relative rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                  isActive ? 'text-white' : 'text-raven-slate hover:text-raven-blue'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="techTabPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-raven-blue shadow-raven-card"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
              </button>
            )
          })}
        </div>

        {/* 3D Interactive Tech Cards Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((tech, index) => (
              <motion.div
                key={tech.id}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.88 }}
                transition={{
                  duration: 0.35,
                  delay: Math.min(index * 0.03, 0.25),
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Tilt3DCard maxTilt={12} className="group">
                  <div className="relative flex h-full flex-col items-center justify-center rounded-2xl bg-white p-5 text-center shadow-raven transition-shadow duration-300 group-hover:shadow-raven-lg">
                    {/* Subtle colored halo behind official icon */}
                    <div
                      className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                      style={{
                        backgroundColor: `${tech.accent}14`,
                      }}
                    >
                      <img
                        src={tech.iconUrl}
                        alt={tech.name}
                        loading="lazy"
                        className="h-8 w-8 object-contain transition-transform duration-300 group-hover:rotate-3"
                      />
                    </div>

                    <h3 className="mt-3.5 text-sm font-bold text-raven-ink group-hover:text-raven-blue transition-colors">
                      {tech.name}
                    </h3>
                    <span className="mt-1 text-[11px] font-medium text-raven-muted">
                      {tech.level}
                    </span>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
