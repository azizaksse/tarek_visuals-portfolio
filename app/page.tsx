'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react'
import MasonryGallery from '@/components/MasonryGallery'
import ContactForm from '@/components/ContactForm'
import Testimonials from '@/components/Testimonials'
import FAQ from '@/components/FAQ'

const heroImages = [
  {
    src: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1200&q=60&fm=webp',
    alt: 'Urban Photography',
    title: 'Urban Stories',
    description: 'Capturing the essence of city life',
  },
  {
    src: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1200&q=60&fm=webp',
    alt: 'Portrait Photography',
    title: 'Portrait Perfection',
    description: 'Every face tells a story',
  },
  {
    src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1200&q=60&fm=webp',
    alt: 'Nature Photography',
    title: 'Natural Beauty',
    description: 'The world in its purest form',
  },
  {
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&q=60&fm=webp',
    alt: 'Landscape Photography',
    title: 'Epic Landscapes',
    description: 'Where earth meets sky',
  },
]

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    setIsAutoPlaying(false)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length)
    setIsAutoPlaying(false)
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
    setIsAutoPlaying(false)
  }

  return (
    <>
      {/* Hero Section with Full-Screen Image Slider */}
      <section className="relative h-screen w-full overflow-hidden bg-dark">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <Image
              src={heroImages[currentSlide].src}
              alt={heroImages[currentSlide].alt}
              fill
              priority
              quality={60}
              sizes="100vw"
              className="object-cover"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* Content Overlay */}
        <div className="relative z-10 h-full flex items-center justify-center px-6">
          <div className="text-center max-w-4xl">
            <motion.h1
              key={`title-${currentSlide}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 text-white"
            >
              {heroImages[currentSlide].title}
            </motion.h1>
            
            <motion.p
              key={`desc-${currentSlide}`}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl text-gray-300 mb-6"
            >
              {heroImages[currentSlide].description}
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-gray-200 transition-all duration-300"
              >
                Explore Gallery
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-2 sm:left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-effect flex items-center justify-center hover:bg-white/20 hover:border-white active:scale-90 transition-all group"
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-white" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-2 sm:right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full glass-effect flex items-center justify-center hover:bg-white/20 hover:border-white active:scale-90 transition-all group"
          aria-label="Next slide"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 group-hover:text-white" />
        </button>

        {/* Slide Indicators */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
          {heroImages.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`h-2 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'w-8 bg-white'
                  : 'w-2 bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Featured Work Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-12 bg-dark-lighter">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-7xl mx-auto"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-white">
              Featured <span className="text-gray-400">Work</span>
            </h2>
            <p className="text-gray-400 text-base">
              A curated selection of my best photography
            </p>
          </div>

          <MasonryGallery />
        </motion.div>
      </section>

      {/* About Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-12 bg-dark">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4 text-white">
            About <span className="text-gold">tarek_visuals</span>
          </h2>
          <p className="text-gray-400 text-base leading-relaxed mb-8">
            Algerian photographer passionate about visual storytelling. From the Mediterranean coast 
            to the Saharan dunes, I capture moments that celebrate Algeria&apos;s rich culture and beauty. 
            Specializing in weddings, portraits, and events with a unique North African perspective.
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-6 sm:mt-8">
            <div className="glass-effect rounded-lg p-4 sm:p-5 min-w-[140px] sm:min-w-[180px] border border-gold/20">
              <div className="text-2xl sm:text-3xl font-bold text-gold mb-1">500+</div>
              <div className="text-gray-400 text-xs sm:text-sm">Happy Clients</div>
            </div>
            <div className="glass-effect rounded-lg p-4 sm:p-5 min-w-[140px] sm:min-w-[180px] border border-gold/20">
              <div className="text-2xl sm:text-3xl font-bold text-gold mb-1">10+</div>
              <div className="text-gray-400 text-xs sm:text-sm">Years Experience</div>
            </div>
            <div className="glass-effect rounded-lg p-4 sm:p-5 min-w-[140px] sm:min-w-[180px] border border-gold/20">
              <div className="text-2xl sm:text-3xl font-bold text-gold mb-1">🇩🇿</div>
              <div className="text-gray-400 text-xs sm:text-sm">Based in Algeria</div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQ />

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 px-4 sm:px-6 lg:px-12 bg-dark">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-bold mb-3 text-white">
              Get In <span className="text-gray-400">Touch</span>
            </h2>
            <p className="text-gray-400 text-base">
              Let&apos;s create something amazing together
            </p>
          </div>

          <ContactForm />
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 bg-gradient-to-b from-dark via-dark-lighter to-black border-t border-gold/30">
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
    </>
  )
}
