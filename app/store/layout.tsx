import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { SITE } from '@/lib/store'
import './store.css'

// Kept in the repo: the build then never depends on Google Fonts being reachable.
const onest = localFont({ src: './onest-latin-wght-normal.woff2', weight: '100 900', display: 'swap', fallback: ['system-ui', 'sans-serif'] })

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#087F5B' }

// Shared by every page of the store; each page adds its own title, description and canonical address.
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  applicationName: 'DS Store',
  authors: [{ name: 'DS Delivery', url: `${SITE}/store` }],
  creator: 'DS Delivery',
  publisher: 'DS Delivery',
  category: 'technology',
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  icons: { icon: [{ url: '/store/icon-48.png', sizes: '48x48' }, { url: '/store/icon-192.png', sizes: '192x192' }], apple: '/store/icon-180.png' },
  manifest: '/store/site.webmanifest',
  appleWebApp: { title: 'DS Store' },
  other: { 'geo.region': 'UZ-SA', 'geo.placename': 'Paxtachi, Ziyovuddin' },
}

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return <div className={`ds-store ${onest.className}`}>{children}</div>
}
