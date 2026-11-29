import './global.css'
import type { Metadata } from 'next'
import { Navbar } from './components/shared/nav'
import Footer from './components/shared/footer'
import { metaData } from './lib/config'
import { Analytics } from './components/shared/misc/analytics'
import { SizeIndicator } from './components/shared/misc/sizeIndicator'

export const metadata: Metadata = {
  metadataBase: new URL(metaData.baseUrl),
  title: {
    default: metaData.title,
    template: `%s | ${metaData.title}`
  },
  description: metaData.description,
  openGraph: {
    title: metaData.title,
    description: metaData.description,
    url: metaData.baseUrl,
    siteName: metaData.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: metaData.ogImage,
        width: 1200,
        height: 630,
        // alt: SITE_DESCRIPTION,
        type: 'image/png'
      }
    ]
  },
  robots: {
    index: false,
    follow: false,
    noarchive: true,
    nosnippet: true,
    googleBot: {
      index: false,
      follow: false,
      noarchive: true,
      nosnippet: true,
      noimageindex: true,
      'max-video-preview': -1,
      'max-image-preview': 'none',
      'max-snippet': 0
    }
  },
  twitter: {
    title: metaData.name,
    card: 'summary_large_image'
  },
  icons: {
    icon: '/favicon.ico'
  }
}

const cx = (...classes) => classes.filter(Boolean).join(' ')

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang='en'
      className={cx('text-black  dark:text-white')}
    >
      <body
        style={{ backgroundColor: 'var(--background)' }}
        className='pt-12 antialiased flex flex-col items-center justify-center mx-auto mb-12 font-noto-sans-jp transition-colors duration-200'
      >
        <main className='flex-auto min-w-0 flex flex-col px-6 sm:px-4 md:px-0 max-w-156 w-full pt-4'>
          <Navbar />
          <div className=''>{children}</div>
          <Footer />
          {process.env.NODE_ENV === 'development' && <SizeIndicator />}
        </main>
        <Analytics />
      </body>
    </html>
  )
}
