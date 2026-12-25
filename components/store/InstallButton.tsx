'use client'

import { useRouter } from 'next/navigation'
import { APK, type StoreApp } from '@/lib/store'

/** A plain download link; for a phone app it also opens the "how to install" page while the file downloads. */
export default function InstallButton({ app, label, big }: { app: StoreApp; label?: string; big?: 'solid' | 'soft' }) {
  const router = useRouter()
  const cls = `ds-btn${big ? ` ds-btn-big ds-btn-${big}` : ''}`
  if (!app.release) return <span className={`${cls} ds-btn-off`}>{big && app.windows ? 'Windows uchun: tez orada' : 'Tez orada'}</span>
  return (
    <a
      className={cls}
      href={`${APK}/${app.file}`}
      download
      aria-label={label ? undefined : `${app.name}${app.windows ? ' (Windows)' : ''}: ${app.windows ? 'yuklab olish' : 'o‘rnatish'}`}
      onClick={() => {
        if (!app.windows) setTimeout(() => router.push(`/store/ornatish?ilova=${app.key}`), 400)
      }}
    >
      {label ?? (app.windows ? 'Yuklab olish' : 'O‘rnatish')}
    </a>
  )
}
