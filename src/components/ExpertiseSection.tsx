import {
  Server,
  Activity,
  Database,
  BrainCircuit,
  Code2,
  ChevronRight,
  FileDown,
} from 'lucide-react'
import { EXPERTISE, PROFILE, type ExpertiseItem } from '../data/portfolioData'

const ICON_MAP: Record<ExpertiseItem['icon'], typeof Server> = {
  server: Server,
  activity: Activity,
  database: Database,
  brain: BrainCircuit,
  code: Code2,
}

export function ExpertiseSection() {
  return (
    <section id="expertise" className="relative bg-white py-20 lg:py-28 border-t border-slate-100/80">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Raven centered section header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-raven-blueSoft px-4 py-1.5 text-xs font-medium text-raven-blue">
            Compétences techniques
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl tracking-tight text-raven-ink">
            <span className="raven-heading-highlight">
              <span className="font-light text-raven-slate">Ce que j&apos;apporte </span>
              <span className="font-bold text-raven-blue">à vos projets</span>
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-raven-slate">
            Domaines d&apos;intervention : infrastructure · données · automatisation · développement
            d&apos;applications.
          </p>
        </div>

        {/* Raven 2-column services grid (5 expertise blocks + 6th CTA block just like Raven) */}
        <div className="mt-16 grid grid-cols-1 gap-x-12 gap-y-12 md:grid-cols-2">
          {EXPERTISE.map((item) => {
            const Icon = ICON_MAP[item.icon]
            return (
              <div key={item.id} className="group flex items-start gap-5">
                {/* Raven-style thin icon with subtle mint/blue accent dots */}
                <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-raven-surface border border-slate-100 text-raven-ink transition-all duration-300 group-hover:border-raven-blue/30 group-hover:bg-raven-blueSoft group-hover:text-raven-blue">
                  <Icon className="h-6 w-6 stroke-[1.6]" />
                  <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-raven-mint ring-2 ring-white" />
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2.5">
                    <h3 className="text-lg font-bold text-raven-ink group-hover:text-raven-blue transition-colors">
                      {item.title}
                    </h3>
                    {item.badge && (
                      <span className="rounded bg-raven-mintSoft px-2 py-0.5 text-[11px] font-semibold text-raven-mintDark">
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-raven-slate">
                    {item.description}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-raven-slate border border-slate-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#projets"
                    className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-raven-mintDark transition-all hover:gap-2 hover:text-raven-blue"
                  >
                    <span>Voir les projets associés</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )
          })}

          {/* 6th slot — Raven's signature "To Know More About Our Speciality" soft CTA */}
          <div className="flex flex-col justify-center rounded-2xl bg-raven-surface/80 p-7 border border-slate-100">
            <p className="text-xl font-light text-raven-slate">
              Pour consulter l&apos;ensemble de
            </p>
            <p className="text-2xl font-bold text-raven-blue mt-0.5">Mon Profil &amp; CV</p>
            <p className="mt-2.5 text-sm text-raven-slate leading-relaxed">
              Retrouvez le détail de mes certifications, compétences techniques, expériences en
              infrastructure, data et développement logiciel.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={PROFILE.cvUrl}
                download="CV_KOUMAI_Abdel-Aziz.pdf"
                className="inline-flex items-center gap-2 rounded-md bg-raven-blueSoft px-5 py-2.5 text-sm font-semibold text-raven-blue transition-all hover:bg-raven-blue hover:text-white"
              >
                <FileDown className="h-4 w-4" />
                <span>Télécharger le CV (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
