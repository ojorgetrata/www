'use client'

import { usePathname, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

export const AnalyticsTracker: React.FC = () => {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  useEffect(() => {
    if (!pathname) return
    if (pathname.startsWith('/admin')) return

    const path = pathname + (searchParams?.toString() ? `?${searchParams.toString()}` : '')

    // avoid duplicate tracking in React strict/dev double effects for same path in quick succession
    const key = `pv:${path}`
    const last = sessionStorage.getItem(key)
    const now = Date.now()
    if (last && now - Number(last) < 1500) return
    sessionStorage.setItem(key, String(now))

    fetch('/api/analytics/track', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        path,
        referrer: document.referrer || '',
        locale: document.documentElement.lang || '',
      }),
      keepalive: true,
    }).catch(() => {})
  }, [pathname, searchParams])

  return null
}
