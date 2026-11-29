import { motion } from 'framer-motion'

type Props = {
  eyebrow: string
  title: string
  description?: string
  centered?: boolean
}

export function SectionHeading({ eyebrow, title, description, centered = false }: Props) {
  return (
    <motion.div
      className={`section-heading mb-8 md:mb-12 ${centered ? 'mx-auto text-center' : ''}`}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
    >
      <span className={`eyebrow ${centered ? 'justify-center' : ''}`}>{eyebrow}</span>
      <h2 className="font-display mt-4 text-[clamp(1.5rem,6vw,1.875rem)] leading-[1.2] text-ivory sm:text-4xl md:text-5xl">{title}</h2>
      {description && <p className="mt-3 max-w-prose text-[15px] leading-relaxed text-slate-400 sm:mt-4 sm:text-base sm:leading-7">{description}</p>}
    </motion.div>
  )
}
