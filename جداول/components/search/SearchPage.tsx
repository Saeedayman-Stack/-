'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { AdvancedFilters } from './AdvancedFilters'
import { EnhancedExpertCard } from '@/components/expert/EnhancedExpertCard'
import { Search, Loader2 } from 'lucide-react'

// Mock data - replace with API call
const mockExperts = [
  {
    id: '1',
    name: 'أحمد محمد',
    headline: 'مطور تطبيقات موبايل متخصص',
    yearsExperience: 8,
    country: 'السعودية',
    city: 'الرياض',
    tags: ['React Native', 'Flutter', 'iOS', 'Android', 'UI/UX'],
    rating: 4.8,
    reviewsCount: 127,
    offers: [
      { type: 'free', price: 0, currency: 'SAR' },
      { type: 'paid', price: 500, currency: 'SAR' },
      { type: 'negotiable', price: null, currency: 'SAR' },
    ],
    image: '/api/placeholder/150/150',
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    headline: 'Digital Marketing Strategist',
    yearsExperience: 12,
    country: 'United States',
    city: 'New York',
    tags: ['SEO', 'Content Marketing', 'Social Media', 'Analytics'],
    rating: 4.9,
    reviewsCount: 203,
    offers: [
      { type: 'paid', price: 150, currency: 'USD' },
      { type: 'negotiable', price: null, currency: 'USD' },
    ],
    image: '/api/placeholder/150/150',
  },
]

export function SearchPage() {
  const { t, language } = useLanguage()
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    specialty: '',
    keywords: '',
    country: '',
    pricing: 'all',
  })
  const [experts, setExperts] = useState(mockExperts)
  const [loading, setLoading] = useState(false)

  const handleSearch = () => {
    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute inset-y-0 start-0 flex items-center ps-4 pointer-events-none">
              <Search className="w-5 h-5 text-neutral-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
              placeholder={t('search.placeholder')}
              className="w-full ps-12 pe-4 py-4 text-lg border-2 border-neutral-200 rounded-2xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all bg-white shadow-sm"
            />
            <button
              onClick={handleSearch}
              className="absolute inset-y-0 end-0 flex items-center pe-2"
            >
              <div className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-xl transition-colors font-medium">
                {t('search.filter')}
              </div>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <AdvancedFilters filters={filters} onFiltersChange={setFilters} />
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-neutral-900">
                {t('search.results')} ({experts.length})
              </h2>
            </div>

            {loading ? (
              <div className="flex items-center justify-center py-20">
                <Loader2 className="w-8 h-8 text-primary-600 animate-spin" />
              </div>
            ) : experts.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-neutral-600 text-lg">
                  {language === 'ar'
                    ? 'لا توجد نتائج'
                    : 'No results found'}
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                {experts.map((expert, index) => (
                  <EnhancedExpertCard key={expert.id} expert={expert} index={index} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

