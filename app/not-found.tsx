'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Home, ArrowLeft, Camera } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-dark via-dark-lighter to-dark flex items-center justify-center px-4 lg:ml-16 xl:ml-20">
      <div className="text-center max-w-2xl mx-auto">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="mb-8">
            <Camera className="w-24 h-24 sm:w-32 sm:h-32 text-gold mx-auto mb-6 opacity-50" />
          </div>

          <h1 className="text-6xl sm:text-8xl md:text-9xl font-bold mb-4 text-gold">
            404
          </h1>
          
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Page Not Found
          </h2>
          
          <p className="text-gray-400 text-base sm:text-lg mb-8 leading-relaxed">
            Oops! Looks like this photo hasn&apos;t been developed yet. 
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-gold via-gold-dark to-gold text-white font-bold rounded-lg hover:shadow-xl hover:shadow-gold/50 transition-all duration-300 shadow-lg shadow-gold/30 border-2 border-gold"
            >
              <Home className="w-5 h-5" />
              Back to Home
            </Link>
            
            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white/5 text-white font-semibold rounded-lg border-2 border-white/20 hover:bg-white/10 hover:border-gold transition-all duration-300"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

