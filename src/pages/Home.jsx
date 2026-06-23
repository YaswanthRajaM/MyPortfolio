import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiTypescript, SiFlutter,
  SiMongodb, SiFirebase, SiDocker, SiGraphql, SiPostgresql,
  SiVercel, SiFigma, SiTailwindcss, SiStripe,
  SiVuedotjs, SiJavascript, SiSass, SiGit,
} from 'react-icons/si'

// ─── Data ────────────────────────────────────────────────────────────────────

const row1 = [
  { icon: SiReact, label: 'React', color: '#61DAFB' },
  { icon: SiNextdotjs, label: 'Next.js', color: '#000000' },
  { icon: SiNodedotjs, label: 'Node.js', color: '#339933' },
  { icon: SiTypescript, label: 'TypeScript', color: '#3178C6' },
  { icon: SiFlutter, label: 'Flutter', color: '#02569B' },
  { icon: SiMongodb, label: 'MongoDB', color: '#47A248' },
  { icon: SiVercel, label: 'Vercel', color: '#000000' },
  { icon: SiFigma, label: 'Figma', color: '#F24E1E' },
]

const row2 = [
  { icon: SiJavascript, label: 'JavaScript', color: '#F7DF1E' },
  { icon: SiPostgresql, label: 'PostgreSQL', color: '#4169E1' },
  { icon: SiFirebase, label: 'Firebase', color: '#FFCA28' },
  { icon: SiDocker, label: 'Docker', color: '#2496ED' },
  { icon: SiGraphql, label: 'GraphQL', color: '#E10098' },
  { icon: SiTailwindcss, label: 'Tailwind', color: '#06B6D4' },
  { icon: SiGit, label: 'Git', color: '#F05032' },
  { icon: SiStripe, label: 'Stripe', color: '#635BFF' },
  { icon: SiSass, label: 'Sass', color: '#CC6699' },
]

const doubled1 = [...row1, ...row1]
const doubled2 = [...row2, ...row2]

const differentiators = [
  {
    num: '01',
    title: 'Product Mindset',
    desc: "I don't just write code — I think about your users, your metrics, and your growth trajectory from the very first line.",
  },
  {
    num: '02',
    title: 'Velocity + Quality',
    desc: 'Rapid delivery without shortcuts. Every system is architected to scale, easy to test, and built to last.',
  },
  {
    num: '03',
    title: 'Full Ownership',
    desc: "From architecture to deployment — you get a technical partner who thinks like a co-founder, not a task executor.",
  },
]

const services = [
  {
    num: '01',
    title: 'Web Applications',
    desc: 'High-performance SaaS platforms, dashboards, and consumer products — engineered from idea to production.',
    tags: ['React', 'Next.js', 'Node.js'],
  },
  {
    num: '02',
    title: 'Mobile Products',
    desc: 'Cross-platform iOS & Android apps with native feel, App Store-ready and built for real-world usage.',
    tags: ['React Native', 'Flutter', 'Swift'],
  },
  {
    num: '03',
    title: 'Full-Stack Systems',
    desc: 'End-to-end: APIs, auth, payments, real-time features, cloud infrastructure — all under one roof.',
    tags: ['AWS', 'GraphQL', 'Docker'],
  },
]

const metrics = [
  { value: '50+', label: 'Projects Shipped' },
  { value: '10+', label: 'Years Building' },
  { value: '30+', label: 'Clients Served' },
  { value: '99%', label: 'Satisfaction Rate' },
]

// ─── Hero Visual (right-side dashboard card) ─────────────────────────────────

