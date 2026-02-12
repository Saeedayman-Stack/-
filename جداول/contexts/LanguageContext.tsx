'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

type Language = 'ar' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations: Record<Language, Record<string, string>> = {
  ar: {
    'app.name': 'خبرتك',
    'nav.search': 'ابحث عن خبير',
    'nav.register.expert': 'سجّل كخبير',
    'nav.login': 'تسجيل الدخول',
    'nav.my.tickets': 'تذاكري',
    'nav.my.requests': 'طلباتي',
    'nav.profile': 'الملف الشخصي',
    'nav.logout': 'تسجيل الخروج',
    'hero.title': 'ابحث عن الخبير المناسب لمشروعك',
    'hero.subtitle': 'منصة متخصصة تربطك بخبراء معتمدين في مختلف المجالات',
    'hero.search.cta': 'ابحث عن خبير',
    'hero.register.cta': 'سجّل كخبير',
    'search.placeholder': 'ابحث عن تخصص، مهارة، أو كلمة مفتاحية...',
    'search.specialty': 'التخصص',
    'search.keywords': 'الكلمات المفتاحية',
    'search.country': 'الدولة',
    'search.pricing': 'نوع السعر',
    'search.pricing.all': 'الكل',
    'search.pricing.free': 'مجاني',
    'search.pricing.paid': 'مدفوع',
    'search.pricing.negotiable': 'مفاصلة',
    'search.filter': 'فلترة',
    'search.results': 'نتائج البحث',
    'expert.years': 'سنوات الخبرة',
    'expert.location': 'الموقع',
    'expert.about': 'نبذة',
    'expert.skills': 'المهارات',
    'expert.offers': 'العروض',
    'expert.rating': 'التقييم',
    'expert.request': 'اطلب الآن',
    'ticket.create': 'إنشاء طلب',
    'ticket.details': 'تفاصيل الطلب',
    'ticket.budget': 'الميزانية',
    'ticket.preferred.date': 'الموعد المفضل',
    'ticket.phone': 'رقم الهاتف',
    'ticket.phone.required': 'رقم الهاتف مطلوب',
    'ticket.submit': 'إرسال الطلب',
    'ticket.status.open': 'مفتوحة',
    'ticket.status.closed': 'مغلقة',
    'ticket.chat': 'المحادثة',
    'ticket.send.message': 'أرسل رسالة',
    'ticket.close': 'إغلاق التذكرة',
    'review.title': 'قيم الخبير',
    'review.rating': 'التقييم',
    'review.comment': 'تعليق (اختياري)',
    'review.submit': 'إرسال التقييم',
  },
  en: {
    'app.name': 'Khebratek',
    'nav.search': 'Find Expert',
    'nav.register.expert': 'Register as Expert',
    'nav.login': 'Login',
    'nav.my.tickets': 'My Tickets',
    'nav.my.requests': 'My Requests',
    'nav.profile': 'Profile',
    'nav.logout': 'Logout',
    'hero.title': 'Find the Right Expert for Your Project',
    'hero.subtitle': 'A specialized platform connecting you with certified experts across various fields',
    'hero.search.cta': 'Find Expert',
    'hero.register.cta': 'Register as Expert',
    'search.placeholder': 'Search for specialty, skill, or keyword...',
    'search.specialty': 'Specialty',
    'search.keywords': 'Keywords',
    'search.country': 'Country',
    'search.pricing': 'Pricing Type',
    'search.pricing.all': 'All',
    'search.pricing.free': 'Free',
    'search.pricing.paid': 'Paid',
    'search.pricing.negotiable': 'Negotiable',
    'search.filter': 'Filter',
    'search.results': 'Search Results',
    'expert.years': 'Years of Experience',
    'expert.location': 'Location',
    'expert.about': 'About',
    'expert.skills': 'Skills',
    'expert.offers': 'Offers',
    'expert.rating': 'Rating',
    'expert.request': 'Request Now',
    'ticket.create': 'Create Request',
    'ticket.details': 'Request Details',
    'ticket.budget': 'Budget',
    'ticket.preferred.date': 'Preferred Date',
    'ticket.phone': 'Phone Number',
    'ticket.phone.required': 'Phone number is required',
    'ticket.submit': 'Submit Request',
    'ticket.status.open': 'Open',
    'ticket.status.closed': 'Closed',
    'ticket.chat': 'Chat',
    'ticket.send.message': 'Send Message',
    'ticket.close': 'Close Ticket',
    'review.title': 'Rate Expert',
    'review.rating': 'Rating',
    'review.comment': 'Comment (Optional)',
    'review.submit': 'Submit Review',
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ar')

  useEffect(() => {
    const saved = localStorage.getItem('language') as Language
    if (saved && (saved === 'ar' || saved === 'en')) {
      setLanguageState(saved)
      document.documentElement.lang = saved
      document.documentElement.dir = saved === 'ar' ? 'rtl' : 'ltr'
    }
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('language', lang)
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
  }

  const t = (key: string): string => {
    return translations[language][key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

