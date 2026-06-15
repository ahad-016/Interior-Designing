import { useState } from 'react'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="rounded-[36px] bg-[#111111] p-8 md:p-12 text-white shadow-premium border border-[#333333]/50">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h3 className="text-xs uppercase tracking-[0.25em] text-[#B88A44] font-semibold">Contact</h3>
          <h2 className="mt-3 text-3xl md:text-4xl font-serif font-semibold text-white">Let’s Design Your Dream Space</h2>
          <p className="mt-3 text-sm text-[#D1C7B8] max-w-lg mx-auto">Share your vision and schedule a signature consultation with our interior design experts.</p>
        </div>

        {submitted ? (
          <div className="mt-6 rounded-3xl border border-[#B88A44] bg-[#1c1c1c]/50 p-8 text-center flex flex-col items-center justify-center">
            <div className="w-12 h-12 rounded-full border border-[#B88A44] bg-[#B88A44]/10 flex items-center justify-center mb-4">
              <svg className="w-6 h-6 text-[#B88A44]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="font-semibold text-lg">Thank you — request received.</p>
            <p className="text-sm text-[#D1C7B8] mt-2">We will reach out shortly to schedule your personalized consultation.</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="mt-6 grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input required placeholder="Full Name" className="w-full rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
              <input required placeholder="Phone Number" className="w-full rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <input required type="email" placeholder="Email Address" className="w-full rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
              <input required placeholder="City" className="w-full rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <select required className="w-full rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44] cursor-pointer">
                <option value="">Property Type</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Office</option>
                <option>Shop</option>
                <option>Restaurant</option>
                <option>Other</option>
              </select>
              <select required className="w-full rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44] cursor-pointer">
                <option value="">Project Type</option>
                <option>Full Interior</option>
                <option>Kitchen</option>
                <option>Bedroom</option>
                <option>Living Room</option>
                <option>Office</option>
                <option>Renovation</option>
                <option>3D Design</option>
              </select>
              <select required className="w-full rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44] cursor-pointer">
                <option value="">Budget Range</option>
                <option>Below ₹2L</option>
                <option>₹2L–₹5L</option>
                <option>₹5L–₹10L</option>
                <option>₹10L+</option>
              </select>
            </div>
            <textarea required rows="5" placeholder="Tell us about your project" className="w-full rounded-[24px] border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-2">
              <button type="submit" className="w-full sm:w-auto rounded-full bg-[#B88A44] hover:bg-[#a87735] px-10 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white transition active:scale-95">
                Submit Request
              </button>
              <p className="text-sm text-[#D1C7B8] text-center sm:text-left">
                Or call us at <span className="text-white font-semibold">+91 99999 99999</span>
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
