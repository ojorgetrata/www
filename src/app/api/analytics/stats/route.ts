import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { headers } from 'next/headers'

type EventDoc = {
  path?: string | null
  referrer?: string | null
  visitorHash?: string | null
  createdAt?: string | null
}

export async function GET() {
  try {
    const payload = await getPayload({ config: configPromise })
    const requestHeaders = await headers()
    const { user } = await payload.auth({ headers: requestHeaders })

    if (!user) {
      return Response.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
    }

    const since = new Date()
    since.setDate(since.getDate() - 30)

    const result = await payload.find({
      collection: 'analytics-events' as any,
      limit: 5000,
      depth: 0,
      sort: '-createdAt',
      where: {
        createdAt: {
          greater_than_equal: since.toISOString(),
        },
      } as any,
      overrideAccess: true,
    })

    const docs = (result.docs || []) as EventDoc[]

    const dayMap = new Map<string, { views: number; visitors: Set<string> }>()
    for (let i = 29; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = d.toISOString().slice(0, 10)
      dayMap.set(key, { views: 0, visitors: new Set() })
    }

    const pathMap = new Map<string, number>()
    const refMap = new Map<string, number>()
    const uniqueVisitors = new Set<string>()

    for (const doc of docs) {
      const day = (doc.createdAt || '').slice(0, 10)
      const path = doc.path || '/'
      const ref = (doc.referrer || '').trim()
      const visitor = doc.visitorHash || ''

      if (dayMap.has(day)) {
        const entry = dayMap.get(day)!
        entry.views += 1
        if (visitor) entry.visitors.add(visitor)
      }

      pathMap.set(path, (pathMap.get(path) || 0) + 1)

      if (ref) {
        try {
          const host = new URL(ref).host.replace(/^www\./, '')
          if (host) refMap.set(host, (refMap.get(host) || 0) + 1)
        } catch {
          // ignore invalid referrer
        }
      } else {
        refMap.set('Direto', (refMap.get('Direto') || 0) + 1)
      }

      if (visitor) uniqueVisitors.add(visitor)
    }

    const daily = Array.from(dayMap.entries()).map(([date, v]) => ({
      date,
      label: date.slice(5),
      views: v.views,
      visitors: v.visitors.size,
    }))

    const topPages = Array.from(pathMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([path, views]) => ({ path, views }))

    const topReferrers = Array.from(refMap.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6)
      .map(([source, views]) => ({ source, views }))

    const totalViews = typeof result.totalDocs === 'number' ? result.totalDocs : docs.length
    const totalUniqueVisitors = uniqueVisitors.size

    return Response.json({
      ok: true,
      totals: {
        views30d: totalViews,
        visitors30d: totalUniqueVisitors,
        topPage: topPages[0]?.path || '-',
      },
      daily,
      topPages,
      topReferrers,
    })
  } catch (e) {
    return Response.json({ ok: false, error: 'Failed to load stats' }, { status: 500 })
  }
}
