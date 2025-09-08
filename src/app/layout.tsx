import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Righteous - Your Legal Rights Guide',
  description: 'Your pocket guide to legal rights, simplified. Get instant access to legal information and scenario-specific guidance.',
  keywords: ['legal rights', 'law', 'legal advice', 'tenant rights', 'employment law', 'consumer rights'],
  authors: [{ name: 'Righteous Team' }],
  creator: 'Righteous',
  publisher: 'Righteous',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Righteous - Your Legal Rights Guide',
    description: 'Your pocket guide to legal rights, simplified.',
    url: '/',
    siteName: 'Righteous',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Righteous - Legal Rights Guide',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Righteous - Your Legal Rights Guide',
    description: 'Your pocket guide to legal rights, simplified.',
    images: ['/og-image.png'],
    creator: '@righteous_app',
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
    google: 'your-google-verification-code',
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
        {/* Farcaster Frame metadata */}
        <meta property="fc:frame" content="vNext" />
        <meta property="fc:frame:title" content="Righteous - Legal Rights Guide" />
        <meta property="fc:frame:description" content="Your pocket guide to legal rights, simplified." />
        <meta property="fc:frame:image" content={`${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image`} />
        <meta property="fc:frame:button:1" content="Get Help" />
        <meta property="fc:frame:button:1:action" content="post" />
        <meta property="fc:frame:post_url" content={`${process.env.NEXT_PUBLIC_APP_URL}/api/frame`} />
        
        {/* Additional meta tags for better SEO */}
        <meta name="theme-color" content="#4f46e5" />
        <meta name="color-scheme" content="dark" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className={inter.className}>
        <div className="min-h-screen bg-bg text-text-primary">
          {children}
        </div>
      </body>
    </html>
  )
}
