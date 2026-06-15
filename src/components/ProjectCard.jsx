import { motion } from 'framer-motion'

export default function ProjectCard({ title, category, location, image }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} className="group overflow-hidden rounded-3xl shadow-soft">
      <div className="relative overflow-hidden">
        <img src={image} alt={title} className="h-64 w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent transition-opacity duration-500 opacity-100 lg:opacity-0 lg:group-hover:opacity-100" />
        <div className="absolute bottom-5 left-5 z-10 text-white transition-all duration-500 lg:translate-y-4 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
          <p className="text-xs uppercase tracking-widest text-white/80">{category}</p>
          <h3 className="mt-1.5 text-xl font-serif font-medium">{title}</h3>
          <p className="text-xs text-white/70 mt-1">{location}</p>
        </div>
      </div>
    </motion.div>
  )
}
