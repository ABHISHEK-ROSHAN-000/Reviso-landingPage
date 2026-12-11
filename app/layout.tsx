import type { Metadata } from 'next'
import { Geist, Geist_Mono, Inter } from 'next/font/google'
import './globals.css'
import { Header } from '@/components/landing/header'
import { Footer } from '@/components/landing/footer'

const geist = Geist({ subsets: ["latin"] })
const geistMono = Geist_Mono({ subsets: ["latin"] })
const interDisplay = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-inter-display" })

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://studywithreviso.in'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Reviso - Free AI Flashcard App for NEET, JEE & UPSC',
    template: '%s | Reviso',
  },
  description: 'Reviso is a free AI flashcard app for Indian competitive exams. Turn NCERT notes, textbook photos, and handwritten notes into smart flashcards with FSRS-based spaced repetition for NEET, JEE, UPSC, and CBSE.',
  keywords: ['AI flashcards', 'NEET flashcards app', 'JEE flashcards', 'UPSC flashcards', 'spaced repetition', 'study app India', 'flashcard generator', 'NCERT flashcards', 'Reviso app', 'free flashcard app', 'exam preparation app', 'ai flashcard generator India'],
  authors: [{ name: 'Reviso' }],
  applicationName: 'Reviso',
  creator: 'Reviso',
  publisher: 'Reviso',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: 'Reviso',
    title: 'Reviso - Free AI Flashcard App for NEET, JEE & UPSC',
    description: 'Reviso is a free AI flashcard app that turns notes, textbook photos, and handwritten pages into smart flashcards for Indian competitive exams.',
    images: [
      {
        url: '/reviso-homescreen-mockup-og.jpg',
        width: 853,
        height: 1844,
        alt: 'Reviso AI Flashcard App Interface',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Reviso - Free AI Flashcard App',
    description: 'Reviso turns notes into AI flashcards. Free for NEET, JEE, and UPSC prep.',
    images: ['/reviso-homescreen-mockup-og.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'NFzf-c6yFuqzCShI06_hNiB8WuRxK1gYEnVWIWaow84',
  },
  category: 'Education',
  icons: {
    icon: '/Logo%201%20r%201.png',
    apple: '/Logo%201%20r%201.png',
  },
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#ffffff',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`bg-white ${interDisplay.variable}`}>
      <body className={`${geist.className} antialiased bg-white text-black`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  )
}
