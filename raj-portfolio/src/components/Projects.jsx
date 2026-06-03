import React from 'react'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import Tilt3D from './Tilt3D'

const ICONS = ['🩸', '🛒', '🏦']
const TAGS = [
  ['Java', 'JDBC', 'MySQL', 'JSP'],
  ['HTML', 'CSS', 'JavaScript'],
  ['Java', 'OOP', 'Console App'],
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
}

const card = {
  hidden: { opacity: 0, y: 30, rotateX: 15 },
  show: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.55 } },
}

export default function Projects({ projects }) {
  return (
    <section id="projects" className="section-block section-3d">
      <SectionHeading
        label="Portfolio"
        title="Featured Projects"
        subtitle="Real applications built with logic, structure, and clean code"
      />
      <motion.div
        className="project-grid"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        style={{ perspective: 1200 }}
      >
        {projects.map((p, idx) => (
          <motion.div key={idx} variants={card} style={{ transformStyle: 'preserve-3d' }}>
            <Tilt3D className="project-tilt">
              <article className="project-card">
                <div className="project-icon">{ICONS[idx] || '💻'}</div>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <div className="project-tags">
                  {(TAGS[idx] || []).map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="project-glow" />
                <div className="card-shine" />
              </article>
            </Tilt3D>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
