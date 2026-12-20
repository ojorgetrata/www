'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import React from 'react'

export const NavDashboardLink: React.FC = () => {
  const pathname = usePathname()
  const isDashboard = pathname === '/admin' || pathname === '/admin/'

  return (
    <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '4px 0 8px' }}>
      <Link
        href="/admin"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '6px',
          padding: '4px 0',
          color: isDashboard ? 'var(--theme-text, #fff)' : 'var(--theme-elevation-600, #aaa)',
          fontWeight: isDashboard ? 600 : 400,
          textDecoration: 'none',
          fontSize: '13px',
        }}
      >
        Dashboard
      </Link>
    </div>
  )
}
