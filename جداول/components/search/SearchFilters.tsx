'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { X } from 'lucide-react'

interface Filters {
  specialty: string
  keywords: string
  country: string
  pricing: string
}

interface SearchFiltersProps {
  filters: Filters
  onFiltersChange: (filters: Filters) => void
}

const specialties = {
  ar: ['تطوير برمجيات', 'تصميم جرافيكي', 'تسويق رقمي', 'استشارات', 'كتابة محتوى'],
  en: ['Software Development', 'Graphic Design', 'Digital Marketing', 'Consulting', 'Content Writing'],
}

const countries = {
  ar: ['السعودية', 'الإمارات', 'مصر', 'الأردن', 'لبنان'],
  en: ['Saudi Arabia', 'UAE', 'Egypt', 'Jordan', 'Lebanon'],
}

export function SearchFilters({ filters, onFiltersChange }: SearchFiltersProps) {
  const { t, language } = useLanguage()
  const specialtiesList = specialties[language]
  const countriesList = countries[language]

  const updateFilter = (key: keyof Filters, value: string) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const clearFilters = () => {
    onFiltersChange({
      specialty: '',
      keywords: '',
      country: '',
      pricing: 'all',
    })
  }

  const hasActiveFilters = filters.specialty || filters.keywords || filters.country || filters.pricing !== 'all'

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-neutral-900">
          {t('search.filter')}
        </h3>
        {hasActiveFilters && (
          <button
            onClick={clearFilters}
            className="text-sm text-primary-600 hover:text-primary-700 flex items-center gap-1"
          >
            <X className="w-4 h-4" />
            {language === 'ar' ? 'مسح' : 'Clear'}
          </button>
        )}
      </div>

      <div className="space-y-6">
        {/* Specialty */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            {t('search.specialty')}
          </label>
          <select
            value={filters.specialty}
            onChange={(e) => updateFilter('specialty', e.target.value)}
            className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">{language === 'ar' ? 'الكل' : 'All'}</option>
            {specialtiesList.map((spec) => (
              <option key={spec} value={spec}>
                {spec}
              </option>
            ))}
          </select>
        </div>

        {/* Keywords */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            {t('search.keywords')}
          </label>
          <input
            type="text"
            value={filters.keywords}
            onChange={(e) => updateFilter('keywords', e.target.value)}
            placeholder={language === 'ar' ? 'مثال: React, Design' : 'e.g., React, Design'}
            className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

        {/* Country */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            {t('search.country')}
          </label>
          <select
            value={filters.country}
            onChange={(e) => updateFilter('country', e.target.value)}
            className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          >
            <option value="">{language === 'ar' ? 'الكل' : 'All'}</option>
            {countriesList.map((country) => (
              <option key={country} value={country}>
                {country}
              </option>
            ))}
          </select>
        </div>

        {/* Pricing */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-2">
            {t('search.pricing')}
          </label>
          <div className="space-y-2">
            <label className="flex items-center">
              <input
                type="radio"
                name="pricing"
                value="all"
                checked={filters.pricing === 'all'}
                onChange={(e) => updateFilter('pricing', e.target.value)}
                className="w-4 h-4 text-primary-600 focus:ring-primary-500"
              />
              <span className="ms-2 text-sm text-neutral-700">{t('search.pricing.all')}</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="pricing"
                value="free"
                checked={filters.pricing === 'free'}
                onChange={(e) => updateFilter('pricing', e.target.value)}
                className="w-4 h-4 text-primary-600 focus:ring-primary-500"
              />
              <span className="ms-2 text-sm text-neutral-700">{t('search.pricing.free')}</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="pricing"
                value="paid"
                checked={filters.pricing === 'paid'}
                onChange={(e) => updateFilter('pricing', e.target.value)}
                className="w-4 h-4 text-primary-600 focus:ring-primary-500"
              />
              <span className="ms-2 text-sm text-neutral-700">{t('search.pricing.paid')}</span>
            </label>
            <label className="flex items-center">
              <input
                type="radio"
                name="pricing"
                value="negotiable"
                checked={filters.pricing === 'negotiable'}
                onChange={(e) => updateFilter('pricing', e.target.value)}
                className="w-4 h-4 text-primary-600 focus:ring-primary-500"
              />
              <span className="ms-2 text-sm text-neutral-700">{t('search.pricing.negotiable')}</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  )
}

