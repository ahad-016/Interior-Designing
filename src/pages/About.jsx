import SectionTitle from '../components/SectionTitle'

export default function About() {
  return (
    <div className="space-y-16">
      <section className="bg-[radial-gradient(circle_at_top,rgba(184,138,68,0.08),transparent_35%)] py-20">
        <div className="container-max mx-auto px-6">
          <SectionTitle eyebrow="About Our Design Studio" title="About Our Design Studio" description="We believe interiors are more than walls, furniture, and colors. They are personal experiences shaped around lifestyle, comfort, and emotion." />
        </div>
      </section>

      <section className="container-max mx-auto px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-6">
            <div className="rounded-2xl bg-[#F7F2EA] p-6 shadow-soft">
              <h3 className="text-xl font-semibold">Founder / Studio Story</h3>
              <p className="mt-2 text-sm text-[#6F6A64]">Our studio blends contemporary luxury with warm material palettes and bespoke styling for clients who seek a refined, meaningful interior.</p>
            </div>
            <div className="rounded-2xl bg-white p-6 shadow-soft">
              <h3 className="text-xl font-semibold">What Makes Us Different</h3>
              <p className="mt-2 text-sm text-[#6F6A64]">Every project is rooted in deep listening, precise planning, and curated design direction to deliver spaces that feel authentically yours.</p>
            </div>
          </div>
          <div className="space-y-4">
            <img src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80" alt="studio" className="w-full h-[520px] object-cover rounded-2xl shadow-premium" />
            <img src="https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1400&q=80" alt="detail" className="w-full h-48 object-cover rounded-2xl shadow-soft" />
          </div>
        </div>
      </section>

      <section className="container-max mx-auto px-6 pb-20">
        <div className="rounded-2xl bg-[#111111] px-6 py-10 text-white shadow-premium">
          <h3 className="text-sm uppercase tracking-widest text-[#B88A44]">Why Choose Us</h3>
          <h2 className="mt-3 text-2xl font-serif font-semibold">Designing Interiors with Heart, Harmony, and Precision</h2>
          <p className="mt-4 text-sm text-[#D1C7B8]">Our process is transparent, collaborative, and curated for a polished result. We partner with clients who value refined spaces, meaningful detail, and a premium design experience.</p>
          <div className="mt-6"><a href="/contact" className="inline-flex rounded-full bg-[#B88A44] px-5 py-3 text-sm font-semibold">Start Your Project</a></div>
        </div>
      </section>
    </div>
  )
}
