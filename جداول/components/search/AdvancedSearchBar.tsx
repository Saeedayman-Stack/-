'use client'

import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { Search, X, Clock, TrendingUp } from 'lucide-react'
import { useAppStore } from '@/store/useAppStore'
import { motion, AnimatePresence } from 'framer-motion'
import { useRouter } from 'next/navigation'

const suggestions = {
  ar: [
    'مطور تطبيقات',
    'مصمم جرافيك',
    'تسويق رقمي',
    'استشارات',
    'كتابة محتوى',
  ],
  en: [
    'Mobile Developer',
    'Graphic Designer',
    'Digital Marketing',
    'Consulting',
    'Content Writing',
  ],
}

export function AdvancedSearchBar() {
  const { t, language } = useLanguage()
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [isFocused, setIsFocused] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { searchHistory, addSearchHistory } = useAppStore()
  const suggestionsList = suggestions[language]

  const handleSearch = (searchQuery?: string) => {
    const finalQuery = searchQuery || query
    if (finalQuery.trim()) {
      addSearchHistory(finalQuery)
      router.push(`/search?q=${encodeURIComponent(finalQuery)}`)
      setShowSuggestions(false)
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    } else if (e.key === 'Escape') {
      setShowSuggestions(false)
      inputRef.current?.blur()
    }
  }

  const filteredHistory = searchHistory.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  )

  const filteredSuggestions = suggestionsList.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      <div className="relative">
        <div className="absolute inset-y-0 start-0 flex items-center ps-4 pointer-events-none">
          <Search className="w-5 h-5 text-neutral-400" />
        </div>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setShowSuggestions(true)
          }}
          onFocus={() => {
            setIsFocused(true)
            setShowSuggestions(true)
          }}
          onBlur={() => {
            setIsFocused(false)
            // Delay to allow clicks on suggestions
            setTimeout(() => setShowSuggestions(false), 200)
          }}
          onKeyDown={handleKeyPress}
          placeholder={t('search.placeholder')}
          className="w-full ps-12 pe-24 py-4 text-lg border-2 border-neutral-200 rounded-2xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 transition-all bg-white shadow-sm"
        />
        {query && (
          <button
            onClick={() => {
              setQuery('')
              inputRef.current?.focus()
            }}
            className="absolute inset-y-0 end-12 flex items-center pe-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-neutral-400" />
          </button>
        )}
        <button
          onClick={() => handleSearch()}
          className="absolute inset-y-0 end-0 flex items-center pe-2"
        >
          <div className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2.5 rounded-xl transition-colors font-medium shadow-lg hover:shadow-xl">
            {t('hero.search.cta')}
          </div>
        </button>
      </div>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && (query || searchHistory.length > 0 || filteredSuggestions.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-2xl border border-neutral-200 z-50 max-h-96 overflow-y-auto"
          >
            {/* Search History */}
            {searchHistory.length > 0 && filteredHistory.length > 0 && (
              <div className="p-2">
                <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-neutral-500 uppercase">
                  <Clock className="w-4 h-4" />
                  {language === 'ar' ? 'البحث السابق' : 'Recent Searches'}
                </div>
                {filteredHistory.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setQuery(item)
                      handleSearch(item)
                    }}
                    className="w-full text-start px-4 py-2 hover:bg-neutral-50 rounded-lg transition-colors flex items-center justify-between group"
                  >
                    <span className="text-neutral-700">{item}</span>
                    <X className="w-4 h-4 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            )}

            {/* Suggestions */}
            {filteredSuggestions.length > 0 && (
              <div className="p-2 border-t border-neutral-200">
                <div className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-neutral-500 uppercase">
                  <TrendingUp className="w-4 h-4" />
                  {language === 'ar' ? 'اقتراحات' : 'Suggestions'}
                </div>
                {filteredSuggestions.map((item, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setQuery(item)
                      handleSearch(item)
                    }}
                    className="w-full text-start px-4 py-2 hover:bg-neutral-50 rounded-lg transition-colors text-neutral-700"
                  >
                    {item}
                  </button>
                ))}
              </div>
            )}

            {/* No Results */}
            {query && filteredHistory.length === 0 && filteredSuggestions.length === 0 && (
              <div className="p-8 text-center text-neutral-500">
                {language === 'ar' ? 'لا توجد نتائج' : 'No results found'}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

