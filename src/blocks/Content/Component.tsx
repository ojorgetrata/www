import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'
import { Media } from '../../components/Media'

import type { ContentBlock as ContentBlockProps } from '@/payload-types'

import { CMSLink } from '../../components/Link'

export const ContentBlock: React.FC<ContentBlockProps> = (props) => {
  const { title, columns } = props

  const colsSpanClasses = {
    full: '12',
    half: '6',
    oneThird: '4',
    twoThirds: '8',
  }

  return (
    <div className="container">
      {title && (
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Destaques</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{title}</h2>
        </div>
      )}
      <div className="grid grid-cols-4 gap-6 lg:grid-cols-12 lg:gap-8">
        {columns &&
          columns.length > 0 &&
          columns.map((col, index) => {
            const { media, enableLink, link, richText, size } = col

            return (
              <div
                className={cn(
                  `col-span-4 lg:col-span-${colsSpanClasses[size!]}`,
                  {
                    'md:col-span-2': size !== 'full',
                  },
                  'group flex h-full flex-col rounded-2xl bg-muted/50 p-6 transition-colors duration-200 hover:bg-muted/70',
                )}
                key={index}
              >
                {media && (
                  <div className="mb-5 overflow-hidden rounded-xl bg-muted/40">
                    <Media
                      resource={media}
                      imgClassName="mx-auto h-36 w-full max-w-[14rem] object-contain p-2 md:h-40"
                    />
                  </div>
                )}
                {richText && (
                  <div className="mx-auto w-full max-w-[36rem] [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:tracking-tight [&_p]:mt-2 [&_p]:text-sm [&_p]:leading-relaxed [&_p]:text-muted-foreground md:[&_h3]:text-xl md:[&_p]:text-base">
                    <RichText data={richText} enableGutter={false} />
                  </div>
                )}

                {enableLink && link && (
                  <div className="mt-6 flex justify-center">
                    <CMSLink {...link} />
                  </div>
                )}
              </div>
            )
          })}
      </div>
    </div>
  )
}
