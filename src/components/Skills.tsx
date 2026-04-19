const skillGroups = [
  {
    category: 'Backend',
    icon: '⚙️',
    color: '#7c3aed',
    skills: [
      { name: 'Laravel', icon: '🔴' },
      { name: 'PHP 8.x', icon: '🐘' },
      { name: 'CodeIgniter', icon: '🔥' },
      { name: 'Node.js', icon: '🟢' },
      { name: 'Express.js', icon: '🚂' },
    ],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    color: '#06b6d4',
    skills: [
      { name: 'React', icon: '⚛️' },
      { name: 'Next.js', icon: '▲' },
      { name: 'TypeScript', icon: '🔷' },
      { name: 'Tailwind CSS', icon: '🌊' },
      { name: 'JavaScript', icon: '🟡' },
    ],
  },
  {
    category: 'DevOps & Infrastructure',
    icon: '🛠️',
    color: '#ec4899',
    skills: [
      { name: 'Docker', icon: '🐳' },
      { name: 'Docker Swarm', icon: '🐝' },
      { name: 'CI/CD', icon: '⚡' },
      { name: 'Linux Server', icon: '🐧' },
      { name: 'Caddy / FrankenPHP', icon: '🦅' },
    ],
  },
  {
    category: 'Database & Tools',
    icon: '🗄️',
    color: '#f59e0b',
    skills: [
      { name: 'MySQL', icon: '🐬' },
      { name: 'PostgreSQL', icon: '🐘' },
      { name: 'Firebase', icon: '🔥' },
      { name: 'Git', icon: '🌱' },
      { name: 'Postman', icon: '📮' },
    ],
  },
]

function SkillPill({ skill, color }: { skill: { name: string; icon: string }; color: string }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.45rem',
        padding: '0.35rem 0.75rem',
        borderRadius: '999px',
        background: `${color}12`,
        border: `1px solid ${color}30`,
        fontSize: '0.8rem',
        fontWeight: 600,
        color: '#cbd5e1',
        cursor: 'default',
        transition: 'all 0.2s ease',
        whiteSpace: 'nowrap',
      }}
      onMouseEnter={(e) => {
        const el = e.currentTarget
        el.style.background = `${color}28`
        el.style.borderColor = `${color}70`
        el.style.color = '#f1f5f9'
        el.style.transform = 'translateY(-2px)'
        el.style.boxShadow = `0 4px 12px ${color}30`
      }}
      onMouseLeave={(e) => {
        const el = e.currentTarget
        el.style.background = `${color}12`
        el.style.borderColor = `${color}30`
        el.style.color = '#cbd5e1'
        el.style.transform = 'translateY(0)'
        el.style.boxShadow = 'none'
      }}
    >
      <span style={{ fontSize: '0.9rem' }}>{skill.icon}</span>
      {skill.name}
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '5rem 2rem', maxWidth: 1100, margin: '0 auto' }}>
      {/* Header */}
      <div className="reveal" style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <p style={{ color: '#7c3aed', fontWeight: 600, fontSize: '0.85rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.6rem' }}>
          What I Work With
        </p>
        <h2 className="section-title gradient-text">Skills &amp; Tech Stack</h2>
        <p className="section-subtitle" style={{ marginTop: '0.75rem', fontSize: '1rem' }}>
          A curated set of tools I use to build modern, scalable, and production-ready systems.
        </p>
      </div>

      {/* 4-column grid */}
      <div
        className="reveal"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1rem',
        }}
      >
        {skillGroups.map((group, gi) => (
          <div
            key={group.category}
            className="glass-card"
            style={{
              padding: '1.25rem 1.5rem',
              borderTop: `2px solid ${group.color}`,
              transitionDelay: `${gi * 0.08}s`,
              transition: 'border-color 0.3s, box-shadow 0.3s',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.boxShadow = `0 0 24px ${group.color}25`
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.boxShadow = 'none'
            }}
          >
            {/* Category header */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
              <span
                style={{
                  width: 34, height: 34,
                  borderRadius: '0.5rem',
                  background: `${group.color}18`,
                  border: `1px solid ${group.color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1rem', flexShrink: 0,
                }}
              >
                {group.icon}
              </span>
              <div>
                <h3 style={{ fontWeight: 700, fontSize: '0.95rem', margin: 0, color: '#e2e8f0' }}>
                  {group.category}
                </h3>
                <p style={{ color: '#475569', fontSize: '0.72rem', margin: 0 }}>
                  {group.skills.length} technologies
                </p>
              </div>
            </div>

            {/* Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
              {group.skills.map((skill) => (
                <SkillPill key={skill.name} skill={skill} color={group.color} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
