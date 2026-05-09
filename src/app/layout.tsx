import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Samuel Mansfield Ansumana— Full Stack Developer & UI/UX Designer',
  description:
    'Samuel Mansfield Ansumana is a Full Stack Developer, UI/UX Designer, and Network Engineer based in Freetown, Sierra Leone. Available for freelance projects worldwide.',
  keywords: [
    'Samuel Mansfield Ansumana',
    'Full Stack Developer',
    'UI/UX Designer',
    'Network Engineer',
    'Freelancer',
    'Sierra Leone',
    'React Developer',
    'Web Development',
    'Freetown',
  ],
  authors: [{ name: 'Samuel Mansfield Ansumana', url: 'https://samuelmansfieldansumana.dev' }],
  creator: 'Samuel Mansfield Ansumana',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://samuelmansumana.dev'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://samuelmansumana.dev',
    title: 'Samuel Mansfield Ansumana — Full Stack Developer & UI/UX Designer',
    description:
      'Crafting elegant digital experiences at the intersection of code and design. Based in Freetown, Sierra Leone.',
    siteName: 'Samuel Mansfield Ansumana Portfolio',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Samuel Mansfield Ansumana — Full Stack Developer & UI/UX Designer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Samuel Mansfield Ansumana — Full Stack Developer & UI/UX Designer',
    description:
      'Crafting elegant digital experiences at the intersection of code and design. Based in Freetown, Sierra Leone.',
    images: ['/og-image.jpg'],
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
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon-16x16.png',
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  )
}
