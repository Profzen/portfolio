import { useState, type FormEvent } from 'react'
import { Mail, Phone, Github, ArrowRight, CheckCircle2, Download } from 'lucide-react'
import { motion } from 'framer-motion'
import { PROFILE } from '../data/portfolioData'
import { Reveal } from './MotionPrimitives'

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
    <section id="contact" className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Resume-Nextjs numbered header */}
        <Reveal>
          <div className="flex items-baseline justify-between border-b border-ink pb-4">
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-ink">Contact</h2>
            <span className="shrink-0 whitespace-nowrap text-sm sm:text-base font-semibold text-accent">( 04 )</span>
          </div>
        </Reveal>

        {/* Folio-style dark rounded card, 100% matched to Resume-Nextjs Vermilion Orange (#FE4300) */}
        <Reveal delay={0.1} className="mt-12">
          <div className="relative overflow-hidden rounded-[28px] bg-surface-dark px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 shadow-editorial-lg">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 accent-glow-top" />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 accent-glow-bottom"
            />

            <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              {/* Left column */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    PRENDRE CONTACT
                  </p>

                  <h3 className="mt-4 text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-white">
                    Travaillons
                    <br />
                    ensemble
                  </h3>

                  <p className="mt-6 max-w-md font-body text-[15px] leading-relaxed text-neutral-400">
                    Un projet web, mobile, un design UI, une infrastructure à automatiser ou une
                    architecture Data/IA à bâtir ? Parlons-en.
                  </p>
                </div>

                <div className="mt-10 space-y-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group flex items-center gap-4 text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-neutral-300 transition-colors group-hover:bg-accent group-hover:text-white">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="truncate">{PROFILE.email}</span>
                  </a>

                  <a
                    href={PROFILE.phoneHref}
                    className="group flex items-center gap-4 text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-neutral-300 transition-colors group-hover:bg-accent group-hover:text-white">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span>{PROFILE.phone}</span>
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.07] text-neutral-300 transition-colors group-hover:bg-accent group-hover:text-white">
                      <Github className="h-4 w-4" />
                    </span>
                    <span>{PROFILE.githubHandle}</span>
                  </a>

                  <a
                    href={PROFILE.cvUrl}
                    download="CV_KOUMAI_Abdel-Aziz.pdf"
                    className="inline-flex items-center gap-2.5 pt-2 text-xs font-semibold text-accent transition-colors hover:text-white"
                  >
                    <Download className="h-4 w-4" />
                    <span>Télécharger mon CV (PDF)</span>
                  </a>
                </div>
              </div>

              {/* Right column — Form */}
              <div className="lg:col-span-7">
                <form onSubmit={handleSubmit} className="space-y-5 font-body">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-neutral-300 mb-2"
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
                        className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none transition-all focus:border-accent focus:bg-white/[0.09] focus:ring-2 focus:ring-accent/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-neutral-300 mb-2"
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
                        className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none transition-all focus:border-accent focus:bg-white/[0.09] focus:ring-2 focus:ring-accent/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Sujet
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Plateforme web, Design UI, DevOps, Data/IA..."
                      className="w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none transition-all focus:border-accent focus:bg-white/[0.09] focus:ring-2 focus:ring-accent/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Parlez-moi de votre projet..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm text-white placeholder-neutral-500 outline-none transition-all focus:border-accent focus:bg-white/[0.09] focus:ring-2 focus:ring-accent/25"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01, y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-4 text-sm font-bold text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-hover"
                  >
                    <span>Envoyer le message</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>

                  {submitted && (
                    <div className="flex items-center gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                      <span>
                        Votre messagerie a été ouverte. Vous pouvez aussi écrire directement à{' '}
                        <strong>{PROFILE.email}</strong>.
                      </span>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
