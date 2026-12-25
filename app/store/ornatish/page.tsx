import { Suspense } from 'react'
import DownloadPanel from '@/components/store/DownloadPanel'
import { Footer, Header, JsonLd, Steps } from '@/components/store/ui'
import { TELEGRAM, crumbs, graph } from '@/lib/store'
import { storeMeta } from '@/lib/store-meta'

export const metadata = storeMeta({
  title: 'DS ilovalarini o‘rnatish: 3 qadam — DS Store',
  description: 'DS Restoran, DS Kuryer va DS Taxi ilovalarini Android telefonga o‘rnatish: faylni yuklab oling, ruxsat bering, oching va kiring.',
  path: '/store/ornatish',
})

export default function OrnatishPage() {
  return (
    <>
      <JsonLd data={graph(crumbs('O‘rnatish yordami', '/store/ornatish'))} />
      <Header />
      <main className="ds-wrap ds-help">
        <Suspense fallback={null}><DownloadPanel /></Suspense>
        <h1>Yuklangach, shunday o‘rnating</h1>
        <Steps />
        <p>Telefon “noma’lum manba” deb ogohlantirishi mumkin. Bu Google Play’dan tashqarida o‘rnatilgan har qanday ilovada chiqadi.</p>
        <a href={TELEGRAM} className="ds-btn ds-btn-big ds-btn-soft">Telegram’da yordam so‘rash</a>
      </main>
      <Footer />
    </>
  )
}
