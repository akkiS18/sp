import Link from 'next/link'
import type { ReactNode } from 'react'
import { PRIVACY, TELEGRAM } from '@/lib/store'

/* eslint-disable @next/next/no-img-element */
export function Mark() {
  return (
    <span className="ds-mark" aria-hidden="true">
      <svg viewBox="0 0 48 48">
        <path d="M16 17v-4a8 8 0 0 1 16 0v4" fill="none" stroke="#064E3B" strokeWidth="3.4" strokeLinecap="round" />
        <path d="M9 13h30a4 4 0 0 1 4 3.6l2.2 24A5 5 0 0 1 40.2 46H7.8A5 5 0 0 1 2.8 40.6l2.2-24A4 4 0 0 1 9 13z" fill="#087F5B" />
      </svg>
      <img src="/store/logo-white.webp" alt="" />
    </span>
  )
}

export function Header({ search, home }: { search?: ReactNode; home?: boolean }) {
  const brand = (
    <Link href="/store" className="ds-brand">
      <Mark />
      <span>DS Store</span>
    </Link>
  )
  return (
    <header className={home ? 'ds-header ds-header-home' : 'ds-header'}>
      <div className="ds-wrap">
        {!home && (
          <Link href="/store" className="ds-back" aria-label="Orqaga">
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </Link>
        )}
        {home ? <h1 className="ds-h1-brand">{brand}</h1> : brand}
        <nav className="ds-nav" aria-label="Bo‘limlar">
          <Link href="/store" className={home ? 'on' : undefined}>Ilovalar</Link>
          <Link href="/store#kompyuter">Kompyuter uchun</Link>
          <Link href="/store/ornatish">O‘rnatish yordami</Link>
        </nav>
        {search}
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer className="ds-footer">
      <div className="ds-wrap">
        <span>DS Store. DS Delivery ilovalarining rasmiy sahifasi</span>
        <span className="ds-footer-links">
          <Link href="/store/ornatish">O‘rnatish yordami</Link>
          <a href={PRIVACY}>Maxfiylik siyosati</a>
          <a href={TELEGRAM}>Telegram’da ochish</a>
        </span>
      </div>
    </footer>
  )
}

export function Stats({ items }: { items: [string, string][] }) {
  return (
    <dl className="ds-stats">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Steps() {
  return (
    <ol className="ds-steps">
      <li><div><strong>Faylni yuklab oling</strong><span>“O‘rnatish” tugmasini bosing. Yuklash tugagach, faylni oching.</span></div></li>
      <li><div><strong>Ruxsat bering</strong><span>Telefon so‘rasa, “Sozlamalar”ni ochib, “Shu manbadan o‘rnatish”ni yoqing.</span></div></li>
      <li><div><strong>Oching va kiring</strong><span>DS bergan kirish ma’lumotini yozing.</span></div></li>
    </ol>
  )
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />
}
