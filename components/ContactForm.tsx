'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { motion } from 'framer-motion'
import { Send, Mail, User, MessageSquare, CheckCircle, AlertCircle } from 'lucide-react'

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name is too long'),
  email: z.string().email('Invalid email address'),
  subject: z.string().min(5, 'Subject must be at least 5 characters').max(100, 'Subject is too long'),
  message: z.string().min(20, 'Message must be at least 20 characters').max(1000, 'Message is too long'),
})

type ContactFormData = z.infer<typeof contactSchema>

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')

    try {
      // Simulate API call - Replace with actual email integration
      await new Promise((resolve) => setTimeout(resolve, 2000))
      
      console.log('Form submitted:', data)
      
      // In production, replace with actual email service like:
      // await fetch('/api/contact', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(data),
      // })

      setSubmitStatus('success')
      reset()

      // Reset success message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    } catch (error) {
      console.error('Error submitting form:', error)
      setSubmitStatus('error')

      // Reset error message after 5 seconds
      setTimeout(() => {
        setSubmitStatus('idle')
      }, 5000)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name Field */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
            Your Name
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <User className="w-5 h-5 text-gray-500" />
            </div>
            <input
              {...register('name')}
              type="text"
              id="name"
              className={`w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-dark-lighter border rounded-lg focus:outline-none focus:ring-2 transition-all text-white ${
                errors.name
                  ? 'border-red-500 focus:ring-red-500/50'
                  : 'border-white/10 focus:ring-white/50 focus:border-white/30'
              }`}
              placeholder="John Doe"
            />
          </div>
          {errors.name && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.name.message}
            </p>
          )}
        </motion.div>

        {/* Email Field */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
            Email Address
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className="w-5 h-5 text-gray-500" />
            </div>
            <input
              {...register('email')}
              type="email"
              id="email"
              className={`w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-dark-lighter border rounded-lg focus:outline-none focus:ring-2 transition-all text-white ${
                errors.email
                  ? 'border-red-500 focus:ring-red-500/50'
                  : 'border-white/10 focus:ring-white/50 focus:border-white/30'
              }`}
              placeholder="john@example.com"
            />
          </div>
          {errors.email && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.email.message}
            </p>
          )}
        </motion.div>

        {/* Subject Field */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
            Subject
          </label>
          <input
            {...register('subject')}
            type="text"
            id="subject"
            className={`w-full px-4 py-2.5 sm:py-3 text-sm sm:text-base bg-dark-lighter border rounded-lg focus:outline-none focus:ring-2 transition-all text-white ${
              errors.subject
                ? 'border-red-500 focus:ring-red-500/50'
                : 'border-white/10 focus:ring-white/50 focus:border-white/30'
            }`}
            placeholder="Photography Inquiry"
          />
          {errors.subject && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.subject.message}
            </p>
          )}
        </motion.div>

        {/* Message Field */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
            Message
          </label>
          <div className="relative">
            <div className="absolute top-3 left-0 pl-4 pointer-events-none">
              <MessageSquare className="w-5 h-5 text-gray-500" />
            </div>
            <textarea
              {...register('message')}
              id="message"
              rows={5}
              className={`w-full pl-10 sm:pl-12 pr-4 py-2.5 sm:py-3 text-sm sm:text-base bg-dark-lighter border rounded-lg focus:outline-none focus:ring-2 transition-all resize-none text-white ${
                errors.message
                  ? 'border-red-500 focus:ring-red-500/50'
                  : 'border-white/10 focus:ring-white/50 focus:border-white/30'
              }`}
              placeholder="Tell me about your project..."
            />
          </div>
          {errors.message && (
            <p className="mt-2 text-sm text-red-400 flex items-center gap-1">
              <AlertCircle className="w-4 h-4" />
              {errors.message.message}
            </p>
          )}
        </motion.div>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full py-3 sm:py-4 rounded-lg font-bold text-base sm:text-lg transition-all duration-300 flex items-center justify-center gap-2 active:scale-95 shadow-lg ${
              isSubmitting
                ? 'bg-gray-600 cursor-not-allowed text-white'
                : 'bg-gradient-to-r from-gold via-gold-dark to-gold text-white hover:shadow-xl hover:shadow-gold/50 border-2 border-gold'
            }`}
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                Sending...
              </>
            ) : (
              <>
                Send Message
                <Send className="w-5 h-5" />
              </>
            )}
          </button>
        </motion.div>

        {/* Success/Error Messages */}
        {submitStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-green-500/20 border border-green-500 rounded-lg flex items-center gap-3 text-green-400"
          >
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <p>Thank you! Your message has been sent successfully. I&apos;ll get back to you soon.</p>
          </motion.div>
        )}

        {submitStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 bg-red-500/20 border border-red-500 rounded-lg flex items-center gap-3 text-red-400"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>Oops! Something went wrong. Please try again later or email me directly.</p>
          </motion.div>
        )}
      </form>

      {/* Additional Contact Info */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-8 pt-8 border-t border-white/10"
      >
        <div className="flex flex-wrap gap-4 sm:gap-6 justify-center text-gray-400 text-sm sm:text-base">
          <a
            href="mailto:hello@tarekvisuals.com"
            className="flex items-center gap-2 hover:text-gold transition-colors"
          >
            <Mail className="w-5 h-5" />
            <span className="hidden sm:inline">hello@tarekvisuals.com</span>
            <span className="sm:hidden">Email</span>
          </a>
          <a
            href="tel:+213782104366"
            className="flex items-center gap-2 hover:text-gold transition-colors"
          >
            📞
            <span>+213 782 10 43 66</span>
          </a>
          <a
            className="flex items-center gap-2 text-gray-400"
          >
            📍
            <span>Algeria</span>
          </a>
        </div>
      </motion.div>
    </div>
  )
}
