import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Process', href: '/process' },
  { label: 'Contact', href: '/contact' },
]

function Layout({ children }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="relative min-h-screen bg-background text-primary">
      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || menuOpen ? 'bg-white/95 backdrop-blur-md shadow-soft border-b border-[#E3D9CC]/50' : 'bg-transparent'}`}>
        <div className="container-max mx-auto flex items-center justify-between px-6 py-4">
          <Link to="/" className="flex items-center gap-3 text-lg font-semibold tracking-widest">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B88A44] bg-[#F7F2EA] text-sm font-semibold">ID</span>
            Studio Luxe
          </Link>

          <nav className="hidden gap-8 lg:flex">
            {navItems.map((item) => (
              <NavLink key={item.href} to={item.href} className={({ isActive }) => `text-sm font-medium uppercase tracking-[0.18em] transition ${isActive ? 'text-primary' : 'text-[#6F6A64] hover:text-primary'}`}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/contact" className="hidden rounded-full border border-[#B88A44] bg-[#F7F2EA] px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] lg:inline-flex">Book Consultation</Link>
            <button
              onClick={() => setMenuOpen((s) => !s)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#B88A44] bg-[#F7F2EA] focus:outline-none transition-transform active:scale-95"
              aria-label="Toggle Menu"
            >
              <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="lg:hidden border-t border-[#E3D9CC]/30 bg-white">
            <div className="container-max mx-auto flex flex-col gap-1 px-6 py-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) => `px-4 py-3 rounded-2xl text-xs uppercase tracking-[0.18em] font-semibold transition-all ${isActive ? 'bg-[#B88A44]/10 text-[#B88A44]' : 'text-[#6F6A64] hover:bg-black/5 hover:text-primary'}`}
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-[#B88A44] bg-[#B88A44] text-white px-4 py-3 text-xs uppercase tracking-[0.18em] font-semibold hover:bg-[#a87735] transition-colors"
              >
                Book Consultation
              </Link>
            </div>
          </motion.div>
        )}
      </header>

      <main className="pt-24">{children}</main>

      <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-3 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-premium">💬 WhatsApp</a>

      <footer className="border-t border-[#E3D9CC] bg-white px-6 py-12 mt-20">
        <div className="container-max mx-auto grid gap-10 md:grid-cols-3">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#B88A44] bg-[#F7F2EA] text-sm font-semibold">ID</div>
              <span className="text-sm uppercase tracking-widest">Studio Luxe</span>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#6F6A64]">Luxury interior design studio crafting residential and commercial spaces with warmth, detail, and timeless elegance.</p>
            <div className="space-y-2 text-sm text-[#6F6A64]"><p>Phone: +91 99999 99999</p><p>Email: hello@studioluxe.com</p><p>Location: Mumbai, India</p></div>
          </div>

          <div className="grid gap-6 text-sm md:grid-cols-2">
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest">Quick Links</h3>
              <ul className="space-y-3 text-[#6F6A64]">{navItems.map(i => (<li key={i.href}><Link to={i.href} className="hover:text-primary">{i.label}</Link></li>))}</ul>
            </div>
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest">Follow</h3>
              <ul className="space-y-3 text-[#6F6A64]"><li>Instagram</li><li>Pinterest</li><li>LinkedIn</li></ul>
            </div>
          </div>

          <div className="space-y-4 text-sm text-[#6F6A64]">
            <h3 className="text-sm font-semibold uppercase tracking-widest">Business Hours</h3>
            <p>Mon - Fri: 10:00 AM - 7:00 PM</p>
            <p>Sat: 10:00 AM - 4:00 PM</p>
            <p>Sun: Closed</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Layout
