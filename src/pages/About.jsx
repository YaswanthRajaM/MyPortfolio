import { motion } from 'framer-motion'
import { FiDownload } from 'react-icons/fi'

const skills = [
  { name: 'React / Next.js', level: 95 },
  { name: 'React Native', level: 90 },
  { name: 'Node.js / Express', level: 88 },
  { name: 'TypeScript', level: 85 },
  { name: 'Flutter', level: 80 },
  { name: 'MongoDB / PostgreSQL', level: 82 },
  { name: 'AWS / Firebase', level: 75 },
  { name: 'UI/UX Design', level: 78 },
]

const experience = [
  {
    role: 'Senior Full-Stack Developer',
    company: 'Freelance / Self-Employed',
    period: '2022 – Present',
    desc: 'Delivering end-to-end web and mobile solutions for clients across fintech, healthcare, and e-commerce.',
  },
  {
    role: 'Mobile App Developer',
    company: 'Tech Startup',
    period: '2020 – 2022',
    desc: 'Built cross-platform mobile apps with React Native. Reduced load times by 40% through performance optimization.',
  },
  {
    role: 'Frontend Developer',
    company: 'Digital Agency',
    period: '2019 – 2020',
    desc: 'Developed responsive web applications and collaborated closely with design teams to deliver pixel-perfect UIs.',
  },
]

export default function About() {
  return (
    <main style={{ paddingTop: '70px', background: '#e7e1db' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '4rem 1.5rem' }}>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '5rem' }}
        >
          <span style={{
            display: 'inline-block',
            background: 'rgba(86,61,53,0.1)',
            border: '1px solid rgba(86,61,53,0.25)',
            color: '#563d35',
            padding: '4px 14px', borderRadius: '100px',
            fontSize: '12px', fontWeight: '500',
            marginBottom: '1rem', letterSpacing: '0.5px', textTransform: 'uppercase',
          }}>About Me</span>
          <h1 style={{
            fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: '800',
            color: '#1c1917', letterSpacing: '-1px',
            marginBottom: '1rem', fontFamily: 'Space Grotesk, sans-serif',
          }}>
            The Developer Behind
            <span style={{
              background: 'linear-gradient(135deg, #563d35, #563d35)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}> the Work</span>
          </h1>
          <p style={{ color: '#57534e', fontSize: '16px', maxWidth: '550px', margin: '0 auto', lineHeight: '1.8' }}>
            I'm a full-stack developer passionate about building digital products that make a real impact.
          </p>
        </motion.div>

        {/* Bio + Photo */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '4rem', marginBottom: '6rem', alignItems: 'center',
        }}>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <div style={{
              width: '280px', height: '320px',
              background: 'linear-gradient(135deg, rgba(86,61,53,0.1), rgba(86,61,53,0.07))',
              border: '1px solid rgba(86,61,53,0.2)',
              borderRadius: '24px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{
                width: '120px', height: '120px',
                background: 'linear-gradient(135deg, #563d35, #563d35)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '48px', fontWeight: '700', color: '#fff',
                fontFamily: 'Space Grotesk, sans-serif',
              }}>YR</div>
              <div style={{
                position: 'absolute', bottom: '1.5rem',
                background: 'rgba(231,225,219,0.95)',
                border: '1px solid rgba(0,0,0,0.08)',
                borderRadius: '12px', padding: '10px 20px', textAlign: 'center',
              }}>
                <div style={{ color: '#1c1917', fontWeight: '600', fontSize: '15px' }}>Yaswanth Raja</div>
                <div style={{ color: '#563d35', fontSize: '12px' }}>Full-Stack Developer</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 style={{
              fontSize: '1.6rem', fontWeight: '700', color: '#1c1917',
              marginBottom: '1rem', fontFamily: 'Space Grotesk, sans-serif',
            }}>Hi, I'm Yaswanth 👋</h2>
            <p style={{ color: '#57534e', lineHeight: '1.9', marginBottom: '1rem', fontSize: '15px' }}>
              With over 5 years of experience, I specialize in building high-quality web and mobile applications.
              My expertise spans the full stack — from pixel-perfect frontends to robust backend systems and cloud infrastructure.
            </p>
            <p style={{ color: '#57534e', lineHeight: '1.9', marginBottom: '1.5rem', fontSize: '15px' }}>
              I'm driven by a passion for clean code, great user experiences, and solving real-world problems
              through technology. Whether it's a startup MVP or an enterprise application, I bring the same
              dedication and attention to detail.
            </p>
          </motion.div>
        </div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ marginBottom: '6rem' }}
        >
          <h2 style={{
            fontSize: '1.8rem', fontWeight: '700', color: '#1c1917',
            marginBottom: '2.5rem', fontFamily: 'Space Grotesk, sans-serif',
          }}>Skills & Technologies</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.2rem',
          }}>
            {skills.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                viewport={{ once: true }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                  <span style={{ color: '#292524', fontSize: '14px', fontWeight: '500' }}>{skill.name}</span>
                  <span style={{ color: '#563d35', fontSize: '13px', fontWeight: '600' }}>{skill.level}%</span>
                </div>
                <div style={{
                  height: '6px', background: 'rgba(0,0,0,0.08)',
                  borderRadius: '100px', overflow: 'hidden',
                }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.06, ease: 'easeOut' }}
                    viewport={{ once: true }}
                    style={{
                      height: '100%',
                      background: 'linear-gradient(90deg, #563d35, #563d35)',
                      borderRadius: '100px',
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 style={{
            fontSize: '1.8rem', fontWeight: '700', color: '#1c1917',
            marginBottom: '2.5rem', fontFamily: 'Space Grotesk, sans-serif',
          }}>Experience</h2>
          <div style={{ position: 'relative' }}>
            <div style={{
              position: 'absolute', left: '16px', top: 0, bottom: 0,
              width: '2px',
              background: 'linear-gradient(180deg, #563d35, transparent)',
            }} />
            {experience.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.15 }}
                viewport={{ once: true }}
                style={{ paddingLeft: '3rem', paddingBottom: '2.5rem', position: 'relative' }}
              >
                <div style={{
                  position: 'absolute', left: '9px', top: '4px',
                  width: '16px', height: '16px',
                  background: 'linear-gradient(135deg, #563d35, #563d35)',
                  borderRadius: '50%', border: '2px solid #e7e1db',
                }} />
                <div style={{
                  background: '#f0ebe5',
                  border: '1px solid rgba(0,0,0,0.07)',
                  borderRadius: '14px', padding: '1.4rem',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
                    <h3 style={{ color: '#1c1917', fontWeight: '600', fontSize: '16px', fontFamily: 'Space Grotesk, sans-serif' }}>{exp.role}</h3>
                    <span style={{
                      background: 'rgba(86,61,53,0.1)',
                      color: '#563d35', padding: '2px 10px',
                      borderRadius: '100px', fontSize: '12px', fontWeight: '500',
                    }}>{exp.period}</span>
                  </div>
                  <div style={{ color: '#563d35', fontSize: '13px', marginBottom: '8px', fontWeight: '500' }}>{exp.company}</div>
                  <p style={{ color: '#78716c', fontSize: '14px', lineHeight: '1.7' }}>{exp.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  )
}