function HeroVisual() {
  const bars = [40, 65, 45, 80, 55, 95, 70]

  return (
    <div style={{
      position: 'relative',
      height: '480px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    }}>
      {/* Soft purple glow behind the card */}
      <div style={{
        position: 'absolute',
        width: '280px', height: '280px',
        background: 'radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)',
        borderRadius: '50%',
        filter: 'blur(50px)',
        pointerEvents: 'none',
      }} />

      {/* Main dark card */}
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.23, 1, 0.32, 1] }}
        style={{
          width: '268px',
          background: '#1a1512',
          borderRadius: '22px',
          padding: '22px',
          boxShadow: '0 32px 64px rgba(0,0,0,0.18), 0 0 0 1px rgba(255,255,255,0.06)',
          position: 'relative',
          zIndex: 2,
        }}
      >
        {/* Card header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-start',
          marginBottom: '20px',
        }}>
          <div>
            <div style={{ color: '#5a544f', fontSize: '9px', fontWeight: '600', letterSpacing: '1.2px', textTransform: 'uppercase', marginBottom: '4px' }}>
              Projects Delivered
            </div>
            <div style={{ color: '#fff', fontSize: '30px', fontWeight: '800', lineHeight: 1, fontFamily: 'Space Grotesk, sans-serif' }}>
              50+
            </div>
          </div>
          <div style={{
            background: 'rgba(86,61,53,0.15)',
            border: '1px solid rgba(86,61,53,0.3)',
            borderRadius: '8px',
            padding: '4px 10px',
            color: '#fb923c',
            fontSize: '10px',
            fontWeight: '600',
            letterSpacing: '0.3px',
          }}>
            ● Active
          </div>
        </div>

        {/* Bar chart */}
        <div style={{
          display: 'flex',
          gap: '6px',
          alignItems: 'flex-end',
          height: '68px',
          marginBottom: '18px',
        }}>
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: 0.9 + i * 0.07, duration: 0.55, ease: 'easeOut' }}
              style={{
                flex: 1,
                background: i === 5
                  ? 'linear-gradient(180deg, #fb923c 0%, #e11d48 100%)'
                  : 'rgba(255,255,255,0.09)',
                borderRadius: '4px 4px 0 0',
                minHeight: '4px',
              }}
            />
          ))}
        </div>

        {/* Trend line */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '16px',
        }}>
          <div style={{ color: '#5a544f', fontSize: '10px' }}>Project success rate</div>
          <div style={{ color: '#6ee7b7', fontSize: '11px', fontWeight: '600' }}>↑ 18% this year</div>
        </div>

        {/* Divider */}
        <div style={{ height: '1px', background: 'rgba(255,255,255,0.07)', marginBottom: '16px' }} />

        {/* Stack dots */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {['#f97316', '#10b981', '#f59e0b', '#e11d48', '#06b6d4'].map((c, i) => (
            <div key={i} style={{
              width: '7px', height: '7px',
              borderRadius: '50%',
              background: c,
            }} />
          ))}
          <div style={{ color: '#5a544f', fontSize: '10px', marginLeft: '4px' }}>
            React · Node · Flutter · Swift
          </div>
        </div>
      </motion.div>

      {/* Floating chip — top right */}
      <motion.div
        initial={{ opacity: 0, x: 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.1, duration: 0.5, ease: 'easeOut' }}
        style={{ position: 'absolute', top: '38px', right: '-4px', zIndex: 3 }}
      >
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: '#f4efe9',
            border: '1px solid rgba(0,0,0,0.07)',
            borderRadius: '14px',
            padding: '11px 16px',
            boxShadow: '0 8px 28px rgba(0,0,0,0.09)',
          }}
        >
          <div style={{ color: '#9c9389', fontSize: '9px', fontWeight: '600', letterSpacing: '1.2px', textTransform: 'uppercase' }}>
            Experience
          </div>
          <div style={{ color: '#1a1512', fontWeight: '800', fontSize: '17px', fontFamily: 'Space Grotesk, sans-serif' }}>
            10+ Years
          </div>
        </motion.div>
      </motion.div>

      {/* Floating chip — bottom left */}
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.3, duration: 0.5, ease: 'easeOut' }}
        style={{ position: 'absolute', bottom: '38px', left: '-4px', zIndex: 3 }}
      >
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: '#f4efe9',
            border: '1px solid rgba(0,0,0,0.07)',
            borderRadius: '14px',
            padding: '11px 16px',
            boxShadow: '0 8px 28px rgba(0,0,0,0.09)',
          }}
        >
          <div style={{ color: '#9c9389', fontSize: '9px', fontWeight: '600', letterSpacing: '1.2px', textTransform: 'uppercase' }}>
            Happy Clients
          </div>
          <div style={{ color: '#1a1512', fontWeight: '800', fontSize: '17px', fontFamily: 'Space Grotesk, sans-serif' }}>
            30+
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <main style={{ background: '#e7e1db', paddingTop: '70px', overflow: 'hidden' }}>
      <style>{`
        @keyframes marqueeL {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes marqueeR {
          from { transform: translateX(-50%); }
          to { transform: translateX(0); }
        }
        .marquee-row {
          display: flex;
          width: max-content;
          gap: 14px;
        }
        .marquee-row-l { animation: marqueeL 30s linear infinite; }
        .marquee-row-r { animation: marqueeR 30s linear infinite; }
      `}</style>

      {/* ── HERO ────────────────────────────────────────────────────── */}
      <section style={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '2rem 1.5rem 0',
        width: '100%',
        boxSizing: 'border-box',
      }}>
        {/* Dot grid overlay */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(26,21,18,0.055) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          pointerEvents: 'none',
        }} />

        {/* Top row: badge left, location right */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
            position: 'relative',
          }}
        >
          <span style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(16,185,129,0.1)',
            border: '1px solid rgba(16,185,129,0.25)',
            color: '#059669',
            padding: '5px 14px',
            borderRadius: '100px',
            fontSize: '12px',
            fontWeight: '600',
          }}>
            <span style={{
              width: '6px', height: '6px',
              background: '#10b981',
              borderRadius: '50%',
              display: 'inline-block',
              boxShadow: '0 0 0 3px rgba(16,185,129,0.2)',
            }} />
            Available for new projects
          </span>
        </motion.div>

        {/* Giant editorial headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
          style={{ position: 'relative', paddingTop: '1rem' }}
        >
          <h1 style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(4rem, 10vw, 9rem)',
            fontWeight: '900',
            lineHeight: '0.92',
            letterSpacing: '-4px',
            color: '#1a1512',
            margin: 0,
            textTransform: 'uppercase',
          }}>
            FULL-STACK
            <br />
            <span style={{
              color: 'transparent',
              WebkitTextStroke: '2.5px #1a1512',
            }}>
              DEVELOPER
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.55 }}
            style={{
              color: '#78716c',
              fontSize: '14px',
              lineHeight: '1.75',
              margin: '1.2rem 0 0',
              maxWidth: '480px',
            }}
          >
            Yaswanth Raja — 10 years building web & mobile products for startups and enterprises worldwide.
          </motion.p>
        </motion.div>

        {/* Bottom stats + CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          style={{
            display: 'flex',
            borderTop: '1px solid rgba(0,0,0,0.1)',
            marginTop: '2.5rem',
            position: 'relative',
          }}
          className="hero-strip"
        >
          {[
            { val: '50+', label: 'Projects Delivered', accent: false },
            { val: '10+', label: 'Years Experience', accent: true },
            { val: '30+', label: 'Happy Clients', accent: false },
          ].map((item, i) => (
            <div key={item.label} style={{
              flex: 1,
              padding: '1.4rem 0',
              borderRight: '1px solid rgba(0,0,0,0.1)',
              textAlign: 'center',
            }}>
              <div style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 'clamp(1.4rem, 2.5vw, 1.8rem)',
                fontWeight: '800',
                color: item.accent ? '#f97316' : '#1a1512',
                lineHeight: 1,
              }}>{item.val}</div>
              <div style={{ fontSize: '11px', color: '#9c9389', marginTop: '5px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {item.label}
              </div>
            </div>
          ))}
          {/* CTA cell */}
          <div style={{
            flex: 1,
            padding: '1.2rem 1rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '10px',
            flexWrap: 'wrap',
          }}>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '7px',
                  background: '#1a1512', color: '#f4efe9',
                  border: 'none', padding: '11px 20px',
                  borderRadius: '10px', fontSize: '13px',
                  fontWeight: '600', cursor: 'pointer',
                }}
              >
                Start a Project <FiArrowRight size={14} />
              </motion.button>
            </Link>
            <Link to="/projects">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                style={{
                  display: 'inline-flex', alignItems: 'center', gap: '7px',
                  background: 'transparent', color: '#1a1512',
                  border: '1px solid rgba(0,0,0,0.14)', padding: '11px 20px',
                  borderRadius: '10px', fontSize: '13px',
                  fontWeight: '600', cursor: 'pointer',
                }}
              >
                View Work <FiArrowUpRight size={14} />
              </motion.button>
            </Link>
          </div>
        </motion.div>

        <style>{`
          @media (max-width: 768px) {
            .hero-strip { flex-wrap: wrap; }
            .hero-strip > div { min-width: 50%; border-right: none !important; border-bottom: 1px solid rgba(0,0,0,0.1); }
          }
        `}</style>
      </section>

      {/* ── TECH MARQUEE ────────────────────────────────────────────── */}
      <div style={{
        borderTop: '1px solid rgba(0,0,0,0.07)',
        borderBottom: '1px solid rgba(0,0,0,0.07)',
        background: '#ddd7d0',
        padding: '20px 0',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
      }}>
        {/* Row 1 — scrolls left */}
        <div style={{ overflow: 'hidden' }}>
          <div className="marquee-row marquee-row-l">
            {doubled1.map((tech, i) => {
              const Icon = tech.icon
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  background: '#f5f1ed',
                  border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: '12px',
                  padding: '10px 18px',
                  flexShrink: 0,
                  whiteSpace: 'nowrap',
                }}>
                  <Icon size={22} color={tech.color} />
                  <span style={{ fontSize: '13px', fontWeight: '500', color: '#1a1512' }}>
                    {tech.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
        {/* Row 2 — scrolls right */}
        <div style={{ overflow: 'hidden' }}>
          <div className="marquee-row marquee-row-r">
            {doubled2.map((tech, i) => {
              const Icon = tech.icon
              return (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  background: '#f5f1ed',
                  border: '1px solid rgba(0,0,0,0.08)',
                  borderRadius: '12px',
                  padding: '10px 18px',
                  flexShrink: 0,
                  whiteSpace: 'nowrap',
                }}>
                  <Icon size={22} color={tech.color} />
                  <span style={{ fontSize: '13px', fontWeight: '500', color: '#1a1512' }}>
                    {tech.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* ── WHY ME (DIFFERENTIATORS) ─────────────────────────────────── */}
      <section style={{ padding: '4rem 1.5rem', background: '#e7e1db' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '5rem',
            alignItems: 'start',
          }}
            className="why-grid"
          >
            {/* Left sticky label */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div style={{
                display: 'inline-block',
                background: 'rgba(0,0,0,0.06)',
                color: '#78716c',
                padding: '4px 12px',
                borderRadius: '6px',
                fontSize: '11px',
                fontWeight: '600',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                marginBottom: '1.2rem',
              }}>
                Why Me
              </div>
              <h2 style={{
                fontFamily: 'Space Grotesk, sans-serif',
                fontSize: 'clamp(2.2rem, 3.5vw, 3rem)',
                fontWeight: '800',
                color: '#1a1512',
                lineHeight: '1.15',
                letterSpacing: '-1px',
              }}>
                Not just a developer.<br />
                <span style={{ color: '#9c9389', fontWeight: '400' }}>A builder.</span>
              </h2>
            </motion.div>

            {/* Right differentiators */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {differentiators.map((d, i) => (
                <motion.div
                  key={d.num}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.6 }}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '56px 1fr',
                    gap: '1.5rem',
                    padding: '2rem 0',
                    borderBottom: i < differentiators.length - 1
                      ? '1px solid rgba(0,0,0,0.07)'
                      : 'none',
                    alignItems: 'start',
                  }}
                >
                  <div style={{
                    fontFamily: 'Space Grotesk, sans-serif',
                    fontSize: '13px',
                    fontWeight: '700',
                    color: '#ea580c',
                    paddingTop: '4px',
                  }}>
                    {d.num}
                  </div>
                  <div>
                    <h3 style={{
                      fontFamily: 'Space Grotesk, sans-serif',
                      fontSize: '1.3rem',
                      fontWeight: '700',
                      color: '#1a1512',
                      marginBottom: '8px',
                    }}>
                      {d.title}
                    </h3>
                    <p style={{
                      color: '#78716c',
                      fontSize: '1rem',
                      lineHeight: '1.8',
                    }}>
                      {d.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .why-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
          }
        `}</style>
      </section>

      {/* ── SERVICES PREVIEW ────────────────────────────────────────── */}
      <section style={{
        padding: '6rem 1.5rem 8rem',
        background: '#ede7e1',
        borderTop: '1px solid rgba(0,0,0,0.07)',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Section header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '3.5rem',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <h2 style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(2rem, 4vw, 2.8rem)',
              fontWeight: '800',
              color: '#1a1512',
              letterSpacing: '-1.5px',
              lineHeight: 1.1,
            }}>
              What I Build
            </h2>
            <Link to="/services" style={{ textDecoration: 'none' }}>
              <motion.span
                whileHover={{ x: 4 }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: '#563d35',
                  fontSize: '14px',
                  fontWeight: '600',
                  cursor: 'pointer',
                }}
              >
                All Services <FiArrowRight size={14} />
              </motion.span>
            </Link>
          </motion.div>

          {/* Service cards */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '1.5rem',
          }}
            className="services-grid"
          >
            {services.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                style={{
                  background: '#f4efe9',
                  border: '1px solid rgba(0,0,0,0.07)',
                  borderRadius: '18px',
                  padding: '2.2rem',
                  transition: 'all 0.25s ease',
                  cursor: 'default',
                  position: 'relative',
                  overflow: 'hidden',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = 'rgba(86,61,53,0.3)'
                  e.currentTarget.style.boxShadow = '0 12px 40px rgba(86,61,53,0.1)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(0,0,0,0.07)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {/* Large watermark number */}
                <div style={{
                  position: 'absolute',
                  top: '-14px', right: '-8px',
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '88px',
                  fontWeight: '900',
                  color: 'rgba(86,61,53,0.05)',
                  lineHeight: 1,
                  userSelect: 'none',
                }}>
                  {s.num}
                </div>

                <div style={{
                  fontSize: '11px',
                  fontWeight: '700',
                  color: '#563d35',
                  letterSpacing: '1px',
                  marginBottom: '1rem',
                }}>
                  {s.num}
                </div>

                <h3 style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: '1.25rem',
                  fontWeight: '700',
                  color: '#1a1512',
                  marginBottom: '12px',
                  letterSpacing: '-0.3px',
                }}>
                  {s.title}
                </h3>

                <p style={{
                  color: '#78716c',
                  fontSize: '0.9rem',
                  lineHeight: '1.75',
                  marginBottom: '1.8rem',
                }}>
                  {s.desc}
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {s.tags.map(tag => (
                    <span key={tag} style={{
                      background: 'rgba(0,0,0,0.06)',
                      color: '#57534e',
                      padding: '3px 10px',
                      borderRadius: '6px',
                      fontSize: '11px',
                      fontWeight: '500',
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .services-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ── METRICS STRIP (dark inverted) ───────────────────────────── */}
      <section style={{
        background: '#ddd7d0',
        padding: '5.5rem 1.5rem',
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{
              color: '#1a1512',
              fontSize: '11px',
              fontWeight: '600',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              textAlign: 'center',
              marginBottom: '3.5rem',
            }}
          >
            By the Numbers
          </motion.p>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: '2rem',
          }}
            className="metrics-grid"
          >
            {metrics.map((m, i) => (
              <motion.div
                key={m.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  fontFamily: 'Space Grotesk, sans-serif',
                  fontSize: 'clamp(2.6rem, 5vw, 4rem)',
                  fontWeight: '800',
                  color: '#1a1512',
                  letterSpacing: '-2px',
                  lineHeight: 1,
                  marginBottom: '10px',
                }}>
                  {m.value}
                </div>
                <div style={{
                  color: '#3d2b24',
                  fontSize: '13px',
                  fontWeight: '500',
                  letterSpacing: '0.3px',
                }}>
                  {m.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <style>{`
          @media (max-width: 640px) {
            .metrics-grid { grid-template-columns: repeat(2, 1fr) !important; }
          }
        `}</style>
      </section>

      {/* ── FINAL CTA ───────────────────────────────────────────────── */}
      <section style={{
        padding: '9rem 1.5rem',
        background: '#e7e1db',
        borderTop: '1px solid rgba(0,0,0,0.07)',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
      }}>
        {/* Subtle dot bg */}
        <div style={{
          position: 'absolute', inset: 0,
          backgroundImage: 'radial-gradient(circle, rgba(26,21,18,0.055) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          pointerEvents: 'none',
        }} />
        {/* Ambient glow center */}
        <div style={{
          position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '500px', height: '300px',
          background: 'radial-gradient(ellipse, rgba(249,115,22,0.07) 0%, transparent 70%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }} />

        <div style={{ position: 'relative', zIndex: 1 }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div style={{
              display: 'inline-block',
              background: 'rgba(0,0,0,0.06)',
              color: '#78716c',
              padding: '4px 14px',
              borderRadius: '6px',
              fontSize: '11px',
              fontWeight: '600',
              letterSpacing: '1.2px',
              textTransform: 'uppercase',
              marginBottom: '1.8rem',
            }}>
              Let's Build
            </div>

            <h2 style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              fontWeight: '800',
              color: '#1a1512',
              letterSpacing: '-2px',
              lineHeight: 1.1,
              marginBottom: '0.5rem',
            }}>
              Have an idea?
            </h2>
            <h2 style={{
              fontFamily: 'Space Grotesk, sans-serif',
              fontSize: 'clamp(2.2rem, 5vw, 4rem)',
              fontWeight: '800',
              letterSpacing: '-2px',
              lineHeight: 1.1,
              marginBottom: '1.8rem',
              background: 'linear-gradient(135deg, #f97316, #e11d48, #be123c)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}>
              Let's ship it.
            </h2>

            <p style={{
              color: '#78716c',
              fontSize: '1rem',
              maxWidth: '420px',
              margin: '0 auto 2.5rem',
              lineHeight: '1.8',
            }}>
              I'm currently available for select projects. Reach out and let's
              talk about what we can build together.
            </p>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: '0 16px 40px rgba(26,21,18,0.2)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: '#1a1512',
                    color: '#f4efe9',
                    border: 'none',
                    padding: '15px 30px',
                    borderRadius: '12px',
                    fontSize: '15px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    letterSpacing: '0.2px',
                  }}
                >
                  Get in Touch <FiArrowRight size={16} />
                </motion.button>
              </Link>
              <Link to="/projects">
                <motion.button
                  whileHover={{ scale: 1.04, background: 'rgba(0,0,0,0.06)' }}
                  whileTap={{ scale: 0.97 }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'transparent',
                    color: '#57534e',
                    border: '1px solid rgba(0,0,0,0.12)',
                    padding: '15px 30px',
                    borderRadius: '12px',
                    fontSize: '15px',
                    fontWeight: '600',
                    cursor: 'pointer',
                  }}
                >
                  See My Work
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
