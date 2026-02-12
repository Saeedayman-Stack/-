'use client'

import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { Search, ArrowLeft } from 'lucide-react'
import { useState } from 'react'
import { AdvancedSearchBar } from '@/components/search/AdvancedSearchBar'
import { motion } from 'framer-motion'

export function Hero() {
  const { t, language } = useLanguage()

  return (
    <section className="relative bg-gradient-to-br from-primary-50 via-white to-primary-50 py-20 lg:py-32 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 mb-6 leading-tight"
          >
            {t('hero.title')}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-xl text-neutral-600 mb-12 leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>

          {/* Advanced Search Bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-8"
          >
            <AdvancedSearchBar />
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/search"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl"
              >
                {t('hero.search.cta')}
                {language === 'ar' ? (
                  <ArrowLeft className="mr-2 w-5 h-5 rtl:mr-0 rtl:ml-2" />
                ) : (
                  <Search className="ml-2 w-5 h-5" />
                )}
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                href="/register/expert"
                className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-neutral-50 text-primary-600 font-semibold rounded-xl transition-all border-2 border-primary-600 shadow-sm hover:shadow-md"
              >
                {t('hero.register.cta')}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

