import { motion } from 'framer-motion'
import { ArrowUpRight, Building2, BriefcaseBusiness, ReceiptText } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { siteContent } from '../data/siteContent'

const icons = [Building2, ReceiptText, BriefcaseBusiness]

export function Services() {
  return (
    <section id="services" className="section-pad scroll-mt-24">
      <div className="section-wrap">
        <SectionHeading eyebrow={siteContent.copy.servicesEyebrow} title={siteContent.copy.servicesTitle} description={siteContent.copy.servicesDescription} />
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {siteContent.services.map((service, index) => {
            const Icon = icons[index]
            return (
              <motion.article key={service.title} className="glass-card rounded-2xl p-5 lg:p-7" initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}>
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-gradient text-[#211a09] lg:h-12 lg:w-12"><Icon size={22} aria-hidden="true" /></span>
                <h3 className="font-display mt-3 text-lg text-ivory lg:mt-6 lg:text-xl">{service.title}</h3>
                <p className="mt-2 min-h-[4.5rem] text-sm leading-relaxed text-slate-400 lg:mt-3 lg:leading-6">{service.description}</p>
                <a href="#contact" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-light lg:mt-5 lg:text-xs">{siteContent.copy.enquireService} <ArrowUpRight size={14} aria-hidden="true" /></a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
