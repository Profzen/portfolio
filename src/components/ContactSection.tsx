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
    <section id="contact" className="bg-gradient-to-b from-white to-raven-surface/80 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          {/* Folio Tailwind card layout — 100% harmonized to Raven's Navy / Royal Blue / Mint palette */}
          <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-raven-navy via-[#12274B] to-[#0D1C38] px-6 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20 shadow-raven-lg">
            {/* Raven Blue & Mint ambient glows */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 raven-contact-glow-top"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 raven-contact-glow-bottom"
            />

            <div className="relative z-10 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
              {/* Left column */}
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-raven-mint">
                    PRENDRE CONTACT
                  </p>

                  <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold leading-[1.08] tracking-tight text-white">
                    Travaillons
                    <br />
                    ensemble
                  </h2>

                  <p className="mt-6 max-w-md text-[15px] leading-relaxed text-slate-300/85">
                    Un projet web, mobile, une infrastructure à automatiser ou une architecture
                    Data/IA à concevoir ? Échangeons simplement sur vos besoins.
                  </p>
                </div>

                {/* Contact tiles harmonized to Raven */}
                <div className="mt-10 space-y-3.5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group flex items-center gap-4 text-sm text-slate-200 transition-colors hover:text-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-raven-mint transition-all group-hover:bg-raven-blue group-hover:text-white">
                      <Mail className="h-4 w-4" />
                    </span>
                    <span className="truncate">{PROFILE.email}</span>
                  </a>

                  <a
                    href={PROFILE.phoneHref}
                    className="group flex items-center gap-4 text-sm text-slate-200 transition-colors hover:text-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-raven-mint transition-all group-hover:bg-raven-blue group-hover:text-white">
                      <Phone className="h-4 w-4" />
                    </span>
                    <span>{PROFILE.phone}</span>
                  </a>

                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 text-sm text-slate-200 transition-colors hover:text-white"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/[0.08] text-raven-mint transition-all group-hover:bg-raven-blue group-hover:text-white">
                      <Github className="h-4 w-4" />
                    </span>
                    <span>{PROFILE.githubHandle}</span>
                  </a>

                  <a
                    href={PROFILE.cvUrl}
                    download="CV_KOUMAI_Abdel-Aziz.pdf"
                    className="group inline-flex items-center gap-3 pt-2 text-xs font-semibold text-raven-mint transition-colors hover:text-white"
                  >
                    <Download className="h-4 w-4" />
                    <span>Télécharger mon CV complet (PDF)</span>
                  </a>
                </div>
              </div>

              {/* Right column — Raven-styled dark-navy form */}
              <div className="lg:col-span-7">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-200 mb-2"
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
                        className="w-full rounded-xl border border-white/10 bg-white/[0.07] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition-all focus:border-raven-mint focus:bg-white/[0.1] focus:ring-2 focus:ring-raven-mint/25"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-200 mb-2"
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
                        className="w-full rounded-xl border border-white/10 bg-white/[0.07] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition-all focus:border-raven-mint focus:bg-white/[0.1] focus:ring-2 focus:ring-raven-mint/25"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-slate-200 mb-2"
                    >
                      Sujet
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Plateforme web, DevOps, Data/IA..."
                      className="w-full rounded-xl border border-white/10 bg-white/[0.07] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition-all focus:border-raven-mint focus:bg-white/[0.1] focus:ring-2 focus:ring-raven-mint/25"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-200 mb-2"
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
                      className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.07] px-4 py-3 text-sm text-white placeholder-slate-400 outline-none transition-all focus:border-raven-mint focus:bg-white/[0.1] focus:ring-2 focus:ring-raven-mint/25"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01, y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-raven-blue to-raven-mint px-6 py-4 text-sm font-bold text-white shadow-lg shadow-raven-blue/30 transition-all hover:brightness-110"
                  >
                    <span>Envoyer le message</span>
                    <ArrowRight className="h-4 w-4" />
                  </motion.button>

                  {submitted && (
                    <div className="flex items-center gap-2.5 rounded-xl border border-raven-mint/30 bg-raven-mint/10 px-4 py-3 text-xs text-emerald-200">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-raven-mint" />
                      <span>
                        Votre messagerie a été ouverte avec votre message. Vous pouvez aussi écrire
                        à <strong>{PROFILE.email}</strong>.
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
