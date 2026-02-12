'use client'

import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { MapPin, Star, Clock } from 'lucide-react'

interface Expert {
  id: string
  name: string
  headline: string
  yearsExperience: number
  country: string
  city: string
  tags: string[]
  rating: number
  reviewsCount: number
  offers: Array<{
    type: 'free' | 'paid' | 'negotiable'
    price: number | null
    currency: string
  }>
  image: string
}

interface ExpertCardProps {
  expert: Expert
}

export function ExpertCard({ expert }: ExpertCardProps) {
  const { t, language } = useLanguage()

  return (
    <Link href={`/expert/${expert.id}`}>
      <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 hover:shadow-lg transition-all hover:border-primary-300">
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-2xl font-bold">
              {expert.name.charAt(0)}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="text-xl font-bold text-neutral-900 mb-1">
                  {expert.name}
                </h3>
                <p className="text-neutral-600 mb-3">{expert.headline}</p>
              </div>
              <div className="flex items-center gap-1 text-primary-600">
                <Star className="w-5 h-5 fill-current" />
                <span className="font-semibold">{expert.rating}</span>
                <span className="text-neutral-500 text-sm">({expert.reviewsCount})</span>
              </div>
            </div>

            {/* Location & Experience */}
            <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-neutral-600">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                <span>{expert.city}, {expert.country}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                <span>
                  {expert.yearsExperience} {t('expert.years')}
                </span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {expert.tags.slice(0, 5).map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-lg"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Offers */}
            <div className="flex flex-wrap gap-2">
              {expert.offers.map((offer, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm rounded-lg"
                >
                  {offer.type === 'free' && t('search.pricing.free')}
                  {offer.type === 'paid' && `${offer.price} ${offer.currency}`}
                  {offer.type === 'negotiable' && t('search.pricing.negotiable')}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}

