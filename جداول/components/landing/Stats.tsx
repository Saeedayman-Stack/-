'use client'

import { useLanguage } from '@/contexts/LanguageContext'

const stats = {
  ar: [
    { value: '10,000+', label: 'خبير مسجل' },
    { value: '50,000+', label: 'طلب مكتمل' },
    { value: '4.8', label: 'متوسط التقييم' },
    { value: '150+', label: 'تخصص مختلف' },
  ],
  en: [
    { value: '10,000+', label: 'Registered Experts' },
    { value: '50,000+', label: 'Completed Requests' },
    { value: '4.8', label: 'Average Rating' },
    { value: '150+', label: 'Different Specialties' },
  ],
}

export function Stats() {
  const { language } = useLanguage()
  const statsList = stats[language]

  return (
    <section className="py-16 bg-primary-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {statsList.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl md:text-5xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-lg text-primary-100">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

