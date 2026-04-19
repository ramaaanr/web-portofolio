import { useEffect, useRef, useState } from 'react'

interface NavbarProps {
  activeSection: string
}

const links = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 50,
        padding: '0.875rem 2rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        transition: 'all 0.3s ease',
        background: scrolled
          ? 'rgba(10, 6, 20, 0.85)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled
          ? '1px solid rgba(255,255,255,0.06)'
          : '1px solid transparent',
      }}
    >
      {/* Logo */}
      <a
        href="#hero"
        style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
      >
        <span
          style={{
            width: 36, height: 36,
            background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
            borderRadius: '0.5rem',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1rem', fontWeight: 800, color: 'white',
          }}
        >
          R
        </span>
        <span style={{ fontWeight: 700, fontSize: '1.1rem', color: '#e2e8f0' }}>
          Rama <span className="gradient-text">Noor Rizki</span>
        </span>
      </a>

      {/* Desktop links */}
      <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="desktop-nav">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="nav-link"
            style={{
              color: activeSection === link.href.replace('#', '') ? '#a78bfa' : undefined,
            }}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="btn-glow"
          style={{ padding: '0.5rem 1.25rem', fontSize: '0.9rem', textDecoration: 'none', borderRadius: '0.6rem' }}
        >
          Hire Me
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        style={{
          display: 'none',
          background: 'none', border: 'none',
          cursor: 'pointer', color: '#e2e8f0',
          fontSize: '1.5rem', padding: '0.25rem',
        }}
        className="hamburger"
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%', left: 0, right: 0,
            background: 'rgba(10, 6, 20, 0.97)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid rgba(255,255,255,0.08)',
            padding: '1.5rem 2rem',
            display: 'flex', flexDirection: 'column', gap: '1.25rem',
          }}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger { display: block !important; }
        }
      `}</style>
    </nav>
  )
}
