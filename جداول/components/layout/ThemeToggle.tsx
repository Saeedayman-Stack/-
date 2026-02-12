'use client'

import { useTheme } from 'next-themes'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-lg bg-neutral-200 animate-pulse" />
    )
  }

  return (
    <div className="relative inline-flex items-center bg-neutral-100 rounded-lg p-1 dark:bg-neutral-800">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setTheme('light')}
        className={`p-2 rounded-md transition-colors ${
          theme === 'light'
            ? 'bg-white text-primary-600 shadow-sm'
            : 'text-neutral-600 dark:text-neutral-400'
        }`}
        title="Light mode"
      >
        <Sun className="w-4 h-4" />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setTheme('dark')}
        className={`p-2 rounded-md transition-colors ${
          theme === 'dark'
            ? 'bg-white dark:bg-neutral-700 text-primary-600 shadow-sm'
            : 'text-neutral-600 dark:text-neutral-400'
        }`}
        title="Dark mode"
      >
        <Moon className="w-4 h-4" />
      </motion.button>
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setTheme('system')}
        className={`p-2 rounded-md transition-colors ${
          theme === 'system'
            ? 'bg-white text-primary-600 shadow-sm'
            : 'text-neutral-600 dark:text-neutral-400'
        }`}
        title="System preference"
      >
        <Monitor className="w-4 h-4" />
      </motion.button>
    </div>
  )
}

