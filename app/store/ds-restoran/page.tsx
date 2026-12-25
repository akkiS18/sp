/* eslint-disable @next/next/no-img-element */
import InstallButton from '@/components/store/InstallButton'
import { Footer, Header, JsonLd, Stats, Steps } from '@/components/store/ui'
import { APK, SITE, appSchema, crumbs, day, getApps, graph, mb } from '@/lib/store'
import { storeMeta } from '@/lib/store-meta'

export const revalidate = 300

const description = 'DS Restoran: DS Delivery hamkor restoranlari uchun ilova. Yangi buyurtmani qabul qilish, menyu, narx va ish vaqti. Android telefon va Windows kompyuter uchun.'
export const metadata = storeMeta({ title: 'DS Restoran ilovasini yuklab olish — DS Store', description, path: '/store/ds-restoran', keywords: ['DS Restoran ilovasi', 'restoran uchun ilova'] })

export default async function RestoranPage() {
  const apps = await getApps()
  const phone = apps.find((a) => a.key === 'restoran')!
  const pc = apps.find((a) => a.key === 'restoran-windows')!
  const r = phone.release
  const stats: [string, string][] = [...(r ? ([['Versiya', r.version], ['Yangilandi', day(r.updatedAt)], ['Hajmi', mb(r.size)]] as [string, string][]) : []), ['Android', '8.0 va yuqori'], ['Kirish', 'DS beradi']]
  return (
    <>
      <JsonLd
        data={graph(
          { ...appSchema({ name: 'DS Restoran', about: description, url: `${SITE}/store/ds-restoran`, image: `${SITE}/store/ds-restoran.svg`, os: 'Android 8.0', category: 'BusinessApplication', version: r?.version, updatedAt: r?.updatedAt, download: r ? `${APK}/${phone.file}` : undefined }), '@type': 'MobileApplication' },
          crumbs('DS Restoran', '/store/ds-restoran'),
        )}
      />
      <Header />
      <main className="ds-wrap ds-detail">
        <section className="ds-title">
          <img src="/store/ds-restoran.svg" alt="DS Restoran ikonkasi" className="ds-icon" width={168} height={168} />
          <div><h1>DS Restoran</h1><p>Buyurtmalarni qabul qilish va menyu</p></div>
          <div className="ds-actions">
            <InstallButton app={phone} label="Android’ga o‘rnatish" big="solid" />
            <InstallButton app={pc} label={pc.release ? `Windows uchun, ${mb(pc.release.size)}` : undefined} big="soft" />
            <small>Hamkor restoranlar uchun. Fayl to‘g‘ridan-to‘g‘ri DS Store’dan yuklanadi.</small>
          </div>
        </section>
        <Stats items={stats} />
        <div className="ds-cols">
          <section><h2>O‘rnatish: 3 qadam</h2><Steps /></section>
          <section>
            <h2>Ilova haqida</h2>
            <p>Restoran xodimlari uchun: yangi buyurtma kelganda telefon jiringlaydi, buyurtmani qabul qilasiz va taom tayyor bo‘lganini bildirasiz.</p>
            <p>Menyu, narx va ish vaqti ham shu yerda.</p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
