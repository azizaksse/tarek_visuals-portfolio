'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Amina & Karim',
    role: 'Wedding Clients',
    image: '👰🏻',
    rating: 5,
    text: 'Tarek captured our wedding beautifully! His understanding of Algerian traditions combined with modern techniques gave us stunning photos we will treasure forever.',
  },
  {
    name: 'Yasmine Benali',
    role: 'Portrait Session',
    image: '👩🏻',
    rating: 5,
    text: 'Professional, creative, and patient. Tarek made me feel comfortable during the entire session. The photos exceeded my expectations!',
  },
  {
    name: 'Sofiane M.',
    role: 'Commercial Client',
    image: '👨🏻‍💼',
    rating: 5,
    text: 'Outstanding work for our business! Tarek delivered high-quality photos that perfectly showcased our products. Highly recommend!',
  },
  {
    name: 'Fatima K.',
    role: 'Event Photography',
    image: '🎉',
    rating: 5,
    text: 'Captured every special moment of our family celebration. His attention to detail and ability to blend into the background is impressive.',
  },
]

export default function Testimonials() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-12 bg-gradient-to-b from-dark via-dark-lighter to-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
            Client <span className="text-gold">Testimonials</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg">
            What my clients say about working with me
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative bg-dark-lighter border border-gold/20 rounded-xl p-6 hover:border-gold/50 transition-all duration-300"
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-gold/20" />
              
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold/20 to-gold/10 flex items-center justify-center text-2xl border-2 border-gold/30">
                  {testimonial.image}
                </div>
                <div>
                  <h4 className="font-semibold text-white">{testimonial.name}</h4>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-gold fill-gold" />
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed text-sm sm:text-base">
                &ldquo;{testimonial.text}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

