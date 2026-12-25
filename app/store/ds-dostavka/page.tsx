/* eslint-disable @next/next/no-img-element */
import { Footer, Header, JsonLd, Stats } from '@/components/store/ui'
import { DOSTAVKA, PLAY, SITE, TELEGRAM, appSchema, crumbs, day, graph } from '@/lib/store'
import { storeMeta } from '@/lib/store-meta'

const description = 'DS Dostavka: Paxtachi va Ziyovuddin (Ziadin) bo‘ylab restoran, kafe va do‘konlardan ovqat va mahsulot buyurtma qilish ilovasi. Android uchun Google Play’da, iPhone uchun Telegram’da.'
export const metadata = storeMeta({ title: 'DS Dostavka ilovasini yuklab olish — DS Store', description, path: '/store/ds-dostavka', keywords: ['DS Dostavka ilovasi', 'ovqat yetkazib berish', 'ovqat buyurtma qilish', 'доставка еды'] })

const SHOTS = [
  ['home', 'Bosh sahifa: aksiyalar va restoranlar'],
  ['rest', 'Restoranlar ro‘yxati'],
  ['check', 'Buyurtma berish: kuryer va to‘lov'],
  ['cook', 'Buyurtma holati: taom tayyorlanyapti'],
  ['door', 'Kuryer eshik oldida'],
]

export default function DostavkaPage() {
  return (
    <>
      <JsonLd
        data={graph(
          { ...appSchema({ name: 'DS Dostavka', about: description, url: `${SITE}/store/ds-dostavka`, image: `${SITE}/store/ds-dostavka.webp`, os: 'Android 7.0', category: 'LifestyleApplication', ...DOSTAVKA, download: PLAY }), '@type': 'MobileApplication', screenshot: SHOTS.map(([f]) => `${SITE}/store/${f}.webp`) },
          crumbs('DS Dostavka', '/store/ds-dostavka'),
        )}
      />
      <Header />
      <main className="ds-wrap ds-detail">
        <section className="ds-title">
          <img src="/store/ds-dostavka.webp" alt="DS Dostavka ikonkasi" className="ds-icon" width={168} height={168} />
          <div><h1>DS Dostavka</h1><p>Ovqat va mahsulot yetkazib berish</p></div>
          <div className="ds-actions">
            <a href={PLAY} className="ds-btn ds-btn-big ds-btn-solid">Google Play’dan o‘rnatish</a>
            <a href={TELEGRAM} className="ds-btn ds-btn-big ds-btn-soft">iPhone: Telegram’da ochish</a>
            <small>iPhone’da ilova Telegram ichida ishlaydi, o‘rnatish shart emas.</small>
          </div>
        </section>
        <Stats items={[['Versiya', DOSTAVKA.version], ['Yangilandi', day(DOSTAVKA.updatedAt)], ['Android', '7.0 va yuqori'], ['Til', 'O‘zbek, rus'], ['Narxi', 'Bepul']]} />
        <div className="ds-shots" tabIndex={0} role="group" aria-label="Ilova ekranlari">
          {SHOTS.map(([f, alt]) => <img key={f} src={`/store/${f}.webp`} alt={alt} width={560} height={1161} />)}
        </div>
        <div className="ds-cols">
          <section>
            <h2>Ilova haqida</h2>
            <p>Paxtachi va Ziyovuddin bo‘ylab restoran, kafe va do‘konlardan ovqat hamda mahsulot buyurtma qilish ilovasi.</p>
            <p>Ro‘yxatdan o‘tmasdan menyuni ko‘rasiz. Karta orqali yoki restoran ruxsat bersa naqd to‘laysiz.</p>
          </section>
          <section>
            <h2>Yangi versiyada</h2>
            <ul>
              <li>Kuryer narxi buyurtmadan oldin ko‘rinadi</li>
              <li>Taom va kuryer haqi bitta to‘lovda</li>
              <li>Taom tayyor bo‘lganda bildirishnoma keladi</li>
            </ul>
          </section>
        </div>
      </main>
      <Footer />
    </>
  )
}
