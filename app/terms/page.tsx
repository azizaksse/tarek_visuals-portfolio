'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-dark via-dark-lighter to-dark pt-20 lg:pt-0">
      <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
              Terms of <span className="text-gold">Service</span>
            </h1>
            <p className="text-gray-400">Last updated: October 8, 2025</p>
          </motion.div>

          <div className="space-y-8 text-gray-300">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Agreement to Terms</h2>
              <p className="leading-relaxed">
                By booking photography services with tarek_visuals, you agree to be bound by these Terms of Service. 
                Please read them carefully before making a booking.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Booking & Payment</h2>
              <ul className="list-disc list-inside space-y-2 leading-relaxed">
                <li>A 30% non-refundable deposit is required to secure your booking</li>
                <li>The remaining balance is due on the day of the shoot</li>
                <li>Accepted payment methods: Cash, Bank Transfer, CCP, Baridi Mob</li>
                <li>Late payment may result in delayed photo delivery</li>
                <li>All prices are in Algerian Dinar (DZD) unless otherwise stated</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Cancellation Policy</h2>
              <ul className="list-disc list-inside space-y-2 leading-relaxed">
                <li><strong className="text-white">30+ days before:</strong> Full refund minus deposit</li>
                <li><strong className="text-white">15-29 days before:</strong> 50% refund</li>
                <li><strong className="text-white">Less than 15 days:</strong> No refund</li>
                <li>Emergency rescheduling will be accommodated when possible</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Photography Session</h2>
              <ul className="list-disc list-inside space-y-2 leading-relaxed">
                <li>Client must arrive on time; late arrivals reduce session time</li>
                <li>Weather-dependent outdoor shoots may be rescheduled</li>
                <li>Client is responsible for securing necessary permits/permissions for locations</li>
                <li>tarek_visuals reserves the right to refuse service in unsafe conditions</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Photo Delivery & Editing</h2>
              <ul className="list-disc list-inside space-y-2 leading-relaxed">
                <li>Edited photos delivered within the timeframe specified in your package</li>
                <li>Photos delivered via online gallery or USB drive</li>
                <li>Minor editing and color correction included</li>
                <li>Extensive retouching available at additional cost</li>
                <li>We retain the right to select which photos are delivered</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Copyright & Usage</h2>
              <ul className="list-disc list-inside space-y-2 leading-relaxed">
                <li>tarek_visuals retains copyright to all images</li>
                <li>Clients receive personal usage rights for all delivered photos</li>
                <li>Commercial use of photos requires written permission</li>
                <li>Credit to tarek_visuals appreciated when sharing on social media</li>
                <li>We may use photos for portfolio, marketing, and social media</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Liability</h2>
              <p className="leading-relaxed">
                While we take every precaution to safeguard your images, tarek_visuals is not liable for 
                loss of images due to equipment failure, data corruption, or acts of nature. We maintain 
                backup systems, but clients are encouraged to backup their own copies.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Disputes</h2>
              <p className="leading-relaxed">
                Any disputes will be resolved through friendly negotiation. If unresolved, disputes will be 
                handled according to Algerian law.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Contact</h2>
              <p className="leading-relaxed mb-4">
                For questions about these terms, please contact:
              </p>
              <ul className="space-y-2 text-gold">
                <li>📧 hello@tarekvisuals.com</li>
                <li>📞 <a href="tel:+213782104366" className="hover:text-gold-light transition-colors">+213 782 10 43 66</a></li>
              </ul>
            </section>
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gold via-gold-dark to-gold text-white font-bold rounded-lg hover:shadow-xl hover:shadow-gold/50 transition-all duration-300 border-2 border-gold"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 bg-gradient-to-b from-dark via-dark-lighter to-black border-t border-gold/30 mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-6 sm:mb-8">
            <div>
              <h3 className="text-gold font-semibold text-lg mb-4">tarek_visuals</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Algerian photographer capturing the beauty of life through lens. 
                Based in Algeria, serving worldwide.
              </p>
            </div>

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

