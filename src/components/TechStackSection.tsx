import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Pause, Play, ChevronLeft, ChevronRight } from 'lucide-react'
import { MOTION_SCENES, TECH_STACK, type TechItem } from '../data/portfolioData'
import { Reveal } from './MotionPrimitives'

const SCENE_DURATION_MS = 5800

function Orbit3DShowcase({ items }: { items: TechItem[] }) {
  const count = items.length
  // Larger 3D radius & 2x larger cards + 72px icons!
  const radius = count <= 4 ? 175 : 205

  return (
    <div
      className="relative flex h-[280px] sm:h-[360px] lg:h-[430px] w-full items-center justify-center overflow-hidden"
      style={{ perspective: 1200 }}
    >
      <div className="relative flex items-center justify-center scale-[0.62] sm:scale-[0.8] md:scale-[0.92] lg:scale-100">
        {/* Warm Vermilion Orange central core glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-48 w-48 rounded-full bg-[#FE4300]/30 blur-3xl"
        />

        {/* Tilted 3D orbital rings */}
        <motion.div
          aria-hidden="true"
          animate={{ rotateZ: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute h-[370px] w-[370px] rounded-full border border-white/15"
          style={{ transform: 'rotateX(72deg) rotateY(-10deg)' }}
        />
        <motion.div
          aria-hidden="true"
          animate={{ rotateZ: -360 }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute h-[420px] w-[420px] rounded-full border border-[#FE4300]/35 border-dashed"
          style={{ transform: 'rotateX(75deg) rotateY(12deg)' }}
        />

        {/* True 3D rotating cylinder with 2x LARGER tech icon cards */}
        <motion.div
          animate={{ rotateY: [0, 360] }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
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
                  left: -74,
                  top: -82,
                  width: 148,
                  height: 164,
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  transformStyle: 'preserve-3d',
                }}
              >
                <div className="flex h-full w-full flex-col items-center justify-center rounded-2xl border border-white/15 bg-white/[0.97] p-4 text-center shadow-[0_24px_55px_-12px_rgba(0,0,0,0.65)]">
                  <div className="flex h-20 w-20 items-center justify-center">
                    <img
                      src={tech.iconUrl}
                      alt={tech.name}
                      className="h-[68px] w-[68px] object-contain"
                    />
                  </div>
                  <span className="mt-2.5 truncate w-full text-sm font-bold text-ink">
                    {tech.name}
                  </span>
                  <span className="text-[11px] font-medium text-ink-subtle">{tech.level}</span>
                </div>
              </div>
            )
          })}
        </motion.div>
      </div>
    </div>
  )
}

export function TechStackSection() {
  const [sceneIndex, setSceneIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isHovered, setIsHovered] = useState(false)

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

  return (
    <section id="technologies" className="relative overflow-hidden bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Resume-Nextjs numbered section header */}
        <Reveal>
          <div className="flex items-baseline justify-between border-b border-ink pb-4">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink">
              Technologies &amp; Outils utilisés
            </h2>
            <span className="shrink-0 whitespace-nowrap text-sm sm:text-base font-semibold text-accent">( 02 )</span>
          </div>
        </Reveal>

        {/* CINEMATIC 3D MOTION-DESIGN STAGE (only this clean immersive reel — no flat repetitive grid) */}
        <Reveal delay={0.1} className="mt-12">
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative overflow-hidden rounded-[28px] bg-surface-dark p-6 sm:p-10 lg:p-12 shadow-editorial-lg text-white"
          >
            {/* Warm vermilion ambient glows */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 accent-glow-top" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 accent-glow-bottom"
            />

            {/* Top bar — Scene counter & playback controls */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-accent animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                  Séquence {activeScene.number} / 0{MOTION_SCENES.length}
                </span>
                <span className="hidden sm:inline font-body text-xs text-neutral-400">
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
                  className="inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 px-4 text-xs font-semibold text-white transition-colors hover:bg-accent"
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

            {/* 2-Column 3D Stage */}
            <div className="relative z-10 mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              {/* Left: Readable editorial text */}
              <div className="lg:col-span-5 min-h-[230px] flex flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScene.id}
                    initial={{ opacity: 0, y: 24, rotateX: 10 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    exit={{ opacity: 0, y: -18, rotateX: -10 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="inline-block rounded-full bg-accent/15 border border-accent/30 px-3.5 py-1 text-xs font-semibold text-accent">
                      {activeScene.badge}
                    </span>

                    <h3 className="mt-4 text-2xl sm:text-3xl font-bold leading-tight tracking-tight text-white">
                      {activeScene.title}
                    </h3>

                    <p className="mt-3.5 font-body text-sm sm:text-[15px] leading-relaxed text-neutral-300">
                      {activeScene.description}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {sceneTechs.map((t) => (
                        <span
                          key={t.id}
                          className="inline-flex items-center gap-2 rounded-full bg-white/[0.08] px-3.5 py-1.5 text-xs font-medium text-white border border-white/10"
                        >
                          <img src={t.iconUrl} alt={t.name} className="h-4 w-4 object-contain" />
                          <span>{t.name}</span>
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Right: 2x LARGER 3D Rotating Orbital Carousel */}
              <div className="lg:col-span-7 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`orbit-${activeScene.id}`}
                    initial={{ opacity: 0, scale: 0.86, rotateY: -32 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 0.86, rotateY: 32 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <Orbit3DShowcase items={sceneTechs} />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Bottom Interactive Video Timeline Bars for all 5 domains */}
            <div className="relative z-10 mt-6 grid grid-cols-2 sm:grid-cols-5 gap-3 pt-5 border-t border-white/10">
              {MOTION_SCENES.map((scene, idx) => {
                const isCurrent = idx === sceneIndex
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => setSceneIndex(idx)}
                    className="group text-left focus:outline-none"
                  >
                    <div className="text-[11px] font-semibold mb-1.5 truncate">
                      <span
                        className={
                          isCurrent ? 'text-white' : 'text-neutral-400 group-hover:text-neutral-200'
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
                          className="h-full rounded-full bg-accent"
                        />
                      ) : (
                        <div
                          className={`h-full rounded-full transition-all ${
                            idx < sceneIndex ? 'w-full bg-accent/50' : 'w-0'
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
      </div>
    </section>
  )
}
