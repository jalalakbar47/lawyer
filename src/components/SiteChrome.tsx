import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, Scale, ArrowUpRight } from 'lucide-react'
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import { navLinks, siteContent } from '../data/siteContent'

const socialIcons = {
  Facebook: FaFacebookF,
  Instagram: FaInstagram,
  X: FaXTwitter,
}
const copyrightYear = new Date().getFullYear()

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-slate-900/10 bg-[#fffefa]/90 shadow-[0_3px_20px_rgba(32,42,57,.04)] backdrop-blur-xl">
      <div className="section-wrap flex h-[76px] items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label={siteContent.copy.firmHome}>
          <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/50 text-gold-light">
            <Scale size={19} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-sm text-ivory sm:text-base">{siteContent.firm}</span>
            <span className="mobile-brand-subtitle mt-1 block text-[9px] uppercase tracking-[.19em] text-slate-400 sm:text-[10px]">{siteContent.firmDescription}</span>
          </span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex" aria-label={siteContent.copy.mainNavigation}>
          {navLinks.map((link) => (
            <a key={link.href} className="text-xs text-slate-300 transition hover:text-gold-light" href={link.href}>{link.label}</a>
          ))}
          <a className="gold-gradient rounded-full px-5 py-3 text-xs font-bold text-[#211a09] transition hover:brightness-105" href="#contact">
            {siteContent.copy.freeConsultation} <ArrowUpRight className="ml-1 inline" size={14} aria-hidden="true" />
          </a>
        </nav>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-slate-900/15 text-ivory lg:hidden"
          aria-label={menuOpen ? siteContent.copy.closeNavigation : siteContent.copy.openNavigation}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-navigation"
            className="border-t border-slate-900/10 bg-[#fffefa] px-5 pb-5 pt-3 lg:hidden"
            aria-label={siteContent.copy.mobileNavigation}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            {navLinks.map((link) => (
              <a key={link.href} className="block border-b border-slate-900/5 py-3 text-sm text-slate-200" href={link.href} onClick={() => setMenuOpen(false)}>{link.label}</a>
            ))}
            <a className="gold-gradient mt-4 block rounded-full px-5 py-3 text-center text-sm font-bold text-[#211a09]" href="#contact" onClick={() => setMenuOpen(false)}>{siteContent.copy.freeConsultation}</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-slate-900/10 pb-8 pt-12">
      <div className="section-wrap">
        <div className="grid gap-8 pb-9 md:grid-cols-[1.2fr_1fr]">
          <div>
            <a href="#top" className="font-display text-xl text-ivory">{siteContent.firm}</a>
            <p className="mt-2 text-xs uppercase tracking-[.17em] text-slate-500">{siteContent.firmDescription}</p>
            <p className="mt-4 max-w-md text-sm leading-6 text-slate-400">{siteContent.tagline}</p>
          </div>
          <div className="md:text-right">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-slate-400">{siteContent.copy.connect}</p>
            <div className="mt-3 flex flex-wrap gap-3 md:justify-end">
              {siteContent.socials.map((social) => {
                const Icon = socialIcons[social.name]
                return (
                  <a key={social.href} href={social.href} target="_blank" rel="noreferrer" aria-label={`${social.name}: ${social.label}`} className="flex items-center gap-2 rounded-full border border-slate-900/10 px-3 py-2 text-xs text-slate-300 transition hover:border-gold/50 hover:text-gold-light">
                    <Icon size={13} aria-hidden="true" /> {social.label}
                  </a>
                )
              })}
            </div>
          </div>
        </div>
        <div className="border-t border-slate-900/10 pt-6">
          <p className="mx-auto max-w-4xl text-center text-xs leading-6 text-slate-500">{siteContent.copy.footerDisclaimer}</p>
          <p className="mt-5 text-center text-[11px] text-slate-600">{siteContent.copyright.replace('{year}', String(copyrightYear))}</p>
        </div>
      </div>
    </footer>
  )
}

export function FloatingWhatsApp() {
  const [footerVisible, setFooterVisible] = useState(false)
  const href = `${siteContent.whatsapp}?text=${encodeURIComponent(siteContent.whatsappMessage)}`

  useEffect(() => {
    const footer = document.querySelector('footer')
    if (!footer) return

    const observer = new IntersectionObserver(([entry]) => {
      setFooterVisible(entry.isIntersecting)
    })
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={siteContent.copy.chatWithUs}
      aria-hidden={footerVisible}
      tabIndex={footerVisible ? -1 : 0}
      className={`whatsapp-pulse group fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom))] right-[calc(1.25rem+env(safe-area-inset-right))] z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 transition hover:scale-105 sm:right-8 ${footerVisible ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
    >
      <FaWhatsapp size={27} aria-hidden="true" />
      <span className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-lg bg-white px-3 py-2 text-xs font-semibold text-[#202a39] opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">{siteContent.copy.chatWithUs}</span>
    </a>
  )
}
