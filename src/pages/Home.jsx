import Hero from '../components/Hero'
import SectionTitle from '../components/SectionTitle'
import ServiceCard from '../components/ServiceCard'
import ProjectCard from '../components/ProjectCard'
import ContactForm from '../components/ContactForm'
import BeforeAfterSlider from '../components/BeforeAfterSlider'

const stats = [
  { value: '50+', label: 'Projects Completed' },
  { value: '8+', label: 'Years Experience' },
  { value: '100%', label: 'Custom Designs' },
  { value: 'Residential & Commercial', label: 'Experts' },
]

const services = [
  { title: 'Residential Interior Design', description: 'Creating homes that feel warm, tailored, and carefully curated.', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Commercial Interior Design', description: 'Elevated spaces for offices, retail, and hospitality with a refined identity.', image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Modular Kitchen Design', description: 'Smart kitchen layouts with premium finishes.', image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80' },
]

const projects = [
  { title: 'Luxury Apartment Interior', category: 'Residential', location: 'Mumbai', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Modern Villa Design', category: 'Residential', location: 'Goa', image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80' },
  { title: 'Minimal Bedroom Design', category: 'Bedroom', location: 'Delhi', image: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=80' },
]

export default function Home() {
  return (
    <div className="space-y-20">
      <Hero />

      <section className="container-max mx-auto px-6">
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-[24px] border border-[#E3D9CC]/60 bg-white p-6 text-center shadow-soft hover:border-[#B88A44]/50 transition-colors duration-300 flex flex-col justify-center min-h-[140px] md:min-h-0">
              <div className={`font-serif font-semibold text-primary leading-snug ${s.value.length > 10 ? 'text-sm md:text-xl' : 'text-3xl md:text-4xl'}`}>
                {s.value}
              </div>
              <div className="mt-2 text-[10px] md:text-xs uppercase tracking-widest text-[#6F6A64] font-semibold">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="container-max mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="rounded-3xl overflow-hidden shadow-premium">
            <img src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1400&q=80" alt="about" className="w-full h-[520px] object-cover" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-widest text-[#6F6A64]">About Studio</p>
            <h2 className="mt-4 text-3xl font-serif font-semibold">Creating Interiors That Tell Your Story</h2>
            <p className="mt-4 text-sm text-[#6F6A64]">We design spaces that blend beauty, comfort, and purpose. Every corner, texture, color, and detail is thoughtfully curated to match your lifestyle and vision.</p>
            <div className="mt-6"><a href="/about" className="inline-flex items-center rounded-full border border-[#B88A44] bg-[#F7F2EA] px-5 py-3 text-sm font-semibold">Learn More About Us</a></div>
          </div>
        </div>
      </section>

      <section className="container-max mx-auto px-6">
        <SectionTitle eyebrow="Our Services" title="Interior Design Solutions for Every Space" description="From residences to workplaces, we design every space with intention and premium materials." />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(s => <ServiceCard key={s.title} {...s} />)}
        </div>
      </section>

      <section className="container-max mx-auto px-6">
        <SectionTitle eyebrow="Featured Work" title="Selected Projects with Distinct Character" description="A glimpse into our curated portfolio of luxury interiors." />
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map(p => <ProjectCard key={p.title} {...p} />)}
        </div>
      </section>

      <section className="container-max mx-auto px-6">
        <div className="rounded-[36px] bg-white p-8 md:p-12 shadow-soft">
          <div className="grid gap-10 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs uppercase tracking-[0.25em] text-[#B88A44] font-semibold">Transformation</p>
              <h3 className="text-3xl md:text-4xl font-serif font-semibold leading-tight text-primary">From Empty Spaces To Elegant Experiences</h3>
              <p className="text-sm leading-7 text-[#6F6A64]">Discover how thoughtful spatial layout, curated materials, and detailed coordination unlock the full potential of any room. Swipe or drag the handle to compare our raw layout and final styled interior design.</p>
              <div className="grid gap-4 sm:grid-cols-2 pt-2">
                <div className="rounded-2xl border border-[#E3D9CC]/60 p-4 bg-background/30">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#6F6A64]">Raw Site</p>
                  <p className="mt-1 text-xs text-[#6F6A64]">Untapped layouts, raw concrete walls, basic routing.</p>
                </div>
                <div className="rounded-2xl border border-[#E3D9CC]/60 p-4 bg-[#B88A44]/5">
                  <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[#B88A44]">Bespoke Result</p>
                  <p className="mt-1 text-xs text-[#6F6A64]">A luxurious, cohesive space filled with light, texture, and warmth.</p>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <BeforeAfterSlider 
                beforeImage="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=80" 
                afterImage="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80" 
                heightClass="h-[350px] md:h-[450px]"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-max mx-auto px-6">
        <SectionTitle eyebrow="Testimonials" title="Clients Who Found Their Perfect Space" />
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="rounded-[32px] border border-[#E3D9CC]/60 p-8 bg-white shadow-soft flex flex-col justify-between hover:border-[#B88A44]/40 transition-all duration-300">
            <div>
              <div className="text-[#B88A44] flex gap-1 mb-4 text-xs">★ ★ ★ ★ ★</div>
              <p className="text-sm leading-7 text-[#6F6A64] italic">“Working with Studio Luxe completely transformed our apartment. Every detail felt personal, premium, and extremely practical. Highly recommended!”</p>
            </div>
            <div className="mt-6 border-t border-[#E3D9CC]/40 pt-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#B88A44]/10 flex items-center justify-center font-semibold text-sm text-[#B88A44]">AK</div>
              <div>
                <p className="text-xs font-semibold text-primary">Aisha Kapoor</p>
                <p className="text-[10px] uppercase tracking-wider text-[#6F6A64]">Luxury Apartment Owner</p>
              </div>
            </div>
          </div>
          <div className="rounded-[32px] border border-[#E3D9CC]/60 p-8 bg-white shadow-soft flex flex-col justify-between hover:border-[#B88A44]/40 transition-all duration-300">
            <div>
              <div className="text-[#B88A44] flex gap-1 mb-4 text-xs">★ ★ ★ ★ ★</div>
              <p className="text-sm leading-7 text-[#6F6A64] italic">“The design direction was incredibly thoughtful and elegant, turning our bare office space into a sophisticated, collaborative workspace.”</p>
            </div>
            <div className="mt-6 border-t border-[#E3D9CC]/40 pt-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#B88A44]/10 flex items-center justify-center font-semibold text-sm text-[#B88A44]">RM</div>
              <div>
                <p className="text-xs font-semibold text-primary">Rohan Mehta</p>
                <p className="text-[10px] uppercase tracking-wider text-[#6F6A64]">Startup Founder</p>
              </div>
            </div>
          </div>
          <div className="rounded-[32px] border border-[#E3D9CC]/60 p-8 bg-white shadow-soft flex flex-col justify-between hover:border-[#B88A44]/40 transition-all duration-300">
            <div>
              <div className="text-[#B88A44] flex gap-1 mb-4 text-xs">★ ★ ★ ★ ★</div>
              <p className="text-sm leading-7 text-[#6F6A64] italic">“From initial concept moodboards to handover, the experience was transparent, calm, and beautifully executed. An absolute joy to collaborate with.”</p>
            </div>
            <div className="mt-6 border-t border-[#E3D9CC]/40 pt-4 flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-[#B88A44]/10 flex items-center justify-center font-semibold text-sm text-[#B88A44]">SA</div>
              <div>
                <p className="text-xs font-semibold text-primary">Sana Ali</p>
                <p className="text-[10px] uppercase tracking-wider text-[#6F6A64]">Boutique Cafe Owner</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container-max mx-auto px-6">
        <div className="rounded-3xl bg-[#111111] px-8 py-12 text-white shadow-premium text-center">
          <p className="text-sm uppercase tracking-widest text-[#B88A44]">Ready To Transform Your Space?</p>
          <h3 className="mt-3 text-2xl font-serif font-semibold">Book a free consultation and let’s create a space that truly feels like home.</h3>
          <div className="mt-6"><a href="/contact" className="inline-flex rounded-full bg-[#B88A44] px-6 py-3 text-sm font-semibold">Book Free Consultation</a></div>
        </div>
      </section>

      <section id="contact" className="container-max mx-auto px-6 pb-20">
        <ContactForm />
      </section>
    </div>
  )
}
