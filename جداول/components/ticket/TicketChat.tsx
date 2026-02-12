'use client'

import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { Send, Paperclip, X, Star } from 'lucide-react'
import { format } from 'date-fns'

// Mock data - replace with API call
const mockTicket = {
  id: 'ticket-123',
  expertName: 'أحمد محمد',
  clientName: 'محمد علي',
  status: 'open' as 'open' | 'closed',
  subject: 'تطوير تطبيق موبايل',
  createdAt: new Date('2024-01-15'),
  messages: [
    {
      id: '1',
      sender: 'client',
      senderName: 'محمد علي',
      content: 'مرحباً، أريد تطوير تطبيق موبايل بسيط',
      timestamp: new Date('2024-01-15T10:00:00'),
    },
    {
      id: '2',
      sender: 'expert',
      senderName: 'أحمد محمد',
      content: 'مرحباً، سأكون سعيداً بمساعدتك. هل يمكنك إعطائي المزيد من التفاصيل؟',
      timestamp: new Date('2024-01-15T10:15:00'),
    },
  ],
}

export function TicketChat({ ticketId }: { ticketId: string }) {
  const { t, language } = useLanguage()
  const [ticket, setTicket] = useState(mockTicket)
  const [message, setMessage] = useState('')
  const [showReviewModal, setShowReviewModal] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [ticket.messages])

  const handleSendMessage = () => {
    if (!message.trim()) return

    const newMessage = {
      id: Date.now().toString(),
      sender: 'client' as const,
      senderName: ticket.clientName,
      content: message,
      timestamp: new Date(),
    }

    setTicket({
      ...ticket,
      messages: [...ticket.messages, newMessage],
    })
    setMessage('')
  }

  const handleCloseTicket = () => {
    if (confirm(language === 'ar' ? 'هل أنت متأكد من إغلاق التذكرة؟' : 'Are you sure you want to close this ticket?')) {
      setTicket({ ...ticket, status: 'closed' })
      setShowReviewModal(true)
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Ticket Header */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold text-neutral-900 mb-2">
                {ticket.subject}
              </h1>
              <p className="text-sm text-neutral-600">
                {language === 'ar' ? 'رقم التذكرة' : 'Ticket #'}: {ticket.id}
              </p>
            </div>
            <div className="flex items-center gap-4">
              <span
                className={`px-4 py-2 rounded-lg font-medium ${
                  ticket.status === 'open'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-neutral-100 text-neutral-700'
                }`}
              >
                {ticket.status === 'open' ? t('ticket.status.open') : t('ticket.status.closed')}
              </span>
              {ticket.status === 'open' && (
                <button
                  onClick={handleCloseTicket}
                  className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors font-medium"
                >
                  {t('ticket.close')}
                </button>
              )}
            </div>
          </div>
          <div className="text-sm text-neutral-600">
            {language === 'ar' ? 'مع' : 'With'}: {ticket.expertName} •{' '}
            {format(ticket.createdAt, language === 'ar' ? 'dd MMM yyyy' : 'MMM dd, yyyy')}
          </div>
        </div>

        {/* Chat Messages */}
        <div className="bg-white rounded-2xl shadow-sm border border-neutral-200 mb-6">
          <div className="p-6 border-b border-neutral-200">
            <h2 className="text-lg font-semibold text-neutral-900">{t('ticket.chat')}</h2>
          </div>

          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            {ticket.messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.sender === 'client' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] ${
                    msg.sender === 'client'
                      ? 'bg-primary-600 text-white'
                      : 'bg-neutral-100 text-neutral-900'
                  } rounded-2xl p-4`}
                >
                  <div className="text-xs opacity-75 mb-1">{msg.senderName}</div>
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                  <div className="text-xs opacity-75 mt-2">
                    {format(msg.timestamp, language === 'ar' ? 'HH:mm' : 'h:mm a')}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          {ticket.status === 'open' && (
            <div className="p-6 border-t border-neutral-200">
              <div className="flex items-end gap-3">
                <button className="p-2 hover:bg-neutral-100 rounded-lg transition-colors">
                  <Paperclip className="w-5 h-5 text-neutral-600" />
                </button>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage()
                    }
                  }}
                  rows={3}
                  placeholder={t('ticket.send.message')}
                  className="flex-1 px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="p-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <ReviewModal
          expertName={ticket.expertName}
          onClose={() => setShowReviewModal(false)}
          onSubmit={(rating, comment) => {
            console.log('Review submitted:', { rating, comment })
            setShowReviewModal(false)
          }}
        />
      )}
    </div>
  )
}

function ReviewModal({
  expertName,
  onClose,
  onSubmit,
}: {
  expertName: string
  onClose: () => void
  onSubmit: (rating: number, comment: string) => void
}) {
  const { t, language } = useLanguage()
  const [rating, setRating] = useState(0)
  const [comment, setComment] = useState('')

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">{t('review.title')}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-neutral-600" />
          </button>
        </div>

        <div className="mb-6">
          <p className="text-neutral-700 mb-4">
            {language === 'ar' ? 'قيم' : 'Rate'} {expertName}
          </p>
          <div className="flex items-center gap-2 mb-4">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="p-2 hover:scale-110 transition-transform"
              >
                <Star
                  className={`w-8 h-8 ${
                    star <= rating
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-neutral-300'
                  }`}
                />
              </button>
            ))}
          </div>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            rows={4}
            placeholder={t('review.comment')}
            className="w-full px-4 py-3 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          />
        </div>

        <div className="flex items-center justify-end gap-4">
          <button
            onClick={onClose}
            className="px-6 py-2 text-neutral-700 hover:bg-neutral-100 rounded-lg transition-colors font-medium"
          >
            {language === 'ar' ? 'إلغاء' : 'Cancel'}
          </button>
          <button
            onClick={() => onSubmit(rating, comment)}
            disabled={rating === 0}
            className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('review.submit')}
          </button>
        </div>
      </div>
    </div>
  )
}

