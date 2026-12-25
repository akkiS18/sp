import StoreHome from '@/components/store/StoreHome'
import { JsonLd } from '@/components/store/ui'
import { APK, DOSTAVKA, PLAY, SITE, appSchema, getApps, graph } from '@/lib/store'
import { storeMeta } from '@/lib/store-meta'

export const revalidate = 300

const description = 'DS Store: DS Delivery ilovalarining rasmiy do‘koni. DS Dostavka, DS Restoran, DS Kuryer va DS Taxi ilovalarini bepul yuklab oling. Paxtachi va Ziyovuddin.'
export const metadata = storeMeta({ title: 'DS Store — DS Dostavka va barcha DS ilovalari', description, path: '/store' })

export default async function StorePage() {
  const apps = await getApps()
  const items = [
    appSchema({ name: 'DS Dostavka', about: 'Ovqat va mahsulot yetkazib berish', url: `${SITE}/store/ds-dostavka`, image: `${SITE}/store/ds-dostavka.webp`, os: 'Android 7.0', category: 'LifestyleApplication', ...DOSTAVKA, download: PLAY }),
    ...apps.filter((a) => a.release).map((a) =>
      appSchema({
        name: a.windows ? `${a.name} (Windows)` : a.name, about: a.about, url: `${SITE}${a.page ?? '/store'}`, image: `${SITE}${a.icon}`, os: a.windows ? 'Windows' : 'Android 8.0',
        category: 'BusinessApplication', version: a.release!.version, updatedAt: a.release!.updatedAt, download: `${APK}/${a.file}`,
      }),
    ),
  ]
  return (
    <>
      <JsonLd
        data={graph(
          { '@type': 'WebSite', '@id': `${SITE}/store#site`, name: 'DS Store', alternateName: ['DS Delivery Store', 'ДС Стор', 'DS ilovalari'], url: `${SITE}/store`, inLanguage: 'uz', publisher: { '@id': `${SITE}/store#org` } },
          { '@type': 'CollectionPage', name: 'DS Store', description, url: `${SITE}/store`, inLanguage: 'uz', isPartOf: { '@id': `${SITE}/store#site` }, mainEntity: { '@type': 'ItemList', itemListElement: items.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })) } },
        )}
      />
      <StoreHome apps={apps} />
    </>
  )
}
