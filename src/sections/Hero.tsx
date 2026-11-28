import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, PhoneCall, ShieldCheck } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa'
import { siteContent } from '../data/siteContent'

export function Hero() {
  const whatsappHref = `${siteContent.whatsapp}?text=${encodeURIComponent(siteContent.whatsappMessage)}`
  const prefersReducedMotion = useReducedMotion()

  return (
    <section id="top" className="relative overflow-hidden border-b border-slate-900/10">
      <div className="pointer-events-none absolute -right-36 -top-32 h-[31rem] w-[31rem] rounded-full bg-gold/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-blue-100/70 blur-[100px]" />
      <div className="section-wrap relative grid min-h-[min(760px,calc(100svh-76px))] items-center gap-12 py-14 sm:py-16 lg:grid-cols-[1.2fr_.8fr] lg:py-20">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : .7 }}
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[.17em] text-gold-light sm:text-xs">
            <ShieldCheck size={14} aria-hidden="true" /> {siteContent.copy.heroBadge}
          </div>
          <p className="eyebrow">{siteContent.copy.heroEyebrow}</p>
          <h1 className="font-display prose-balance mt-5 max-w-3xl text-[clamp(2rem,7vw,4.3rem)] leading-[1.12] text-ivory">
            {siteContent.name}
          </h1>
          <p className="mt-5 text-sm font-semibold tracking-wide text-gold-light sm:text-base">
            {siteContent.firm} <span className="mx-1 text-slate-600">|</span> {siteContent.firmDescription}
          </p>
          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">{siteContent.tagline}</p>
          <p className="font-display mt-4 max-w-lg text-lg italic text-slate-400 sm:text-xl">“{siteContent.quote}”</p>
          <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="gold-gradient inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold text-[#211a09] transition hover:-translate-y-0.5 hover:brightness-105">
              <FaWhatsapp size={17} aria-hidden="true" /> {siteContent.copy.whatsappConsultation}
            </a>
            <a href={siteContent.phones[0].href} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-slate-900/15 px-6 text-sm font-semibold text-ivory transition hover:border-gold/60 hover:text-gold-light">
              <PhoneCall size={16} aria-hidden="true" /> {siteContent.copy.callNow}
            </a>
          </div>
          <div className="mt-10 flex items-center gap-3 border-t border-slate-900/10 pt-6 text-xs text-slate-400">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-gold/25 text-gold-light"><ArrowDown size={16} aria-hidden="true" /></span>
            {siteContent.copy.heroEducation}
          </div>
        </motion.div>
        <motion.div
          className="relative mx-auto w-full max-w-[410px]"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: .96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : .8, delay: prefersReducedMotion ? 0 : .12 }}
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-5 rounded-[48%] border border-gold/35"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 54, ease: 'linear', repeat: Infinity }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute -inset-2 rounded-[48%] border border-dashed border-gold/20"
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 72, ease: 'linear', repeat: Infinity }}
          />
          <div className="relative overflow-hidden rounded-[48%] border-[5px] border-[#c9a227] bg-[#fffefa] p-2 shadow-[0_30px_90px_rgba(32,42,57,.16)]">
            <img
              src="/images/advocate-profile.webp"
              width="1200"
              height="1200"
              alt={siteContent.copy.heroImageAlt}
              loading="eager"
              decoding="async"
              className="hero-portrait rounded-[48%] object-cover"
            />
          </div>
          <div className="glass-card absolute -bottom-4 left-1/2 w-[min(100%-1rem,350px)] -translate-x-1/2 rounded-2xl px-5 py-4 text-center">
            <p className="font-display text-base text-ivory sm:text-lg">{siteContent.shortName}</p>
            <p className="mt-1 text-[10px] uppercase tracking-[.14em] text-gold-light">{siteContent.copy.heroLocation}</p>
          </div>
          <a href="#about" className="absolute right-0 top-[22%] hidden h-12 w-12 place-items-center rounded-full border border-gold/30 bg-navy-light text-gold-light transition hover:scale-105 sm:grid" aria-label={siteContent.copy.learnAboutAdvocate}>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
