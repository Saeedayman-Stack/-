'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { MapPin, Star, Clock, CheckCircle, DollarSign, Handshake } from 'lucide-react'
import { CreateTicketModal } from '../ticket/CreateTicketModal'

// Mock data - replace with API call
const mockExpert = {
  id: '1',
  name: 'أحمد محمد',
  headline: 'مطور تطبيقات موبايل متخصص في React Native و Flutter',
  yearsExperience: 8,
  country: 'السعودية',
  city: 'الرياض',
  bio: 'مطور تطبيقات موبايل بخبرة 8 سنوات في تطوير تطبيقات iOS و Android باستخدام React Native و Flutter. متخصص في بناء تطبيقات عالية الأداء وسهلة الاستخدام.',
  about: 'أعمل في مجال تطوير التطبيقات منذ أكثر من 8 سنوات. لدي خبرة واسعة في تطوير تطبيقات iOS و Android باستخدام React Native و Flutter. ساعدت أكثر من 50 عميل في بناء تطبيقاتهم الناجحة.',
  tags: ['React Native', 'Flutter', 'iOS', 'Android', 'UI/UX', 'Firebase', 'REST APIs'],
  rating: 4.8,
  reviewsCount: 127,
  offers: [
    { type: 'free', price: 0, currency: 'SAR', description: 'استشارة أولية مجانية لمدة 30 دقيقة' },
    { type: 'paid', price: 500, currency: 'SAR', description: 'تطوير تطبيق بسيط' },
    { type: 'negotiable', price: null, currency: 'SAR', description: 'مشاريع كبيرة - حسب التفاصيل' },
  ],
  image: '/api/placeholder/200/200',
}

export function ExpertProfile({ expertId }: { expertId: string }) {
  const { t, language } = useLanguage()
  const [showTicketModal, setShowTicketModal] = useState(false)
  const expert = mockExpert // Replace with API call using expertId

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-8 mb-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Avatar */}
            <div className="flex-shrink-0">
              <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-4xl font-bold">
                {expert.name.charAt(0)}
              </div>
            </div>

            {/* Info */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-neutral-900 mb-2">
                    {expert.name}
                  </h1>
                  <p className="text-xl text-neutral-600 mb-4">{expert.headline}</p>
                </div>
                <div className="flex items-center gap-1 text-primary-600">
                  <Star className="w-6 h-6 fill-current" />
                  <span className="text-2xl font-bold">{expert.rating}</span>
                  <span className="text-neutral-500">({expert.reviewsCount})</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-6 text-neutral-600 mb-6">
                <div className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  <span>{expert.city}, {expert.country}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>
                    {expert.yearsExperience} {t('expert.years')}
                  </span>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {expert.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 bg-primary-50 text-primary-700 rounded-lg font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTA Button */}
              <button
                onClick={() => setShowTicketModal(true)}
                className="w-full md:w-auto px-8 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all shadow-lg hover:shadow-xl"
              >
                {t('expert.request')}
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* About */}
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                {t('expert.about')}
              </h2>
              <p className="text-neutral-700 leading-relaxed whitespace-pre-line">
                {expert.about}
              </p>
            </div>

            {/* Bio */}
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6">
              <h2 className="text-2xl font-bold text-neutral-900 mb-4">
                {language === 'ar' ? 'نبذة مختصرة' : 'Bio'}
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                {expert.bio}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Offers */}
            <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6">
              <h2 className="text-xl font-bold text-neutral-900 mb-4">
                {t('expert.offers')}
              </h2>
              <div className="space-y-4">
                {expert.offers.map((offer, index) => (
                  <div
                    key={index}
                    className="p-4 border border-neutral-200 rounded-xl hover:border-primary-300 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      {offer.type === 'free' && <CheckCircle className="w-5 h-5 text-green-600" />}
                      {offer.type === 'paid' && <DollarSign className="w-5 h-5 text-primary-600" />}
                      {offer.type === 'negotiable' && <Handshake className="w-5 h-5 text-orange-600" />}
                      <span className="font-semibold text-neutral-900">
                        {offer.type === 'free' && t('search.pricing.free')}
                        {offer.type === 'paid' && `${offer.price} ${offer.currency}`}
                        {offer.type === 'negotiable' && t('search.pricing.negotiable')}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600">{offer.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showTicketModal && (
        <CreateTicketModal
          expertId={expert.id}
          expertName={expert.name}
          onClose={() => setShowTicketModal(false)}
        />
      )}
    </div>
  )
}

