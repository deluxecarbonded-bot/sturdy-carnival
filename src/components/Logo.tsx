'use client'

import { motion } from 'framer-motion'
import { useTheme } from '@/providers/ThemeProvider'

export function Logo({ size = 32 }: { size?: number }) {
  const { theme } = useTheme()
  const color = theme === 'dark' ? '#ffffff' : '#000000'

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.circle
        cx="24"
        cy="24"
        r="22"
        stroke={color}
        strokeWidth="2"
        fill="none"
        initial={{ pathLength: 0, rotate: -90 }}
        animate={{ pathLength: 1, rotate: 0 }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        style={{ originX: '50%', originY: '50%' }}
      />
      
      <motion.path
        d="M14 24L20 34L34 14"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
      />

      <motion.circle
        cx="24"
        cy="24"
        r="4"
        fill={color}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ 
          duration: 0.5, 
          ease: [0.16, 1, 0.3, 1], 
          delay: 1,
          repeat: Infinity,
          repeatType: "reverse",
          repeatDelay: 3
        }}
      />
    </motion.svg>
  )
}
