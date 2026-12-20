import { getCachedGlobal } from '@/utilities/getGlobals'
import Link from 'next/link'
import React from 'react'

import type { Footer } from '@/payload-types'

import { ThemeSelector } from '@/providers/Theme/ThemeSelector'
import { CMSLink } from '@/components/Link'
import { Logo } from '@/components/Logo/Logo'

export async function Footer() {
  const footerData: Footer = await getCachedGlobal('footer', 1)()

  const navItems = footerData?.navItems || []

  return (
    <footer className="mt-auto bg-muted/30">
      <div className="container py-10 md:py-12">
        <div className="grid gap-8 rounded-[2rem] bg-muted/40 p-6 md:grid-cols-[1fr_auto] md:items-end md:p-8">
          <div className="space-y-4">
            <Link className="inline-flex items-center" href="/">
              <Logo />
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Apoio claro e próximo para decisões de refinanciamento e crédito habitação.
            </p>
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Todos os direitos reservados.
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 md:items-end">
            <ThemeSelector />
            <nav className="flex flex-wrap gap-x-5 gap-y-2 md:justify-end">
              {navItems.map(({ link }, i) => {
                return (
                  <CMSLink
                    className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    key={i}
                    {...link}
                  />
                )
              })}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
