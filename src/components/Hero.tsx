import { useEffect, useRef, useState } from 'react'

const WORDS = ['Backend Engineer', 'DevOps Specialist', 'Fullstack Developer', 'Tech Enthusiats', 'IT Infrastructure and Software']

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [blobPos, setBlobPos] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLElement>(null)

  // Typing effect
  useEffect(() => {
    const word = WORDS[wordIndex]
    let timeout: ReturnType<typeof setTimeout>

    if (!isDeleting && displayText === word) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false)
      setWordIndex((i) => (i + 1) % WORDS.length)
    } else {
      const speed = isDeleting ? 60 : 100
      timeout = setTimeout(() => {
        setDisplayText((t) =>
          isDeleting ? t.slice(0, -1) : word.slice(0, t.length + 1)
        )
      }, speed)
    }
    return () => clearTimeout(timeout)
  }, [displayText, isDeleting, wordIndex])

  // Blob on mouse move
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const el = containerRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 40
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 40
      setBlobPos({ x, y })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <section
      id="hero"
      ref={containerRef}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '6rem 2rem 4rem',
      }}
    >
      {/* Floating gradient blobs */}
      <div
        className="blob"
        style={{
          width: 600, height: 600,
          background: 'radial-gradient(circle, #7c3aed, transparent 70%)',
          top: '-10%', left: '-15%',
          transform: `translate(${blobPos.x * 0.6}px, ${blobPos.y * 0.4}px)`,
          transition: 'transform 0.3s ease',
        }}
      />
      <div
        className="blob"
        style={{
          width: 500, height: 500,
          background: 'radial-gradient(circle, #06b6d4, transparent 70%)',
          bottom: '-5%', right: '-10%',
          animationDelay: '-3s',
          transform: `translate(${-blobPos.x * 0.4}px, ${-blobPos.y * 0.3}px)`,
          transition: 'transform 0.3s ease',
        }}
      />
      <div
        className="blob"
        style={{
          width: 300, height: 300,
          background: 'radial-gradient(circle, #ec4899, transparent 70%)',
          top: '40%', right: '20%',
          animationDelay: '-6s',
          transform: `translate(${blobPos.x * 0.3}px, ${-blobPos.y * 0.5}px)`,
          transition: 'transform 0.3s ease',
        }}
      />

      {/* Content */}
      <div style={{ textAlign: 'center', position: 'relative', zIndex: 1, maxWidth: 800 }}>
        {/* Badge */}
        <div
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
            padding: '0.45rem 1.25rem',
            background: 'rgba(124, 58, 237, 0.12)',
            border: '1px solid rgba(124, 58, 237, 0.35)',
            borderRadius: '999px',
            fontSize: '0.85rem', fontWeight: 500,
            color: '#a78bfa',
            marginBottom: '1.5rem',
            animation: 'fadeUp 0.5s ease forwards',
          }}
        >
          <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#4ade80', display: 'inline-block', boxShadow: '0 0 6px #4ade80' }} />
          Available for hire
        </div>

        <h1
          style={{
            fontSize: 'clamp(2.8rem, 8vw, 5.5rem)',
            fontWeight: 900,
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '1rem',
            animation: 'fadeUp 0.6s ease 0.1s forwards',
            opacity: 0,
          }}
        >
          Hi, I'm{' '}
          <span className="gradient-text">Rama Noor Rizki</span>
        </h1>

        <h2
          style={{
            fontSize: 'clamp(1.2rem, 3.5vw, 2rem)',
            fontWeight: 600,
            color: '#94a3b8',
            marginBottom: '1.5rem',
            minHeight: '2.5rem',
            animation: 'fadeUp 0.6s ease 0.2s forwards',
            opacity: 0,
          }}
        >
          <span className="gradient-text-purple typing-cursor">{displayText}</span>
        </h2>

        <p
          style={{
            color: '#64748b',
            fontSize: '1.1rem',
            lineHeight: 1.8,
            maxWidth: 600,
            margin: '0 auto 2.5rem',
            animation: 'fadeUp 0.6s ease 0.3s forwards',
            opacity: 0,
          }}
        >
          Crafting robust backend architectures and seamless DevOps pipelines.
          Bridging the gap between complex business logic and scalable technology.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: 'flex', gap: '1rem',
            justifyContent: 'center', flexWrap: 'wrap',
            marginBottom: '3rem',
            animation: 'fadeUp 0.6s ease 0.4s forwards',
            opacity: 0,
          }}
        >
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow"
            style={{ padding: '0.9rem 2rem', fontSize: '1rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <span>📄</span> Download Resume
          </a>
          <a
            href="#contact"
            className="btn-outline-glow"
            style={{ padding: '0.9rem 2rem', fontSize: '1rem', textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <span>✉️</span> Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div
          style={{
            display: 'flex', gap: '1.25rem',
            justifyContent: 'center',
            animation: 'fadeUp 0.6s ease 0.5s forwards',
            opacity: 0,
          }}
        >
          {[
            { icon: '🐙', label: 'GitHub', href: 'https://github.com/ramaaanr' },
            { icon: '💼', label: 'LinkedIn', href: 'https://linkedin.com/in/rama-noor-rizki/' },
            { icon: '📧', label: 'Email', href: 'mailto:ramanoorrizki@gmail.com' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bounce-hover"
              style={{
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.3rem',
                textDecoration: 'none', color: '#94a3b8',
                fontSize: '0.8rem', fontWeight: 500,
                padding: '0.6rem 1rem',
                border: '1px solid rgba(255,255,255,0.08)',
                borderRadius: '0.6rem',
                background: 'rgba(255,255,255,0.04)',
                transition: 'all 0.25s ease',
              }}
            >
              <span style={{ fontSize: '1.4rem' }}>{s.icon}</span>
              {s.label}
            </a>
          ))}
        </div>

        {/* Scroll indicator */}
        <div
          style={{
            marginTop: '4rem',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem',
            color: '#475569', fontSize: '0.8rem',
            animation: 'fadeIn 1s ease 1s forwards',
            opacity: 0,
          }}
        >
          <span>Scroll to explore</span>
          <div
            style={{
              width: 24, height: 40,
              border: '2px solid rgba(124,58,237,0.4)',
              borderRadius: 12,
              display: 'flex', justifyContent: 'center', paddingTop: 6,
            }}
          >
            <div
              style={{
                width: 4, height: 8,
                background: '#7c3aed',
                borderRadius: 2,
                animation: 'scrollDot 1.5s ease infinite',
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scrollDot {
          0%   { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(16px); opacity: 0; }
        }
      `}</style>
    </section>
  )
}
