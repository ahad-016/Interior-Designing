import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const filters = ['All', 'Residential', 'Commercial', 'Kitchen', 'Bedroom', 'Living Room', 'Office']
const projects = [
  { title: 'Luxury Apartment Interior', category: 'Residential', description: 'A refined interior with layered textures and warm finishes. Created for modern families seeking functionality without compromising on style.', location: 'Mumbai', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80', style: 'Modern Luxury', area: '2,200 sqft', requirement: 'Comfortable living spaces with premium finishes', outcome: 'A rich, warm residence with bespoke details.' },
  { title: 'Modern Villa Design', category: 'Residential', description: 'A spacious villa interior with open flow and elevated materials, highlighting the interface between indoors and the surrounding gardens.', location: 'Goa', image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=900&q=80', style: 'Contemporary Resort', area: '4,500 sqft', requirement: 'A high-end family home with resort-like comfort', outcome: 'Airy rooms with sculptural details and elegant warmth.' },
  { title: 'Serene Bedroom Retreat', category: 'Bedroom', description: 'A calm and minimal bedroom with soft luxury accents, custom integrated headboard lighting, and acoustics designed for quiet rest.', location: 'Delhi', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80', style: 'Minimalist Luxury', area: '420 sqft', requirement: 'A serene bedroom retreat', outcome: 'A soothing sanctuary with refined materials.' },
  { title: 'Modular Culinary Kitchen', category: 'Kitchen', description: 'A premium kitchen with functional layouts and custom storage systems. Perfect for gourmet home chefs and hosting dinner parties.', location: 'Bengaluru', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=900&q=80', style: 'Luxury Modern', area: '180 sqft', requirement: 'An efficient kitchen with a high-end feel', outcome: 'Streamlined cabinetry and luxurious finishes.' },
  { title: 'Premium Executive Office', category: 'Office', description: 'A polished office space with modern luxury details, ergonomic layouts, and custom oak furniture designed for executive productivity.', location: 'Hyderabad', image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80', style: 'Executive Professional', area: '1,600 sqft', requirement: 'A productive workspace with premium aesthetics', outcome: 'A professional environment with elegant textures.' },
  { title: 'Boutique Restaurant & Cafe', category: 'Commercial', description: 'A hospitality interior with inviting warmth, rich brass accents, and mood-driven ambient light settings that encourage visitors to relax.', location: 'Pune', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=80', style: 'Boutique Hospitality', area: '1,200 sqft', requirement: 'A welcoming cafe with elevated styling', outcome: 'A curated dining space with mood-driven lighting.' },
]

function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  
  const filtered = activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter)

  return (
    <div className="space-y-20">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(184,138,68,0.14),transparent_35%)] pb-24 pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm uppercase tracking-[0.35em] text-[#6F6A64]">Our Signature Interior Projects</p>
          <h1 className="mt-6 text-5xl font-serif font-semibold leading-tight text-primary md:text-6xl">Our Signature Interior Projects</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6F6A64]">Explore a curated selection of projects that reflect our premium approach to design, detail, and experiential spaces.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap gap-2 md:gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.24em] transition-all active:scale-95 ${activeFilter === filter ? 'border-[#B88A44] bg-[#B88A44]/10 text-primary' : 'border-[#E3D9CC] bg-white text-[#6F6A64] hover:border-[#B88A44] hover:text-primary'}`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((project) => (
            <motion.article 
              key={project.title} 
              whileHover={{ y: -6 }} 
              onClick={() => setSelectedProject(project)}
              className="group overflow-hidden rounded-[32px] shadow-soft bg-white border border-[#E3D9CC]/30 cursor-pointer flex flex-col justify-between"
            >
              <div className="relative overflow-hidden">
                <img src={project.image} alt={project.title} className="h-[320px] w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition duration-500" />
                <div className="absolute bottom-6 left-6 z-10 text-white transition-all duration-500 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                  <p className="text-xs uppercase tracking-[0.3em] text-white/70">{project.category}</p>
                  <h3 className="mt-2 text-2xl font-serif">{project.title}</h3>
                  <p className="mt-1 text-xs text-white/80">{project.location}</p>
                </div>
              </div>
              <div className="border-t border-[#E3D9CC]/40 bg-white px-6 py-6 flex flex-col justify-between flex-1">
                <p className="text-sm leading-7 text-[#6F6A64] line-clamp-2">{project.description}</p>
                <div className="mt-5 flex items-center justify-between text-xs font-semibold uppercase tracking-[0.24em] text-[#B88A44] group-hover:text-[#a87735] transition-colors">
                  <span>View Details</span>
                  <span>→</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-[36px] bg-[#111111] px-8 py-16 text-center text-white shadow-premium">
          <p className="text-sm uppercase tracking-[0.35em] text-[#B88A44]">Ready to Start?</p>
          <h2 className="mt-4 text-3xl md:text-4xl font-serif font-semibold leading-tight max-w-2xl mx-auto">Let's create a distinct, tailored interior for your space.</h2>
          <p className="mt-4 text-sm text-[#D1C7B8] max-w-md mx-auto">Book a signature consultation and collaborate with our designers on premium custom finishes.</p>
          <div className="mt-8">
            <a href="/contact" className="inline-flex rounded-full bg-[#B88A44] px-10 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white hover:bg-[#a87735] transition-colors">Book Free Consultation</a>
          </div>
        </div>
      </section>

      {/* Project Details Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-4 py-6 overflow-y-auto"
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-[36px] bg-[#F7F2EA] p-6 md:p-10 text-primary shadow-premium overflow-hidden border border-[#E3D9CC]/50"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-6 right-6 z-10 text-primary/70 hover:text-primary p-2 focus:outline-none transition-colors rounded-full bg-white/80"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="grid gap-8 md:grid-cols-2 items-center">
                <div className="h-60 md:h-[450px] overflow-hidden rounded-[28px] shadow-soft">
                  <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                </div>
                <div className="flex flex-col justify-between min-h-[350px] md:min-h-[450px] space-y-6">
                  <div className="space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B88A44]">{selectedProject.category}</p>
                    <h2 className="text-3xl font-serif font-semibold leading-tight">{selectedProject.title}</h2>
                    <p className="text-xs text-[#6F6A64] font-medium">{selectedProject.location} • {selectedProject.area}</p>
                    <p className="text-sm leading-7 text-[#6F6A64]">{selectedProject.description}</p>
                    
                    <div className="border-t border-[#E3D9CC] pt-4 space-y-3 text-xs md:text-sm">
                      <p><strong>Design Style:</strong> <span className="text-[#6F6A64]">{selectedProject.style}</span></p>
                      <p><strong>Requirements:</strong> <span className="text-[#6F6A64]">{selectedProject.requirement}</span></p>
                      <p><strong>Final Outcome:</strong> <span className="text-[#6F6A64]">{selectedProject.outcome}</span></p>
                    </div>
                  </div>

                  <a 
                    href="/contact" 
                    onClick={() => setSelectedProject(null)}
                    className="inline-flex items-center justify-center rounded-full bg-[#B88A44] hover:bg-[#a87735] text-white py-4 px-8 text-xs font-semibold uppercase tracking-[0.18em] transition-colors shadow-soft"
                  >
                    Enquire About This Project
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Portfolio
