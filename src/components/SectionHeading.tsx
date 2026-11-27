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
      className={`mb-12 ${centered ? 'mx-auto text-center' : ''}`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55 }}
    >
      <span className={`eyebrow ${centered ? 'justify-center' : ''}`}>{eyebrow}</span>
      <h2 className="font-display mt-4 text-3xl leading-tight text-ivory sm:text-4xl md:text-5xl">{title}</h2>
      {description && <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">{description}</p>}
    </motion.div>
  )
}
