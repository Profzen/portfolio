import { useState } from 'react'
import { ExternalLink, Eye, Globe, X, Sparkles, Layers } from 'lucide-react'
import { PROJECTS, type ProjectItem } from '../data/portfolioData'

type FilterKey = 'all' | 'live' | 'ai-data' | 'fullstack'

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'Tous les projets' },
  { key: 'live', label: 'Plateformes déployées' },
  { key: 'ai-data', label: 'IA & Data' },
  { key: 'fullstack', label: 'Full-Stack & APIs' },
]

function getScreenshotUrl(url: string) {
  return `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1200&h=800`
}

function ProjectPreviewMedia({
  project,
  onOpenPreview,
}: {
  project: ProjectItem
  onOpenPreview: (p: ProjectItem) => void
}) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <div className="relative h-52 w-full overflow-hidden bg-slate-900">
      {/* Mini browser top bar */}
      <div className="relative z-10 flex items-center justify-between bg-slate-900/90 px-3.5 py-2 backdrop-blur-sm border-b border-white/10">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
        </div>
        <span className="truncate max-w-[180px] rounded bg-white/10 px-2 py-0.5 text-[10px] font-medium text-slate-200">
          {project.domainLabel ?? project.title}
        </span>
        <span className="h-2 w-2 rounded-full bg-raven-mint" title="En ligne" />
      </div>

      {/* Live screenshot preview or rich branded fallback */}
      <div className="relative h-[calc(100%-30px)] w-full overflow-hidden">
        {project.url && !imgFailed ? (
          <img
            src={getScreenshotUrl(project.url)}
            alt={`Aperçu de ${project.title}`}
            loading="lazy"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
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

        {/* Hover overlay with Quick Preview & Direct Visit */}
        {project.url && (
          <div className="absolute inset-0 flex items-center justify-center gap-2.5 bg-raven-ink/60 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
            <button
              type="button"
              onClick={() => onOpenPreview(project)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 text-xs font-semibold text-raven-ink shadow-md transition-transform hover:scale-105"
            >
              <Eye className="h-3.5 w-3.5 text-raven-blue" />
              <span>Aperçu live</span>
            </button>
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-raven-blue px-3.5 py-2 text-xs font-semibold text-white shadow-md transition-transform hover:scale-105 hover:bg-raven-blueDark"
            >
              <span>Visiter</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all')
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null)

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter)

  return (
    <section id="projets" className="relative bg-white py-20 lg:py-28 border-t border-slate-100">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Raven centered header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-raven-blueSoft px-4 py-1.5 text-xs font-medium text-raven-blue">
            Réalisations &amp; Plateformes
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl tracking-tight text-raven-ink">
            <span className="raven-heading-highlight">
              <span className="font-light text-raven-slate">Projets </span>
              <span className="font-bold text-raven-blue">Déployés &amp; Solutions</span>
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-raven-slate">
            Plateformes web et mobiles en production, architectures microservices, solutions IA/RAG
            et pipelines de données. Cliquez sur <strong>Aperçu live</strong> ou{' '}
            <strong>Visiter</strong> pour explorer chaque plateforme.
          </p>
        </div>

        {/* Clean filter pills */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2.5">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.key
            return (
              <button
                key={filter.key}
                type="button"
                onClick={() => setActiveFilter(filter.key)}
                className={`rounded-full px-5 py-2 text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-raven-blue text-white shadow-raven-card'
                    : 'bg-raven-surface text-raven-slate hover:bg-raven-blueSoft hover:text-raven-blue'
                }`}
              >
                {filter.label}
              </button>
            )
          })}
        </div>

        {/* Raven-inspired Editorial Masonry / Card Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => {
            // Signature Raven colored highlight cards (Mint & Royal Blue)
            if (project.accent === 'mint' || project.accent === 'blue') {
              const isMint = project.accent === 'mint'
              return (
                <article
                  key={project.id}
                  className={`group flex flex-col justify-between rounded-xl p-7 text-white shadow-raven transition-all duration-300 hover:-translate-y-1 hover:shadow-raven-lg ${
                    isMint ? 'bg-raven-mint' : 'bg-raven-blue'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-semibold backdrop-blur-sm">
                        <Sparkles className="h-3 w-3" />
                        <span>{project.role}</span>
                      </span>
                    </div>

                    <h3 className="mt-5 text-2xl font-bold leading-snug">{project.title}</h3>
                    <p className="mt-1 text-xs font-medium text-white/85 italic">
                      — {project.subtitle}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-white/90">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/20 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-semibold text-white/95"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </article>
              )
            }

            // Signature Raven White Media Card with overlapping pill tag
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl bg-white shadow-raven border border-slate-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-raven-lg"
              >
                <ProjectPreviewMedia project={project} onOpenPreview={setPreviewProject} />

                {/* Overlapping Raven tag pill */}
                <div className="relative z-20 -mt-3.5 flex justify-center px-4">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold text-raven-slate shadow-sm border border-slate-100">
                    {project.tags.slice(0, 3).map((t) => `#${t}`).join('  ')}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6 pt-4">
                  <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-raven-muted">
                    <span>{project.role ?? 'Projet'}</span>
                    {project.url && (
                      <span className="inline-flex items-center gap-1 text-raven-mintDark font-semibold">
                        <span className="h-1.5 w-1.5 rounded-full bg-raven-mint" />
                        Live
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1.5 text-lg font-bold text-raven-ink group-hover:text-raven-blue transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-medium text-raven-slate italic mt-0.5">
                    — {project.subtitle}
                  </p>

                  <p className="mt-3 flex-1 text-[13.5px] leading-relaxed text-raven-slate">
                    {project.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    {project.url ? (
                      <>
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
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-raven-blue transition-colors hover:text-raven-blueDark"
                        >
                          <span>Ouvrir la plateforme</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-raven-muted">
                        <Layers className="h-3.5 w-3.5" />
                        <span>Solution métier &amp; architecture interne</span>
                      </span>
                    )}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Live Interactive Iframe Preview Modal */}
      {previewProject && previewProject.url && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 sm:p-6 backdrop-blur-sm"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="relative flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal browser bar */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 bg-slate-50 px-4 py-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="hidden sm:flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="min-w-0">
                  <div className="truncate text-sm font-bold text-raven-ink">
                    {previewProject.title}
                  </div>
                  <div className="truncate text-xs text-raven-slate">{previewProject.url}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={previewProject.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-raven-blue px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-raven-blueDark"
                >
                  <span>Ouvrir dans un onglet</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewProject(null)}
                  className="rounded-lg p-2 text-raven-slate hover:bg-slate-200/70 hover:text-raven-ink transition-colors"
                  aria-label="Fermer l'aperçu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Live iframe with fallback note */}
            <div className="relative flex-1 bg-slate-100">
              <iframe
                src={previewProject.url}
                title={`Aperçu en direct — ${previewProject.title}`}
                className="h-full w-full border-0 bg-white"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-white px-4 py-2.5 text-xs text-raven-slate">
              <span>
                Si le site bloque l&apos;affichage intégré (en-tête de sécurité X-Frame-Options),
                ouvrez-le directement dans un nouvel onglet.
              </span>
              <a
                href={previewProject.url}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-raven-blue hover:underline"
              >
                {previewProject.domainLabel} ↗
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
