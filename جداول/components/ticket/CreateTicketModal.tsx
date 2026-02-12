'use client'

import { useState } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { X } from 'lucide-react'
import { useRouter } from 'next/navigation'

interface CreateTicketModalProps {
  expertId: string
  expertName: string
  onClose: () => void
}

export function CreateTicketModal({ expertId, expertName, onClose }: CreateTicketModalProps) {
  const { t, language } = useLanguage()
  const router = useRouter()
  const [formData, setFormData] = useState({
    details: '',
    budget: '',
    pricingPreference: 'negotiable',
    preferredDate: '',
    phone: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(false)

  const validatePhone = (phone: string): boolean => {
    // International phone format validation
    const phoneRegex = /^\+?[1-9]\d{1,14}$/
    return phoneRegex.test(phone.replace(/\s/g, ''))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors: Record<string, string> = {}

    if (!formData.details.trim()) {
      newErrors.details = language === 'ar' ? 'تفاصيل الطلب مطلوبة' : 'Request details are required'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = t('ticket.phone.required')
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = language === 'ar' ? 'رقم الهاتف غير صحيح' : 'Invalid phone number format'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    // Simulate API call
    setTimeout(() => {
      setLoading(false)
      // Navigate to ticket page
      router.push(`/ticket/new-ticket-id`)
      onClose()
    }, 1000)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-neutral-200">
          <h2 className="text-2xl font-bold text-neutral-900">
            {t('ticket.create')} - {expertName}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-neutral-600" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Details */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              {t('ticket.details')} *
            </label>
            <textarea
              value={formData.details}
              onChange={(e) => {
                setFormData({ ...formData, details: e.target.value })
                setErrors({ ...errors, details: '' })
              }}
              rows={5}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                errors.details
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-neutral-300 focus:ring-primary-500 focus:border-primary-500'
              }`}
              placeholder={language === 'ar' ? 'وصف تفصيلي لطلبك...' : 'Detailed description of your request...'}
            />
            {errors.details && (
              <p className="mt-1 text-sm text-red-600">{errors.details}</p>
            )}
          </div>

          {/* Budget */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              {t('ticket.budget')}
            </label>
            <input
              type="text"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
              placeholder={language === 'ar' ? 'مثال: 5000 SAR' : 'e.g., 5000 SAR'}
            />
          </div>

          {/* Pricing Preference */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              {t('search.pricing')}
            </label>
            <select
              value={formData.pricingPreference}
              onChange={(e) => setFormData({ ...formData, pricingPreference: e.target.value })}
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="free">{t('search.pricing.free')}</option>
              <option value="paid">{t('search.pricing.paid')}</option>
              <option value="negotiable">{t('search.pricing.negotiable')}</option>
            </select>
          </div>

          {/* Preferred Date */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              {t('ticket.preferred.date')}
            </label>
            <input
              type="date"
              value={formData.preferredDate}
              onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
              className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              {t('ticket.phone')} *
            </label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) => {
                setFormData({ ...formData, phone: e.target.value })
                setErrors({ ...errors, phone: '' })
              }}
              className={`w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 ${
                errors.phone
                  ? 'border-red-500 focus:ring-red-200'
                  : 'border-neutral-300 focus:ring-primary-500 focus:border-primary-500'
              }`}
              placeholder={language === 'ar' ? '+966501234567' : '+1234567890'}
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
            )}
            <p className="mt-1 text-xs text-neutral-500">
              {language === 'ar' ? 'تنسيق دولي: +966501234567' : 'International format: +1234567890'}
            </p>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4 pt-4 border-t border-neutral-200">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2 text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors font-medium"
            >
              {language === 'ar' ? 'إلغاء' : 'Cancel'}
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (language === 'ar' ? 'جاري الإرسال...' : 'Sending...') : t('ticket.submit')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

