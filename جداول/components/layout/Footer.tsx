'use client'

import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'

export function Footer() {
  const { language, t } = useLanguage()

  return (
    <footer className="bg-neutral-900 text-neutral-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">خ</span>
              </div>
              <span className="text-xl font-bold text-white">{t('app.name')}</span>
            </div>
            <p className="text-sm">
              {language === 'ar'
                ? 'منصة متخصصة لربط الخبراء مع المستفيدين'
                : 'A specialized platform connecting experts with clients'}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {language === 'ar' ? 'روابط سريعة' : 'Quick Links'}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/search" className="hover:text-primary-400 transition-colors">
                  {t('nav.search')}
                </Link>
              </li>
              <li>
                <Link href="/register/expert" className="hover:text-primary-400 transition-colors">
                  {t('nav.register.expert')}
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-primary-400 transition-colors">
                  {t('nav.login')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {language === 'ar' ? 'قانوني' : 'Legal'}
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/terms" className="hover:text-primary-400 transition-colors">
                  {language === 'ar' ? 'شروط الخدمة' : 'Terms of Service'}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-primary-400 transition-colors">
                  {language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary-400 transition-colors">
                  {language === 'ar' ? 'اتصل بنا' : 'Contact Us'}
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div>
            <h3 className="text-white font-semibold mb-4">
              {language === 'ar' ? 'عن المنصة' : 'About'}
            </h3>
            <p className="text-sm mb-4">
              {language === 'ar'
                ? 'منصة موثوقة تربطك بالخبراء المناسبين لمشروعك'
                : 'A trusted platform connecting you with the right experts for your project'}
            </p>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-8 pt-8 text-center text-sm">
          <p>
            © {new Date().getFullYear()} {t('app.name')}.{' '}
            {language === 'ar' ? 'جميع الحقوق محفوظة' : 'All rights reserved'}
          </p>
        </div>
      </div>
    </footer>
  )
}

