import { useRef, useEffect } from 'react'

const projects = [
  {
    title: 'Backend Hospital Services',
    description:
      'Mengelola 5+ service inti untuk operasional Ciputra Mitra Hospital. Arsitektur microservice berbasis Docker dengan orkestrasi Docker Swarm dan zero-downtime deployment.',
    emoji: '🏥',
    color: '#7c3aed',
    tags: ['Laravel', 'Docker', 'Microservices', 'Docker Swarm', 'Linux'],
    demo: 'https://ciputramitrahospital.id/',
    repo: null,
    badge: null,
  },
  {
    title: 'TOKPOS — Kasir FIFO',
    description:
      'Implementasi algoritma FIFO untuk manajemen stok yang presisi pada bisnis ritel. Dilengkapi laporan keuangan real-time, manajemen hutang, dan export Excel.',
    emoji: '🛒',
    color: '#06b6d4',
    tags: ['Laravel', 'Tailwind CSS', 'MySQL', 'Livewire', 'FIFO'],
    demo: null,
    repo: 'https://github.com/ramaaanr/pos-kasir',
    badge: null,
  },
  {
    title: 'Teman POLPP',
    description:
      'Digitalisasi sistem kepegawaian SATPOL-PP Kota Banjarbaru. Manajemen absensi, surat tugas, dan laporan kinerja pegawai — live project yang aktif digunakan.',
    emoji: '🏛️',
    color: '#ec4899',
    tags: ['Laravel', 'Bootstrap', 'MySQL', 'jQuery'],
    demo: 'https://temanpolpp.banjarbarukota.go.id/',
    repo: null,
    badge: 'Public Service',
  },
  {
    title: 'INTANG — Pelayanan Tera',
    description:
      'Sistem pelayanan publik untuk Dinas Perdagangan Kota Banjarbaru. Digitalisasi proses tera ulang alat ukur, timbangan, dan perlengkapan dagang.',
    emoji: '📡',
    color: '#f59e0b',
    tags: ['Laravel', 'MySQL', 'Bootstrap', 'REST API'],
    demo: 'https://intang.banjarbarukota.go.id/',
    repo: null,
    badge: 'Public Service',
  },
]

function TiltCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = cardRef.current
    if (!el) return
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      el.style.transform = `perspective(1000px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.03)`
    }
    const handleLeave = () => {
      el.style.transition = 'transform 0.5s ease'
      el.style.transform = 'perspective(1000px) rotateY(0) rotateX(0) scale(1)'
    }
    const handleEnter = () => {
      el.style.transition = 'transform 0.1s ease'
    }
    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    el.addEventListener('mouseenter', handleEnter)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
      el.removeEventListener('mouseenter', handleEnter)
    }
  }, [])

  return (
    <div
      ref={cardRef}
      className="project-card"
      style={{ transitionDelay: `${index * 0.08}s`, position: 'relative' }}
    >
      {/* Public Service Badge */}
      {project.badge && (
        <div
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            zIndex: 2,
            padding: '0.3rem 0.8rem',
            background: 'linear-gradient(135deg, rgba(124,58,237,0.85), rgba(6,182,212,0.85))',
            backdropFilter: 'blur(8px)',
            borderRadius: '999px',
            fontSize: '0.7rem',
            fontWeight: 700,
            color: '#fff',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            boxShadow: '0 2px 12px rgba(124,58,237,0.4)',
            border: '1px solid rgba(255,255,255,0.2)',
          }}
        >
          🏛️ {project.badge}
        </div>
      )}

      {/* Thumbnail */}
      <div
        style={{
          height: 160,
          background: `linear-gradient(135deg, ${project.color}22 0%, ${project.color}08 100%)`,
          borderBottom: `1px solid ${project.color}22`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '4rem',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative circles */}
        <div
          style={{
            position: 'absolute',
            width: 200, height: 200,
            borderRadius: '50%',
            background: `${project.color}10`,
            top: -60, right: -60,
          }}
        />
        <div
          style={{
            position: 'absolute',
            width: 120, height: 120,
            borderRadius: '50%',
            background: `${project.color}08`,
            bottom: -40, left: -20,
          }}
        />
        <span style={{ position: 'relative', zIndex: 1 }}>{project.emoji}</span>
      </div>

      {/* Content */}
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.75rem', color: '#e2e8f0', margin: '0 0 0.75rem' }}>
          {project.title}
        </h3>
        <p style={{ color: '#64748b', fontSize: '0.875rem', lineHeight: 1.7, margin: '0 0 1.25rem' }}>
          {project.description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.5rem' }}>
          {project.tags.map((tag) => (
            <span key={tag} className="tech-tag">{tag}</span>
          ))}
        </div>

        {/* Links */}
        <div style={{ display: 'flex', gap: '1rem' }}>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow"
              style={{ flex: 1, padding: '0.6rem', fontSize: '0.85rem', textAlign: 'center', textDecoration: 'none', borderRadius: '0.6rem' }}
            >
              🚀 Live Demo
            </a>
          )}
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-glow"
              style={{ flex: 1, padding: '0.6rem', fontSize: '0.85rem', textAlign: 'center', textDecoration: 'none', borderRadius: '0.6rem' }}
            >
              🐙 GitHub
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" style={{ padding: '6rem 2rem', maxWidth: 1200, margin: '0 auto' }}>
      <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <p style={{ color: '#7c3aed', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          What I've Built
        </p>
        <h2 className="section-title gradient-text">Projects Showcase</h2>
        <p className="section-subtitle" style={{ marginTop: '1rem' }}>
          Real-world applications built for hospitals, government agencies, and businesses. Each project solves a genuine operational problem.
        </p>
      </div>

      <div
        className="reveal"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '1.75rem',
        }}
      >
        {projects.map((project, i) => (
          <TiltCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  )
}
