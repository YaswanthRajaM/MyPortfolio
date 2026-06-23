import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiGlobe, FiSmartphone, FiCode, FiDatabase, FiCloud, FiLayout, FiArrowRight, FiCheck } from 'react-icons/fi'

const services = [
  {
    icon: <FiGlobe size={24} />,
    title: 'Web Application Development',
    desc: 'Custom web applications built with React, Next.js, and modern technologies. From MVPs to enterprise-grade systems.',
    features: ['Single Page Applications', 'Progressive Web Apps', 'Real-time features', 'SEO Optimized'],
    color: '#563d35',
  },
  {
    icon: <FiSmartphone size={24} />,
    title: 'Mobile App Development',
    desc: 'Cross-platform iOS & Android apps using React Native and Flutter that deliver native-like performance.',
    features: ['iOS & Android', 'App Store Deployment', 'Push Notifications', 'Offline Support'],
    color: '#10b981',
  },
  {
    icon: <FiCode size={24} />,
    title: 'Frontend Development',
    desc: 'Pixel-perfect, responsive UI implementations that turn designs into fast, accessible web experiences.',
    features: ['Responsive Design', 'Animations', 'Accessibility', 'Performance Optimization'],
    color: '#563d35',
  },
  {
    icon: <FiDatabase size={24} />,
    title: 'Backend & API Development',
    desc: 'Scalable REST & GraphQL APIs, database design, and server-side logic built with Node.js, Express, and more.',
    features: ['REST & GraphQL APIs', 'Database Design', 'Authentication', 'Third-party Integrations'],
    color: '#f59e0b',
  },
  {
    icon: <FiCloud size={24} />,
    title: 'Cloud & DevOps',
    desc: 'CI/CD pipelines, cloud deployment on AWS/GCP, and infrastructure setup for reliable, scalable applications.',
    features: ['AWS / Firebase', 'CI/CD Pipelines', 'Docker & Containers', 'Performance Monitoring'],
    color: '#06b6d4',
  },
  {
    icon: <FiLayout size={24} />,
    title: 'UI/UX Consulting',
    desc: 'Design system creation, wireframing, and prototyping to help your product look great and feel intuitive.',
    features: ['Design Systems', 'Wireframing', 'Prototyping', 'User Research'],
    color: '#ec4899',
  },
]

const process = [
  { step: '01', title: 'Discovery', desc: 'We discuss your goals, requirements, and define the project scope.' },
  { step: '02', title: 'Planning', desc: 'Detailed roadmap, tech stack selection, and milestone planning.' },
  { step: '03', title: 'Build', desc: 'Iterative development with regular demos and feedback loops.' },
  { step: '04', title: 'Launch', desc: 'Deployment, testing, and post-launch support to ensure success.' },
]

export default function Services() {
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
          }}>What I Offer</span>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '800',
            color: '#1c1917', letterSpacing: '-1px',
            marginBottom: '1rem', fontFamily: 'Space Grotesk, sans-serif',
          }}>
            Services &
            <span style={{
              background: 'linear-gradient(135deg, #563d35, #563d35)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}> Expertise</span>
          </h1>
          <p style={{ color: '#57534e', fontSize: '16px', maxWidth: '520px', margin: '0 auto', lineHeight: '1.8' }}>
            From concept to deployment, I provide end-to-end development services tailored to your needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '1.5rem', marginBottom: '6rem',
        }}>
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              style={{
                background: '#f0ebe5',
                border: '1px solid rgba(0,0,0,0.07)',
                borderRadius: '18px', padding: '2rem',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${service.color}40`
                e.currentTarget.style.boxShadow = `0 8px 30px ${service.color}12`
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(0,0,0,0.07)'
                e.currentTarget.style.boxShadow = 'none'
              }}
            >
              <div style={{
                width: '52px', height: '52px',
                background: `${service.color}12`,
                border: `1px solid ${service.color}28`,
                borderRadius: '14px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: service.color, marginBottom: '1.2rem',
              }}>{service.icon}</div>

              <h3 style={{
                color: '#1c1917', fontSize: '17px', fontWeight: '700',
                marginBottom: '10px', fontFamily: 'Space Grotesk, sans-serif',
              }}>{service.title}</h3>
              <p style={{ color: '#78716c', fontSize: '13px', lineHeight: '1.7', marginBottom: '1.4rem' }}>
                {service.desc}
              </p>

              <ul style={{ listStyle: 'none', padding: 0 }}>
                {service.features.map(f => (
                  <li key={f} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    color: '#57534e', fontSize: '13px', marginBottom: '6px',
                  }}>
                    <FiCheck size={14} style={{ color: service.color, flexShrink: 0 }} />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '5rem' }}
        >
          <h2 style={{
            fontSize: 'clamp(1.6rem, 3vw, 2rem)', fontWeight: '700',
            color: '#1c1917', textAlign: 'center',
            marginBottom: '3rem', fontFamily: 'Space Grotesk, sans-serif',
          }}>My Process</h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem',
          }}>
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.12 }}
                viewport={{ once: true }}
                style={{
                  background: '#f0ebe5',
                  border: '1px solid rgba(0,0,0,0.07)',
                  borderRadius: '16px', padding: '1.8rem',
                  position: 'relative', overflow: 'hidden',
                }}
              >
                <div style={{
                  position: 'absolute', top: '-10px', right: '-10px',
                  fontSize: '80px', fontWeight: '900',
                  color: 'rgba(86,61,53,0.06)',
                  fontFamily: 'Space Grotesk, sans-serif', lineHeight: 1,
                }}>{p.step}</div>
                <div style={{ fontSize: '13px', fontWeight: '700', color: '#563d35', marginBottom: '8px', letterSpacing: '1px' }}>
                  {p.step}
                </div>
                <h3 style={{ color: '#1c1917', fontSize: '16px', fontWeight: '600', marginBottom: '8px', fontFamily: 'Space Grotesk, sans-serif' }}>
                  {p.title}
                </h3>
                <p style={{ color: '#78716c', fontSize: '13px', lineHeight: '1.7' }}>{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          style={{
            background: 'linear-gradient(135deg, rgba(86,61,53,0.08), rgba(86,61,53,0.06))',
            border: '1px solid rgba(86,61,53,0.18)',
            borderRadius: '20px', padding: '3rem 2rem', textAlign: 'center',
          }}
        >
          <h2 style={{
            fontSize: 'clamp(1.4rem, 3vw, 1.8rem)', fontWeight: '700',
            color: '#1c1917', marginBottom: '1rem', fontFamily: 'Space Grotesk, sans-serif',
          }}>Have a Project in Mind?</h2>
          <p style={{ color: '#57534e', marginBottom: '2rem', maxWidth: '450px', margin: '0 auto 2rem', lineHeight: '1.7' }}>
            Let's discuss your requirements and see how I can help bring your vision to life.
          </p>
          <Link to="/contact">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 8px 30px rgba(86,61,53,0.3)' }}
              whileTap={{ scale: 0.97 }}
              style={{
                background: 'linear-gradient(135deg, #563d35, #563d35)',
                color: '#fff', border: 'none',
                padding: '13px 28px', borderRadius: '11px',
                fontSize: '15px', fontWeight: '600', cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
              }}
            >Get in Touch <FiArrowRight /></motion.button>
          </Link>
        </motion.div>
      </div>
    </main>
  )
}
