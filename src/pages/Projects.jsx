import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiExternalLink, FiGithub } from 'react-icons/fi'

const categories = ['All', 'Web App', 'Mobile App', 'Full Stack']

const projects = [
  {
    title: 'FinTrack Pro',
    desc: 'A personal finance management app with real-time analytics, budget tracking, and AI-powered spending insights.',
    tags: ['React', 'Node.js', 'MongoDB', 'Chart.js'],
    category: 'Web App',
    color: '#563d35',
    icon: '💰',
  },
  {
    title: 'MedConnect',
    desc: 'Healthcare mobile app connecting patients with doctors for virtual consultations, prescriptions, and medical records.',
    tags: ['React Native', 'Firebase', 'WebRTC'],
    category: 'Mobile App',
    color: '#10b981',
    icon: '🏥',
  },
  {
    title: 'ShopNest',
    desc: 'Full-featured e-commerce platform with inventory management, payment integration, and real-time order tracking.',
    tags: ['Next.js', 'Stripe', 'PostgreSQL', 'Redis'],
    category: 'Full Stack',
    color: '#f59e0b',
    icon: '🛍️',
  },
  {
    title: 'TaskFlow',
    desc: 'Project management tool with drag-and-drop kanban boards, team collaboration, and Slack/Jira integrations.',
    tags: ['React', 'Socket.io', 'Node.js'],
    category: 'Web App',
    color: '#563d35',
    icon: '📋',
  },
  {
    title: 'FitPulse',
    desc: 'Fitness tracking mobile app with workout plans, progress tracking, and wearable device integration.',
    tags: ['Flutter', 'Firebase', 'HealthKit'],
    category: 'Mobile App',
    color: '#ec4899',
    icon: '💪',
  },
  {
    title: 'RealEstateHub',
    desc: 'Property listing and management platform with map integration, virtual tours, and mortgage calculator.',
    tags: ['React', 'Next.js', 'Mapbox', 'PostgreSQL'],
    category: 'Full Stack',
    color: '#06b6d4',
    icon: '🏠',
  },
]

export default function Projects() {
  const [active, setActive] = useState('All')
  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <main style={{ paddingTop: '70px', background: '#e7e1db' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 1.5rem' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <span style={{
            display: 'inline-block',
            background: 'rgba(86,61,53,0.1)',
            border: '1px solid rgba(86,61,53,0.25)',
            color: '#563d35',
            padding: '4px 14px', borderRadius: '100px',
            fontSize: '12px', fontWeight: '500',
            marginBottom: '1rem', letterSpacing: '0.5px', textTransform: 'uppercase',
          }}>Portfolio</span>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '800',
            color: '#1c1917', letterSpacing: '-1px',
            marginBottom: '1rem', fontFamily: 'Space Grotesk, sans-serif',
          }}>
            Featured
            <span style={{
              background: 'linear-gradient(135deg, #563d35, #563d35)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}> Projects</span>
          </h1>
          <p style={{ color: '#57534e', fontSize: '16px', maxWidth: '500px', margin: '0 auto' }}>
            A selection of web and mobile applications I've built for clients and personal projects.
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ display: 'flex', gap: '8px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '3rem' }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              style={{
                padding: '8px 20px', borderRadius: '100px',
                border: active === cat ? '1px solid rgba(86,61,53,0.4)' : '1px solid rgba(0,0,0,0.1)',
                background: active === cat ? 'rgba(86,61,53,0.12)' : 'rgba(0,0,0,0.04)',
                color: active === cat ? '#563d35' : '#57534e',
                fontSize: '13px', fontWeight: '500',
                cursor: 'pointer', transition: 'all 0.2s ease',
              }}
            >{cat}</button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <motion.div layout style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '1.5rem',
        }}>
          <AnimatePresence>
            {filtered.map((project, i) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                style={{
                  background: '#f0ebe5',
                  border: '1px solid rgba(0,0,0,0.07)',
                  borderRadius: '18px', overflow: 'hidden',
                  transition: 'all 0.3s ease', cursor: 'default',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = `${project.color}50`
                  e.currentTarget.style.boxShadow = `0 8px 30px ${project.color}18`
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = 'rgba(0,0,0,0.07)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                {/* Card Header */}
                <div style={{
                  height: '130px',
                  background: `linear-gradient(135deg, ${project.color}15, ${project.color}05)`,
                  borderBottom: `1px solid ${project.color}18`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '52px', position: 'relative',
                }}>
                  {project.icon}
                  <span style={{
                    position: 'absolute', top: '12px', right: '12px',
                    background: `${project.color}15`,
                    border: `1px solid ${project.color}35`,
                    color: project.color,
                    padding: '3px 10px', borderRadius: '100px',
                    fontSize: '11px', fontWeight: '600',
                  }}>{project.category}</span>
                </div>

                {/* Card Body */}
                <div style={{ padding: '1.5rem' }}>
                  <h3 style={{
                    color: '#1c1917', fontSize: '18px', fontWeight: '700',
                    marginBottom: '8px', fontFamily: 'Space Grotesk, sans-serif',
                  }}>{project.title}</h3>
                  <p style={{ color: '#78716c', fontSize: '13px', lineHeight: '1.7', marginBottom: '1.2rem' }}>
                    {project.desc}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '1.4rem' }}>
                    {project.tags.map(tag => (
                      <span key={tag} style={{
                        background: 'rgba(0,0,0,0.05)',
                        border: '1px solid rgba(0,0,0,0.08)',
                        color: '#57534e', padding: '3px 10px',
                        borderRadius: '6px', fontSize: '11px', fontWeight: '500',
                      }}>{tag}</span>
                    ))}
                  </div>

                  <div style={{ display: 'flex', gap: '10px' }}>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      style={{
                        flex: 1,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                        background: `${project.color}12`,
                        border: `1px solid ${project.color}30`,
                        color: project.color,
                        padding: '8px', borderRadius: '9px',
                        fontSize: '13px', fontWeight: '500', cursor: 'pointer',
                      }}
                    ><FiExternalLink size={14} /> Live Demo</motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px',
                        background: 'rgba(0,0,0,0.05)',
                        border: '1px solid rgba(0,0,0,0.08)',
                        color: '#57534e',
                        padding: '8px 14px', borderRadius: '9px',
                        fontSize: '13px', fontWeight: '500', cursor: 'pointer',
                      }}
                    ><FiGithub size={14} /></motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </main>
  )
}
