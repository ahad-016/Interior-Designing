import { useState, useEffect } from 'react'
import SectionTitle from '../components/SectionTitle'
import { motion, AnimatePresence } from 'framer-motion'

const gallery = [
  { title: 'Luxury Living Room', image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Master Bedroom Oasis', image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Gourmet Modular Kitchen', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Sleek Corporate Office', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Chic Cafe Dining Area', image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Minimalist Dining Space', image: 'https://images.unsplash.com/photo-1617806118233-18e1db207f62?auto=format&fit=crop&w=1200&q=80' },
]

function Gallery() {
  const [activeIdx, setActiveIdx] = useState(null)

  const handlePrev = (e) => {
    e.stopPropagation()
    setActiveIdx((prev) => (prev === 0 ? gallery.length - 1 : prev - 1))
  }

  const handleNext = (e) => {
    e.stopPropagation()
    setActiveIdx((prev) => (prev === gallery.length - 1 ? 0 : prev + 1))
  }

  useEffect(() => {
    if (activeIdx === null) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIdx(null)
      if (e.key === 'ArrowLeft') setActiveIdx((prev) => (prev === 0 ? gallery.length - 1 : prev - 1))
      if (e.key === 'ArrowRight') setActiveIdx((prev) => (prev === gallery.length - 1 ? 0 : prev + 1))
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIdx])

  return (
    <div className="space-y-20">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(184,138,68,0.14),transparent_35%)] pb-24 pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm uppercase tracking-[0.35em] text-[#6F6A64]">Design Gallery</p>
          <h1 className="mt-6 text-5xl font-serif font-semibold leading-tight text-primary md:text-6xl">Design Gallery</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6F6A64]">Discover a visual collection of luxurious interiors created for modern living and elevated hospitality experiences.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((item, idx) => (
            <motion.div 
              key={item.title} 
              whileHover={{ scale: 1.02, y: -4 }} 
              onClick={() => setActiveIdx(idx)}
              className="group relative overflow-hidden rounded-[36px] bg-[#F7F2EA] shadow-soft cursor-pointer border border-[#E3D9CC]/30"
            >
              <img src={item.image} alt={item.title} className="h-[400px] w-full object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute bottom-6 left-6 z-10 text-white transition-all duration-500 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                <p className="text-xs uppercase tracking-[0.25em] text-white/80">View Detail</p>
                <h3 className="mt-1.5 text-xl font-serif font-medium">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeIdx !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md px-6 py-6"
          >
            <button 
              onClick={() => setActiveIdx(null)}
              className="absolute top-6 right-6 z-50 text-white/70 hover:text-white p-2 focus:outline-none transition-colors"
              aria-label="Close Lightbox"
            >
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <button 
              onClick={handlePrev}
              className="absolute left-4 md:left-8 top-1/2 -mt-6 z-50 text-white/50 hover:text-white p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Previous Image"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="relative max-w-5xl max-h-[85vh] flex flex-col items-center select-none" onClick={(e) => e.stopPropagation()}>
              <motion.img 
                key={activeIdx}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                src={gallery[activeIdx].image} 
                alt={gallery[activeIdx].title} 
                className="max-w-full max-h-[75vh] object-contain rounded-2xl shadow-premium border border-white/5"
              />
              <div className="mt-4 text-center text-white space-y-1">
                <p className="text-xs uppercase tracking-widest text-[#B88A44] font-semibold">{gallery[activeIdx].title}</p>
                <p className="text-sm text-white/60">Image {activeIdx + 1} of {gallery.length}</p>
              </div>
            </div>

            <button 
              onClick={handleNext}
              className="absolute right-4 md:right-8 top-1/2 -mt-6 z-50 text-white/50 hover:text-white p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 transition-colors focus:outline-none"
              aria-label="Next Image"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Gallery
