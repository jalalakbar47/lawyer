import { motion } from 'framer-motion'
import { Award, BookOpenCheck, HeartHandshake, LockKeyhole } from 'lucide-react'
import { SectionHeading } from '../components/SectionHeading'
import { siteContent } from '../data/siteContent'

const icons = [Award, BookOpenCheck, LockKeyhole, HeartHandshake]

export function WhyChooseUs() {
  return (
    <section id="approach" className="section-pad scroll-mt-24">
      <div className="section-wrap">
        <SectionHeading eyebrow={siteContent.copy.approachEyebrow} title={siteContent.copy.approachTitle} description={siteContent.copy.approachDescription} />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteContent.reasons.map((item, index) => {
            const Icon = icons[index]
            return (
              <motion.div key={item.title} className="relative overflow-hidden rounded-2xl border border-slate-900/10 bg-white/75 p-6 shadow-sm" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * .08 }}>
                <span className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-gold/5 blur-2xl" />
                <Icon className="relative text-gold-light" size={25} strokeWidth={1.6} aria-hidden="true" />
                <h3 className="font-display relative mt-5 text-xl text-ivory">{item.title}</h3>
                <p className="relative mt-3 text-sm leading-6 text-slate-400">{item.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
