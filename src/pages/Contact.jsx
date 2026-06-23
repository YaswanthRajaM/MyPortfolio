import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiMapPin, FiClock, FiSend, FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi'

const contactInfo = [
  { icon: <FiMail size={20} />, label: 'Email', value: 'hello@yaswanth.dev', color: '#563d35' },
  { icon: <FiMapPin size={20} />, label: 'Location', value: 'India (Remote Worldwide)', color: '#10b981' },
  { icon: <FiClock size={20} />, label: 'Response Time', value: 'Within 24 hours', color: '#f59e0b' },
]

const socials = [
  { icon: <FiGithub size={20} />, href: 'https://github.com', label: 'GitHub' },
  { icon: <FiLinkedin size={20} />, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: <FiTwitter size={20} />, href: 'https://twitter.com', label: 'Twitter' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [sending, setSending] = useState(false)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async e => {
    e.preventDefault()
    setSending(true)
    await new Promise(r => setTimeout(r, 1500))
    setSending(false)
    setSubmitted(true)
  }

  const inputStyle = {
    width: '100%',
    background: '#e7e1db',
    border: '1px solid rgba(0,0,0,0.1)',
    borderRadius: '10px',
    padding: '12px 16px',
    color: '#1c1917',
    fontSize: '14px',
    outline: 'none',
    transition: 'border-color 0.2s',
    fontFamily: 'Inter, sans-serif',
  }

  const labelStyle = {
    display: 'block',
    color: '#57534e',
    fontSize: '13px',
    fontWeight: '500',
    marginBottom: '6px',
  }

  return (
    <main style={{ paddingTop: '70px', background: '#e7e1db' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 1.5rem' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span style={{
            display: 'inline-block',
            background: 'rgba(86,61,53,0.1)',
            border: '1px solid rgba(86,61,53,0.25)',
            color: '#563d35',
            padding: '4px 14px', borderRadius: '100px',
            fontSize: '12px', fontWeight: '500',
            marginBottom: '1rem', letterSpacing: '0.5px', textTransform: 'uppercase',
          }}>Let's Connect</span>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '800',
            color: '#1c1917', letterSpacing: '-1px',
            marginBottom: '1rem', fontFamily: 'Space Grotesk, sans-serif',
          }}>
            Start a
            <span style={{
              background: 'linear-gradient(135deg, #563d35, #563d35)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}> Conversation</span>
          </h1>
          <p style={{ color: '#57534e', fontSize: '16px', maxWidth: '480px', margin: '0 auto' }}>
            Have a project in mind? I'd love to hear about it. Drop me a message and let's make it happen.
          </p>
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem', alignItems: 'start',
        }}>
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 style={{
              color: '#1c1917', fontSize: '20px', fontWeight: '700',
              marginBottom: '1.5rem', fontFamily: 'Space Grotesk, sans-serif',
            }}>Get in Touch</h2>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2.5rem' }}>
              {contactInfo.map(info => (
                <div key={info.label} style={{
                  display: 'flex', alignItems: 'center', gap: '14px',
                  background: '#f0ebe5',
                  border: '1px solid rgba(0,0,0,0.07)',
                  borderRadius: '12px', padding: '14px 16px',
                }}>
                  <div style={{
                    width: '42px', height: '42px',
                    background: `${info.color}12`,
                    border: `1px solid ${info.color}28`,
                    borderRadius: '10px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: info.color, flexShrink: 0,
                  }}>{info.icon}</div>
                  <div>
                    <div style={{ color: '#a8a29e', fontSize: '11px', marginBottom: '2px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      {info.label}
                    </div>
                    <div style={{ color: '#1c1917', fontSize: '14px', fontWeight: '500' }}>{info.value}</div>
                  </div>
                </div>
              ))}
            </div>

            <h3 style={{ color: '#78716c', fontSize: '13px', fontWeight: '500', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              Follow Me
            </h3>
            <div style={{ display: 'flex', gap: '10px' }}>
              {socials.map(s => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.1 }}
                  aria-label={s.label}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    width: '44px', height: '44px',
                    background: 'rgba(0,0,0,0.05)',
                    border: '1px solid rgba(0,0,0,0.08)',
                    borderRadius: '11px', color: '#78716c',
                    textDecoration: 'none', transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#563d35'; e.currentTarget.style.borderColor = 'rgba(86,61,53,0.4)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#78716c'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)' }}
                >{s.icon}</motion.a>
              ))}
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            style={{
              background: '#f0ebe5',
              border: '1px solid rgba(0,0,0,0.07)',
              borderRadius: '20px', padding: '2rem',
            }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ textAlign: 'center', padding: '2rem 0' }}
              >
                <div style={{ fontSize: '60px', marginBottom: '1rem' }}>🎉</div>
                <h3 style={{ color: '#1c1917', fontSize: '20px', fontWeight: '700', marginBottom: '8px', fontFamily: 'Space Grotesk, sans-serif' }}>
                  Message Sent!
                </h3>
                <p style={{ color: '#57534e', fontSize: '14px' }}>
                  Thanks for reaching out. I'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }) }}
                  style={{
                    marginTop: '1.5rem',
                    background: 'rgba(86,61,53,0.1)',
                    border: '1px solid rgba(86,61,53,0.25)',
                    color: '#563d35', padding: '10px 20px',
                    borderRadius: '10px', cursor: 'pointer', fontSize: '14px',
                  }}
                >Send Another</button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit}>
                <h2 style={{
                  color: '#1c1917', fontSize: '18px', fontWeight: '700',
                  marginBottom: '1.8rem', fontFamily: 'Space Grotesk, sans-serif',
                }}>Send a Message</h2>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                  <div>
                    <label style={labelStyle}>Name *</label>
                    <input
                      name="name" value={form.name} onChange={handleChange} required
                      placeholder="Your name" style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(86,61,53,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
                    />
                  </div>
                  <div>
                    <label style={labelStyle}>Email *</label>
                    <input
                      name="email" type="email" value={form.email} onChange={handleChange} required
                      placeholder="your@email.com" style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(86,61,53,0.5)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                  <label style={labelStyle}>Subject</label>
                  <input
                    name="subject" value={form.subject} onChange={handleChange}
                    placeholder="Project inquiry, collaboration..." style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(86,61,53,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
                  />
                </div>

                <div style={{ marginBottom: '1.5rem' }}>
                  <label style={labelStyle}>Message *</label>
                  <textarea
                    name="message" value={form.message} onChange={handleChange} required
                    placeholder="Tell me about your project..."
                    rows={5}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
                    onFocus={e => e.target.style.borderColor = 'rgba(86,61,53,0.5)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(0,0,0,0.1)'}
                  />
                </div>

                <motion.button
                  type="submit" disabled={sending}
                  whileHover={{ scale: 1.02, boxShadow: '0 8px 25px rgba(86,61,53,0.3)' }}
                  whileTap={{ scale: 0.98 }}
                  style={{
                    width: '100%',
                    background: sending ? 'rgba(86,61,53,0.5)' : 'linear-gradient(135deg, #563d35, #563d35)',
                    color: '#fff', border: 'none',
                    padding: '13px', borderRadius: '11px',
                    fontSize: '15px', fontWeight: '600',
                    cursor: sending ? 'not-allowed' : 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  }}
                >
                  {sending ? <>Sending...</> : <><FiSend size={16} /> Send Message</>}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </main>
  )
}
