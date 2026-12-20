import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { createHash } from 'crypto'
import { headers } from 'next/headers'

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}))
    const pathname = typeof body?.path === 'string' ? body.path.slice(0, 500) : '/'
    const referrer = typeof body?.referrer === 'string' ? body.referrer.slice(0, 500) : ''
    const locale = typeof body?.locale === 'string' ? body.locale.slice(0, 10) : ''

    if (!pathname.startsWith('/')) {
      return Response.json({ ok: false }, { status: 400 })
    }

    // ignore admin/api/static noise
    if (pathname.startsWith('/admin') || pathname.startsWith('/api') || pathname.startsWith('/_next')) {
      return Response.json({ ok: true, ignored: true })
    }

    const h = await headers()
    const ip =
      h.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      h.get('x-real-ip') ||
      'unknown'
    const ua = h.get('user-agent') || ''
    const day = new Date().toISOString().slice(0, 10)
    const visitorHash = createHash('sha256').update(`${ip}|${ua}|${day}`).digest('hex').slice(0, 32)

    const payload = await getPayload({ config: configPromise })
    await payload.create({
      collection: 'analytics-events' as any,
      data: {
        path: pathname,
        referrer,
        visitorHash,
        userAgent: ua.slice(0, 500),
        locale,
      } as any,
      disableTransaction: true,
    })

    return Response.json({ ok: true })
  } catch (e) {
    return Response.json({ ok: false }, { status: 500 })
  }
}
