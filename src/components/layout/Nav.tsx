'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { ArrR } from '@/components/ui/Icons'

const links = [
  { href: '/nosotros',      label: 'Nosotros' },
  { href: '/servicios',     label: 'Servicios' },
  { href: '/como-funciona', label: 'Cómo funciona' },
  { href: '/contacto',      label: 'Contacto' },
]

export default function Nav() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <>
      <nav
        className="sticky top-0 z-50 flex items-center gap-[18px] px-7 py-[14px]"
        style={{
          backdropFilter: 'blur(14px) saturate(160%)',
          WebkitBackdropFilter: 'blur(14px) saturate(160%)',
          background: 'rgba(236,229,214,0.72)',
          borderBottom: '1px solid rgba(24,20,15,0.09)',
        }}
      >
        {/* Brand */}
        <Link href="/" className="flex items-center gap-[10px] no-underline" style={{ color: '#18140F' }}>
          <img
            src="/yacayo-icon.png"
            alt="YaCayó"
            width={30}
            height={30}
            style={{ borderRadius: '8px', display: 'block', objectFit: 'cover', width: '30px', height: '30px' }}
          />
          <span className="flex items-baseline">
            <b style={{ fontSize: '17px', fontWeight: 600, letterSpacing: '0.005em' }}>YaCayó</b>
            <span
              className="font-mono uppercase"
              style={{ fontSize: '10.5px', letterSpacing: '0.18em', color: '#6A6357', marginLeft: '4px' }}
            >
            ·VE
            </span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden nav:flex gap-1 ml-4">
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              className="no-underline text-[13.5px] px-3 py-2 rounded-lg transition-colors"
              style={{
                background: pathname === l.href ? '#18140F' : 'transparent',
                color: pathname === l.href ? '#F4EEDF' : '#2A241E',
              }}
              onMouseEnter={e => {
                if (pathname !== l.href) e.currentTarget.style.background = 'rgba(255,255,255,0.55)'
              }}
              onMouseLeave={e => {
                if (pathname !== l.href) e.currentTarget.style.background = 'transparent'
              }}
            >
              {l.label}
            </Link>
          ))}
        </div>

        <div className="flex-1" />

        {/* Empezar gratis CTA */}
        <Link
          href="/contacto"
          className="hidden nav:inline-flex items-center gap-[6px] no-underline text-[13.5px] font-medium text-white px-4 py-[9px] rounded-[9px]"
          style={{
            background: 'linear-gradient(135deg,#D9402A 0%,#E97A1F 52%,#F4B731 100%)',
            boxShadow: '0 1px 0 rgba(255,255,255,0.22) inset, 0 8px 18px -8px rgba(217,64,42,0.55)',
          }}
        >
          Empezar gratis <ArrR />
        </Link>

        {/* Mobile hamburger */}
        <button
          className="nav:hidden flex flex-col justify-center gap-[5px] p-2 bg-transparent border-0 cursor-pointer"
          onClick={() => setOpen(o => !o)}
          aria-label="Menú"
        >
          <span
            className="block transition-transform"
            style={{
              width: '20px', height: '1.5px', background: '#18140F',
              transform: open ? 'rotate(45deg) translateY(6.5px)' : 'none',
            }}
          />
          <span
            className="block transition-opacity"
            style={{
              width: '20px', height: '1.5px', background: '#18140F',
              opacity: open ? 0 : 1,
            }}
          />
          <span
            className="block transition-transform"
            style={{
              width: '20px', height: '1.5px', background: '#18140F',
              transform: open ? 'rotate(-45deg) translateY(-6.5px)' : 'none',
            }}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          className="nav:hidden fixed inset-0 flex flex-col gap-2 p-6"
          style={{
            top: '61px',
            zIndex: 40,
            background: 'rgba(236,229,214,0.97)',
            backdropFilter: 'blur(16px)',
          }}
        >
          {links.map(l => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="no-underline text-lg px-4 py-3 rounded-xl transition-colors"
              style={{
                background: pathname === l.href ? '#18140F' : 'transparent',
                color: pathname === l.href ? '#F4EEDF' : '#2A241E',
              }}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contacto"
            onClick={() => setOpen(false)}
            className="mt-4 text-white text-center py-3 rounded-xl font-medium no-underline"
            style={{ background: 'linear-gradient(135deg,#D9402A 0%,#E97A1F 52%,#F4B731 100%)' }}
          >
            Empezar gratis
          </Link>
        </div>
      )}
    </>
  )
}