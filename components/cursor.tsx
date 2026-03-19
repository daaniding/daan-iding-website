'use client'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Cursor() {
  const [pos, setPos] = useState({ x: -200, y: -200 })
  const [isPointer, setIsPointer] = useState(false)

  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    const onOver = (e: MouseEvent) => {
      const el = e.target as HTMLElement
      setIsPointer(!!(el.closest('a') || el.closest('button') || el.closest('[role="button"]')))
    }
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseover', onOver)
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [])

  return (
    <motion.div
      className="fixed top-0 left-0 pointer-events-none z-[9999]"
      animate={{ x: pos.x - 24, y: pos.y - 24 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25, mass: 0.4 }}
    >
      <div
        style={{
          width: isPointer ? 56 : 48,
          height: isPointer ? 56 : 48,
          background: isPointer
            ? 'radial-gradient(circle, rgba(96,165,250,0.45) 0%, rgba(59,130,246,0.18) 45%, transparent 70%)'
            : 'radial-gradient(circle, rgba(96,165,250,0.28) 0%, rgba(59,130,246,0.10) 45%, transparent 70%)',
          filter: 'blur(3px)',
          transition: 'width 0.2s, height 0.2s, background 0.2s',
          borderRadius: '50%',
        }}
      />
    </motion.div>
  )
}
