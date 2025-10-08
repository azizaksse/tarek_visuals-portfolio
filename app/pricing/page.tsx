'use client'

import { motion } from 'framer-motion'
import { Check, Sparkles } from 'lucide-react'
import Link from 'next/link'

const pricingPlans = [
  {
    name: 'Portrait Session',
    price: '15,000 DZD',
    duration: '1-2 Hours',
    features: [
      '20-30 Edited Photos',
      'Professional Lighting',
      'Studio or Outdoor Location',
      'Digital Delivery',
      '1 Week Turnaround',
    ],
    popular: false,
  },
  {
    name: 'Wedding Photography',
    price: '80,000 DZD',
    duration: 'Full Day',
    features: [
      '200+ Edited Photos',
      'Full Event Coverage',
      'Second Photographer',
      'Online Gallery',
      'Highlight Video',
      'USB with All Photos',
      '2 Week Turnaround',
    ],
    popular: true,
  },
  {
    name: 'Commercial Shoot',
    price: '50,000 DZD',
    duration: 'Half Day',
    features: [
      '50+ Professional Photos',
      'Product/Brand Photography',
      'Commercial Usage Rights',
      'Professional Editing',
      'Same Week Delivery',
    ],
    popular: false,
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-dark via-dark-lighter to-dark pt-20 lg:pt-0">
      {/* Page Header */}
      <div className="py-12 sm:py-20 px-4 sm:px-6 text-center">
        <motion.h1
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-3xl sm:text-4xl md:text-6xl font-bold mb-3 sm:mb-4"
        >
          <span className="text-white">Photography</span> <span className="text-gold">Pricing</span>
        </motion.h1>
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto mb-6"
        >
          Professional photography services in Algeria with competitive pricing
        </motion.p>
        
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-gradient-to-r from-gold via-gold-dark to-gold text-white font-bold rounded-lg hover:shadow-xl hover:shadow-gold/50 transition-all duration-300 shadow-lg shadow-gold/30 border-2 border-gold active:scale-95"
          >
            Get a Quote
          </Link>
        </motion.div>
      </div>

      {/* Pricing Cards */}
      <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              className={`relative rounded-2xl p-6 sm:p-8 transition-all duration-300 ${
                plan.popular
                  ? 'bg-gradient-to-br from-gold/30 via-gold/20 to-dark-lighter border-2 border-gold shadow-2xl shadow-gold/30'
                  : 'bg-dark-lighter border border-white/10 hover:border-gold/30 hover:shadow-lg hover:shadow-gold/10'
              }`}
            >
              {/* Most Popular Badge */}
              {plan.popular && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring' }}
                  className="absolute -top-3 left-1/2 -translate-x-1/2 z-10"
                >
                  <span className="bg-gradient-to-r from-gold via-gold-dark to-gold text-white px-5 py-2 rounded-full text-xs sm:text-sm font-bold flex items-center gap-2 shadow-lg shadow-gold/50 border border-gold">
                    <Sparkles className="w-4 h-4 fill-current animate-pulse" />
                    MOST POPULAR
                    <Sparkles className="w-4 h-4 fill-current animate-pulse" />
                  </span>
                </motion.div>
              )}

              <div className={`${plan.popular ? 'mt-4' : 'mt-0'}`}>
                <h3 className={`text-xl sm:text-2xl font-bold mb-3 ${plan.popular ? 'text-gold' : 'text-white'}`}>
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span className={`text-3xl sm:text-5xl font-bold ${plan.popular ? 'text-white' : 'text-white'}`}>
                    {plan.price}
                  </span>
                  <span className="text-gray-400 text-xs sm:text-sm block mt-1">
                    {plan.duration}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 + index * 0.15 + idx * 0.05 }}
                      className="flex items-start gap-3 text-gray-300"
                    >
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${plan.popular ? 'text-gold' : 'text-white'}`} />
                      <span className="text-sm leading-relaxed">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Link
                    href="/#contact"
                    className={`w-full block text-center py-3 sm:py-4 rounded-lg font-bold transition-all duration-300 shadow-lg ${
                      plan.popular
                        ? 'bg-gradient-to-r from-gold via-gold-dark to-gold text-white hover:shadow-xl hover:shadow-gold/50 border-2 border-gold'
                        : 'bg-gradient-to-r from-gray-700 to-gray-800 text-white hover:from-gold/80 hover:to-gold-dark/80 border-2 border-gray-600 hover:border-gold'
                    }`}
                  >
                    Book Now
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Custom Pricing Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12 max-w-2xl mx-auto bg-gold/10 border border-gold/30 rounded-xl p-6"
        >
          <p className="text-gray-300 text-sm sm:text-base">
            💡 <span className="text-gold font-semibold">Need a custom package?</span> Contact me for personalized photography solutions tailored to your needs.
            All prices are in <span className="text-gold">Algerian Dinar (DZD)</span>.
          </p>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 bg-gradient-to-b from-dark via-dark-lighter to-black border-t border-gold/30 mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            {/* About */}
            <div>
              <h3 className="text-gold font-semibold text-lg mb-4">tarek_visuals</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Algerian photographer capturing the beauty of life through lens. 
                Based in Algeria, serving worldwide.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-gold font-semibold text-lg mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/" className="text-gray-400 hover:text-gold transition-colors">Home</Link></li>
                <li><Link href="/gallery" className="text-gray-400 hover:text-gold transition-colors">Gallery</Link></li>
                <li><Link href="/pricing" className="text-gray-400 hover:text-gold transition-colors">Pricing</Link></li>
                <li><Link href="/about" className="text-gray-400 hover:text-gold transition-colors">About</Link></li>
                <li><Link href="/#contact" className="text-gray-400 hover:text-gold transition-colors">Contact</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-gold font-semibold text-lg mb-4">Services</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Wedding Photography</li>
                <li>Portrait Sessions</li>
                <li>Event Coverage</li>
                <li>Commercial Photography</li>
                <li>Photo Editing</li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-gold font-semibold text-lg mb-4">Contact</h3>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>📧 hello@tarekvisuals.com</li>
                <li>📞 <a href="tel:+213782104366" className="hover:text-gold transition-colors">+213 782 10 43 66</a></li>
                <li>📍 Algeria</li>
                <li className="pt-3 flex gap-3">
                  <a href="https://www.instagram.com/tarek_visuals/" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Instagram</a>
                  <a href="https://www.tiktok.com/@tarek_visuals" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">TikTok</a>
                  <a href="https://www.facebook.com/tarek.benzahia.2025" target="_blank" rel="noopener noreferrer" className="hover:text-gold transition-colors">Facebook</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="pt-6 sm:pt-8 border-t border-gold/20 text-center">
            <div className="flex flex-wrap justify-center gap-4 mb-4 text-sm">
              <Link href="/privacy" className="text-gray-400 hover:text-gold transition-colors">Privacy Policy</Link>
              <span className="text-gray-600">•</span>
              <Link href="/terms" className="text-gray-400 hover:text-gold transition-colors">Terms of Service</Link>
            </div>
            <p className="text-gray-400 text-sm">
              &copy; 2025 <span className="text-gold">tarek_visuals</span> - Algerian Photography Excellence
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
