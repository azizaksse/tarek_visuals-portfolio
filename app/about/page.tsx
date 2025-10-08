'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { Camera, Award, Heart, MapPin, ArrowRight } from 'lucide-react'

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-dark via-dark-lighter to-dark pt-20 lg:pt-0">
      {/* Hero Section */}
      <div className="relative h-[40vh] sm:h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/logo.jpg"
            alt="Tarek Benzahia"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/80 to-dark" />
        </div>
        
        <div className="relative z-10 text-center px-6">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-bold mb-4 text-white"
          >
            About <span className="text-gold">Me</span>
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-300"
          >
            Algerian Photographer | Visual Storyteller
          </motion.p>
        </div>
      </div>

      {/* Story Section */}
      <div className="py-12 sm:py-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-white">
              My <span className="text-gold">Story</span>
            </h2>
            <div className="space-y-4 text-gray-400 leading-relaxed">
              <p>
                Born and raised under the Algerian sun, where the Mediterranean meets the Sahara, 
                I discovered photography as a way to capture the soul of my homeland. From the white-washed 
                buildings of the Casbah to the endless golden dunes, Algeria&apos;s diverse beauty shaped my artistic vision.
              </p>
              <p>
                My lens tells stories of Algeria&apos;s rich Berber and Arab heritage, blending ancient traditions 
                with modern aesthetics. Whether it&apos;s the warm colors of a traditional wedding, the striking 
                architecture of our historic cities, or the raw beauty of the Saharan landscapes - each frame 
                celebrates our culture&apos;s vibrancy.
              </p>
              <p>
                Today, I bring this unique Algerian perspective to every project. From intimate portraits 
                that capture genuine emotions to grand events that celebrate life&apos;s milestones, I create 
                timeless images infused with the warmth and authenticity of North African storytelling.
              </p>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-center p-6 rounded-lg bg-gradient-to-b from-gold/10 to-dark-lighter border border-gold/20"
            >
              <Camera className="w-6 h-6 sm:w-8 sm:h-8 text-gold mx-auto mb-2 sm:mb-3" />
              <div className="text-xl sm:text-2xl font-bold text-white mb-1">10+</div>
              <div className="text-xs sm:text-sm text-gray-400">Years Experience</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center p-6 rounded-lg bg-gradient-to-b from-gold/10 to-dark-lighter border border-gold/20"
            >
              <Award className="w-8 h-8 text-gold mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">500+</div>
              <div className="text-sm text-gray-400">Happy Clients</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center p-6 rounded-lg bg-gradient-to-b from-gold/10 to-dark-lighter border border-gold/20"
            >
              <Heart className="w-8 h-8 text-gold mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">1000+</div>
              <div className="text-sm text-gray-400">Projects Done</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center p-6 rounded-lg bg-gradient-to-b from-gold/10 to-dark-lighter border border-gold/20"
            >
              <MapPin className="w-8 h-8 text-gold mx-auto mb-3" />
              <div className="text-2xl font-bold text-white mb-1">🇩🇿</div>
              <div className="text-sm text-gray-400">Based in Algeria</div>
            </motion.div>
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              href="/#contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-gold via-gold-dark to-gold text-white font-bold rounded-lg hover:shadow-xl hover:shadow-gold/50 transition-all duration-300 shadow-lg shadow-gold/30 border-2 border-gold"
            >
              Let&apos;s Work Together
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <footer className="py-12 px-6 bg-gradient-to-b from-dark via-dark-lighter to-black border-t border-gold/30">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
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
                <li><Link href="#contact" className="text-gray-400 hover:text-gold transition-colors">Contact</Link></li>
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

