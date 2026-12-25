import type { Metadata } from 'next'
import { SITE } from './store'

const KEYWORDS = ['DS Store', 'ДС Стор', 'DS ilovalari', 'DS Delivery', 'DS Dostavka', 'DS Dostavka yuklab olish', 'DS Restoran', 'DS Kuryer', 'DS Taxi', 'Paxtachi dostavka', 'Ziyovuddin dostavka', 'Ziadin dostavka', 'Пахтачи доставка', 'Зиадин доставка']

/** Title, description, canonical address and the link preview card of one store page. */
export function storeMeta(p: { title: string; description: string; path: string; keywords?: string[] }): Metadata {
  const image = { url: `${SITE}/store/og.png`, width: 1200, height: 630, alt: 'DS Store: DS Delivery ilovalari' }
  return {
    title: p.title,
    description: p.description,
    keywords: [...(p.keywords ?? []), ...KEYWORDS],
    alternates: { canonical: p.path },
    openGraph: { type: 'website', siteName: 'DS Store', locale: 'uz_UZ', url: p.path, title: p.title, description: p.description, images: [image] },
    twitter: { card: 'summary_large_image', title: p.title, description: p.description, images: [image] },
  }
}
