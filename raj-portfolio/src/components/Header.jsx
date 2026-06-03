import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import TypingRoles from './TypingRoles'

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#projects', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

function AnimatedHeroName({ mouse = { x: 0, y: 0 } }) {
  const greeting = "Hi, I'm"
  const name = 'RAJ'

  return (
    <div className="hero-title-wrap">
      <motion.p
        className="hero-greeting-line"
        initial={{ opacity: 0, x: -50, filter: 'blur(12px)' }}
        animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {greeting.split('').map((char, i) => (
          <motion.span
            key={`g-${i}`}
            className="hero-char-wave"
            initial={{ opacity: 0, y: 24, rotateX: -80 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{
              delay: 0.15 + i * 0.045,
              type: 'spring',
              stiffness: 280,
              damping: 18,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </motion.span>
        ))}
        <motion.span
          className="greeting-dot"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.75, type: 'spring', stiffness: 400 }}
        >
          .
        </motion.span>
      </motion.p>

      <motion.h1
        className="hero-name-block"
        style={{
          rotateY: mouse.x * 6,
          rotateX: mouse.y * -4,
        }}
      >
        <motion.span
          className="hero-name-raj"
          initial={{ opacity: 0, scale: 0.2, rotateX: 90, z: -100 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0, z: 0 }}
          transition={{ delay: 0.55, type: 'spring', stiffness: 160, damping: 14 }}
        >
          <span className="hero-name-shadow" aria-hidden="true">{name}</span>
          <span className="hero-name-glow" aria-hidden="true">{name}</span>
          <span className="hero-name-shine" aria-hidden="true" />
          <span className="hero-name-inner">
            {name.split('').map((char, i) => (
              <motion.span
                key={`n-${i}`}
                className="raj-letter"
                initial={{ opacity: 0, y: 60, rotateY: -180 }}
                animate={{ opacity: 1, y: 0, rotateY: 0 }}
                transition={{
                  delay: 0.85 + i * 0.12,
                  type: 'spring',
                  stiffness: 200,
                  damping: 16,
                }}
                whileHover={{ scale: 1.2, y: -10, rotateZ: i % 2 === 0 ? 8 : -8 }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        </motion.span>

        <motion.span
          className="hero-name-underline"
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 1.3, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </motion.h1>
    </div>
  )
}

export default function Header({ resume, onToggleTheme, dark, mouse = { x: 0, y: 0 } }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const heroRef = useRef(null)

  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 120])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const photoRotateY = mouse.x * 12
  const photoRotateX = mouse.y * -8

  const photoUrl = '/photo.jpg'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const scrollTo = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    el?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.header
        className={`site-header ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        <div className="header-inner">
          <a href="#" className="logo" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <img src={photoUrl} alt="" className="nav-avatar" />
            Raj Choudhary
          </a>

          <nav className="desktop-nav">
            {NAV_LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}>
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <motion.button
              className="theme-btn"
              onClick={onToggleTheme}
              whileTap={{ scale: 0.92 }}
              aria-label="Toggle theme"
            >
              {dark ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </motion.button>

            <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
              <span className={menuOpen ? 'open' : ''} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href) }}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  {link.label}
                </motion.a>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      <section className="hero" id="about" ref={heroRef}>
        <div className="hero-bg" />
        <motion.div className="hero-grid" style={{ y: heroY, opacity: heroOpacity }}>
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
            >
              <span className="pulse-dot" />
              Available for opportunities
            </motion.div>

            <AnimatedHeroName mouse={mouse} />
            <TypingRoles />
            <p className="hero-summary">{resume.summary}</p>

            <div className="hero-cta">
              <motion.a
                href="#projects"
                className="btn btn-primary"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={(e) => { e.preventDefault(); scrollTo('#projects') }}
              >
                View Projects
              </motion.a>
              <motion.a
                href={resume.github}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                GitHub
              </motion.a>
            </div>

            <div className="hero-links">
              <a href={resume.github} target="_blank" rel="noreferrer">GitHub</a>
              <span className="dot-sep" />
              <a href={resume.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <span className="dot-sep" />
              <a href={`mailto:${resume.email}`}>Email</a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            style={{
              transform: `perspective(1000px) rotateY(${photoRotateY}deg) rotateX(${photoRotateX}deg)`,
            }}
          >
            <div className="photo-frame photo-frame-3d">
              <div className="photo-frame-border" />
              <img
                src={photoUrl}
                alt={resume.name}
                className="hero-photo"
              />
              <div className="photo-badge">
                <span className="photo-badge-dot" />
                CSE Student
              </div>
            </div>
            <div className="stat-card stat-1">
              <strong>3+</strong>
              <span>Projects</span>
            </div>
            <div className="stat-card stat-2">
              <strong>10+</strong>
              <span>Technologies</span>
            </div>
            <div className="stat-card stat-3">
              <strong>2027</strong>
              <span>Graduating</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          className="scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span>Scroll</span>
          <div className="scroll-line" />
        </motion.div>
      </section>
    </>
  )
}
