'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { Search, UserCheck, MessageSquare, CheckCircle } from 'lucide-react'

const steps = {
  ar: [
    {
      icon: Search,
      title: 'ابحث عن خبير',
      description: 'استخدم البحث المتقدم للعثور على الخبير المناسب بناءً على التخصص والمهارات',
    },
    {
      icon: UserCheck,
      title: 'راجع البروفايل',
      description: 'اطلع على تفاصيل الخبير، خبرته، عروضه، وتقييماته',
    },
    {
      icon: MessageSquare,
      title: 'أنشئ طلب',
      description: 'أرسل طلبك مع تفاصيل المشروع والميزانية والموعد المفضل',
    },
    {
      icon: CheckCircle,
      title: 'تواصل وأغلق',
      description: 'تواصل مع الخبير عبر نظام التذاكر، ثم قم بتقييمه بعد إتمام العمل',
    },
  ],
  en: [
    {
      icon: Search,
      title: 'Find Expert',
      description: 'Use advanced search to find the right expert based on specialty and skills',
    },
    {
      icon: UserCheck,
      title: 'Review Profile',
      description: 'Check expert details, experience, offers, and ratings',
    },
    {
      icon: MessageSquare,
      title: 'Create Request',
      description: 'Send your request with project details, budget, and preferred date',
    },
    {
      icon: CheckCircle,
      title: 'Communicate & Close',
      description: 'Communicate with the expert via ticket system, then rate after completion',
    },
  ],
}

export function HowItWorks() {
  const { language } = useLanguage()
  const stepsList = steps[language]

  return (
    <section className="py-20 bg-gradient-to-br from-neutral-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-900 mb-4">
            {language === 'ar' ? 'كيف يعمل' : 'How It Works'}
          </h2>
          <p className="text-xl text-neutral-600 max-w-2xl mx-auto">
            {language === 'ar'
              ? 'عملية بسيطة في 4 خطوات'
              : 'A simple process in 4 steps'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stepsList.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-600 text-white rounded-2xl mb-4 shadow-lg">
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="absolute top-8 start-1/2 -translate-x-1/2 w-12 h-0.5 bg-primary-200 hidden lg:block rtl:translate-x-1/2">
                    {index < stepsList.length - 1 && (
                      <div className="w-full h-full bg-primary-300"></div>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-neutral-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

