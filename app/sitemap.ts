import type { MetadataRoute } from 'next'
import { DOSTAVKA, SITE } from '@/lib/store'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/store`, lastModified: '2026-12-25' },
    { url: `${SITE}/store/ds-dostavka`, lastModified: DOSTAVKA.updatedAt },
    { url: `${SITE}/store/ds-restoran`, lastModified: '2026-12-25' },
    { url: `${SITE}/store/ornatish`, lastModified: '2026-12-25' },
    { url: SITE },
  ]
}
