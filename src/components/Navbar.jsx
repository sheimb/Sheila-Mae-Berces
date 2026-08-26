import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems } from '../data/portfolioData'

function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = navItems.map((item) => document.getElementById(item.id))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.1 },
    )

    sections.forEach((section) => section && observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
      <nav className="w-full max-w-6xl rounded-full border border-[#8d7452]/30 bg-[#111111]/80 px-4 py-3 shadow-[0_0_40px_rgba(180,132,69,0.15)] backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <a href="#home" className="text-sm font-semibold uppercase tracking-[0.35em] text-[#f2e7d4]">
            SHEILA
          </a>

          <div className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3 py-2 text-sm transition ${
                  activeSection === item.id
                    ? 'bg-[#d7b37b]/20 text-[#f6e8cc] shadow-[0_0_18px_rgba(214,179,123,0.2)]'
                    : 'text-[#c8b59a] hover:bg-[#d7b37b]/10 hover:text-[#f6e8cc]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <button
            type="button"
            className="rounded-full border border-[#8d7452]/40 p-2 text-[#f2e7d4] md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {menuOpen && (
          <div className="mt-3 flex flex-col gap-2 border-t border-[#8d7452]/20 pt-3 md:hidden">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`rounded-full px-3 py-2 text-sm ${
                  activeSection === item.id ? 'bg-[#d7b37b]/20 text-[#f6e8cc]' : 'text-[#c8b59a]'
                }`}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
