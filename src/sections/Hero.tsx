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
      <div className="section-wrap relative grid grid-cols-1 items-center gap-6 py-7 sm:py-12 lg:min-h-[min(760px,calc(100svh-76px))] lg:grid-cols-[1.2fr_.8fr] lg:grid-rows-[auto_auto] lg:content-center lg:gap-x-12 lg:gap-y-0 lg:py-20">
        <motion.div
          className="order-1 lg:col-start-1 lg:row-start-1"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : .7 }}
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-gold/25 bg-gold/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[.12em] text-gold-light sm:mb-6 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[.17em]">
            <ShieldCheck size={14} aria-hidden="true" /> {siteContent.copy.heroBadge}
          </div>
          <p className="eyebrow hero-eyebrow">{siteContent.copy.heroEyebrow}</p>
          <h1 className="font-display prose-balance mt-1 max-w-[16ch] text-[clamp(1.75rem,7vw,2.25rem)] leading-[1.15] text-ivory sm:mt-5 lg:max-w-3xl lg:text-[clamp(2rem,7vw,4.3rem)] lg:leading-[1.12]">
            {siteContent.name}
          </h1>
          <p className="mt-2 text-sm font-semibold tracking-wide text-gold-light sm:mt-5 sm:text-base">
            <span className="block lg:inline">{siteContent.firm}</span><span className="hidden lg:inline"> | </span><span className="block lg:inline">{siteContent.firmDescription}</span>
          </p>
        </motion.div>
        <motion.div
          className="order-2 relative mx-auto w-44 max-w-full lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:w-full lg:max-w-[410px]"
          initial={prefersReducedMotion ? false : { opacity: 0, scale: .96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : .8, delay: prefersReducedMotion ? 0 : .12 }}
        >
          <motion.div
            aria-hidden="true"
            className="absolute inset-5 hidden rounded-[48%] border border-gold/35 lg:block"
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 54, ease: 'linear', repeat: Infinity }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute -inset-2 hidden rounded-[48%] border border-dashed border-gold/20 lg:block"
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={{ duration: 72, ease: 'linear', repeat: Infinity }}
          />
          <div className="relative overflow-hidden rounded-full border-[3px] border-[#c9a227] bg-[#fffefa] p-1 shadow-[0_12px_36px_rgba(32,42,57,.16)] lg:rounded-[48%] lg:border-[5px] lg:p-2 lg:shadow-[0_30px_90px_rgba(32,42,57,.16)]">
            <img
              src="/images/advocate-profile.webp"
              width="1200"
              height="1200"
              alt={siteContent.copy.heroImageAlt}
              loading="eager"
              decoding="async"
              className="hero-portrait rounded-full object-cover lg:rounded-[48%] lg:object-[center_28%]"
            />
          </div>
          <div className="glass-card absolute -bottom-2 left-1/2 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 rounded-2xl px-4 py-2 text-center lg:-bottom-4 lg:w-[min(100%-1rem,350px)] lg:px-5 lg:py-4">
            <p className="font-display text-sm text-ivory sm:text-base lg:text-lg">{siteContent.shortName}</p>
            <p className="mt-0.5 text-[9px] uppercase tracking-[.12em] text-gold-light lg:mt-1 lg:text-[10px] lg:tracking-[.14em]">{siteContent.copy.heroLocation}</p>
          </div>
          <a href="#about" className="absolute right-0 top-[22%] hidden h-12 w-12 place-items-center rounded-full border border-gold/30 bg-navy-light text-gold-light transition hover:scale-105 sm:grid" aria-label={siteContent.copy.learnAboutAdvocate}>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </motion.div>
        <motion.div
          className="order-3 text-center lg:col-start-1 lg:row-start-2 lg:text-left"
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : .7 }}
        >
          <p className="mt-0 max-w-prose text-sm leading-relaxed text-slate-300 lg:mt-5 lg:text-base lg:leading-7">{siteContent.tagline}</p>
          <p className="font-display mt-2 max-w-prose text-base italic text-slate-400 sm:mt-4 sm:text-lg lg:text-xl">“{siteContent.quote}”</p>
          <div className="hero-actions mt-4 grid grid-cols-2 gap-3 sm:mt-8 lg:flex">
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="gold-gradient inline-flex h-11 min-w-0 items-center justify-center gap-1.5 rounded-full px-2 text-xs font-bold text-[#211a09] transition hover:-translate-y-0.5 hover:brightness-105 sm:px-6 sm:text-sm">
              <FaWhatsapp size={17} aria-hidden="true" /> {siteContent.copy.whatsappConsultation}
            </a>
            <a href={siteContent.phones[0].href} className="inline-flex h-11 min-w-0 items-center justify-center gap-1.5 rounded-full border border-slate-900/15 px-2 text-xs font-semibold text-ivory transition hover:border-gold/60 hover:text-gold-light sm:px-6 sm:text-sm">
              <PhoneCall size={16} aria-hidden="true" /> {siteContent.copy.callNow}
            </a>
          </div>
          <div className="mt-4 justify-center text-center text-xs text-slate-400 lg:mt-10 lg:flex lg:items-center lg:justify-start lg:gap-3 lg:border-t lg:border-slate-900/10 lg:pt-6">
            <span className="hidden h-9 w-9 place-items-center rounded-full border border-gold/25 text-gold-light lg:grid"><ArrowDown size={16} aria-hidden="true" /></span>
            {siteContent.copy.heroEducation}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
