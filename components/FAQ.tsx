'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const faqs = [
  {
    question: 'What areas do you serve?',
    answer: 'I am based in Algeria and primarily serve clients across the country. However, I am available for destination photography worldwide for weddings and special events.',
  },
  {
    question: 'How far in advance should I book?',
    answer: 'For weddings, I recommend booking 3-6 months in advance. For portraits and other sessions, 2-4 weeks notice is usually sufficient. However, I can accommodate last-minute requests based on availability.',
  },
  {
    question: 'Do you provide the raw photos?',
    answer: 'I provide professionally edited high-resolution images. Raw photos are not included in standard packages, but can be discussed for an additional fee.',
  },
  {
    question: 'What is your photography style?',
    answer: 'My style blends traditional Algerian aesthetics with modern techniques. I focus on natural, candid moments while also creating artistic compositions that celebrate our culture and heritage.',
  },
  {
    question: 'How long until I receive my photos?',
    answer: 'Turnaround time varies by package: Portraits (1 week), Events (2 weeks), Weddings (2-3 weeks). Rush delivery is available for an additional fee.',
  },
  {
    question: 'Do you travel for shoots?',
    answer: 'Yes! I travel throughout Algeria and internationally. Travel fees may apply depending on the location and duration of the shoot.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'I accept cash, bank transfer, and mobile payments (CCP, Baridi Mob). A 30% deposit is required to secure your booking, with the balance due on the shoot day.',
  },
  {
    question: 'Can I customize a package?',
    answer: 'Absolutely! Every client has unique needs. Contact me to discuss a custom package tailored specifically for your requirements and budget.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-12 bg-dark-lighter">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
            Frequently Asked <span className="text-gold">Questions</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            Everything you need to know about my photography services
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border border-white/10 rounded-lg overflow-hidden bg-dark hover:border-gold/50 transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold text-white pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gold flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-4 text-gray-400 leading-relaxed border-t border-white/10">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

