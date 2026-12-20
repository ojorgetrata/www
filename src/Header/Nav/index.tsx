'use client'

import React from 'react'

import type { Header as HeaderType } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import Link from 'next/link'
import { SearchIcon } from 'lucide-react'
import { cn } from '@/utilities/ui'
import { useLocale } from '@/providers/Locale'

export const HeaderNav: React.FC<{ data: HeaderType }> = ({ data }) => {
  const navItems = data?.navItems || []
  const { locale, setLocale, t } = useLocale()

  return (
    <nav className="flex items-center gap-2">
      <div className="flex items-center gap-1 rounded-full bg-muted/60 p-1">
        {navItems.map(({ link }, i) => {
          const appearance = (link as { appearance?: string })?.appearance
          const isInline = !appearance || appearance === 'inline'
          return (
            <CMSLink
              key={i}
              {...link}
              className={cn(
                isInline &&
                  'rounded-full px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-background hover:text-foreground md:px-4',
              )}
            />
          )
        })}
        <Link
          href="/search"
          className="inline-flex h-9 w-9 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-background hover:text-foreground"
          aria-label={t('nav.search')}
        >
          <span className="sr-only">{t('nav.search')}</span>
          <SearchIcon className="h-4 w-4" />
        </Link>
      </div>
      <button
        type="button"
        onClick={() => setLocale(locale === 'pt' ? 'en' : 'pt')}
        className="inline-flex h-10 items-center justify-center rounded-full bg-muted/60 px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted"
        aria-label={t('nav.language')}
        title={t('nav.language')}
      >
        {locale.toUpperCase()}
      </button>
    </nav>
  )
}
