'use client'

import React, { useEffect, useState } from 'react'

type Submission = {
  id: string | number
  createdAt?: string
  form?: { title?: string } | string | null
  submissionData?: Array<{ field?: string; value?: unknown }>
}

const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)
const isPhone = (v: string) => /^\+?[0-9\s().-]{9,20}$/.test(v)

export const FormSubmissions: React.FC = () => {
  const [items, setItems] = useState<Submission[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    let mounted = true
    setLoading(true)
    fetch('/api/form-submissions?limit=10&depth=1&sort=-createdAt', { credentials: 'include' })
      .then(async (r) => {
        const data = await r.json()
        if (!r.ok) throw new Error(data?.errors?.[0]?.message || 'Erro ao carregar submissões')
        if (mounted) setItems((data?.docs || []) as Submission[])
      })
      .catch((e) => {
        if (mounted) setError(e instanceof Error ? e.message : 'Erro ao carregar submissões')
      })
      .finally(() => {
        if (mounted) setLoading(false)
      })
    return () => {
      mounted = false
    }
  }, [])

  return (
    <div style={{ marginTop: '24px' }}>
      <div style={{ background: 'var(--theme-elevation-50, #1f1f1f)', border: '1px solid var(--theme-elevation-150, #333)', borderRadius: '8px', padding: '16px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '12px', marginBottom: '14px' }}>
          <h3 style={{ margin: 0, fontSize: '16px', color: 'var(--theme-text, #fff)' }}>Pedidos de contacto</h3>
          <span style={{ fontSize: '12px', color: 'var(--theme-elevation-500, #aaa)' }}>Últimas 10</span>
        </div>

        {loading && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '16px 0', color: 'var(--theme-elevation-500, #aaa)' }}>
            <span style={{ width: '18px', height: '18px', border: '2px solid var(--theme-elevation-200, #444)', borderTopColor: 'var(--theme-success-500, #22c55e)', borderRadius: '999px', display: 'inline-block', animation: 'spin 0.8s linear infinite' }} />
            <span style={{ fontSize: '14px' }}>A carregar submissões...</span>
            <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
          </div>
        )}

        {error && (
          <div style={{ padding: '12px 14px', borderRadius: '8px', border: '1px solid var(--theme-error-200, #7f1d1d)', color: 'var(--theme-error-500, #f87171)' }}>
            {error}
          </div>
        )}

        {!loading && !error && items.length === 0 && (
          <div style={{ color: 'var(--theme-elevation-500, #aaa)', padding: '16px 0' }}>Sem submissões ainda.</div>
        )}

        {!loading && !error && items.length > 0 && (
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <style>{`
              .submission-row { display:grid; grid-template-columns: minmax(140px,180px) minmax(180px,240px) 1fr minmax(140px,170px); gap:14px; padding:14px 0; align-items:start; }
              @media (max-width: 900px) { .submission-row { grid-template-columns: 1fr; gap:6px; } .submission-date { text-align:left !important; } }
            `}</style>
            {items.map((item, index) => {
              const date = item.createdAt ? new Date(item.createdAt).toLocaleString('pt-PT') : '-'
              const values = (item.submissionData || [])
                .map((f) => String(f.value ?? '').trim())
                .filter(Boolean)

              const email = values.find((v) => isEmail(v))
              const phone = values.find((v) => isPhone(v) && v !== email)
              const message = values.find((v) => v.length > 40 && v !== email && v !== phone) || values.filter((v) => v !== email && v !== phone && v !== values.find((x) => x !== email && x !== phone && x.length <= 40)).slice(-1)[0]
              const name = values.find((v) => v !== email && v !== phone && v !== message)

              // fallback: if no obvious message, use the longest remaining value
              const messageValue = message || [...values].sort((a, b) => b.length - a.length).find((v) => v !== email && v !== phone && v !== name) || ''

              return (
                <div
                  key={String(item.id)}
                  className="submission-row"
                  style={{
                    borderBottom: index === items.length - 1 ? 'none' : '1px solid var(--theme-elevation-150, #333)',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <div style={{ color: 'var(--theme-text, #fff)', fontSize: '14px', fontWeight: 600, wordBreak: 'break-word' }}>
                      {name || 'Novo contacto'}
                    </div>
                  </div>

                  <div style={{ minWidth: 0, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    {email && <div style={{ color: 'var(--theme-elevation-700, #ddd)', fontSize: '13px', wordBreak: 'break-word' }}>{email}</div>}
                    {phone && <div style={{ color: 'var(--theme-elevation-500, #aaa)', fontSize: '13px', wordBreak: 'break-word' }}>{phone}</div>}
                    {!email && !phone && <div style={{ color: 'var(--theme-elevation-500, #aaa)', fontSize: '13px' }}>—</div>}
                  </div>

                  <div style={{ minWidth: 0 }}>
                    <p style={{ margin: 0, color: 'var(--theme-elevation-600, #bbb)', fontSize: '13px', lineHeight: 1.65, whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                      {messageValue || 'Sem mensagem'}
                    </p>
                  </div>

                  <div className="submission-date" style={{ color: 'var(--theme-elevation-500, #aaa)', fontSize: '12px', textAlign: 'right', whiteSpace: 'nowrap' }}>
                    {date}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
