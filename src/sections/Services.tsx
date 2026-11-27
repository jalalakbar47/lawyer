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
        <div className="grid gap-5 md:grid-cols-3">
          {siteContent.services.map((service, index) => {
            const Icon = icons[index]
            return (
              <motion.article key={service.title} className="glass-card rounded-2xl p-7" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gold-gradient text-[#211a09]"><Icon size={22} aria-hidden="true" /></span>
                <h3 className="font-display mt-6 text-xl text-ivory">{service.title}</h3>
                <p className="mt-3 min-h-[4.5rem] text-sm leading-6 text-slate-400">{service.description}</p>
                <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-gold-light">{siteContent.copy.enquireService} <ArrowUpRight size={14} aria-hidden="true" /></a>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
