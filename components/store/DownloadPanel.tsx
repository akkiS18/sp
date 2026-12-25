'use client'

/* eslint-disable @next/next/no-img-element */
import { useSearchParams } from 'next/navigation'
import { APK, appNames } from '@/lib/store'

export default function DownloadPanel() {
  const key = useSearchParams().get('ilova')
  const app = appNames.find((a) => a.key === key && !a.windows)
  if (!app) return null
  return (
    <div className="ds-panel" role="status">
      <img src={app.icon} alt="" className="ds-icon" width={60} height={60} />
      <div>
        <strong>{app.name} yuklanmoqda</strong>
        <span>Boshlanmadimi? <a href={`${APK}/${app.file}`} download>Qayta yuklash</a></span>
      </div>
    </div>
  )
}
