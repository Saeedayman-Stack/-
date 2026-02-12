'use client'

import Link from 'next/link'
import { useLanguage } from '@/contexts/LanguageContext'
import { MapPin, Star, Clock, CheckCircle, Sparkles, TrendingUp } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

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
  image?: string
  isVerified?: boolean
  isFeatured?: boolean
  responseTime?: string
  completionRate?: number
}

interface EnhancedExpertCardProps {
  expert: Expert
  index?: number
}

export function EnhancedExpertCard({ expert, index = 0 }: EnhancedExpertCardProps) {
  const { t, language } = useLanguage()
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="group"
    >
      <Link href={`/expert/${expert.id}`}>
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 hover:shadow-xl hover:border-primary-300 transition-all duration-300 relative overflow-hidden">
          {/* Featured Badge */}
          {expert.isFeatured && (
            <div className="absolute top-4 end-4 z-10">
              <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs font-semibold rounded-full shadow-lg">
                <Sparkles className="w-3 h-3" />
                {language === 'ar' ? 'مميز' : 'Featured'}
              </div>
            </div>
          )}

          {/* Verified Badge */}
          {expert.isVerified && (
            <div className="absolute top-4 start-4 z-10">
              <div className="w-8 h-8 bg-primary-600 rounded-full flex items-center justify-center shadow-lg">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
            </div>
          )}

          {/* Hover Gradient Overlay */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            initial={false}
            animate={{ opacity: isHovered ? 1 : 0 }}
          />

          <div className="flex flex-col sm:flex-row gap-6 relative z-0">
            {/* Avatar */}
            <div className="flex-shrink-0 relative">
              <motion.div
                className="w-24 h-24 rounded-xl bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg"
                whileHover={{ scale: 1.05, rotate: 2 }}
                transition={{ type: 'spring', stiffness: 300 }}
              >
                {expert.name.charAt(0)}
              </motion.div>
              {expert.completionRate && expert.completionRate > 90 && (
                <div className="absolute -bottom-2 -start-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-lg shadow-md">
                  {expert.completionRate}%
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-xl font-bold text-neutral-900 truncate">
                      {expert.name}
                    </h3>
                  </div>
                  <p className="text-neutral-600 mb-3 line-clamp-2">{expert.headline}</p>
                </div>
                <div className="flex items-center gap-1 text-primary-600 flex-shrink-0 ms-2">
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
                {expert.responseTime && (
                  <div className="flex items-center gap-1 text-green-600">
                    <TrendingUp className="w-4 h-4" />
                    <span>{expert.responseTime}</span>
                  </div>
                )}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-4">
                {expert.tags.slice(0, 5).map((tag, idx) => (
                  <motion.span
                    key={tag}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="px-3 py-1 bg-primary-50 text-primary-700 text-sm rounded-lg font-medium hover:bg-primary-100 transition-colors"
                  >
                    {tag}
                  </motion.span>
                ))}
                {expert.tags.length > 5 && (
                  <span className="px-3 py-1 bg-neutral-100 text-neutral-600 text-sm rounded-lg">
                    +{expert.tags.length - 5}
                  </span>
                )}
              </div>

              {/* Offers */}
              <div className="flex flex-wrap gap-2">
                {expert.offers.map((offer, index) => (
                  <motion.span
                    key={index}
                    whileHover={{ scale: 1.05 }}
                    className="px-3 py-1 bg-neutral-100 text-neutral-700 text-sm rounded-lg font-medium"
                  >
                    {offer.type === 'free' && t('search.pricing.free')}
                    {offer.type === 'paid' && `${offer.price} ${offer.currency}`}
                    {offer.type === 'negotiable' && t('search.pricing.negotiable')}
                  </motion.span>
                ))}
              </div>
            </div>
          </div>

          {/* Hover Action Button */}
          <motion.div
            className="absolute bottom-4 end-4"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
            transition={{ duration: 0.2 }}
          >
            <div className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold shadow-lg">
              {t('expert.request')}
            </div>
          </motion.div>
        </div>
      </Link>
    </motion.div>
  )
}

