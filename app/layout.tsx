import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import WhatsAppButton from '@/components/WhatsAppButton'
import BackToTop from '@/components/BackToTop'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'tarek_visuals - Professional Photography in Algeria',
  description: 'Algerian photographer specializing in weddings, portraits, and events. Capturing moments from the Mediterranean to the Sahara. Based in Algeria, serving worldwide.',
  keywords: ['Algeria photographer', 'wedding photography Algeria', 'portrait photographer', 'tarek visuals', 'photography Algeria', 'Algerian photography', 'event photography'],
  authors: [{ name: 'Tarek Benzahia' }],
  creator: 'tarek_visuals',
  openGraph: {
    title: 'tarek_visuals - Professional Photography in Algeria',
    description: 'Algerian photographer capturing life precious moments. Weddings, portraits, events and more.',
    url: 'https://tarekvisuals.com',
    siteName: 'tarek_visuals',
    images: [
      {
        url: '/logo.jpg',
        width: 1200,
        height: 630,
        alt: 'tarek_visuals Photography',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'tarek_visuals - Professional Photography',
    description: 'Algerian photographer capturing life precious moments',
    images: ['/logo.jpg'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/css/lightgallery.css" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/css/lg-zoom.css" />
        <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/lightgallery@2.7.2/css/lg-thumbnail.css" />
      </head>
      <body className={inter.className}>
        <Navbar />
        <main className="lg:ml-16 xl:ml-20">
          {children}
        </main>
        <WhatsAppButton />
        <BackToTop />
      </body>
    </html>
  )
}
