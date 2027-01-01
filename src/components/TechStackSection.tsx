import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Pause, Play, ChevronLeft, ChevronRight } from 'lucide-react'
import { MOTION_SCENES, TECH_STACK, type TechItem } from '../data/portfolioData'
import { Reveal, Tilt3DCard } from './MotionPrimitives'

type CategoryFilter = 'all' | TechItem['category']

const SCENE_DURATION_MS = 5800

const CATEGORIES: { key: CategoryFilter; label: string }[] = [
  { key: 'all', label: 'Toutes' },
  { key: 'frontend', label: 'Frontend & Mobile' },
  { key: 'backend', label: 'Backend & APIs' },
  { key: 'infra', label: 'Infra & DevOps' },
  { key: 'data', label: 'Data, Bases & IA' },
]

function Orbit3DCarousel({ items }: { items: TechItem[] }) {
  const count = items.length
  const radius = 148

  return (
    <div
      className="relative flex h-[320px] sm:h-[360px] w-full items-center justify-center"
      style={{ perspective: 1100 }}
    >
      {/* Glowing central core */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-36 w-36 rounded-full bg-gradient-to-tr from-raven-blue/40 to-raven-mint/40 blur-2xl"
      />

      {/* Tilted 3D orbital rings */}
      <motion.div
        aria-hidden="true"
        animate={{ rotateZ: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[250px] w-[250px] sm:h-[280px] sm:w-[280px] rounded-full border border-white/15"
        style={{ transform: 'rotateX(70deg) rotateY(-12deg)' }}
      />
      <motion.div
        aria-hidden="true"
        animate={{ rotateZ: -360 }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute h-[290px] w-[290px] sm:h-[325px] sm:w-[325px] rounded-full border border-raven-mint/20 border-dashed"
        style={{ transform: 'rotateX(74deg) rotateY(14deg)' }}
      />

      {/* Center 3D core emblem */}
      <motion.div
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-md"
      >
        <span className="text-sm font-extrabold tracking-wider text-white">3D</span>
        <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-raven-mint shadow-[0_0_12px_#00C9A7]" />
      </motion.div>

      {/* True 3D rotating cylinder of tech cards */}
      <motion.div
        animate={{ rotateY: [0, 360] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        style={{
          transformStyle: 'preserve-3d',
          position: 'absolute',
          width: 0,
          height: 0,
        }}
      >
        {items.map((tech, idx) => {
          const angle = (360 / count) * idx
          return (
            <div
              key={tech.id}
              style={{
                position: 'absolute',
                left: -52,
                top: -52,
                width: 104,
                height: 104,
                transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                transformStyle: 'preserve-3d',
              }}
            >
              <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-white/20 bg-white/[0.12] p-3 text-center shadow-[0_14px_40px_-10px_rgba(0,0,0,0.45)] backdrop-blur-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 shadow-sm">
                  <img
                    src={tech.iconUrl}
                    alt={tech.name}
                    className="h-7 w-7 object-contain"
                  />
                </div>
                <span className="mt-2 truncate w-full text-[11px] font-bold text-white">
                  {tech.name}
                </span>
              </div>
            </div>
          )
        })}
      </motion.div>
    </div>
  )
}

export function TechStackSection() {
  const [sceneIndex, setSceneIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all')

  const activeScene = MOTION_SCENES[sceneIndex]
  const sceneTechs = TECH_STACK.filter((t) => t.category === activeScene.id)

  useEffect(() => {
    if (!isPlaying || isHovered) return
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % MOTION_SCENES.length)
    }, SCENE_DURATION_MS)
    return () => window.clearInterval(timer)
  }, [isPlaying, isHovered])

  const goPrev = () =>
    setSceneIndex((prev) => (prev - 1 + MOTION_SCENES.length) % MOTION_SCENES.length)
  const goNext = () => setSceneIndex((prev) => (prev + 1) % MOTION_SCENES.length)

  const filtered =
    activeCategory === 'all'
      ? TECH_STACK
      : TECH_STACK.filter((t) => t.category === activeCategory)

  return (
    <section
      id="technologies"
      className="relative overflow-hidden bg-raven-surface/80 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Section Heading */}
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-raven-blueSoft px-4 py-1.5 text-xs font-semibold text-raven-blue">
            Écosystème Technique
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl tracking-tight text-raven-ink">
            <span className="raven-heading-highlight">
              <span className="font-light text-raven-slate">Technologies </span>
              <span className="font-bold text-raven-blue">&amp; Outils utilisés</span>
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-raven-slate">
            Découvrez mon environnement technique en séquences animées 3D — survolez ou mettez en
            pause à tout moment pour explorer chaque domaine.
          </p>
        </Reveal>

        {/* CINEMATIC 3D MOTION-DESIGN REEL STAGE */}
        <Reveal delay={0.1} className="mt-12">
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#0B1933] via-[#10254A] to-[#0B1A36] p-6 sm:p-10 lg:p-12 shadow-raven-lg text-white"
          >
            {/* Dynamic ambient color wash per scene */}
            <motion.div
              key={`glow-${activeScene.id}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background: `radial-gradient(circle at 75% 42%, ${activeScene.colorFrom}38 0%, transparent 55%), radial-gradient(circle at 15% 85%, ${activeScene.colorTo}28 0%, transparent 50%)`,
              }}
            />

            {/* Top bar — Scene indicator & video-style controls */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full bg-raven-mint animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-raven-mint">
                  Séquence {activeScene.number} / 0{MOTION_SCENES.length}
                </span>
                <span className="hidden sm:inline text-xs text-slate-400">
                  · {isHovered ? 'En pause (survol)' : isPlaying ? 'Lecture auto' : 'En pause'}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Séquence précédente"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  aria-label={isPlaying ? 'Mettre en pause' : 'Lire'}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-raven-blue"
                >
                  {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{isPlaying ? 'Pause' : 'Lecture'}</span>
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Séquence suivante"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Main 2-column 3D Motion Stage */}
            <div className="relative z-10 mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left: Readable kinetic typography */}
              <div className="lg:col-span-5 min-h-[230px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScene.id}
                    initial={{ opacity: 0, y: 24, rotateX: 12 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -18, rotateX: -10 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="inline-block rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-raven-mint backdrop-blur-sm">
                      {activeScene.badge}
                    </span>

                    <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold leading-tight tracking-tight text-white">
                      {activeScene.title}
                    </h3>

                    <p className="mt-3.5 text-sm sm:text-[15px] leading-relaxed text-slate-300">
                      {activeScene.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {sceneTechs.map((t) => (
                        <span
                          key={t.id}
                          className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.08] px-3 py-1 text-xs font-medium text-white/90 border border-white/10"
                        >
                          <img src={t.iconUrl} alt={t.name} className="h-3.5 w-3.5 object-contain" />
                          <span>{t.name}</span>
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right: True 3D Rotating Orbital Carousel */}
              <div className="lg:col-span-7 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`orbit-${activeScene.id}`}
                    initial={{ opacity: 0, scale: 0.85, rotateY: -35 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 0.85, rotateY: 35 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Orbit3DCarousel items={sceneTechs} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Video-like Interactive Timeline Progress Bars */}
            <div className="relative z-10 mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10">
              {MOTION_SCENES.map((scene, idx) => {
                const isCurrent = idx === sceneIndex
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setSceneIndex(idx)}
                    className="group text-left focus:outline-none"
                  >
                    <div className="flex items-center justify-between text-[11px] font-semibold mb-1.5">
                      <span
                        className={
                          isCurrent ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'
                        }
                      >
                        {scene.number}. {scene.badge}
                      </span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                      {isCurrent ? (
                        <motion.div
                          key={`bar-${scene.id}-${isPlaying}-${isHovered}`}
                          initial={{ width: '0%' }}
                          animate={{
                            width: isPlaying && !isHovered ? '100%' : '38%',
                          }}
                          transition={{
                            duration: isPlaying && !isHovered ? SCENE_DURATION_MS / 1000 : 0.3,
                            ease: 'linear',
                          }}
                          className="h-full rounded-full bg-gradient-to-r from-raven-blue to-raven-mint"
                        />
                      ) : (
                        <div
                          className={`h-full rounded-full transition-all ${
                            idx < sceneIndex ? 'w-full bg-raven-mint/50' : 'w-0'
                          }`}
                        />
                      )}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Ergonomic Interactive Tech Explorer Grid below */}
        <div className="mt-14">
          <div className="flex flex-wrap items-center justify-center gap-2">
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

          <motion.div
            layout
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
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
                    delay: Math.min(index * 0.025, 0.2),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <Tilt3DCard maxTilt={12} className="group">
                    <div className="relative flex h-full flex-col items-center justify-center rounded-2xl bg-white p-5 text-center shadow-raven transition-shadow duration-300 group-hover:shadow-raven-lg">
                      <div
                        className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
                        style={{ backgroundColor: `${tech.accent}14` }}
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
      </div>
    </section>
  )
}
