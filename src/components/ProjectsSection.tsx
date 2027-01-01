import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Eye, Globe, X, Sparkles, ExternalLink } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECTS, type ProjectItem } from '../data/portfolioData'
import { Reveal, Tilt3DCard } from './MotionPrimitives'

type FilterKey = 'all' | 'live' | 'other'

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Tous les projets' },
  { key: 'live', label: 'Plateformes visitables' },
  { key: 'other', label: 'IA, Data & APIs' },
]

function ProjectMedia({
  project,
  onOpenPreview,
}: {
  project: ProjectItem
  onOpenPreview: (p: ProjectItem) => void
}) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-neutral-100 shadow-editorial">
      {project.image && !imgError ? (
        <img
          src={project.image}
          alt={`Aperçu de ${project.title}`}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
        />
      ) : (
        <div
          className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${project.gradient} p-8 text-center text-white`}
        >
          <Globe className="h-10 w-10 text-white/80 mb-3" />
          <div className="text-2xl font-bold tracking-tight">{project.title}</div>
          <div className="font-body text-xs text-white/80 mt-1">
            {project.domainLabel ?? project.subtitle}
          </div>
        </div>
      )}

      {/* Clean floating live domain pill */}
      {project.visitable && (
        <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-sm backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{project.domainLabel}</span>
        </span>
      )}

      {/* Hover action overlay */}
      {project.url && (
        <div className="absolute inset-0 flex items-center justify-center gap-3 bg-black/55 opacity-0 backdrop-blur-[2px] transition-all duration-300 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onOpenPreview(project)}
            className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-xs font-semibold text-ink shadow-lg transition-transform hover:scale-105"
          >
            <Eye className="h-3.5 w-3.5 text-accent" />
            <span>Aperçu</span>
          </button>
          <a
            href={project.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-xs font-semibold text-white shadow-lg transition-transform hover:scale-105 hover:bg-accent-hover"
          >
            <span>Visiter le site</span>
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

  // Always keep visitable platforms on the first rows!
  const sortedProjects = [...PROJECTS].sort(
    (a, b) => Number(b.visitable) - Number(a.visitable)
  )

  const filteredProjects = sortedProjects.filter((p) => {
    if (activeFilter === 'live') return p.visitable
    if (activeFilter === 'other') return !p.visitable
    return true
  })

  return (
    <section id="projets" className="relative bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Resume-Nextjs numbered header */}
        <Reveal>
          <div className="flex items-baseline justify-between border-b border-ink pb-4">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink">
              Projets &amp; Plateformes
            </h2>
            <span className="shrink-0 whitespace-nowrap text-sm sm:text-base font-semibold text-accent">( 03 )</span>
          </div>
        </Reveal>

        {/* Clean filter pills */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.key
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`relative rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                  isActive ? 'text-white' : 'bg-white text-ink-muted hover:text-ink'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="resumeProjectFilter"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-ink"
                  />
                )}
                <span className="relative z-10">{filter.label}</span>
              </button>
            )
          })}
        </div>

        {/* Resume-Nextjs Big 2-Column Editorial Showcase Grid */}
        <motion.div layout className="mt-12 grid grid-cols-1 gap-x-9 gap-y-12 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => {
              if (!project.visitable) {
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 26, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.12 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
                  >
                    <Tilt3DCard maxTilt={5} glare={false} className="group">
                      <article
                        className={`flex h-full min-h-[260px] flex-col justify-between rounded-2xl bg-gradient-to-br ${project.gradient} p-8 text-white shadow-editorial`}
                      >
                        <div>
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Solution IA &amp; Architecture</span>
                          </span>
                          <h3 className="mt-5 text-2xl sm:text-3xl font-bold tracking-tight">
                            {project.title}
                          </h3>
                          <p className="mt-1 text-sm text-white/80">{project.subtitle}</p>
                          <p className="mt-4 font-body text-sm leading-relaxed text-white/90">
                            {project.description}
                          </p>
                        </div>

                        <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-white/15">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold"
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

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 26, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.45, delay: Math.min(index * 0.04, 0.2) }}
                >
                  <Tilt3DCard maxTilt={5} className="group">
                    <article className="flex h-full flex-col">
                      <ProjectMedia project={project} onOpenPreview={setPreviewProject} />

                      {/* Signature Resume-Nextjs editorial caption underneath */}
                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="text-xl sm:text-2xl font-bold text-ink transition-colors group-hover:text-accent">
                            {project.url ? (
                              <a href={project.url} target="_blank" rel="noreferrer">
                                {project.title}
                              </a>
                            ) : (
                              project.title
                            )}
                          </h3>
                          <p className="mt-1 font-body text-sm text-ink-muted">
                            {project.subtitle}
                          </p>
                        </div>

                        {project.url && (
                          <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Visiter ${project.title}`}
                            className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-neutral-300 text-ink transition-all group-hover:border-accent group-hover:bg-accent group-hover:text-white group-hover:translate-x-1"
                          >
                            <ArrowRight className="h-4 w-4" />
                          </a>
                        )}
                      </div>

                      <p className="mt-2.5 font-body text-sm leading-relaxed text-ink-muted">
                        {project.description}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-ink-muted shadow-sm"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        {project.url && (
                          <button
                            type="button"
                            onClick={() => setPreviewProject(project)}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink-muted transition-colors hover:text-accent"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>Aperçu</span>
                          </button>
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

      {/* Interactive Preview Modal */}
      <AnimatePresence>
        {previewProject && previewProject.url && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 sm:p-6 backdrop-blur-sm"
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
              <div className="flex items-center justify-between gap-3 bg-surface px-5 py-3.5">
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-ink">{previewProject.title}</div>
                  <div className="truncate font-body text-xs text-ink-muted">
                    {previewProject.url}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={previewProject.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-accent-hover"
                  >
                    <span>Ouvrir le site</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewProject(null)}
                    className="rounded-full p-2 text-ink-muted hover:bg-neutral-200 hover:text-ink transition-colors"
                    aria-label="Fermer l'aperçu"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-neutral-100">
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
