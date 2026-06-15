import { useState } from 'react'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  return (
    <div className="rounded-3xl bg-[#111111] p-8 text-white shadow-premium">
      <div className="max-w-3xl">
        <h3 className="text-sm uppercase tracking-widest text-[#B88A44]">Contact</h3>
        <h2 className="mt-4 text-3xl font-serif">Let’s Design Your Dream Space</h2>
        <p className="mt-3 text-sm text-[#D1C7B8]">Share your vision and schedule a consultation with our design experts.</p>

        {submitted ? (
          <div className="mt-6 rounded-2xl border border-[#B88A44] p-6 text-center">
            <p className="font-semibold">Thank you — we received your request.</p>
            <p className="text-sm text-[#D1C7B8] mt-2">We will reach out soon to schedule your consultation.</p>
          </div>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="mt-6 grid gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input required placeholder="Full Name" className="rounded-3xl border border-[#333] bg-[#141414] px-4 py-3 text-sm outline-none" />
              <input required placeholder="Phone Number" className="rounded-3xl border border-[#333] bg-[#141414] px-4 py-3 text-sm outline-none" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input required type="email" placeholder="Email Address" className="rounded-3xl border border-[#333] bg-[#141414] px-4 py-3 text-sm outline-none" />
              <input required placeholder="City" className="rounded-3xl border border-[#333] bg-[#141414] px-4 py-3 text-sm outline-none" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <select required className="rounded-3xl border border-[#333] bg-[#141414] px-4 py-3 text-sm outline-none">
                <option>Property Type</option>
                <option>Apartment</option>
                <option>Villa</option>
                <option>Office</option>
                <option>Shop</option>
                <option>Restaurant</option>
                <option>Other</option>
              </select>
              <select required className="rounded-3xl border border-[#333] bg-[#141414] px-4 py-3 text-sm outline-none">
                <option>Project Type</option>
                <option>Full Interior</option>
                <option>Kitchen</option>
                <option>Bedroom</option>
                <option>Living Room</option>
                <option>Office</option>
                <option>Renovation</option>
                <option>3D Design</option>
              </select>
              <select required className="rounded-3xl border border-[#333] bg-[#141414] px-4 py-3 text-sm outline-none">
                <option>Budget Range</option>
                <option>Below ₹2L</option>
                <option>₹2L–₹5L</option>
                <option>₹5L–₹10L</option>
                <option>₹10L+</option>
              </select>
            </div>
            <textarea required rows="5" placeholder="Message" className="rounded-2xl border border-[#333] bg-[#141414] px-4 py-3 text-sm outline-none" />
            <div className="flex items-center justify-between gap-4">
              <button type="submit" className="rounded-full bg-[#B88A44] px-6 py-3 text-sm font-semibold">Submit Consultation Request</button>
              <p className="text-sm text-[#D1C7B8]">Or call us at +91 99999 99999</p>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
