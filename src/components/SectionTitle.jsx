import { motion } from 'framer-motion'

export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} className="space-y-4 text-center">
      {eyebrow && <p className="text-sm uppercase tracking-[0.35em] text-[#6F6A64]">{eyebrow}</p>}
      <h2 className="text-4xl font-serif font-semibold leading-tight text-primary md:text-5xl">{title}</h2>
      {description ? <p className="mx-auto max-w-2xl text-base leading-8 text-[#6F6A64]">{description}</p> : null}
    </motion.div>
  )
}
