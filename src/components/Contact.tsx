import { useState } from 'react'
import { useForm } from 'react-hook-form'

interface FormData {
  name: string
  email: string
  message: string
}

export default function Contact() {
  const [loading, setLoading] = useState(false)
  const [showToast, setShowToast] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({ mode: 'onBlur' })

  const onSubmit = async (_data: FormData) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1200))
    setLoading(false)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3500)
    reset()
  }

  const inputStyle = (hasError: boolean): React.CSSProperties => ({
    width: '100%',
    padding: '0.85rem 1rem',
    background: 'rgba(255,255,255,0.04)',
    border: `1.5px solid ${hasError ? '#ec4899' : 'rgba(255,255,255,0.1)'}`,
    borderRadius: '0.6rem',
    color: '#e2e8f0',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box',
  })

  return (
    <section id="contact" style={{ padding: '6rem 2rem', maxWidth: 740, margin: '0 auto' }}>
      <div className="reveal" style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <p style={{ color: '#7c3aed', fontWeight: 600, fontSize: '0.9rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.75rem' }}>
          Let's Talk
        </p>
        <h2 className="section-title gradient-text">Get In Touch</h2>
        <p className="section-subtitle" style={{ marginTop: '1rem' }}>
          Have a project in mind or just want to chat? Drop me a message and I'll get back to you within 12 hours.
        </p>
      </div>

      <div className="reveal glass-card" style={{ padding: '2.5rem' }}>
        {/* Contact info row */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '1rem',
            marginBottom: '2.5rem',
          }}
        >
          {[
            { icon: '📧', label: 'Email', value: 'ramanoorrizki@gmail.com' },
            { icon: '📍', label: 'Location', value: 'Banjarbaru, South Kalimantan 🇮🇩' },
            { icon: '⏰', label: 'Response', value: 'Within 12h' },
          ].map((info) => (
            <div
              key={info.label}
              style={{
                padding: '1rem',
                background: 'rgba(124,58,237,0.06)',
                border: '1px solid rgba(124,58,237,0.15)',
                borderRadius: '0.75rem',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: '1.5rem', marginBottom: '0.4rem' }}>{info.icon}</div>
              <div style={{ color: '#64748b', fontSize: '0.75rem', marginBottom: '0.25rem' }}>{info.label}</div>
              <div style={{ color: '#e2e8f0', fontWeight: 500, fontSize: '0.8rem' }}>{info.value}</div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          {/* Name */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8', marginBottom: '0.5rem' }}>
              Your Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              style={inputStyle(!!errors.name)}
              {...register('name', { required: 'Name is required' })}
              onFocus={(e) => {
                if (!errors.name) {
                  e.currentTarget.style.borderColor = 'rgba(124,58,237,0.6)'
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'
                }
              }}
              onBlur={(e) => {
                if (!errors.name) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.boxShadow = 'none'
                }
              }}
            />
            {errors.name && (
              <p style={{ color: '#ec4899', fontSize: '0.8rem', marginTop: '0.35rem' }}>⚠️ {errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div style={{ marginBottom: '1.25rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8', marginBottom: '0.5rem' }}>
              Email Address
            </label>
            <input
              type="email"
              placeholder="john@example.com"
              style={inputStyle(!!errors.email)}
              {...register('email', {
                required: 'Email is required',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' },
              })}
              onFocus={(e) => {
                if (!errors.email) {
                  e.currentTarget.style.borderColor = 'rgba(124,58,237,0.6)'
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'
                }
              }}
              onBlur={(e) => {
                if (!errors.email) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.boxShadow = 'none'
                }
              }}
            />
            {errors.email && (
              <p style={{ color: '#ec4899', fontSize: '0.8rem', marginTop: '0.35rem' }}>⚠️ {errors.email.message}</p>
            )}
          </div>

          {/* Message */}
          <div style={{ marginBottom: '2rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', fontWeight: 600, color: '#94a3b8', marginBottom: '0.5rem' }}>
              Your Message
            </label>
            <textarea
              placeholder="Tell me about your project or idea..."
              rows={5}
              style={{ ...inputStyle(!!errors.message), resize: 'vertical', minHeight: 140 }}
              {...register('message', {
                required: 'Message is required',
                minLength: { value: 20, message: 'Message must be at least 20 characters' },
              })}
              onFocus={(e) => {
                if (!errors.message) {
                  e.currentTarget.style.borderColor = 'rgba(124,58,237,0.6)'
                  e.currentTarget.style.boxShadow = '0 0 0 3px rgba(124,58,237,0.1)'
                }
              }}
              onBlur={(e) => {
                if (!errors.message) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'
                  e.currentTarget.style.boxShadow = 'none'
                }
              }}
            />
            {errors.message && (
              <p style={{ color: '#ec4899', fontSize: '0.8rem', marginTop: '0.35rem' }}>⚠️ {errors.message.message}</p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn-glow"
            disabled={loading}
            style={{
              width: '100%',
              padding: '1rem',
              fontSize: '1rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              opacity: loading ? 0.8 : 1,
              cursor: loading ? 'not-allowed' : 'pointer',
            }}
          >
            {loading ? (
              <>
                <span style={{ display: 'inline-block', animation: 'spin 0.8s linear infinite' }}>🔄</span>
                Sending...
              </>
            ) : (
              <>🚀 Send Message</>
            )}
          </button>
        </form>
      </div>

      {/* Toast */}
      {showToast && (
        <div className="toast">
          ✅ Message sent! I'll get back to you within 12 hours.
        </div>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  )
}
