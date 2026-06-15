import SectionTitle from '../components/SectionTitle'
import { motion } from 'framer-motion'

const services = [
  { title: 'Residential Interior Design', description: 'Tailored home interiors with luxury finishes, layered texture, and warm atmosphere.' },
  { title: 'Commercial Interior Design', description: 'Sophisticated workplace and retail environments designed for brand experience and flow.' },
  { title: 'Modular Kitchen Design', description: 'High-performance kitchens with elegant cabinetry, smart storage, and premium materials.' },
  { title: 'Bedroom Interior Design', description: 'Serene bedrooms with thoughtful lighting, comfort-driven layouts, and refined details.' },
  { title: 'Living Room Interior Design', description: 'Inviting living spaces with curated furniture, artful accents, and lifestyle focus.' },
  { title: 'Office Interior Design', description: 'Stylish office interiors that support productivity with premium character.' },
  { title: 'Renovation & Remodeling', description: 'Seamless transformation of existing spaces with clear planning and refined execution.' },
  { title: '3D Design & Visualization', description: 'Immersive 3D design presentations to help you visualize every detail before build.' },
  { title: 'Space Planning', description: 'Optimized layouts for every room, ensuring movement, comfort, and balance.' },
  { title: 'Furniture & Decor Selection', description: 'Curated sourcing for furniture, lighting, and decor that elevates your interior.' },
]

function Services() {
  return (
    <div className="space-y-24">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(184,138,68,0.14),transparent_35%)] pb-24 pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm uppercase tracking-[0.35em] text-[#6F6A64]">Interior Design Services</p>
            <h1 className="mt-6 text-5xl font-serif font-semibold leading-tight text-primary md:text-6xl">Interior Design Services Tailored For Every Space</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6F6A64]">
              We deliver premium design services from residences to offices, kitchens to hospitality spaces, with elegant execution and detailed planning.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <SectionTitle eyebrow="Our Services" title="Thoughtful Design Services for a Complete Experience" />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }} key={service.title} className="rounded-[32px] border border-[#E3D9CC] bg-white p-8 shadow-soft">
              <p className="text-sm uppercase tracking-[0.35em] text-[#6F6A64]">Service</p>
              <h3 className="mt-4 text-2xl font-semibold text-primary">{service.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#6F6A64]">{service.description}</p>
              <div className="mt-8 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.3em] text-[#B88A44]">
                <span>Enquire Now</span>
                <span>→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Services
