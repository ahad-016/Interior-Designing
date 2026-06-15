import { motion } from 'framer-motion'

const steps = [
  { title: 'Discovery Call', description: 'We begin with an in-depth conversation to understand your spatial requirements, lifestyle habits, budget boundaries, and aesthetic inspiration.' },
  { title: 'Site Visit & Measurement', description: 'Our team conducts a physical site inspection to document exact dimensions, light characteristics, structural limits, and electrical conditions.' },
  { title: 'Concept & Moodboard', description: 'We develop a bespoke spatial concept, presenting curated color palettes, fabric textures, lighting directions, and wood/stone finishes.' },
  { title: '2D Layout & Space Planning', description: 'Detailed floor plans are drafted to optimize furniture placement, ensure seamless traffic flow, and maximize spatial efficiency.' },
  { title: 'Realistic 3D Visualization', description: 'Immersive, photo-realistic 3D rendering presentations allow you to walk through and experience your designed space before any construction starts.' },
  { title: 'Material Selection & Sourcing', description: 'We accompany you to premium showrooms or present custom samples of marbles, wallpapers, veneers, and light fixtures for selection.' },
  { title: 'Execution Support & QA', description: 'Our design coordinators monitor construction milestones, conduct quality assurance audits, and coordinate detailing with contracting crews.' },
  { title: 'Final Styling & Handover', description: 'We install curated decor items, artwork, custom rug layouts, and soft furnishings to deliver a polished, ready-to-live-in masterpiece.' },
]

function Process() {
  return (
    <div className="space-y-20">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(184,138,68,0.14),transparent_35%)] pb-24 pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm uppercase tracking-[0.35em] text-[#6F6A64]">Our Design Process</p>
          <h1 className="mt-6 text-5xl font-serif font-semibold leading-tight text-primary md:text-6xl">Our Design Process</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6F6A64]">A clear, collaborative path from first conversation to final styling, designed to deliver a premium experience at every stage.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20 relative">
        {/* Central Vertical Line */}
        <div className="absolute left-8 md:left-1/2 top-4 bottom-4 w-0.5 bg-[#E3D9CC]/80 -translate-x-[1px]" />

        <div className="space-y-12 md:space-y-20 relative">
          {steps.map((step, index) => {
            const isLeft = index % 2 === 0
            return (
              <motion.div 
                key={step.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className={`flex flex-col md:flex-row items-stretch relative w-full ${isLeft ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Node Dot */}
                <div className="absolute left-8 md:left-1/2 w-6 h-6 rounded-full border-4 border-[#F7F2EA] bg-[#B88A44] -translate-x-3 shadow-md top-6 z-10" />

                {/* Content Block */}
                <div className={`w-full md:w-1/2 pl-16 md:pl-0 ${isLeft ? 'md:pr-12' : 'md:pl-12'}`}>
                  <div className="rounded-[28px] border border-[#E3D9CC]/60 bg-white p-8 shadow-soft hover:border-[#B88A44]/30 transition-all duration-300">
                    <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B88A44]">Step {index + 1}</span>
                    <h3 className="mt-2 text-xl font-serif font-medium text-primary">{step.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-[#6F6A64]">{step.description}</p>
                  </div>
                </div>

                {/* Spacer block on opposite side for desktop */}
                <div className="hidden md:block w-1/2" />
              </motion.div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Process
