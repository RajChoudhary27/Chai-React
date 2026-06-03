import React, { useState, useEffect, Suspense, lazy } from 'react'
import Header from './components/Header'
import Education from './components/Education'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import { useMouseParallax, useReducedMotion3D } from './hooks/useMouseParallax'

const CosmicScene = lazy(() => import('./components/CosmicScene'))

const resume = {
  name: 'RAJ CHOUDHARY',
  phone: '+91-9977364934',
  email: 'rajchou56@gmail.com',
  github: 'https://github.com/RajChoudhary27',
  linkedin: 'https://www.linkedin.com/in/rajchoudhary27',
  summary: `Aspiring software developer with a passion for transforming logical ideas into real-world applications. Equipped with solid foundations in Java, Data Structures, and system design basics.`,
  education: [
    {
      degree: 'B.Tech — Computer Science Engineering',
      school: 'Indore Institute of Science and Technology',
      year: '2023–2027 (Expected)',
    },
    { degree: 'Higher Secondary', school: 'Pragati School, Indore' },
    { degree: 'Secondary School', school: 'D.A.V School, Bhopal' },
  ],
  projects: [
    {
      title: 'Blood Bank Management System',
      desc: 'JDBC + JSP/Servlets app to manage donors and inventory with a MySQL backend.',
    },
    {
      title: 'Amazon Clone Website',
      desc: 'Responsive e-commerce UI with dynamic DOM interactions using vanilla JavaScript.',
    },
    {
      title: 'Banking System Simulation',
      desc: 'Core Java menu-driven banking app showcasing OOP principles and exception handling.',
    },
  ],
  skills: ['Java', 'C++', 'C', 'Python', 'HTML', 'CSS', 'JavaScript', 'React', 'JDBC', 'MySQL'],
}

export default function App() {
  const [dark, setDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    return false
  })

  const reduced3D = useReducedMotion3D()
  const mouse = useMouseParallax(!reduced3D)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  return (
    <div className={`app ${dark ? 'dark' : ''}`}>
      {!reduced3D && (
        <Suspense fallback={null}>
          <CosmicScene mouse={mouse} />
        </Suspense>
      )}

      <div className="bg-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <Header resume={resume} onToggleTheme={() => setDark((d) => !d)} dark={dark} mouse={mouse} />

      <main className="container">
        <Education education={resume.education} />
        <Projects projects={resume.projects} />
        <Skills skills={resume.skills} />
        <Contact resume={resume} />
      </main>

      <footer className="footer">
        <p>Made with <span className="heart">♥</span> by Raj Choudhary</p>
        <p className="footer-year">© {new Date().getFullYear()}</p>
      </footer>
    </div>
  )
}
