'use client'

/* eslint-disable @next/next/no-img-element */
import Link from 'next/link'
import { useState } from 'react'
import InstallButton from './InstallButton'
import { Footer, Header } from './ui'
import { mb, type StoreApp } from '@/lib/store'

const meta = (a: StoreApp) => (a.release ? `${a.release.version} · ${mb(a.release.size)}` : null)
// "o‘", "o'" and "oʻ" are the same letter for somebody typing on a phone.
const plain = (s: string) => s.toLowerCase().replace(/[‘’ʻʼ'`]/g, '')

function Row({ app }: { app: StoreApp }) {
  const text = (
    <>
      <img src={app.icon} alt="" className="ds-icon" width={96} height={96} />
      <span className="ds-row-text">
        <span className="ds-row-name">{app.name}</span>
        <span>{app.about}</span>
        {meta(app) && <small>{meta(app)}</small>}
      </span>
    </>
  )
  return (
    <div className="ds-row">
      {app.page && !app.windows ? <Link href={app.page} className="ds-row-main">{text}</Link> : <div className="ds-row-main">{text}</div>}
      <InstallButton app={app} />
    </div>
  )
}

export default function StoreHome({ apps }: { apps: StoreApp[] }) {
  const [q, setQ] = useState('')
  const s = plain(q.trim())
  const found = apps.filter((a) => plain(`${a.name} ${a.about}`).includes(s))
  const dostavka = plain('DS Dostavka ovqat va mahsulot yetkazib berish').includes(s)

  const search = (
    <label className="ds-search">
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#526B65" strokeWidth="2.2" strokeLinecap="round">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.8-3.8" />
      </svg>
      <input type="search" aria-label="Ilova qidirish" placeholder="Ilova qidirish" value={q} onChange={(e) => setQ(e.target.value)} />
    </label>
  )

  return (
    <>
      <Header home search={search} />
      <main className="ds-wrap ds-home">
        {s ? (
          <section className="ds-results" aria-live="polite">
            <h2>Topilgan ilovalar</h2>
            {dostavka && (
              <div className="ds-row">
                <Link href="/store/ds-dostavka" className="ds-row-main">
                  <img src="/store/ds-dostavka.webp" alt="" className="ds-icon" width={96} height={96} />
                  <span className="ds-row-text"><span className="ds-row-name">DS Dostavka</span><span>Ovqat va mahsulot yetkazib berish</span></span>
                </Link>
                <Link href="/store/ds-dostavka" className="ds-btn">O‘rnatish</Link>
              </div>
            )}
            {found.map((a) => <Row key={a.key} app={a} />)}
            {!dostavka && found.length === 0 && <p>Bunday ilova yo‘q. Masalan, “restoran” deb yozing.</p>}
          </section>
        ) : (
          <>
            <section className="ds-hero">
              <div className="ds-hero-copy">
                <h2>Ovqat buyurtma qilish endi telefoningizda</h2>
                <p>Restoranni tanlang, kuryer narxini oldindan ko‘ring, buyurtmani kuzatib boring.</p>
              </div>
              <div className="ds-hero-shots">
                <img src="/store/home.webp" alt="DS Dostavka bosh sahifasi: aksiyalar va restoranlar" width={560} height={1161} />
                <img src="/store/cook.webp" alt="DS Dostavka: buyurtma holati, taom tayyorlanyapti" width={560} height={1161} />
              </div>
              <div className="ds-hero-app">
                <Link href="/store/ds-dostavka">
                  <img src="/store/ds-dostavka.webp" alt="" className="ds-icon" width={76} height={76} />
                  <span><strong>DS Dostavka</strong><span>Mijozlar uchun</span></span>
                </Link>
                <Link href="/store/ds-dostavka" className="ds-btn ds-btn-white" aria-label="DS Dostavka: o‘rnatish">O‘rnatish</Link>
              </div>
            </section>
            <section>
              <h2>Hamkorlar va xodimlar uchun</h2>
              <p className="ds-sub">Android telefonlar uchun. Kirish ma’lumotini DS beradi.</p>
              <div className="ds-cards">{apps.filter((a) => !a.windows).map((a) => <Row key={a.key} app={a} />)}</div>
            </section>
            <section id="kompyuter">
              <h2>Kompyuter uchun</h2>
              <p className="ds-sub">Windows “noma’lum nashriyotchi” deb ogohlantirsa: “Batafsil”, keyin “Baribir ishga tushirish”ni bosing.</p>
              <div className="ds-list">{apps.filter((a) => a.windows).map((a) => <Row key={a.key} app={a} />)}</div>
            </section>
            <section className="ds-about">
              <h2>DS Store nima?</h2>
              <p>
                DS Store — Paxtachi va Ziyovuddindagi DS Delivery yetkazib berish xizmatining ilovalar do‘koni. Bu yerda mijozlar uchun DS Dostavka, hamkor restoranlar
                uchun DS Restoran, kuryerlar uchun DS Kuryer va taksi operatorlari uchun DS Taxi turadi. Hamma ilova bepul.
              </p>
            </section>
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
