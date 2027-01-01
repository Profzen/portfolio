import { useState, type FormEvent } from 'react'
import { Mail, Phone, Github, ArrowRight, CheckCircle2, MapPin } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

export function ContactSection() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return

    const mailSubject = encodeURIComponent(
      subject.trim() || `Contact Portfolio — ${name.trim()}`
    )
    const mailBody = encodeURIComponent(
      `Nom : ${name.trim()}\nEmail : ${email.trim()}\n\nMessage :\n${message.trim()}`
    )
    window.location.href = `mailto:${PROFILE.email}?subject=${mailSubject}&body=${mailBody}`
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-white py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Folio Tailwind-inspired dark rounded card with warm ambient orange glow */}
        <div className="relative overflow-hidden rounded-[28px] bg-folio-dark px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 shadow-2xl border border-white/[0.06]">
          {/* Warm ambient glows */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 folio-glow-top" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 folio-glow-bottom" />

          <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left column — Heading, intro & contact rows */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-folio-orange">
                  PRENDRE CONTACT
                </p>

                <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-white">
                  Travaillons
                  <br />
                  ensemble
                </h2>

                <p className="mt-6 max-w-md text-[15px] leading-relaxed text-slate-400">
                  Ouvert aux missions et opportunités en Infrastructure, Data, DevOps et
                  développement Full-Stack — court ou long terme. Une architecture à bâtir, un
                  déploiement à sécuriser ou une plateforme à lancer ? Parlons-en.
                </p>
              </div>

              {/* Contact links with dark icon tiles (exact Folio Tailwind motif) */}
              <div className="mt-10 space-y-4">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-center gap-4 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] border border-white/[0.08] text-slate-300 transition-colors group-hover:border-folio-orange/50 group-hover:text-folio-orange">
                    <Mail className="h-4 w-4" />
                  </span>
                  <span className="truncate">{PROFILE.email}</span>
                </a>

                <a
                  href={PROFILE.phoneHref}
                  className="group flex items-center gap-4 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] border border-white/[0.08] text-slate-300 transition-colors group-hover:border-folio-orange/50 group-hover:text-folio-orange">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>{PROFILE.phone}</span>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center gap-4 text-sm text-slate-300 transition-colors hover:text-white"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] border border-white/[0.08] text-slate-300 transition-colors group-hover:border-folio-orange/50 group-hover:text-folio-orange">
                    <Github className="h-4 w-4" />
                  </span>
                  <span>{PROFILE.githubHandle}</span>
                </a>

                <div className="flex items-center gap-4 text-sm text-slate-400">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.05] border border-white/[0.06] text-slate-400">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span>{PROFILE.location}</span>
                </div>
              </div>
            </div>

            {/* Right column — Dark form with orange CTA */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      Nom *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom complet"
                      className="w-full rounded-xl border border-white/10 bg-folio-input/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-folio-orange focus:ring-2 focus:ring-folio-orange/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-slate-300 mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="nom@entreprise.com"
                      className="w-full rounded-xl border border-white/10 bg-folio-input/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-folio-orange focus:ring-2 focus:ring-folio-orange/25"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Sujet
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Projet DevOps, infrastructure, plateforme web..."
                    className="w-full rounded-xl border border-white/10 bg-folio-input/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-folio-orange focus:ring-2 focus:ring-folio-orange/25"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-slate-300 mb-2"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Parlez-moi de votre projet ou de vos besoins..."
                    className="w-full resize-none rounded-xl border border-white/10 bg-folio-input/90 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-all focus:border-folio-orange focus:ring-2 focus:ring-folio-orange/25"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-folio-orange px-6 py-4 text-sm font-bold text-white shadow-lg shadow-folio-orange/25 transition-all hover:bg-folio-orangeHover hover:shadow-folio-orange/35 active:scale-[0.99]"
                >
                  <span>Envoyer le message</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

                {submitted && (
                  <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span>
                      Votre client mail a été ouvert avec votre message. Vous pouvez aussi écrire
                      directement à <strong>{PROFILE.email}</strong>.
                    </span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
