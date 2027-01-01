import { useState } from 'react'
import { ExternalLink, Eye, Globe, X, Sparkles, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS, type ProjectItem } from '../data/portfolioData'
import { Reveal, Tilt3DCard } from './MotionPrimitives'

type FilterKey = 'all' | 'live' | 'other'

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Tous les projets' },
  { key: 'live', label: 'Plateformes visitables' },
  { key: 'other', label: 'IA, Data & APIs' },
]

function ProjectCardVisual({
  project,
  onOpenPreview,
}: {
  project: ProjectItem
  onOpenPreview: (p: ProjectItem) => void
}) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-2xl bg-slate-100">
      {project.image && !imgError ? (
        <img
          src={project.image}
          alt={`Aperçu de ${project.title}`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${project.gradient} p-6 text-center text-white`}
        >
          <Globe className="h-8 w-8 text-white/80 mb-2" />
          <div className="text-lg font-bold tracking-tight">{project.title}</div>
          <div className="text-xs text-white/80 mt-1">{project.domainLabel ?? project.subtitle}</div>
        </div>
      )}

      {/* Subtle bottom gradient for polish */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/25 to-transparent"
      />

      {/* Clean floating Live pill (no ugly browser top bar!) */}
      {project.visitable && (
        <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-semibold text-raven-ink shadow-sm backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-raven-mint animate-pulse" />
          <span>{project.domainLabel}</span>
        </span>
      )}

      {/* Smooth hover action overlay */}
      {project.url && (
        <div className="absolute inset-0 flex items-center justify-center gap-2.5 bg-raven-navy/55 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onOpenPreview(project)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-raven-ink shadow-lg transition-transform hover:scale-105"
          >
            <Eye className="h-3.5 w-3.5 text-raven-blue" />
            <span>Aperçu</span>
          </button>
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-raven-blue px-4 py-2 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-raven-blueDark"
          >
            <span>Visiter</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      )}
    </div>
  )
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null)

  // Always keep visitable platforms first!
  const sortedProjects = [...PROJECTS].sort(
    (a, b) => Number(b.visitable) - Number(a.visitable)
  )

  const filteredProjects = sortedProjects.filter((p) => {
    if (activeFilter === 'live') return p.visitable
    if (activeFilter === 'other') return !p.visitable
    return true
  })

  return (
    <section id="projets" className="relative bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-raven-blueSoft px-4 py-1.5 text-xs font-semibold text-raven-blue">
            Portfolio &amp; Réalisations
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl tracking-tight text-raven-ink">
            <span className="raven-heading-highlight">
              <span className="font-light text-raven-slate">Plateformes </span>
              <span className="font-bold text-raven-blue">En Ligne &amp; Solutions</span>
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-raven-slate">
            Découvrez en priorité mes plateformes déployées et accessibles en ligne, suivies des
            solutions IA, Data et architectures API.
          </p>
        </Reveal>

        {/* Smooth animated filter pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.key
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`relative rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-colors ${
                  isActive ? 'text-white' : 'text-raven-slate hover:text-raven-blue'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projectFilterPill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-raven-blue shadow-raven-card"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            )
          })}
        </div>

        {/* 3D Tilt Projects Grid — Visitable platforms always in first rows */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              // Raven colored highlight cards for internal IA/Data/API solutions
              if (!project.visitable && (project.accent === 'mint' || project.accent === 'blue')) {
                const isMint = project.accent === 'mint'
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 24, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.25) }}
                  >
                    <Tilt3DCard maxTilt={7} glare={false} className="group">
                      <article
                        className={`flex h-full flex-col justify-between rounded-2xl p-7 text-white shadow-raven transition-shadow duration-300 group-hover:shadow-raven-lg ${
                          isMint
                            ? 'bg-gradient-to-br from-raven-mint to-raven-mintDark'
                            : 'bg-gradient-to-br from-raven-blue to-raven-blueDark'
                        }`}
                      >
                        <div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm">
                            <Sparkles className="h-3 w-3" />
                            <span>Solution IA &amp; Architecture</span>
                          </span>
                          <h3 className="mt-5 text-2xl font-bold leading-snug">{project.title}</h3>
                          <p className="mt-1 text-xs font-medium text-white/85">
                            {project.subtitle}
                          </p>
                          <p className="mt-4 text-sm leading-relaxed text-white/90">
                            {project.description}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/20">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold text-white"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </article>
                    </Tilt3DCard>
                  </motion.div>
                )
              }

              // Clean Visitables Cards — Edge-to-edge real HD screenshot + 3D tilt
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.25) }}
                >
                  <Tilt3DCard maxTilt={7} className="group">
                    <article className="flex h-full flex-col overflow-hidden rounded-2xl bg-white shadow-raven transition-shadow duration-300 group-hover:shadow-raven-lg">
                      <ProjectCardVisual
                        project={project}
                        onOpenPreview={setPreviewProject}
                      />

                      <div className="flex flex-1 flex-col p-6">
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {project.tags.slice(0, 3).map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-raven-blueSoft px-2.5 py-0.5 text-[11px] font-semibold text-raven-blue"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <h3 className="text-lg font-bold text-raven-ink group-hover:text-raven-blue transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs font-medium text-raven-muted mt-0.5">
                          {project.subtitle}
                        </p>

                        <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-raven-slate">
                          {project.description}
                        </p>

                        {project.url && (
                          <div className="mt-5 flex items-center justify-between gap-3 pt-4 border-t border-slate-100">
                            <button
                              type="button"
                              onClick={() => setPreviewProject(project)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-raven-slate transition-colors hover:text-raven-blue"
                            >
                              <Eye className="h-3.5 w-3.5" />
                              <span>Aperçu</span>
                            </button>
                            <a
                              href={project.url}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-full bg-raven-blueSoft px-3.5 py-1.5 text-xs font-semibold text-raven-blue transition-all hover:bg-raven-blue hover:text-white"
                            >
                              <span>Visiter le site</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        )}
                      </div>
                    </article>
                  </Tilt3DCard>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Live Interactive Preview Modal */}
      <AnimatePresence>
        {previewProject && previewProject.url && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-raven-navy/75 p-4 sm:p-6 backdrop-blur-sm"
            onClick={() => setPreviewProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="relative flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-3 bg-raven-surface px-5 py-3.5">
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-raven-ink">
                    {previewProject.title}
                  </div>
                  <div className="truncate text-xs text-raven-slate">{previewProject.url}</div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={previewProject.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-raven-blue px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-raven-blueDark"
                  >
                    <span>Ouvrir le site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewProject(null)}
                    className="rounded-full p-2 text-raven-slate hover:bg-slate-200/70 hover:text-raven-ink transition-colors"
                    aria-label="Fermer l'aperçu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-slate-100">
                <iframe
                  src={previewProject.url}
                  title={`Aperçu en direct — ${previewProject.title}`}
                  className="h-full w-full border-0 bg-white"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
