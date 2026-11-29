import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Menu, X, Scale, ArrowUpRight, PhoneCall } from 'lucide-react'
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
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const drawerRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scrollProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    if (!menuOpen) return

    const menuButton = menuButtonRef.current
    const desktopBreakpoint = window.matchMedia('(min-width: 1024px)')
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.body.dataset.mobileMenuOpen = 'true'

    const focusableElements = () => drawerRef.current?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    )
    focusableElements()?.[0]?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false)
        return
      }

      if (event.key !== 'Tab') return
      const elements = focusableElements()
      if (!elements?.length) return

      const firstElement = elements[0]
      const lastElement = elements[elements.length - 1]
      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault()
        lastElement.focus()
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault()
        firstElement.focus()
      }
    }

    function closeDrawerOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    desktopBreakpoint.addEventListener('change', closeDrawerOnDesktop)
    return () => {
      document.body.style.overflow = previousOverflow
      delete document.body.dataset.mobileMenuOpen
      window.removeEventListener('keydown', handleKeyDown)
      desktopBreakpoint.removeEventListener('change', closeDrawerOnDesktop)
      if (menuButton?.getClientRects().length) menuButton.focus()
    }
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-50 border-b border-slate-900/10 bg-[#fffefa]/90 shadow-[0_3px_20px_rgba(32,42,57,.04)] backdrop-blur-xl">
      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 z-10 h-[2px] origin-left bg-gradient-to-r from-[#a77c19] via-[#dfc477] to-[#a77c19]"
        style={{ scaleX: scrollProgress }}
      />
      <div className="section-wrap flex h-14 items-center justify-between lg:h-[76px]">
        <a href="#top" className="flex items-center gap-3" aria-label={siteContent.copy.firmHome}>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/50 text-gold-light lg:h-10 lg:w-10">
            <Scale size={19} aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-base text-ivory">{siteContent.firm}</span>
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
          ref={menuButtonRef}
          type="button"
          className="relative z-[70] grid h-10 w-10 place-items-center rounded-full border border-slate-900/15 bg-white/70 text-ivory transition hover:border-gold/50 hover:bg-gold/5 lg:hidden"
          aria-label={menuOpen ? siteContent.copy.closeNavigation : siteContent.copy.openNavigation}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[60] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onPointerDown={(event) => {
              if (event.target === event.currentTarget) setMenuOpen(false)
            }}
          >
            <motion.section
              ref={drawerRef}
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label={siteContent.copy.mobileNavigation}
              className="absolute inset-x-0 top-14 max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-y border-gold/20 bg-[#fffefa] px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 shadow-[0_24px_50px_rgba(32,42,57,.14)] sm:px-6"
              initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: 'easeOut' }}
            >
              <div className="mx-auto grid w-full max-w-6xl gap-4 md:grid-cols-[1fr_auto] md:items-center">
                <nav aria-label={siteContent.copy.mobileNavigation}>
                  <ul className="grid">
                  {navLinks.map((link, index) => (
                    <li key={link.href}>
                      <motion.a
                        href={link.href}
                        className="group flex min-h-0 items-center justify-between border-b border-slate-900/10 px-1 py-3 text-base font-medium text-slate-300 transition hover:bg-gold/5 hover:text-ivory focus-visible:bg-gold/5"
                        initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: prefersReducedMotion ? 0 : 0.025 * index, duration: prefersReducedMotion ? 0 : 0.16 }}
                        onClick={() => setMenuOpen(false)}
                      >
                        {link.label}
                        <ArrowUpRight size={16} className="text-gold-light opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
                      </motion.a>
                    </li>
                  ))}
                  </ul>
                </nav>
                <div className="border-t border-slate-900/10 pt-3 md:w-64 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <p className="mb-3 text-sm leading-6 text-slate-400">{siteContent.tagline}</p>
                  <a className="gold-gradient flex h-11 items-center justify-center rounded-full px-5 text-sm font-bold text-[#211a09] transition hover:brightness-105" href="#contact" onClick={() => setMenuOpen(false)}>
                  {siteContent.copy.freeConsultation}
                  <ArrowUpRight className="ml-1" size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-slate-900/10 pb-24 pt-8 md:pb-8 md:pt-12">
      <div className="section-wrap">
        <div className="grid gap-6 pb-7 md:grid-cols-[1.2fr_1fr] md:gap-8 md:pb-9">
          <div className="text-center md:text-left">
            <a href="#top" className="font-display text-xl text-ivory">{siteContent.firm}</a>
            <p className="mt-2 text-xs uppercase tracking-[.17em] text-slate-500">{siteContent.firmDescription}</p>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-400 md:mx-0 md:mt-4">{siteContent.tagline}</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-slate-400">{siteContent.copy.connect}</p>
            <div className="mt-3 flex flex-wrap justify-center gap-3 md:justify-end">
              {siteContent.socials.map((social) => {
                const Icon = socialIcons[social.name]
                return (
                  <a key={social.href} href={social.href} target="_blank" rel="noreferrer" aria-label={`${social.name}: ${social.label}`} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-900/10 text-xs text-slate-300 transition hover:border-gold/50 hover:text-gold-light md:h-auto md:w-auto md:gap-2 md:px-3 md:py-2">
                    <Icon size={16} aria-hidden="true" /> <span className="footer-social-label hidden md:inline">{social.label}</span>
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
    <>
      <div className="mobile-contact-bar fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 items-center gap-2 bg-[#202a39] px-4 pt-1.5 pb-[env(safe-area-inset-bottom)] text-white shadow-[0_-8px_24px_rgba(32,42,57,.16)] md:hidden" style={{ height: 'calc(3.5rem + env(safe-area-inset-bottom))' }}>
        <a href={siteContent.phones[0].href} className="flex h-10 items-center justify-center gap-2 rounded-xl border border-white/30 text-sm font-semibold text-white">
          <PhoneCall size={17} aria-hidden="true" /> {siteContent.copy.callNow}
        </a>
        <a href={href} target="_blank" rel="noreferrer" className="flex h-10 items-center justify-center gap-2 rounded-xl bg-[#25D366] text-sm font-semibold text-white">
          <FaWhatsapp size={18} aria-hidden="true" /> WhatsApp
        </a>
      </div>
      <a
        href={href}
        target="_blank"
        rel="noreferrer"
        aria-label={siteContent.copy.chatWithUs}
        aria-hidden={footerVisible}
        tabIndex={footerVisible ? -1 : 0}
        className={`whatsapp-pulse group fixed bottom-6 right-6 z-40 hidden h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/20 transition hover:scale-105 md:grid ${footerVisible ? 'pointer-events-none opacity-0' : 'opacity-100'}`}
      >
        <FaWhatsapp size={27} aria-hidden="true" />
        <span className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-lg bg-white px-3 py-2 text-xs font-semibold text-[#202a39] opacity-0 shadow-lg transition group-hover:opacity-100 group-focus-visible:opacity-100">{siteContent.copy.chatWithUs}</span>
      </a>
    </>
  )
}
