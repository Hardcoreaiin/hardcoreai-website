import type { Metadata, Viewport } from 'next'
import './globals.css'
import { Inter, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import { Providers } from './providers'

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', variable: '--font-serif', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

const BASE_URL = 'https://hardcoreai.in'

export const viewport: Viewport = {
  themeColor: '#0A0A0C',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'HardcoreAI — From Hardware Innovation to Validation',
    template: '%s | HardcoreAI',
  },
  description:
    'HardcoreAI tests your boards and writes the firmware for them, so hardware R&D teams, embedded engineers and students go from first prototype to proven design faster. Join the waitlist.',
  keywords: [
    'embedded engineering',
    'firmware development',
    'hardware AI',
    'embedded AI',
    'firmware generation',
    'hardware documentation',
    'embedded systems',
    'microcontroller',
    'PCB design',
    'hardware constraint verification',
  ],
  authors: [{ name: 'HardcoreAI', url: BASE_URL }],
  creator: 'HardcoreAI',
  publisher: 'HardcoreAI',
  applicationName: 'HardcoreAI',
  referrer: 'origin-when-cross-origin',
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
  // ─── Favicon & Icons ───────────────────────────────────────
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
      { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
      { url: '/favicon-144x144.png', sizes: '144x144', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'mask-icon', url: '/android-chrome-512x512.png', color: '#7C3AED' },
    ],
  },
  manifest: '/site.webmanifest',
  // ─── Open Graph ────────────────────────────────────────────
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: BASE_URL,
    siteName: 'HardcoreAI',
    title: 'HardcoreAI — From Hardware Innovation to Validation',
    description:
      'HardcoreAI tests your boards and writes the firmware for them, so hardware R&D teams, embedded engineers and students go from first prototype to proven design faster. Join the waitlist.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'HardcoreAI — From Hardware Innovation to Validation',
      },
    ],
  },
  // ─── Twitter / X Card ──────────────────────────────────────
  twitter: {
    card: 'summary_large_image',
    title: 'HardcoreAI — From Hardware Innovation to Validation',
    description:
      'HardcoreAI tests your boards and writes the firmware for them. Join the waitlist.',
    images: ['/og-image.png'],
    creator: '@hardcoreai',
    site: '@hardcoreai',
  },
  // ─── Canonical ─────────────────────────────────────────────
  alternates: {
    canonical: BASE_URL,
  },
  // ─── Verification ──────────────────────────────────────────
  category: 'technology',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        {/* Google-compliant Favicon & Webmaster Icon references */}
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="icon" type="image/x-icon" href="/favicon.ico" />
        <link rel="icon" type="image/png" sizes="48x48" href="/favicon-48x48.png" />
        <link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png" />
        <link rel="icon" type="image/png" sizes="144x144" href="/favicon-144x144.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="msapplication-TileColor" content="#7C3AED" />
        <meta name="theme-color" content="#7C3AED" />
      </head>
      <body style={{ margin: 0, padding: 0, background: '#0A0A0C' }}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  )
}
