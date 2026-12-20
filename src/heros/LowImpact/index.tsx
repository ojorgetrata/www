import React from 'react'

import type { Page } from '@/payload-types'

import RichText from '@/components/RichText'

type LowImpactHeroType =
  | {
      children?: React.ReactNode
      richText?: never
    }
  | (Omit<Page['hero'], 'richText'> & {
      children?: never
      richText?: Page['hero']['richText']
    })

export const LowImpactHero: React.FC<LowImpactHeroType> = ({ children, richText }) => {
  return (
    <div className="bg-gradient-to-b from-primary/[0.05] via-muted/20 to-background">
      <div className="container py-10 md:py-14">
        <div className="max-w-[46rem]">
          {children || (
            richText && (
              <RichText
                className="[&_h1]:text-3xl [&_h1]:font-bold [&_h1]:tracking-tight md:[&_h1]:text-4xl [&_p]:mt-3 [&_p]:max-w-2xl [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-muted-foreground md:[&_p]:text-lg"
                data={richText}
                enableGutter={false}
              />
            )
          )}
        </div>
      </div>
    </div>
  )
}
