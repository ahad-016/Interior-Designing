import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionTitle from '../components/SectionTitle'

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState(null)
  
  const faqs = [
    { q: "What is your typical interior design project timeline?", a: "Residential projects typically range between 12 to 24 weeks depending on the square footage, complexity of custom fabrications, and construction approvals. Modular kitchens/single rooms can be delivered in as little as 6 to 8 weeks." },
    { q: "Do you offer online or virtual consultations?", a: "Yes, we offer complete online design consultations, virtual 3D rendering presentations, and digital material moodboards for clients located outside Mumbai or Goa." },
    { q: "How is your design fee structured?", a: "We charge either a flat project coordination fee, a per-square-foot design fee, or a percentage of the overall execution cost depending on the project scope and client preference. All fee structures are completely transparent and agreed upon upfront." },
    { q: "Do you handle execution or only design planning?", a: "We offer both! We can plan the complete design (2D blueprints, material selection, 3D renders) and support you during contractor execution, or we can handle the entire end-to-end design-and-build process with our trusted execution partners." }
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="space-y-20 pb-20">
      <section className="relative overflow-hidden bg-[radial-gradient(circle_at_top,rgba(184,138,68,0.14),transparent_35%)] pb-24 pt-28">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm uppercase tracking-[0.35em] text-[#6F6A64]">Let’s Design Your Dream Space</p>
          <h1 className="mt-6 text-5xl font-serif font-semibold leading-tight text-primary md:text-6xl">Let’s Design Your Dream Space</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6F6A64]">Reach out to begin a premium interior journey for your home, office, or hospitality space.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Left Column: Contact info & Google Map */}
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }} 
            initial={{ opacity: 0, x: -30 }} 
            viewport={{ once: true }} 
            className="space-y-8 rounded-[36px] bg-white p-8 shadow-soft border border-[#E3D9CC]/30 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B88A44]">Contact Details</p>
                <h2 className="mt-3 text-3xl font-serif font-medium text-primary">Connect with our studio</h2>
              </div>
              <div className="space-y-4 text-sm leading-7 text-[#6F6A64]">
                <p><strong>Phone:</strong> +91 99999 99999</p>
                <p><strong>Email:</strong> hello@studioluxe.com</p>
                <p><strong>Address:</strong> 121 Luxury Street, Lower Parel, Mumbai, India</p>
                <p><strong>Business hours:</strong> Mon-Fri 10:00 AM - 7:00 PM</p>
              </div>
              <div className="rounded-[24px] border border-[#E3D9CC]/60 bg-[#F7F2EA]/40 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6F6A64]">Direct WhatsApp Support</p>
                <p className="mt-3 text-sm leading-6 text-[#6F6A64]">Chat with us for a faster response, budget guidelines, and layout consultations.</p>
                <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B88A44] hover:text-[#a87735] transition-colors">
                  <span>Chat on WhatsApp</span>
                  <span>→</span>
                </a>
              </div>
            </div>
            {/* Interactive Map Embed instead of static placeholder */}
            <div className="h-72 rounded-[28px] overflow-hidden border border-[#E3D9CC]/50 shadow-soft">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.7971775836473!2d72.8335431!3d18.9955747!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7cef713a2bfeb%3A0xe54d6fa7c6e6fc85!2sLower%20Parel%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Studio Luxe Office Location"
              />
            </div>
          </motion.div>

          {/* Right Column: Interactive Consultation Request Form */}
          <motion.div 
            whileInView={{ opacity: 1, x: 0 }} 
            initial={{ opacity: 0, x: 30 }} 
            viewport={{ once: true }} 
            className="rounded-[36px] bg-[#111111] p-8 text-white shadow-premium min-h-[550px] flex flex-col justify-center"
          >
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center flex flex-col justify-center items-center py-10"
              >
                <div className="w-16 h-16 rounded-full border-2 border-[#B88A44] flex items-center justify-center mb-6 bg-[#B88A44]/10">
                  <svg className="w-8 h-8 text-[#B88A44]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-3xl font-serif font-semibold text-white">Request Received</h2>
                <p className="mt-4 text-[#D1C7B8] max-w-sm text-sm leading-7">Thank you for contacting Studio Luxe. A design advisor will reach out to you within 24 business hours to schedule your consultation.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 inline-flex items-center justify-center rounded-full border border-white/20 hover:border-white/50 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors focus:outline-none"
                >
                  Submit Another Request
                </button>
              </motion.div>
            ) : (
              <div>
                <SectionTitle title="Request Consultation" description="Tell us about your project and we’ll help you plan a premium interior solution." />
                <form onSubmit={handleSubmit} className="mt-8 grid gap-6">
                  <div className="grid gap-6 md:grid-cols-2">
                    <input required placeholder="Full Name" className="rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
                    <input required placeholder="Phone Number" className="rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
                  </div>
                  <div className="grid gap-6 md:grid-cols-2">
                    <input required type="email" placeholder="Email Address" className="rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
                    <input required placeholder="City" className="rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]" />
                  </div>
                  <div className="grid gap-6 md:grid-cols-3">
                    <select required className="rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44] cursor-pointer">
                      <option value="">Property Type</option>
                      <option>Apartment</option>
                      <option>Villa</option>
                      <option>Office</option>
                      <option>Shop</option>
                      <option>Restaurant</option>
                      <option>Other</option>
                    </select>
                    <select required className="rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44] cursor-pointer">
                      <option value="">Project Type</option>
                      <option>Full Interior</option>
                      <option>Kitchen</option>
                      <option>Bedroom</option>
                      <option>Living Room</option>
                      <option>Office</option>
                      <option>Renovation</option>
                      <option>3D Design</option>
                    </select>
                    <select required className="rounded-2xl border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44] cursor-pointer">
                      <option value="">Budget Range</option>
                      <option>Below ₹2L</option>
                      <option>₹2L–₹5L</option>
                      <option>₹5L–₹10L</option>
                      <option>₹10L+</option>
                    </select>
                  </div>
                  <textarea required rows="5" placeholder="Message" className="rounded-[24px] border border-[#333333] bg-[#141414] px-5 py-4 text-sm text-white outline-none transition focus:border-[#B88A44]"></textarea>
                  <button type="submit" className="inline-flex items-center justify-center rounded-full bg-[#B88A44] px-10 py-4 text-xs font-semibold uppercase tracking-[0.24em] text-white transition hover:bg-[#a87735] active:scale-98 focus:outline-none">
                    Submit Consultation Request
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Accordion FAQ Block */}
      <section className="mx-auto max-w-4xl px-6 pt-10">
        <div className="text-center mb-12">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B88A44]">Questions</span>
          <h2 className="text-3xl font-serif font-semibold mt-3 text-primary">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx
            return (
              <div key={idx} className="rounded-[20px] border border-[#E3D9CC]/60 bg-white shadow-soft overflow-hidden transition-all duration-300">
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left font-serif font-semibold text-primary transition hover:text-[#B88A44] focus:outline-none"
                >
                  <span className="pr-4">{faq.q}</span>
                  <svg className={`w-5 h-5 text-[#B88A44] transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: 'auto' }}
                      exit={{ height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 text-sm leading-7 text-[#6F6A64] border-t border-[#E3D9CC]/30 pt-4 bg-[#F7F2EA]/20">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export default Contact
