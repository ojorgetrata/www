'use client'

import React, { useEffect, useMemo, useState } from 'react'

type Stats = {
  ok: boolean
  totals?: { views30d: number; visitors30d: number; topPage: string }
  daily?: Array<{ date: string; label: string; views: number; visitors: number }>
  topPages?: Array<{ path: string; views: number }>
  topReferrers?: Array<{ source: string; views: number }>
}

export const Analytics: React.FC = () => {
  const [stats, setStats] = useState<Stats | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch('/api/analytics/stats', { credentials: 'include' })
      .then(async (r) => {
        const data = (await r.json()) as Stats
        if (!r.ok || !data.ok) throw new Error((data as any).error || 'Erro ao carregar analytics')
        if (mounted) setStats(data)
      })
      .catch((e) => {
        if (mounted) setError(e instanceof Error ? e.message : 'Erro ao carregar analytics')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  const daily = stats?.daily || []
  const totals = stats?.totals
  const topPages = stats?.topPages || []
  const topReferrers = stats?.topReferrers || []

  const max = Math.max(1, ...daily.map((d) => d.views))
  const chartW = 700
  const chartH = 240
  const padX = 36
  const padY = 20
  const innerW = chartW - padX * 2
  const innerH = chartH - padY * 2

  const points = daily.map((d, i) => {
    const x = padX + (i * innerW) / Math.max(1, daily.length - 1)
    const y = padY + innerH - (d.views / max) * innerH
    return { ...d, x, y }
  })

  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ')
  const areaPath = points.length
    ? `${linePath} L ${points[points.length - 1].x} ${padY + innerH} L ${points[0].x} ${padY + innerH} Z`
    : ''

  const totalRefViews = topReferrers.reduce((a, b) => a + b.views, 0) || 1

  const cards = [
    { label: 'Visitas (30 dias)', value: String(totals?.views30d ?? '—') },
    { label: 'Visitantes únicos (30 dias)', value: String(totals?.visitors30d ?? '—') },
    { label: 'Página principal', value: totals?.topPage ?? '—' },
  ]

  return (
    <div style={{ marginTop: '24px', width: '100%' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        {cards.map((s) => (
          <div
            key={s.label}
            style={{
              background: 'var(--theme-elevation-50, #1f1f1f)',
              border: '1px solid var(--theme-elevation-150, #333)',
              borderRadius: '8px',
              padding: '16px',
            }}
          >
            <div style={{ fontSize: '12px', color: 'var(--theme-elevation-500, #aaa)', marginBottom: '6px' }}>{s.label}</div>
            <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--theme-text, #fff)', wordBreak: 'break-word' }}>{s.value}</div>
          </div>
        ))}
      </div>

      {error && (
        <div style={{ marginBottom: '16px', padding: '12px 14px', borderRadius: '8px', border: '1px solid var(--theme-error-200, #7f1d1d)', color: 'var(--theme-error-500, #f87171)', background: 'var(--theme-elevation-50, #1f1f1f)' }}>
          {error}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '16px' }}>
        <div style={{ background: 'var(--theme-elevation-50, #1f1f1f)', border: '1px solid var(--theme-elevation-150, #333)', borderRadius: '8px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '12px', gap: '12px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', color: 'var(--theme-text, #fff)' }}>Visitas</h3>
            <span style={{ fontSize: '12px', color: 'var(--theme-elevation-500, #aaa)' }}>Últimos 30 dias</span>
          </div>
          {loading ? (
            <div style={{ minHeight: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', color: 'var(--theme-elevation-500, #aaa)' }}>
              <span style={{ width: '20px', height: '20px', border: '2px solid var(--theme-elevation-200, #444)', borderTopColor: 'var(--theme-success-500, #22c55e)', borderRadius: '999px', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />
              <span style={{ fontSize: '14px' }}>A carregar dados...</span>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          ) : daily.length === 0 ? (
            <div style={{ minHeight: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--theme-elevation-500, #aaa)', padding: '24px 0' }}>Sem dados ainda.</div>
          ) : (
            <svg viewBox={`0 0 ${chartW} ${chartH}`} width="100%" height="240" role="img" aria-label="Gráfico de visitas">
              <defs>
                <linearGradient id="visitsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="var(--theme-success-500, #22c55e)" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="var(--theme-success-500, #22c55e)" stopOpacity="0.02" />
                </linearGradient>
              </defs>
              {[0, 1, 2, 3, 4].map((i) => {
                const y = padY + (i * innerH) / 4
                return <line key={i} x1={padX} y1={y} x2={chartW - padX} y2={y} stroke="var(--theme-elevation-150, #333)" strokeDasharray="4 4" />
              })}
              {areaPath && <path d={areaPath} fill="url(#visitsFill)" />}
              {linePath && <path d={linePath} fill="none" stroke="var(--theme-success-500, #22c55e)" strokeWidth="3" />}
              {points.filter((_, i) => i % 5 === 0 || i === points.length - 1).map((p) => (
                <g key={p.date}>
                  <circle cx={p.x} cy={p.y} r="3.5" fill="var(--theme-success-500, #22c55e)" />
                  <text x={p.x} y={chartH - 2} textAnchor="middle" fontSize="10" fill="var(--theme-elevation-500, #aaa)">
                    {p.label}
                  </text>
                </g>
              ))}
            </svg>
          )}
        </div>

        <div style={{ background: 'var(--theme-elevation-50, #1f1f1f)', border: '1px solid var(--theme-elevation-150, #333)', borderRadius: '8px', padding: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '12px', gap: '12px' }}>
            <h3 style={{ margin: 0, fontSize: '16px', color: 'var(--theme-text, #fff)' }}>Páginas principais</h3>
            <span style={{ fontSize: '12px', color: 'var(--theme-elevation-500, #aaa)' }}>30 dias</span>
          </div>
          {loading ? (
            <div style={{ minHeight: '240px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', color: 'var(--theme-elevation-500, #aaa)' }}>
              <span style={{ width: '20px', height: '20px', border: '2px solid var(--theme-elevation-200, #444)', borderTopColor: 'var(--theme-success-500, #22c55e)', borderRadius: '999px', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />
              <span style={{ fontSize: '14px' }}>A carregar dados...</span>
            </div>
          ) : (
          <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {topPages.length === 0 && <div style={{ color: 'var(--theme-elevation-500, #aaa)' }}>Sem dados ainda.</div>}
            {topPages.map((p) => {
              const pct = Math.round((p.views / (topPages[0]?.views || 1)) * 100)
              return (
                <div key={p.path}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px', color: 'var(--theme-text, #fff)', gap: '12px' }}>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{p.path}</span>
                    <span style={{ color: 'var(--theme-elevation-500, #aaa)', flexShrink: 0 }}>{p.views}</span>
                  </div>
                  <div style={{ height: '8px', background: 'var(--theme-elevation-150, #333)', borderRadius: '999px', overflow: 'hidden' }}>
                    <div style={{ width: `${pct}%`, height: '100%', background: 'var(--theme-success-500, #22c55e)', borderRadius: '999px' }} />
                  </div>
                </div>
              )
            })}
          </div>

          <div style={{ marginTop: '18px', paddingTop: '14px', borderTop: '1px solid var(--theme-elevation-150, #333)' }}>
            <div style={{ fontSize: '13px', color: 'var(--theme-elevation-500, #aaa)', marginBottom: '10px' }}>Origens</div>
            {topReferrers.length === 0 && <div style={{ color: 'var(--theme-elevation-500, #aaa)', fontSize: '13px' }}>Sem dados ainda.</div>}
            {topReferrers.map((r) => {
              const pct = Math.round((r.views / totalRefViews) * 100)
              return (
                <div key={r.source} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginBottom: '6px', color: 'var(--theme-text, #fff)' }}>
                  <span>{r.source}</span>
                  <span style={{ color: 'var(--theme-elevation-500, #aaa)' }}>{pct}%</span>
                </div>
              )
            })}
          </div>
          </>
          )}
        </div>
      </div>
    </div>
  )
}
