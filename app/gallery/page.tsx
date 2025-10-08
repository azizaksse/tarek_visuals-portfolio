'use client'

import { useState, useMemo, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Filter } from 'lucide-react'

interface GalleryImage {
  id: number
  src: string
  thumb: string
  alt: string
  category: string
  width: number
  height: number
}

const galleryImages: GalleryImage[] = [
  { id: 1, src: '/photo1 (2).jpg', thumb: '/photo1 (2).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 2, src: '/photo1 (3).jpg', thumb: '/photo1 (3).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 667, height: 1000 },
  { id: 3, src: '/photo1 (4).jpg', thumb: '/photo1 (4).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 4, src: '/photo1 (5).jpg', thumb: '/photo1 (5).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 5, src: '/photo1 (6).jpg', thumb: '/photo1 (6).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 6, src: '/photo1 (7).jpg', thumb: '/photo1 (7).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 7, src: '/photo1 (8).jpg', thumb: '/photo1 (8).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 667, height: 1000 },
  { id: 8, src: '/photo1 (9).jpg', thumb: '/photo1 (9).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 9, src: '/photo1 (10).jpg', thumb: '/photo1 (10).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 10, src: '/photo1 (12).jpg', thumb: '/photo1 (12).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 11, src: '/photo1 (13).jpg', thumb: '/photo1 (13).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 12, src: '/photo1 (14).jpg', thumb: '/photo1 (14).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 13, src: '/photo1 (15).jpg', thumb: '/photo1 (15).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 14, src: '/photo1 (17).jpg', thumb: '/photo1 (17).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 15, src: '/photo1 (18).jpg', thumb: '/photo1 (18).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 16, src: '/photo1 (19).jpg', thumb: '/photo1 (19).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 667, height: 1000 },
  { id: 17, src: '/photo1 (20).jpg', thumb: '/photo1 (20).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 18, src: '/photo1 (21).jpg', thumb: '/photo1 (21).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 19, src: '/photo1 (22).jpg', thumb: '/photo1 (22).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 667, height: 1000 },
  { id: 20, src: '/photo1 (23).jpg', thumb: '/photo1 (23).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 21, src: '/photo1 (24).jpg', thumb: '/photo1 (24).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 22, src: '/photo1 (25).jpg', thumb: '/photo1 (25).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 667, height: 1000 },
  { id: 23, src: '/photo1 (26).jpg', thumb: '/photo1 (26).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 24, src: '/photo1 (27).jpg', thumb: '/photo1 (27).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 25, src: '/photo1 (28).jpg', thumb: '/photo1 (28).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 26, src: '/photo1 (29).jpg', thumb: '/photo1 (29).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 27, src: '/photo1 (30).jpg', thumb: '/photo1 (30).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 667, height: 1000 },
  { id: 28, src: '/photo1 (31).jpg', thumb: '/photo1 (31).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 29, src: '/photo1 (32).jpg', thumb: '/photo1 (32).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 1000, height: 667 },
  { id: 30, src: '/photo1 (33).jpg', thumb: '/photo1 (33).jpg', alt: 'Photography by tarek_visuals', category: 'All', width: 667, height: 1000 },
]

const categories = ['All']

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [lightGalleryInstance, setLightGalleryInstance] = useState<any>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

  const filteredImages = useMemo(() => {
    if (selectedCategory === 'All') {
      return galleryImages
    }
    return galleryImages.filter((img) => img.category === selectedCategory)
  }, [selectedCategory])

  useEffect(() => {
    if (typeof window !== 'undefined' && galleryRef.current && !lightGalleryInstance) {
      import('lightgallery').then((lgModule) => {
        import('lightgallery/plugins/zoom').then((lgZoom) => {
          const lg = lgModule.default
          const instance = lg(galleryRef.current!, {
            speed: 300,
            plugins: [lgZoom.default],
            mode: 'lg-fade',
            download: false,
            dynamic: true,
            dynamicEl: filteredImages.map(img => ({
              src: img.src,
              thumb: img.thumb,
              subHtml: `<h4>${img.alt}</h4><p>${img.category}</p>`,
            })),
          })
          setLightGalleryInstance(instance)
        })
      })
    }

    if (lightGalleryInstance) {
      lightGalleryInstance.destroy()
      import('lightgallery').then((lgModule) => {
        import('lightgallery/plugins/zoom').then((lgZoom) => {
          const lg = lgModule.default
          const instance = lg(galleryRef.current!, {
            speed: 300,
            plugins: [lgZoom.default],
            mode: 'lg-fade',
            download: false,
            dynamic: true,
            dynamicEl: filteredImages.map(img => ({
              src: img.src,
              thumb: img.thumb,
              subHtml: `<h4>${img.alt}</h4><p>${img.category}</p>`,
            })),
          })
          setLightGalleryInstance(instance)
        })
      })
    }

    return () => {
      if (lightGalleryInstance) {
        lightGalleryInstance.destroy()
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filteredImages])

  return (
    <div className="min-h-screen bg-dark pt-20 lg:pt-0">
      <div ref={galleryRef} className="hidden" />

      {/* Page Header */}
      <div className="relative h-[25vh] sm:h-[30vh] flex items-center justify-center overflow-hidden bg-dark-lighter">
        <div className="absolute inset-0">
          <Image
            src="/photo1 (1).jpg"
            alt="Gallery header"
            fill
            quality={75}
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/70 to-dark" />
        </div>
        
        <div className="relative z-10 text-center px-4 sm:px-6">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold mb-2 text-white"
          >
            Photo <span className="text-gold">Gallery</span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-base text-gray-400"
          >
            Capturing Algeria&apos;s beauty and beyond
          </motion.p>
        </div>
      </div>

      {/* Filter Section */}
      <div className="sticky top-16 sm:top-20 lg:top-0 z-30 bg-dark-lighter/95 backdrop-blur-md border-b border-gold/20 py-3 sm:py-4 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 text-white text-xs sm:text-sm">
              <Filter className="w-3 h-3 sm:w-4 sm:h-4 text-gold" />
              <span className="font-medium text-gold">Filter:</span>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 sm:px-4 py-1 sm:py-1.5 text-xs sm:text-sm rounded-full font-medium transition-all duration-300 active:scale-95 ${
                    selectedCategory === category
                      ? 'bg-gold text-white shadow-lg shadow-gold/30'
                      : 'bg-white/5 text-white hover:bg-gold/10 hover:text-gold'
                  }`}
                >
                  {category}
                  <span className="ml-1 text-xs opacity-70">
                    ({galleryImages.length})
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="py-8 sm:py-12 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4"
            >
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.03 }}
                  className="group relative overflow-hidden rounded-lg border border-white/10 hover:border-gold transition-all duration-300 cursor-pointer"
                  onClick={() => lightGalleryInstance?.openGallery(index)}
                  style={{ aspectRatio: `${image.width}/${image.height}` }}
                >
                  <Image
                    src={image.thumb}
                    alt={image.alt}
                    fill
                    quality={75}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-4">
                    <h3 className="text-white font-semibold text-sm sm:text-base mb-1">
                      {image.alt}
                    </h3>
                    <span className="inline-block self-start px-2 py-1 bg-gold/20 border border-gold text-gold text-xs rounded-full">
                      {image.category}
                    </span>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredImages.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-400">No images found in this category</p>
            </div>
          )}

          <div className="text-center mt-10 text-gray-400 text-sm">
            Showing {filteredImages.length} {filteredImages.length === 1 ? 'image' : 'images'}
          </div>
        </div>
      </div>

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
    </div>
  )
}
