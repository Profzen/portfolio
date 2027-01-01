import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { PROFILE } from '../data/portfolioData'

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Parcours', href: '#parcours' },
  { label: 'Projets', href: '#projets' },
  { label: 'Formation', href: '#formation' },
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
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_30px_-12px_rgba(35,46,60,0.12)] py-3'
          : 'bg-white pt-6 pb-4'
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Desktop Raven-style centered brand + centered nav */}
        <div className="flex items-center justify-between md:flex-col md:justify-center">
          <a
            href="#accueil"
            className={`group inline-flex items-baseline gap-1 transition-all duration-300 ${
              scrolled ? 'md:mb-2' : 'md:mb-4'
            }`}
          >
            <span className="text-2xl font-extrabold tracking-tight text-raven-blue">
              {PROFILE.brandPrefix}
            </span>
            <span className="border-b-2 border-raven-blue text-xs font-semibold uppercase tracking-widest text-raven-blue pb-0.5">
              {PROFILE.brandSuffix}
            </span>
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navigation principale">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-raven-slate transition-colors hover:text-raven-blue"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden items-center justify-center rounded-lg p-2 text-raven-slate hover:bg-raven-blueSoft hover:text-raven-blue transition-colors"
            aria-label="Ouvrir le menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <nav className="mt-4 flex flex-col gap-1 border-t border-slate-100 pt-4 pb-2 md:hidden">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-raven-slate hover:bg-raven-blueSoft hover:text-raven-blue transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
