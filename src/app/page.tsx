'use client'

import { motion } from 'framer-motion'
import { Navigation } from '@/components/Navigation'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      
      <div className="md:ml-20 lg:ml-64 max-w-2xl mx-auto px-4 pb-20 md:pb-6 pt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-center py-20"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Exotic</h1>
          <p className="text-lg md:text-xl opacity-60">The modern social network</p>
        </motion.div>
      </div>
    </main>
  )
}
