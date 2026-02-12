'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { Search, Shield, MessageSquare, Star, Globe, Clock } from 'lucide-react'

const features = {
  ar: [
    {
      icon: Search,
      title: 'بحث ذكي',
      description: 'نظام مطابقة متقدم يربطك بالخبير المناسب بناءً على التخصص والمهارات',
    },
    {
      icon: Shield,
      title: 'آمن وموثوق',
      description: 'بيئة آمنة مع سياسات حماية واضحة ومراقبة مستمرة',
    },
    {
      icon: MessageSquare,
      title: 'نظام تذاكر منظم',
      description: 'محادثات منظمة داخل تذاكر مع تتبع كامل للطلبات',
    },
    {
      icon: Star,
      title: 'تقييمات موثوقة',
      description: 'نظام تقييم شامل يضمن جودة الخدمات المقدمة',
    },
    {
      icon: Globe,
      title: 'عالمي',
      description: 'ربط مع خبراء من مختلف أنحاء العالم',
    },
    {
      icon: Clock,
      title: 'سريع وفعال',
      description: 'واجهة سريعة وتجربة مستخدم ممتازة',
    },
  ],
  en: [
    {
      icon: Search,
      title: 'Smart Search',
      description: 'Advanced matching system connecting you with the right expert based on specialty and skills',
    },
    {
      icon: Shield,
      title: 'Secure & Trusted',
      description: 'Safe environment with clear protection policies and continuous monitoring',
    },
    {
      icon: MessageSquare,
      title: 'Organized Ticket System',
      description: 'Structured conversations within tickets with full request tracking',
    },
    {
      icon: Star,
      title: 'Reliable Ratings',
      description: 'Comprehensive rating system ensuring service quality',
    },
    {
      icon: Globe,
      title: 'Global',
      description: 'Connect with experts from around the world',
    },
    {
      icon: Clock,
      title: 'Fast & Efficient',
      description: 'Fast interface and excellent user experience',
    },
  ],
}

export function Features() {
  const { language } = useLanguage()
  const featuresList = features[language]

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
            {language === 'ar' ? 'مميزات المنصة' : 'Platform Features'}
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            {language === 'ar'
              ? 'كل ما تحتاجه للعثور على الخبير المناسب'
              : 'Everything you need to find the right expert'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuresList.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="p-6 rounded-2xl border border-neutral-200 hover:border-primary-300 hover:shadow-lg transition-all group bg-white"
              >
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                  <Icon className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

