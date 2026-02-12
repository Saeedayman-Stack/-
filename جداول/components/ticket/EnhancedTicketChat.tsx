'use client'

import { useState, useRef, useEffect } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { Send, Paperclip, X, Star, Check, CheckCheck, Clock } from 'lucide-react'
import { format } from 'date-fns'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'

// Mock data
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
      read: true,
    },
    {
      id: '2',
      sender: 'expert',
      senderName: 'أحمد محمد',
      content: 'مرحباً، سأكون سعيداً بمساعدتك. هل يمكنك إعطائي المزيد من التفاصيل؟',
      timestamp: new Date('2024-01-15T10:15:00'),
      read: true,
    },
  ],
}

export function EnhancedTicketChat({ ticketId }: { ticketId: string }) {
  const { t, language } = useLanguage()
  const [ticket, setTicket] = useState(mockTicket)
  const [message, setMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showReviewModal, setShowReviewModal] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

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
      read: false,
    }

    setTicket({
      ...ticket,
      messages: [...ticket.messages, newMessage],
    })
    setMessage('')
    inputRef.current?.focus()

    // Simulate typing indicator
    setIsTyping(true)
    setTimeout(() => setIsTyping(false), 2000)
  }

  const handleCloseTicket = () => {
    if (confirm(language === 'ar' ? 'هل أنت متأكد من إغلاق التذكرة؟' : 'Are you sure you want to close this ticket?')) {
      setTicket({ ...ticket, status: 'closed' })
      setShowReviewModal(true)
      toast.success(language === 'ar' ? 'تم إغلاق التذكرة' : 'Ticket closed')
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Ticket Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-sm border border-neutral-200 p-6 mb-6"
        >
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
              <motion.span
                whileHover={{ scale: 1.05 }}
                className={`px-4 py-2 rounded-lg font-medium ${
                  ticket.status === 'open'
                    ? 'bg-green-100 text-green-700'
                    : 'bg-neutral-100 text-neutral-700'
                }`}
              >
                {ticket.status === 'open' ? t('ticket.status.open') : t('ticket.status.closed')}
              </motion.span>
              {ticket.status === 'open' && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleCloseTicket}
                  className="px-4 py-2 bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors font-medium"
                >
                  {t('ticket.close')}
                </motion.button>
              )}
            </div>
          </div>
          <div className="text-sm text-neutral-600">
            {language === 'ar' ? 'مع' : 'With'}: {ticket.expertName} •{' '}
            {format(ticket.createdAt, language === 'ar' ? 'dd MMM yyyy' : 'MMM dd, yyyy')}
          </div>
        </motion.div>

        {/* Chat Messages */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="bg-white rounded-2xl shadow-sm border border-neutral-200 mb-6"
        >
          <div className="p-6 border-b border-neutral-200">
            <h2 className="text-lg font-semibold text-neutral-900">{t('ticket.chat')}</h2>
          </div>

          <div className="h-[500px] overflow-y-auto p-6 space-y-4">
            <AnimatePresence>
              {ticket.messages.map((msg, index) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`flex ${msg.sender === 'client' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[70%] ${
                      msg.sender === 'client'
                        ? 'bg-primary-600 text-white'
                        : 'bg-neutral-100 text-neutral-900'
                    } rounded-2xl p-4 relative group`}
                  >
                    <div className="text-xs opacity-75 mb-1">{msg.senderName}</div>
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                    <div className="flex items-center justify-end gap-2 mt-2">
                      <span className="text-xs opacity-75">
                        {format(msg.timestamp, language === 'ar' ? 'HH:mm' : 'h:mm a')}
                      </span>
                      {msg.sender === 'client' && (
                        <div className="flex items-center">
                          {msg.read ? (
                            <CheckCheck className="w-3 h-3 opacity-75" />
                          ) : (
                            <Check className="w-3 h-3 opacity-75" />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {/* Typing Indicator */}
            {isTyping && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex justify-start"
              >
                <div className="bg-neutral-100 rounded-2xl p-4">
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 bg-neutral-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </motion.div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Message Input */}
          {ticket.status === 'open' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-6 border-t border-neutral-200"
            >
              <div className="flex items-end gap-3">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                >
                  <Paperclip className="w-5 h-5 text-neutral-600" />
                </motion.button>
                <textarea
                  ref={inputRef}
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
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="p-3 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                >
                  <Send className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Review Modal */}
      {showReviewModal && (
        <ReviewModal
          expertName={ticket.expertName}
          onClose={() => setShowReviewModal(false)}
          onSubmit={(rating, comment) => {
            console.log('Review submitted:', { rating, comment })
            setShowReviewModal(false)
            toast.success(language === 'ar' ? 'شكراً لتقييمك!' : 'Thank you for your review!')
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
  const [hoveredRating, setHoveredRating] = useState(0)
  const [comment, setComment] = useState('')

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6"
      >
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
              <motion.button
                key={star}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                onClick={() => setRating(star)}
                className="p-2"
              >
                <Star
                  className={`w-8 h-8 transition-colors ${
                    star <= (hoveredRating || rating)
                      ? 'fill-yellow-400 text-yellow-400'
                      : 'text-neutral-300'
                  }`}
                />
              </motion.button>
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
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onSubmit(rating, comment)}
            disabled={rating === 0}
            className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {t('review.submit')}
          </motion.button>
        </div>
      </motion.div>
    </motion.div>
  )
}

