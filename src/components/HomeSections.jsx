import { motion } from 'framer-motion'
import { useState } from 'react'

export function ServiceCard({ service }) {
  return (
    <motion.article whileHover={{ y: -10 }} whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} transition={{ duration: 0.5 }} className="group overflow-hidden rounded-[32px] border border-[#E3D9CC] bg-white shadow-soft">
      <div className="relative h-64 overflow-hidden">
        <img src={service.image} alt={service.title} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-5 left-5 text-white">
          <p className="text-sm uppercase tracking-[0.3em]">Service</p>
          <h3 className="mt-2 text-2xl font-semibold">{service.title}</h3>
        </div>
      </div>
      <div className="p-8">
        <div className="mb-4 h-0.5 w-16 bg-[#B88A44]" />
        <p className="text-sm leading-7 text-[#6F6A64]">{service.description}</p>
      </div>
    </motion.article>
  )
}

export function ProjectCard({ project }) {
  return (
    <motion.article whileHover={{ scale: 1.01 }} whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }} transition={{ duration: 0.5 }} className="group overflow-hidden rounded-[32px] shadow-soft">
      <div className="relative overflow-hidden">
        <img src={project.image} alt={project.title} className="h-[380px] w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition duration-500 group-hover:opacity-100" />
        <div className="absolute bottom-5 left-5 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-white/70">{project.category}</p>
          <h3 className="mt-2 text-2xl font-semibold">{project.title}</h3>
          <p className="mt-1 text-sm text-white/80">{project.location}</p>
        </div>
      </div>
    </motion.article>
  )
}

export function ProcessStep({ step, number }) {
  return (
    <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }} className="rounded-[28px] border border-[#E3D9CC] bg-white p-8 shadow-soft">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#B88A44] bg-[#F7F2EA] text-lg font-semibold text-primary">{number}</div>
      <h3 className="mt-6 text-xl font-semibold text-primary">{step}</h3>
    </motion.div>
  )
}

export function TestimonialCard({ testimonial }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="rounded-[32px] border border-[#E3D9CC] bg-white p-8 shadow-soft">
      <p className="text-lg leading-8 text-[#1C1C1C]">“{testimonial.quote}”</p>
      <div className="mt-6 space-y-1 text-sm text-[#6F6A64]">
        <p className="font-semibold text-primary">{testimonial.name}</p>
        <p>{testimonial.role}</p>
      </div>
    </motion.div>
  )
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="rounded-[36px] bg-[#111111] px-8 py-12 text-white shadow-premium md:px-12">
      <div className="max-w-4xl">
        <div className="mb-10 max-w-2xl">
          <p className="text-sm uppercase tracking-[0.35em] text-[#B88A44]">Contact</p>
          <h2 className="mt-4 text-4xl font-serif font-semibold leading-tight">Let’s Design Your Dream Space</h2>
          <p className="mt-4 text-base leading-8 text-[#D1C7B8]">Share your vision and schedule a consultation with our design experts. We craft luxurious interiors tailored to your lifestyle and goals.</p>
        </div>
        {submitted ? (
          <div className="rounded-[28px] border border-[#B88A44] bg-[#1C1C1C] p-10 text-center">
            <p className="text-xl font-semibold text-white">Thank you! Your request has been sent.</p>
            <p className="mt-3 text-sm text-[#D1C7B8]">We will contact you soon to discuss your project.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault()
              setSubmitted(true)
            }}
            className="grid gap-6"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <input required placeholder="Full Name" className="rounded-3xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
              <input required placeholder="Phone Number" className="rounded-3xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <input required type="email" placeholder="Email Address" className="rounded-3xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
              <input required placeholder="City" className="rounded-3xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <select required className="rounded-3xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]">
                <option value="">Property Type</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Office</option>
                <option>Shop</option>
                <option>Restaurant</option>
                <option>Other</option>
              </select>
              <select required className="rounded-3xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]">
                <option value="">Project Type</option>
                <option>Full Interior</option>
                <option>Kitchen</option>
                <option>Bedroom</option>
                <option>Living Room</option>
                <option>Office</option>
                <option>Renovation</option>
                <option>3D Design</option>
              </select>
              <select required className="rounded-3xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]">
                <option value="">Budget Range</option>
                <option>Below ₹2L</option>
                <option>₹2L–₹5L</option>
                <option>₹5L–₹10L</option>
                <option>₹10L+</option>
              </select>
            </div>
            <textarea required rows="5" placeholder="Tell us about your project" className="rounded-[28px] border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]"></textarea>
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <button type="submit" className="inline-flex items-center justify-center rounded-full bg-[#B88A44] px-10 py-4 text-sm font-semibold uppercase tracking-[0.24em] text-white transition hover:bg-[#a87735]">
                Submit Consultation Request
              </button>
              <p className="text-sm text-[#D1C7B8]">Or call us at +91 99999 99999 for immediate assistance.</p>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
