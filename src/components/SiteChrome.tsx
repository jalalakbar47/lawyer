import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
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
          ref={menuButtonRef}
          type="button"
          className="relative z-[70] grid h-11 w-11 place-items-center rounded-full border border-slate-900/15 bg-white/70 text-ivory transition hover:border-gold/50 hover:bg-gold/5 lg:hidden"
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
            <div className="absolute inset-0 bg-[#172235]/35 backdrop-blur-[2px]" />
            <motion.aside
              ref={drawerRef}
              id="mobile-navigation"
              role="dialog"
              aria-modal="true"
              aria-label={siteContent.copy.mobileNavigation}
              className="absolute right-0 top-0 flex h-[100dvh] w-[min(88vw,390px)] flex-col border-l border-gold/20 bg-[#fffefa] px-6 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-[calc(1.25rem+env(safe-area-inset-top))] shadow-[-24px_0_70px_rgba(32,42,57,.16)]"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="flex items-center justify-between border-b border-slate-900/10 pb-5">
                <a href="#top" className="font-display text-lg text-ivory" onClick={() => setMenuOpen(false)}>{siteContent.firm}</a>
                <button
                  type="button"
                  className="grid h-10 w-10 place-items-center rounded-full border border-slate-900/10 text-ivory transition hover:border-gold/50 hover:bg-gold/5"
                  aria-label={siteContent.copy.closeNavigation}
                  onClick={() => setMenuOpen(false)}
                >
                  <X size={19} aria-hidden="true" />
                </button>
              </div>
              <nav className="mt-5 flex-1" aria-label={siteContent.copy.mobileNavigation}>
                <p className="eyebrow mb-3">{siteContent.copy.mobileNavigation}</p>
                <ul className="space-y-1">
                  {navLinks.map((link, index) => (
                    <li key={link.href}>
                      <motion.a
                        href={link.href}
                        className="group flex min-h-14 items-center justify-between rounded-xl px-4 text-base font-medium text-slate-300 transition hover:bg-gold/5 hover:text-ivory focus-visible:bg-gold/5"
                        initial={{ opacity: 0, x: prefersReducedMotion ? 0 : 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: prefersReducedMotion ? 0 : 0.04 * index, duration: prefersReducedMotion ? 0 : 0.2 }}
                        onClick={() => setMenuOpen(false)}
                      >
                        {link.label}
                        <ArrowUpRight size={16} className="text-gold-light opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden="true" />
                      </motion.a>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="border-t border-slate-900/10 pt-5">
                <p className="mb-4 text-sm leading-6 text-slate-400">{siteContent.tagline}</p>
                <a className="gold-gradient flex min-h-12 items-center justify-center rounded-full px-5 text-sm font-bold text-[#211a09] transition hover:brightness-105" href="#contact" onClick={() => setMenuOpen(false)}>
                  {siteContent.copy.freeConsultation}
                  <ArrowUpRight className="ml-1" size={15} aria-hidden="true" />
                </a>
              </div>
            </motion.aside>
          </motion.div>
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
