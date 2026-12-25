// Catalogue of DS Store (/store). Versions and sizes of the staff apps come from apk.sultonxoja.uz (deploy/apk/publish.sh in the DS repo writes
// latest.json); the customer app lives on Google Play, so its version is written here by hand at each Play release.
export const SITE = 'https://portfolio.sultonxoja.uz'
export const APK = 'https://apk.sultonxoja.uz'
export const PLAY = 'https://play.google.com/store/apps/details?id=com.dsdelivery.customer'
export const TELEGRAM = 'https://t.me/ds_dostavka_bot'
export const PRIVACY = 'https://api.sultonxoja.uz/legal/privacy'

export const DOSTAVKA = { version: '2.6.0', updatedAt: '2026-12-23' }

export type AppKey = 'restoran' | 'kuryer' | 'taksi' | 'restoran-windows' | 'taksi-windows'
export type StoreApp = {
  key: AppKey
  name: string
  about: string
  icon: string
  file: string
  windows: boolean
  page?: string
  /** null = the file cannot be downloaded right now, so the page says "Tez orada" instead of offering a dead link. */
  release: { version: string; size: number; updatedAt: string } | null
}

const APPS: Omit<StoreApp, 'release'>[] = [
  { key: 'restoran', name: 'DS Restoran', about: 'Buyurtmalarni qabul qilish va menyu', icon: '/store/ds-restoran.svg', file: 'restoran.apk', windows: false, page: '/store/ds-restoran' },
  { key: 'kuryer', name: 'DS Kuryer', about: 'Yetkazishlar, xarita va balans', icon: '/store/ds-kuryer.webp', file: 'kuryer.apk', windows: false },
  { key: 'taksi', name: 'DS Taxi', about: 'Taksi operatori uchun buyurtmalar', icon: '/store/ds-taxi.svg', file: 'taksi.apk', windows: false },
  { key: 'restoran-windows', name: 'DS Restoran', about: 'Windows kompyuter uchun', icon: '/store/ds-restoran.svg', file: 'restoran-windows.exe', windows: true },
  { key: 'taksi-windows', name: 'DS Taxi', about: 'Windows kompyuter uchun', icon: '/store/ds-taxi.svg', file: 'taksi-windows.exe', windows: true },
]

export const appNames = APPS.map(({ key, name, icon, file, windows }) => ({ key, name, icon, file, windows }))

export async function getApps(): Promise<StoreApp[]> {
  let latest: Record<string, StoreApp['release']> = {}
  try {
    const r = await fetch(`${APK}/latest.json`, { next: { revalidate: 300 } })
    if (r.ok) latest = await r.json()
  } catch {
    // The download server is unreachable: every app shows "Tez orada" until the next refresh.
  }
  return Promise.all(
    APPS.map(async (app) => {
      const release = latest[app.key] ?? null
      if (!release) return { ...app, release: null }
      try {
        const head = await fetch(`${APK}/${app.file}`, { method: 'HEAD', next: { revalidate: 300 } })
        return { ...app, release: head.ok ? release : null }
      } catch {
        return { ...app, release: null }
      }
    }),
  )
}

const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']
export const mb = (bytes: number) => `${(bytes / 1e6).toFixed(1).replace('.', ',')} MB`
export const day = (iso: string) => {
  const d = new Date(iso)
  return `${d.getUTCDate()}-${MONTHS[d.getUTCMonth()]}`
}

const ORG = { '@type': 'Organization', '@id': `${SITE}/store#org`, name: 'DS Delivery', url: `${SITE}/store`, logo: `${SITE}/store/icon-512.png`, sameAs: [PLAY, TELEGRAM] }

/** schema.org block of one app. No rating: we have no real numbers to give. */
export function appSchema(a: { name: string; about: string; url: string; image: string; os: string; category: string; version?: string; updatedAt?: string; download?: string }) {
  return {
    '@type': 'SoftwareApplication',
    name: a.name,
    description: a.about,
    url: a.url,
    image: a.image,
    operatingSystem: a.os,
    applicationCategory: a.category,
    inLanguage: 'uz',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'UZS' },
    publisher: { '@id': `${SITE}/store#org` },
    ...(a.version && { softwareVersion: a.version }),
    ...(a.updatedAt && { dateModified: a.updatedAt }),
    ...(a.download && { downloadUrl: a.download }),
  }
}
export const graph = (...nodes: object[]) => ({ '@context': 'https://schema.org', '@graph': [ORG, ...nodes] })
export const crumbs = (name: string, path: string) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'DS Store', item: `${SITE}/store` },
    { '@type': 'ListItem', position: 2, name, item: `${SITE}${path}` },
  ],
})
