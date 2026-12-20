import React from 'react'

import type { Page } from '@/payload-types'

import { CMSLink } from '@/components/Link'
import { Media } from '@/components/Media'
import RichText from '@/components/RichText'

export const MediumImpactHero: React.FC<Page['hero']> = ({ links, media, richText }) => {
  return (
    <div className="bg-gradient-to-b from-muted/40 to-background">
      <div className="container py-10 md:py-14">
        <div className="max-w-[44rem]">
          {richText && (
            <RichText
              className="mb-6 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:tracking-tight md:[&_h1]:text-4xl [&_p]:mt-3 [&_p]:text-base [&_p]:text-muted-foreground md:[&_p]:text-lg"
              data={richText}
              enableGutter={false}
            />
          )}

          {Array.isArray(links) && links.length > 0 && (
            <ul className="flex flex-wrap gap-3">
              {links.map(({ link }, i) => {
                return (
                  <li key={i}>
                    <CMSLink {...link} />
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        {media && typeof media === 'object' && (
          <div className="mt-8">
            <div className="overflow-hidden rounded-2xl border border-border/60 shadow-lg shadow-black/5">
              <Media className="-mx-0" imgClassName="h-auto w-full" priority resource={media} />
            </div>
            {media?.caption && (
              <div className="mt-3 text-sm text-muted-foreground">
                <RichText data={media.caption} enableGutter={false} />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
