import { ExternalLink, GraduationCap, Languages, CheckCircle2 } from 'lucide-react'
import { EDUCATION, EXPERIENCES, PROFILE } from '../data/portfolioData'

export function ExperienceSection() {
  return (
    <section
      id="parcours"
      className="relative overflow-hidden bg-raven-surface py-20 lg:py-28 border-t border-slate-100"
    >
      {/* Subtle decorative mint ring in background (signature Raven touch) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-44 w-44 rounded-full border-2 border-raven-mint/25"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column — Signature Raven elevated numbered card with top mint bar */}
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl bg-white shadow-raven-lg border-t-4 border-raven-mint">
              <div className="p-6 sm:p-8 space-y-7">
                {EXPERIENCES.map((exp) => (
                  <div
                    key={exp.id}
                    className="group relative flex items-start gap-4 pb-6 border-b border-slate-100 last:border-b-0 last:pb-0"
                  >
                    {/* Numbered circular blue-outline badge (exact Raven motif) */}
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold transition-colors ${
                        exp.current
                          ? 'border-raven-blue bg-raven-blue text-white'
                          : 'border-raven-blue/50 bg-white text-raven-blue group-hover:bg-raven-blue group-hover:text-white'
                      }`}
                    >
                      {exp.id}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-[15px] sm:text-base font-bold text-raven-blue leading-snug">
                          {exp.role}
                        </h3>
                        {exp.current && (
                          <span className="rounded-full bg-raven-mintSoft px-2.5 py-0.5 text-[11px] font-semibold text-raven-mintDark">
                            En poste
                          </span>
                        )}
                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-raven-ink">
                        {exp.companyUrl ? (
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 hover:text-raven-blue transition-colors"
                          >
                            <span>{exp.company}</span>
                            <ExternalLink className="h-3 w-3 text-raven-muted" />
                          </a>
                        ) : (
                          <span>{exp.company}</span>
                        )}
                        <span className="text-slate-300">•</span>
                        <span className="font-normal text-raven-slate">
                          {exp.location} · {exp.period}
                        </span>
                      </div>

                      <ul className="mt-3 space-y-1.5">
                        {exp.highlights.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2 text-[13px] leading-relaxed text-raven-slate"
                          >
                            <CheckCircle2 className="mt-1 h-3.5 w-3.5 shrink-0 text-raven-mint" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* Signature Raven full-width mint-teal CTA at bottom of card */}
              <div className="px-6 sm:px-8 pb-7">
                <a
                  href="#contact"
                  className="block w-full rounded-md bg-raven-mint py-3.5 text-center text-sm font-semibold text-white shadow-sm transition-colors hover:bg-raven-mintDark"
                >
                  Discuter d&apos;une collaboration
                </a>
              </div>
            </div>
          </div>

          {/* Right column — Raven editorial heading + Formation & Langues + decorative blob */}
          <div className="lg:col-span-6 lg:pl-6">
            <span className="inline-block rounded-full bg-raven-blueSoft px-4 py-1.5 text-xs font-medium text-raven-blue">
              Expériences &amp; Parcours
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl leading-tight tracking-tight text-raven-ink">
              <span className="font-light text-raven-slate">De la Conception au </span>
              <span className="font-bold text-raven-blue">Déploiement en Production </span>
              <span className="font-light text-raven-slate">Fiable &amp; Sécurisé.</span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-raven-slate">
              {PROFILE.secondarySummary}
            </p>

            {/* Formation & Langues section (anchored for nav #formation) */}
            <div id="formation" className="mt-10 scroll-mt-24 space-y-6">
              <div className="rounded-xl bg-white p-6 shadow-raven border border-slate-100">
                <div className="flex items-center gap-2.5 text-raven-blue font-bold text-sm uppercase tracking-wider">
                  <GraduationCap className="h-5 w-5" />
                  <span>Formation Académique</span>
                </div>

                <div className="mt-4 space-y-4">
                  {EDUCATION.map((edu) => (
                    <div
                      key={edu.degree}
                      className="border-l-2 border-raven-mint pl-4 py-0.5"
                    >
                      <h3 className="text-sm font-bold text-raven-ink">{edu.degree}</h3>
                      <p className="text-xs font-medium text-raven-blue mt-0.5">
                        {edu.school} · {edu.period}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-white p-6 shadow-raven border border-slate-100">
                <div className="flex items-center gap-2.5 text-raven-blue font-bold text-sm uppercase tracking-wider">
                  <Languages className="h-5 w-5" />
                  <span>Langues</span>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PROFILE.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="rounded-lg bg-raven-surface px-4 py-3 border border-slate-100"
                    >
                      <div className="text-sm font-bold text-raven-ink">{lang.name}</div>
                      <div className="text-xs text-raven-slate mt-0.5">{lang.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Raven decorative dots accent */}
            <div className="mt-8 flex items-center gap-3 pl-2" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-raven-blue" />
              <span className="h-3 w-3 rounded-full border-2 border-amber-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-raven-mint" />
              <span className="text-xs text-raven-muted ml-2">
                Infrastructure · Data · DevOps · Full-Stack
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
