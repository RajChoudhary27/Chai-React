import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ROLES = [
  'Software Developer',
  'Java Enthusiast',
  'Problem Solver',
  'CSE Student',
]

export default function TypingRoles() {
  const [index, setIndex] = useState(0)
  const [text, setText] = useState('')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = ROLES[index]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 70)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2200)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), 35)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setIndex((i) => (i + 1) % ROLES.length)
    }

    return () => clearTimeout(timeout)
  }, [text, deleting, index])

  return (
    <p className="hero-role typing-role">
      <AnimatePresence mode="wait">
        <motion.span key={index} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {text}
        </motion.span>
      </AnimatePresence>
      <span className="typing-cursor">|</span>
    </p>
  )
}
