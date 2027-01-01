import { useEffect, useState } from 'react'
import { Download, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROFILE } from '../data/portfolioData'

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Technologies', href: '#technologies' },
  { label: 'Projets', href: '#projets' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-lg shadow-[0_8px_32px_-12px_rgba(35,46,60,0.12)] py-3'
          : 'bg-white/80 backdrop-blur-sm pt-6 pb-4'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex items-center justify-between">
          {/* Raven-style Brand */}
          <a href="#accueil" className="group inline-flex items-baseline gap-1">
            <span className="text-2xl font-extrabold tracking-tight text-raven-blue transition-transform duration-300 group-hover:scale-[1.02]">
              {PROFILE.brandPrefix}
            </span>
            <span className="border-b-2 border-raven-blue text-[11px] font-bold uppercase tracking-widest text-raven-blue pb-0.5">
              {PROFILE.brandSuffix}
            </span>
          </a>

          {/* Desktop centered navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-raven-slate transition-colors hover:text-raven-blue after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-raven-blue after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Direct CV download button */}
          <div className="hidden md:flex items-center">
            <a
              href={PROFILE.cvUrl}
              download="CV_KOUMAI_Abdel-Aziz.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-raven-blueSoft px-4 py-2 text-xs font-semibold text-raven-blue transition-all hover:bg-raven-blue hover:text-white hover:shadow-raven-card"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Mon CV</span>
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-xl p-2 text-raven-slate hover:bg-raven-blueSoft hover:text-raven-blue transition-colors"
            aria-label="Ouvrir le menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden md:hidden"
            >
              <div className="mt-4 flex flex-col gap-1 pt-3 pb-2">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-raven-slate hover:bg-raven-blueSoft hover:text-raven-blue transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
                <a
                  href={PROFILE.cvUrl}
                  download="CV_KOUMAI_Abdel-Aziz.pdf"
                  className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-raven-blue px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <Download className="h-4 w-4" />
                  <span>Télécharger mon CV</span>
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  )
}
