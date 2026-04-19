import { useEffect, useRef, useState } from 'react'

const stats = [
  { value: 2, label: 'Years Experience', suffix: '+' },
  { value: 10, label: 'Projects Completed', suffix: '+' },
  { value: 5, label: 'Microservices Managed', suffix: '+' },
  { value: 3.82, label: 'GPA / 4.00', suffix: '', isDecimal: true },
]

function CountStat({
  value,
  label,
  suffix,
  isDecimal,
}: {
  value: number
  label: string
  suffix: string
  isDecimal?: boolean
}) {
  const numRef = useRef<HTMLSpanElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)
  const started = useRef(false)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const span = numRef.current
          if (!span) return
          const duration = 1800
          const start = performance.now()
          const step = (now: number) => {
            const elapsed = now - start
            const progress = Math.min(elapsed / duration, 1)
            const eased = 1 - Math.pow(1 - progress, 3)
            const current = eased * value
            span.textContent = isDecimal
              ? current.toFixed(2)
              : Math.floor(current).toString()
            if (progress < 1) requestAnimationFrame(step)
            else span.textContent = isDecimal ? value.toFixed(2) : value.toString()
          }
          requestAnimationFrame(step)
        }
      },
      { threshold: 0.5 }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [value, isDecimal])

  return (
    <div ref={wrapRef} style={{ textAlign: 'center' }}>
      <div className="stat-number gradient-text">
        <span ref={numRef}>0</span>
        <span>{suffix}</span>
      </div>
      <p style={{ color: '#94a3b8', fontSize: '0.9rem', marginTop: '0.25rem' }}>{label}</p>
    </div>
  )
}

export default function About() {
  const [showModal, setShowModal] = useState(false)

  return (
    <section id="about" style={{ padding: '6rem 2rem', maxWidth: 1200, margin: '0 auto' }}>
      {/* Photo Modal */}
      {showModal && (
        <div
          style={{
            position: 'fixed',
            top: 0, left: 0,
            width: '100%', height: '100%',
            backgroundColor: 'rgba(0, 0, 0, 0.85)',
            backdropFilter: 'blur(8px)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'zoom-out',
            animation: 'fadeIn 0.3s ease forwards',
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            style={{
              position: 'relative',
              maxWidth: '90vw',
              maxHeight: '85vh',
              animation: 'zoomIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards',
              boxShadow: '0 0 50px rgba(124, 58, 237, 0.3)',
              borderRadius: '1.5rem',
              overflow: 'hidden',
              cursor: 'default',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowModal(false)}
              style={{
                position: 'absolute',
                top: '1rem', right: '1rem',
                width: '2.5rem', height: '2.5rem',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white',
                fontSize: '1.2rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                transition: 'all 0.2s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)')}
              onMouseLeave={(e) => (e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)')}
            >
              ✕
            </button>
           
            <img
              src="/pict.png"
              alt="Rama Full Profile"
              style={{
                display: 'block',
                maxWidth: '100%',
                maxHeight: '85vh',
                objectFit: 'contain',
              }}
            />
          </div>
        </div>
      )}

      <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <p style={{ color: '#7c3aed', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          Who I Am
        </p>
        <h2 className="section-title gradient-text">About Me</h2>
      </div>

      <div
        className="reveal"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '2rem',
          alignItems: 'center',
        }}
      >
        {/* Profile Card */}
        <div className="glass-card glass-card-hover" style={{ padding: '2.5rem', textAlign: 'center' }}>
          {/* Avatar */}
          <div
            onClick={() => setShowModal(true)}
            style={{
              width: 140, height: 140,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
              margin: '-5.5rem auto 1.5rem',
              padding: '4px',
              boxShadow: '0 12px 40px rgba(124, 58, 237, 0.5)',
              position: 'relative',
              zIndex: 10,
              cursor: 'pointer',
              transition: 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.08)')}
            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
          >
            <img
              src="/pict.png"
              alt="Rama Noor Rizki"
              style={{
                width: '100%', height: '100%',
                borderRadius: '50%',
                objectFit: 'cover',
                objectPosition: 'center 38%',
                transform: 'scale(1.2)',
                display: 'block',
              }}
            />
          </div>
          <h3 style={{ fontWeight: 700, fontSize: '1.4rem', marginBottom: '0.25rem' }}>Rama Noor Rizki</h3>
          <p style={{ color: '#a78bfa', fontSize: '0.9rem', fontWeight: 500, marginBottom: '0.5rem' }}>Backend & DevOps Engineer</p>
         
          <p style={{ color: '#94a3b8', lineHeight: 1.8, fontSize: '0.95rem' }}>
            Based in Banjarbaru, Indonesia 🇮🇩 — building scalable backend systems and robust DevOps pipelines with a passion for clean architecture.
          </p>

          {/* Fun chips */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '1.5rem', justifyContent: 'center' }}>
            {[
              '☕ Coffee Lover',
              '🎮 Gamer',
              '📚 Lifelong Learner',
              '🌍 Open Source',
              '🎓 Tech Educator',
            ].map((tag) => (
              <span key={tag} className="tech-tag" style={{ fontSize: '0.8rem' }}>{tag}</span>
            ))}
          </div>
        </div>

        {/* Bio */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.75rem', color: '#e2e8f0' }}>My Story</h3>
            <p style={{ color: '#94a3b8', lineHeight: 1.9, fontSize: '0.95rem' }}>
              Lulusan Ilmu Komputer Universitas Lambung Mangkurat (ULM).
              Seorang IT Infrastructure dan Software di suatu perusahaan dan juga seorang Freelance Developer yang memiliki pengalaman profesional dalam mengelola aplikasi berbasis website sesuai permintaan bisnis klien.
              Fokus pada efisiensi kode dan skalabilitas sistem.
            </p>
          </div>

          <div className="glass-card" style={{ padding: '1.75rem' }}>
            <h3 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.75rem', color: '#e2e8f0' }}>What I Do</h3>
            <ul style={{ color: '#94a3b8', lineHeight: 2, fontSize: '0.95rem', paddingLeft: '1.25rem', margin: 0 }}>
              <li>⚙️ Laravel/PHP Specialist — crafting robust, maintainable APIs</li>
              <li>🐳 Docker & Containerization — microservice-ready infrastructure</li>
              <li>🔗 RESTful API Design — clean, documented, scalable endpoints</li>
              <li>📐 System Analysis — bridging business logic and technology</li>
            </ul>
          </div>

         
        </div>
      </div>

      {/* Stats */}
      <div
        className="reveal glass-card"
        style={{
          marginTop: '3rem',
          padding: '2rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
          gap: '2rem',
        }}
      >
        {stats.map((s) => (
          <CountStat key={s.label} {...s} />
        ))}
      </div>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes zoomIn {
          from { opacity: 0; transform: scale(0.9) translateY(20px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
      `}</style>
    </section>
  )
}
