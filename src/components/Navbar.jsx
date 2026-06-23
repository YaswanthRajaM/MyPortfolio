import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenu, HiX } from 'react-icons/hi'

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => setMenuOpen(false), [location])

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 1000,
        padding: '0 1.5rem',
        transition: 'all 0.3s ease',
        background: scrolled ? 'rgba(231,225,219,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(0,0,0,0.06)' : 'none',
      }}
    >
      <div style={{
        maxWidth: '1200px', margin: '0 auto',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: '70px',
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <motion.div whileHover={{ scale: 1.05 }} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              width: '36px', height: '36px',
              background: 'linear-gradient(135deg, #563d35, #563d35)',
              borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: '700', color: '#fff', fontSize: '16px',
            }}>Y</div>
            <span style={{ color: '#1c1917', fontWeight: '700', fontSize: '18px', fontFamily: 'Space Grotesk, sans-serif' }}>
              Yaswanth<span style={{ color: '#563d35' }}>.</span>
            </span>
          </motion.div>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }} className="desktop-nav">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              style={{
                textDecoration: 'none',
                color: location.pathname === link.path ? '#563d35' : '#57534e',
                fontSize: '14px', fontWeight: '500',
                letterSpacing: '0.3px', position: 'relative',
                transition: 'color 0.2s ease',
              }}
              onMouseEnter={e => { if (location.pathname !== link.path) e.target.style.color = '#1c1917' }}
              onMouseLeave={e => { if (location.pathname !== link.path) e.target.style.color = '#57534e' }}
            >
              {link.name}
              {location.pathname === link.path && (
                <motion.div
                  layoutId="activeNav"
                  style={{
                    position: 'absolute', bottom: '-4px', left: 0, right: 0,
                    height: '2px',
                    background: 'linear-gradient(90deg, #563d35, #563d35)',
                    borderRadius: '2px',
                  }}
                />
              )}
            </Link>
          ))}
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                background: 'linear-gradient(135deg, #563d35, #563d35)',
                color: '#fff', border: 'none',
                padding: '8px 20px', borderRadius: '8px',
                fontSize: '14px', fontWeight: '600', cursor: 'pointer',
              }}
            >Hire Me</motion.button>
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            background: 'none',
            border: '1px solid rgba(0,0,0,0.1)',
            color: '#1c1917', cursor: 'pointer',
            padding: '6px', borderRadius: '8px', display: 'none',
          }}
          className="mobile-menu-btn"
        >
          {menuOpen ? <HiX size={22} /> : <HiMenu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            style={{
              background: 'rgba(231,225,219,0.98)',
              borderTop: '1px solid rgba(0,0,0,0.06)',
              padding: '1rem 0',
            }}
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                style={{
                  display: 'block', padding: '12px 1.5rem',
                  textDecoration: 'none',
                  color: location.pathname === link.path ? '#563d35' : '#57534e',
                  fontSize: '15px', fontWeight: '500',
                }}
              >{link.name}</Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </motion.nav>
  )
}
