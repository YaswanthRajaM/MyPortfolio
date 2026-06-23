import { Link } from 'react-router-dom'
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi'
import { motion } from 'framer-motion'

const socials = [
  { icon: <FiGithub size={18} />, href: 'https://github.com', label: 'GitHub' },
  { icon: <FiLinkedin size={18} />, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: <FiTwitter size={18} />, href: 'https://twitter.com', label: 'Twitter' },
  { icon: <FiMail size={18} />, href: 'mailto:hello@yaswanth.dev', label: 'Email' },
]

export default function Footer() {
  return (
    <footer style={{
      background: '#d9d3cd',
      borderTop: '1px solid rgba(0,0,0,0.08)',
      padding: '3rem 1.5rem 2rem',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'flex-start', flexWrap: 'wrap',
          gap: '2rem', marginBottom: '2.5rem',
        }}>
          {/* Brand */}
          <div>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                <div style={{
                  width: '32px', height: '32px',
                  background: 'linear-gradient(135deg, #563d35, #563d35)',
                  borderRadius: '8px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: '700', color: '#fff', fontSize: '14px',
                }}>Y</div>
                <span style={{ color: '#1c1917', fontWeight: '700', fontSize: '16px', fontFamily: 'Space Grotesk, sans-serif' }}>
                  Yaswanth<span style={{ color: '#563d35' }}>.</span>
                </span>
              </div>
            </Link>
            <p style={{ color: '#78716c', fontSize: '13px', maxWidth: '250px', lineHeight: '1.6' }}>
              Full-stack developer crafting beautiful web & mobile experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ color: '#1c1917', fontSize: '13px', fontWeight: '600', marginBottom: '12px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              Navigation
            </h4>
            {['Home', 'About', 'Projects', 'Services', 'Contact'].map(name => (
              <Link
                key={name}
                to={`/${name === 'Home' ? '' : name.toLowerCase()}`}
                style={{ display: 'block', color: '#78716c', fontSize: '13px', textDecoration: 'none', marginBottom: '8px', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#563d35'}
                onMouseLeave={e => e.target.style.color = '#78716c'}
              >{name}</Link>
            ))}
          </div>

          {/* Socials */}
          <div>
            <h4 style={{ color: '#1c1917', fontSize: '13px', fontWeight: '600', marginBottom: '12px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>
              Connect
            </h4>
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
                    width: '38px', height: '38px',
                    background: 'rgba(0,0,0,0.05)',
                    border: '1px solid rgba(0,0,0,0.08)',
                    borderRadius: '10px', color: '#78716c',
                    transition: 'all 0.2s ease', textDecoration: 'none',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#563d35'; e.currentTarget.style.borderColor = 'rgba(86,61,53,0.4)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = '#78716c'; e.currentTarget.style.borderColor = 'rgba(0,0,0,0.08)' }}
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(0,0,0,0.07)',
          paddingTop: '1.5rem',
          display: 'flex', justifyContent: 'space-between',
          alignItems: 'center', flexWrap: 'wrap', gap: '1rem',
        }}>
          <p style={{ color: '#a8a29e', fontSize: '12px' }}>© 2025 Yaswanth Raja. All rights reserved.</p>
          <p style={{ color: '#a8a29e', fontSize: '12px' }}>
            Built with <span style={{ color: '#563d35' }}>React</span> & passion
          </p>
        </div>
      </div>
    </footer>
  )
}
