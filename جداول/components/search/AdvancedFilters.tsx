'use client'

import { useLanguage } from '@/contexts/LanguageContext'
import { X, Save, Bookmark, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { useAppStore } from '@/store/useAppStore'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'

interface Filters {
  specialty: string
  keywords: string
  country: string
  pricing: string
}

interface AdvancedFiltersProps {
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

export function AdvancedFilters({ filters, onFiltersChange }: AdvancedFiltersProps) {
  const { t, language } = useLanguage()
  const { savedFilters, saveFilter, removeSavedFilter } = useAppStore()
  const [showSaveDialog, setShowSaveDialog] = useState(false)
  const [filterName, setFilterName] = useState('')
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
    toast.success(language === 'ar' ? 'تم مسح الفلاتر' : 'Filters cleared')
  }

  const handleSaveFilter = () => {
    if (!filterName.trim()) {
      toast.error(language === 'ar' ? 'يرجى إدخال اسم للفلتر' : 'Please enter a filter name')
      return
    }
    saveFilter(filterName, filters)
    toast.success(language === 'ar' ? 'تم حفظ الفلتر' : 'Filter saved')
    setFilterName('')
    setShowSaveDialog(false)
  }

  const handleLoadFilter = (name: string) => {
    const saved = savedFilters[name]
    if (saved) {
      onFiltersChange(saved)
      toast.success(language === 'ar' ? 'تم تحميل الفلتر' : 'Filter loaded')
    }
  }

  const hasActiveFilters = filters.specialty || filters.keywords || filters.country || filters.pricing !== 'all'

  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6 sticky top-24">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
          {t('search.filter')}
        </h3>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
              title={language === 'ar' ? 'مسح' : 'Clear'}
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            onClick={() => setShowSaveDialog(true)}
            className="p-2 text-neutral-600 dark:text-neutral-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
            title={language === 'ar' ? 'حفظ الفلتر' : 'Save filter'}
          >
            <Save className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Saved Filters */}
      {Object.keys(savedFilters).length > 0 && (
        <div className="mb-6 p-4 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
          <div className="text-xs font-semibold text-neutral-600 dark:text-neutral-400 mb-2 uppercase">
            {language === 'ar' ? 'فلاتر محفوظة' : 'Saved Filters'}
          </div>
          <div className="space-y-2">
            {Object.keys(savedFilters).map((name) => (
              <div key={name} className="flex items-center justify-between group">
                <button
                  onClick={() => handleLoadFilter(name)}
                  className="flex items-center gap-2 text-sm text-neutral-700 dark:text-neutral-300 hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex-1"
                >
                  <Bookmark className="w-3 h-3" />
                  {name}
                </button>
                <button
                  onClick={() => {
                    removeSavedFilter(name)
                    toast.success(language === 'ar' ? 'تم حذف الفلتر' : 'Filter deleted')
                  }}
                  className="p-1 text-neutral-400 hover:text-red-600 dark:hover:text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="space-y-6">
        {/* Specialty */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            {t('search.specialty')}
          </label>
          <select
            value={filters.specialty}
            onChange={(e) => updateFilter('specialty', e.target.value)}
            className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-neutral-700 dark:text-white"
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
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            {t('search.keywords')}
          </label>
          <input
            type="text"
            value={filters.keywords}
            onChange={(e) => updateFilter('keywords', e.target.value)}
            placeholder={language === 'ar' ? 'مثال: React, Design' : 'e.g., React, Design'}
            className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-neutral-700 dark:text-white"
          />
        </div>

        {/* Country */}
        <div>
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            {t('search.country')}
          </label>
          <select
            value={filters.country}
            onChange={(e) => updateFilter('country', e.target.value)}
            className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-neutral-700 dark:text-white"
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
          <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-2">
            {t('search.pricing')}
          </label>
          <div className="space-y-2">
            {[
              { value: 'all', label: t('search.pricing.all') },
              { value: 'free', label: t('search.pricing.free') },
              { value: 'paid', label: t('search.pricing.paid') },
              { value: 'negotiable', label: t('search.pricing.negotiable') },
            ].map((option) => (
              <label key={option.value} className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  name="pricing"
                  value={option.value}
                  checked={filters.pricing === option.value}
                  onChange={(e) => updateFilter('pricing', e.target.value)}
                  className="w-4 h-4 text-primary-600 focus:ring-primary-500"
                />
                <span className="ms-2 text-sm text-neutral-700 dark:text-neutral-300">
                  {option.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Save Filter Dialog */}
      <AnimatePresence>
        {showSaveDialog && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setShowSaveDialog(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl max-w-md w-full p-6"
            >
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
                {language === 'ar' ? 'حفظ الفلتر' : 'Save Filter'}
              </h3>
              <input
                type="text"
                value={filterName}
                onChange={(e) => setFilterName(e.target.value)}
                placeholder={language === 'ar' ? 'اسم الفلتر' : 'Filter name'}
                className="w-full px-4 py-2 border border-neutral-300 dark:border-neutral-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 dark:bg-neutral-700 dark:text-white mb-4"
                autoFocus
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    handleSaveFilter()
                  }
                }}
              />
              <div className="flex items-center justify-end gap-4">
                <button
                  onClick={() => setShowSaveDialog(false)}
                  className="px-4 py-2 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg transition-colors"
                >
                  {language === 'ar' ? 'إلغاء' : 'Cancel'}
                </button>
                <button
                  onClick={handleSaveFilter}
                  className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
                >
                  {language === 'ar' ? 'حفظ' : 'Save'}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

