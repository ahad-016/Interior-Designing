import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-[80vh] bg-hero text-white">
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60" />
      <div className="relative container-max mx-auto px-6 py-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl">
          <div className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-xs uppercase tracking-widest">Luxury Interior Studio</div>
          <h1 className="mt-6 text-4xl md:text-6xl font-serif font-semibold leading-tight">Designing Spaces That Feel Like You</h1>
          <p className="mt-6 text-base md:text-lg text-white/90">Premium interior design solutions for homes, offices, and commercial spaces — crafted with elegance, comfort, and functionality.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="inline-flex items-center justify-center rounded-full bg-[#B88A44] px-6 py-3 text-sm font-semibold text-white">Book Free Consultation</a>
            <a href="#portfolio" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white">View Portfolio</a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
