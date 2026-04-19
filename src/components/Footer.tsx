export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <footer
      style={{
        padding: '3rem 2rem 2rem',
        textAlign: 'center',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        position: 'relative',
      }}
    >
      {/* Gradient row */}
      <div className="divider" style={{ marginBottom: '3rem' }} />

      {/* Logo */}
      <div style={{ marginBottom: '1.5rem' }}>
        <span style={{ fontWeight: 800, fontSize: '1.3rem' }}>
          RNR<span className="gradient-text">Dev</span>
        </span>
      </div>

      {/* Short quote */}
      <p style={{ color: '#475569', fontSize: '0.9rem', marginBottom: '2rem', fontStyle: 'italic' }}>
        "Turning complex logic into elegant solutions. Code with purpose."
      </p>

      {/* Social links */}
      <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginBottom: '2.5rem' }}>
        {[
          { icon: '🐙', href: 'https://github.com/ramanoorrizki', label: 'GitHub' },
          { icon: '💼', href: 'https://linkedin.com/in/rama-noor-rizki/', label: 'LinkedIn' },
          { icon: '📧', href: 'mailto:ramanoorrizki@gmail.com', label: 'Email' },
        ].map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="bounce-hover footer-link"
            style={{
              fontSize: '1.5rem',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem',
            }}
            title={s.label}
          >
            {s.icon}
            <span style={{ fontSize: '0.7rem' }}>{s.label}</span>
          </a>
        ))}
      </div>

      {/* Nav links */}
      <nav style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
        {['About', 'Skills', 'Projects', 'Contact'].map((l) => (
          <a key={l} href={`#${l.toLowerCase()}`} className="footer-link" style={{ fontSize: '0.85rem' }}>
            {l}
          </a>
        ))}
      </nav>

      <p style={{ color: '#334155', fontSize: '0.8rem' }}>
        © {new Date().getFullYear()} Rama Noor Rizki. Built with React ⚛️ + Vite ⚡ + Love ❤️
      </p>

      {/* Back to top */}
      <button
        onClick={scrollToTop}
        className="back-to-top"
        aria-label="Back to top"
        title="Back to top"
      >
        ↑
      </button>
    </footer>
  )
}
