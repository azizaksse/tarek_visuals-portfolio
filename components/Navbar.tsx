'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Menu, X, Home, Image as ImageIcon, Mail, Instagram, Facebook, DollarSign, User } from 'lucide-react'

// TikTok icon component
const TikTok = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
  </svg>
)
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/gallery', label: 'Gallery', icon: ImageIcon },
  { href: '/pricing', label: 'Pricing', icon: DollarSign },
  { href: '/about', label: 'About', icon: User },
  { href: '/#contact', label: 'Contact', icon: Mail },
]

const socialLinks = [
  { href: 'https://www.instagram.com/tarek_visuals/', icon: Instagram, label: 'Instagram' },
  { href: 'https://www.tiktok.com/@tarek_visuals', icon: TikTok, label: 'TikTok' },
  { href: 'https://www.facebook.com/tarek.benzahia.2025', icon: Facebook, label: 'Facebook' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('/')

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.filter(link => link.href.startsWith('#')).map(link => link.href)
      const currentSection = sections.find(section => {
        const element = document.querySelector(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          return rect.top <= 100 && rect.bottom >= 100
        }
        return false
      })
      if (currentSection) setActiveSection(currentSection)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Set active section based on current path
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname
      setActiveSection(path)
    }
  }, [])

  const handleClick = (href: string) => {
    if (href.includes('#')) {
      const hash = href.split('#')[1]
      if (hash) {
        const element = document.getElementById(hash)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      }
    }
    setIsOpen(false)
  }

  return (
    <>
      {/* Desktop Vertical Navbar */}
      <motion.nav
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        className="hidden lg:flex fixed left-0 top-0 h-screen w-16 xl:w-20 bg-gradient-to-b from-black via-dark-lighter to-black backdrop-blur-md border-r border-gold/30 shadow-lg shadow-gold/10 z-50 flex-col items-center justify-between py-6 xl:py-8"
      >
        {/* Logo */}
        <Link href="/" className="group">
          <div className="w-10 h-10 xl:w-12 xl:h-12 rounded-full overflow-hidden border-2 border-gold/50 hover:border-gold shadow-md shadow-gold/20 transition-all duration-300">
            <Image
              src="/logo.jpg"
              alt="tarek_visuals"
              width={48}
              height={48}
              sizes="48px"
              className="w-full h-full object-cover"
            />
          </div>
        </Link>

        {/* Navigation Links */}
        <div className="flex flex-col gap-4 xl:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (link.href.includes('#')) {
                  e.preventDefault()
                  handleClick(link.href)
                }
              }}
              className={`group relative flex items-center justify-center w-10 h-10 xl:w-12 xl:h-12 rounded-lg transition-all duration-300 ${
                activeSection === link.href
                  ? 'bg-gold/20 border border-gold shadow-md shadow-gold/30'
                  : 'bg-white/5 border border-white/10 hover:bg-gold/10 hover:border-gold/50'
              }`}
            >
              <link.icon
                className={`w-5 h-5 xl:w-6 xl:h-6 ${
                  activeSection === link.href ? 'text-gold' : 'text-gray-400 group-hover:text-gold'
                }`}
              />
              <span className="absolute left-20 bg-gradient-to-r from-black to-dark-lighter border border-gold/30 shadow-lg shadow-gold/20 px-3 py-2 rounded-lg text-sm text-gold-light whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                {link.label}
              </span>
            </Link>
          ))}
        </div>

        {/* Social Media Icons */}
        <div className="flex flex-col gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 border border-gold/20 hover:bg-gold/10 hover:border-gold/50 transition-all duration-300"
            >
              <social.icon className="w-4 h-4 xl:w-5 xl:h-5 text-gray-400 group-hover:text-gold transition-colors" />
            </a>
          ))}
        </div>
      </motion.nav>

      {/* Mobile Navbar */}
      <div className="lg:hidden">
        {/* Mobile Header */}
        <div className="fixed top-0 left-0 right-0 bg-gradient-to-r from-black via-dark-lighter to-black backdrop-blur-md border-b border-gold/30 shadow-lg shadow-gold/10 z-50 px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-xl sm:text-2xl font-bold text-gold">
              tarek_visuals
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 rounded-lg bg-white/5 border border-gold/20 flex items-center justify-center hover:bg-gold/10 hover:border-gold/50 transition-all"
            >
              {isOpen ? (
                <X className="w-6 h-6 text-gold" />
              ) : (
                <Menu className="w-6 h-6 text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              transition={{ type: 'tween' }}
              className="fixed inset-0 bg-white z-40 pt-20"
            >
              <div className="flex flex-col items-center justify-center h-full gap-8 pb-20">
                {navLinks.map((link, index) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.includes('#')) {
                          e.preventDefault()
                          handleClick(link.href)
                        } else {
                          setIsOpen(false)
                        }
                      }}
                      className="flex items-center gap-4 text-2xl hover:text-gold transition-colors text-gray-300"
                    >
                      <link.icon className="w-8 h-8" />
                      <span>{link.label}</span>
                    </Link>
                  </motion.div>
                ))}

                <div className="flex gap-6 mt-8">
                  {socialLinks.map((social, index) => (
                    <motion.a
                      key={social.label}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-lg bg-white/5 border border-gold/20 flex items-center justify-center hover:bg-gold/10 hover:border-gold/50 transition-all"
                    >
                      <social.icon className="w-6 h-6 text-gray-400 hover:text-gold" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}
