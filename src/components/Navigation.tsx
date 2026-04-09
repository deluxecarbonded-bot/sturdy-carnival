'use client'

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Search, PlusSquare, MessageCircle, User, Bell } from 'lucide-react'
import { Logo } from './Logo'
import { useTheme } from '@/providers/ThemeProvider'

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/search', icon: Search, label: 'Search' },
  { href: '/create', icon: PlusSquare, label: 'Create' },
  { href: '/notifications', icon: Bell, label: 'Notifications' },
  { href: '/messages', icon: MessageCircle, label: 'Messages' },
  { href: '/profile', icon: User, label: 'Profile' },
]

export function Navigation() {
  const pathname = usePathname()
  const { theme } = useTheme()
  const iconColor = theme === 'dark' ? 'white' : 'black'

  return (
    <>
      {/* Desktop Sidebar */}
      <motion.aside
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed left-0 top-0 h-screen w-20 lg:w-64 flex flex-col items-center lg:items-start py-6 px-4 hidden md:flex z-50"
      >
        <Link href="/" className="mb-12 px-2">
          <Logo size={40} />
        </Link>

        <nav className="flex flex-col gap-2 w-full">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-4 px-3 py-3 rounded-full hover:opacity-70 transition-opacity"
              >
                <Icon size={24} color={iconColor} strokeWidth={isActive ? 2.5 : 2} />
                <span className="hidden lg:block font-medium">
                  {item.label}
                </span>
              </Link>
            )
          })}
        </nav>
      </motion.aside>

      {/* Mobile Bottom Navigation */}
      <motion.nav
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="fixed bottom-0 left-0 right-0 h-16 flex items-center justify-around md:hidden z-50 bg-inherit"
      >
        {navItems.slice(0, 5).map((item) => {
          const isActive = pathname === item.href
          const Icon = item.icon
          return (
            <Link key={item.href} href={item.href} className="flex items-center justify-center p-3">
              <Icon size={24} color={iconColor} strokeWidth={isActive ? 2.5 : 2} />
            </Link>
          )
        })}
      </motion.nav>
    </>
  )
}
