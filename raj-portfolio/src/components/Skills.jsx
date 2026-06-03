import React from 'react'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import Tilt3D from './Tilt3D'

const CATEGORIES = [
  {
    name: 'Languages',
    icon: '{ }',
    color: '#0ea5a4',
    skills: ['Java', 'C++', 'C', 'Python'],
  },
  {
    name: 'Frontend',
    icon: '◈',
    color: '#7c3aed',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    name: 'Backend & DB',
    icon: '⬡',
    color: '#06b6d4',
    skills: ['JDBC', 'MySQL'],
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const card = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Skills({ skills }) {
  const cards = CATEGORIES.map((cat) => ({
    ...cat,
    skills: cat.skills.filter((s) => skills.includes(s)),
  })).filter((cat) => cat.skills.length > 0)

  const listed = CATEGORIES.flatMap((c) => c.skills)
  const other = skills.filter((s) => !listed.includes(s))

  return (
    <section id="skills" className="section-block section-3d">
      <SectionHeading
        label="Expertise"
        title="Skills & Technologies"
        subtitle="Tools and languages I use to bring ideas to life"
      />

      <motion.div
        className="skills-grid"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        {cards.map((cat) => (
          <motion.div key={cat.name} variants={card}>
            <Tilt3D className="skill-tilt" intensity={10}>
              <div className="skill-card" style={{ '--card-accent': cat.color }}>
                <div className="skill-card-header">
                  <span className="skill-card-icon">{cat.icon}</span>
                  <h3>{cat.name}</h3>
                </div>
                <div className="skill-pills">
                  {cat.skills.map((s) => (
                    <motion.span
                      key={s}
                      className="skill-pill"
                      whileHover={{ scale: 1.06, y: -2 }}
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
                <div className="skill-card-shine" />
              </div>
            </Tilt3D>
          </motion.div>
        ))}

        {other.length > 0 && (
          <motion.div className="skill-card-wide-wrap" variants={card}>
            <Tilt3D className="skill-tilt" intensity={8}>
              <div className="skill-card skill-card-wide">
                <div className="skill-card-header">
                  <span className="skill-card-icon">+</span>
                  <h3>Other</h3>
                </div>
                <div className="skill-pills">
                  {other.map((s) => (
                    <motion.span key={s} className="skill-pill" whileHover={{ scale: 1.06, y: -2 }}>
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Tilt3D>
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
