'use client'

import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'

export function CTA() {
  const { language, t } = useLanguage()

  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
          {language === 'ar'
            ? 'ابدأ رحلتك مع خبرتك اليوم'
            : 'Start Your Journey with Khebratek Today'}
        </h2>
        <p className="text-xl text-primary-100 mb-8">
          {language === 'ar'
            ? 'انضم إلى آلاف الخبراء والمستفيدين الذين يثقون بنا'
            : 'Join thousands of experts and clients who trust us'}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/search"
            className="inline-flex items-center justify-center px-8 py-4 bg-white hover:bg-neutral-50 text-primary-600 font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            {t('hero.search.cta')}
          </Link>
          <Link
            href="/register/expert"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary-500 hover:bg-primary-400 text-white font-semibold rounded-xl transition-all border-2 border-white/20 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
          >
            {t('hero.register.cta')}
          </Link>
        </div>
      </div>
    </section>
  )
}

