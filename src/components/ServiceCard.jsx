import { motion } from 'framer-motion'

export default function ServiceCard({ title, description, image }) {
  return (
    <motion.div whileHover={{ y: -8 }} className="group overflow-hidden rounded-3xl border border-[#E3D9CC] bg-white shadow-soft">
      <div className="relative h-48 overflow-hidden">
        <img src={image} alt={title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-4 z-10 text-white">
          <h3 className="text-lg font-semibold tracking-wide">{title}</h3>
        </div>
      </div>
      <div className="p-6">
        <div className="gold-line w-12 rounded mb-4" />
        <p className="text-sm text-[#6F6A64]">{description}</p>
      </div>
    </motion.div>
  )
}
