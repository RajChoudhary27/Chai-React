import React from 'react'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { duration: 0.45 } },
}

export default function Education({ education }) {
  return (
    <section id="education" className="section-block">
      <SectionHeading
        label="Background"
        title="Education"
        subtitle="Building a strong foundation in computer science"
      />
      <motion.div
        className="timeline"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
      >
        {education.map((e, i) => (
          <motion.div key={i} className="timeline-item" variants={item}>
            <div className="timeline-dot" />
            <div className="timeline-card">
              <h3>{e.degree}</h3>
              <p className="timeline-school">{e.school}</p>
              {e.year && <span className="timeline-year">{e.year}</span>}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
