import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Righteous - Your Pocket Guide to Legal Rights',
  description: 'A Farcaster MiniApp that provides instant, simplified access to legal rights information and scenario-specific guidance for users in stressful situations.',
  keywords: ['legal rights', 'farcaster', 'miniapp', 'legal guidance', 'rights information'],
  authors: [{ name: 'Righteous Team' }],
  openGraph: {
    title: 'Righteous - Your Pocket Guide to Legal Rights',
    description: 'Instant access to simplified legal rights information and scenario-specific guidance.',
    type: 'website',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Righteous - Legal Rights MiniApp',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Righteous - Your Pocket Guide to Legal Rights',
    description: 'Instant access to simplified legal rights information and scenario-specific guidance.',
    images: ['/og-image.png'],
  },
  other: {
    'fc:frame': 'vNext',
    'fc:frame:image': `${process.env.NEXT_PUBLIC_APP_URL}/api/frame/image`,
    'fc:frame:button:1': 'Get Help',
    'fc:frame:button:1:action': 'post',
    'fc:frame:post_url': `${process.env.NEXT_PUBLIC_APP_URL}/api/frame`,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  )
}
