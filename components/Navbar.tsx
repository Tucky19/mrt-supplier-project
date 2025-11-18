'use client'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const sections = ['products', 'contact', 'quote']

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState<string>('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && setActive(e.target.id)),
      { threshold: 0.5 }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-black/60 border-b border-white/10
      transition-all duration-500 ${scrolled ? 'py-2 shadow-lg bg-black/80' : 'py-4'}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-white">
        {/* โลโก้หลัก */}
        <a href="/" className="flex items-center gap-3 font-extrabold text-xl tracking-wide">
          <img
            src="/assets/logo-mrt.png"
            alt="MRT Supplier — Industrial Filters, Bearings & Air Systems"
            className="h-8 md:h-10 w-auto select-none"
            draggable={false}
          />
          <span className="hidden sm:block">MRT Supplier</span>
        </a>

        {/* เมนู Desktop */}
        <div className="hidden md:flex gap-8 items-center">
          {sections.map(id => (
            <a
              key={id}
              href={`#${id}`}
              className={`relative transition-colors ${active === id ? 'text-red-500' : 'hover:text-red-500'}`}
            >
              {id.charAt(0).toUpperCase() + id.slice(1)}
              {active === id && (
                <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-red-500 rounded-full" />
              )}
            </a>
          ))}
          <a
            href="#quote"
            className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg font-semibold text-sm"
          >
            ขอใบเสนอราคา
          </a>
        </div>

        {/* ปุ่ม Mobile */}
        <button className="md:hidden" onClick={() => setOpen(v => !v)} aria-label="Toggle menu">
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* เมนู Mobile */}
      {open && (
        <div className="md:hidden bg-black/90 text-white overflow-hidden">
          <div className="px-6 py-4 flex flex-col gap-4">
            {sections.map(id => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)}
                 className={`${active === id ? 'text-red-500' : 'hover:text-red-500'}`}>
                {id.charAt(0).toUpperCase() + id.slice(1)}
              </a>
            ))}
            <a
              href="#quote"
              onClick={() => setOpen(false)}
              className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-center font-semibold"
            >
              ขอใบเสนอราคา
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}

  
