'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Masonry from 'react-masonry-css'
import { motion } from 'framer-motion'
import { Eye } from 'lucide-react'

interface GalleryImage {
  id: number
  src: string
  thumb: string
  alt: string
  width: number
  height: number
  category: string
}

const galleryImages: GalleryImage[] = [
  { id: 1, src: '/photo1 (2).jpg', thumb: '/photo1 (2).jpg', alt: 'Photography by tarek_visuals', width: 800, height: 600, category: 'Portfolio' },
  { id: 2, src: '/photo1 (3).jpg', thumb: '/photo1 (3).jpg', alt: 'Photography by tarek_visuals', width: 600, height: 800, category: 'Portfolio' },
  { id: 3, src: '/photo1 (4).jpg', thumb: '/photo1 (4).jpg', alt: 'Photography by tarek_visuals', width: 800, height: 600, category: 'Portfolio' },
  { id: 4, src: '/photo1 (5).jpg', thumb: '/photo1 (5).jpg', alt: 'Photography by tarek_visuals', width: 800, height: 600, category: 'Portfolio' },
  { id: 5, src: '/photo1 (6).jpg', thumb: '/photo1 (6).jpg', alt: 'Photography by tarek_visuals', width: 800, height: 600, category: 'Portfolio' },
  { id: 6, src: '/photo1 (7).jpg', thumb: '/photo1 (7).jpg', alt: 'Photography by tarek_visuals', width: 800, height: 550, category: 'Portfolio' },
]

const breakpointColumns = {
  default: 3,
  1100: 3,
  700: 2,
  500: 1,
}

export default function MasonryGallery() {
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set())
  const [lightGalleryInstance, setLightGalleryInstance] = useState<any>(null)
  const galleryRef = useRef<HTMLDivElement>(null)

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
            mobileSettings: {
              controls: true,
              showCloseIcon: true,
            },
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
  }, [lightGalleryInstance])

  const handleImageLoad = (id: number) => {
    setLoadedImages(prev => new Set(prev).add(id))
  }

  return (
    <div className="w-full">
      {/* Hidden LightGallery Container */}
      <div ref={galleryRef} className="hidden">
        {galleryImages.map((image) => (
          <a
            key={image.id}
            href={image.src}
            data-src={image.src}
            data-sub-html={`<h4>${image.alt}</h4>`}
          >
            <img alt={image.alt} src={image.thumb} />
          </a>
        ))}
      </div>

      {/* Masonry Grid */}
      <Masonry
        breakpointCols={breakpointColumns}
        className="flex w-auto -ml-4"
        columnClassName="pl-4 bg-clip-padding"
      >
        {galleryImages.map((image, index) => (
          <motion.div
            key={image.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            className="mb-4 group relative cursor-pointer"
            onClick={() => {
              if (lightGalleryInstance) {
                lightGalleryInstance.openGallery(index)
              }
            }}
          >
            <div className="relative overflow-hidden rounded-lg border border-white/10 hover:border-gold/50 transition-all duration-300">
              {/* Image Container */}
              <div className="relative w-full">
                <Image
                  src={image.thumb}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  quality={75}
                  sizes="(max-width: 500px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105 rounded-lg"
                  onLoad={() => handleImageLoad(image.id)}
                />

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-between p-3">
                  <div>
                    <h3 className="text-white font-semibold text-sm sm:text-base mb-1">
                      {image.alt}
                    </h3>
                    <span className="inline-block px-2 py-1 bg-gold/20 border border-gold text-gold text-xs rounded-full">
                      {image.category}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gold/20 border border-gold backdrop-blur-sm">
                    <Eye className="w-4 h-4 sm:w-5 sm:h-5 text-gold" />
                  </div>
                </div>
              </div>

              {/* Loading Placeholder */}
              {!loadedImages.has(image.id) && (
                <div className="absolute inset-0 bg-dark-lighter/50 backdrop-blur-sm flex items-center justify-center">
                  <div className="w-6 h-6 border-3 border-white/30 border-t-gold rounded-full animate-spin" />
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </Masonry>
    </div>
  )
}
