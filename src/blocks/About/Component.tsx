import React from 'react'

import { cn } from '@/utilities/ui'
import RichText from '@/components/RichText'
import { Media } from '@/components/Media'

import type { AboutBlock as AboutBlockProps } from '@/payload-types'

type Props = {
  className?: string
} & AboutBlockProps

export const AboutBlock: React.FC<Props> = (props) => {
  const { media, richText, mediaPosition = 'left', className } = props
  const isRight = mediaPosition === 'right'

  return (
    <div className={cn('container my-16 lg:my-24', className)}>
      <div className={cn('grid items-center gap-10 lg:grid-cols-2 lg:gap-16', isRight && 'lg:[&>*:first-child]:order-2')}>
        <div className="relative">
          <div aria-hidden="true" className="absolute -inset-x-3 -top-3 bottom-8 -z-10 rounded-[2rem] bg-muted/40" />
          {media && typeof media === 'object' ? (
            <div className="overflow-hidden rounded-[2rem] bg-muted/30">
              <Media
                resource={media}
                imgClassName="h-[22rem] w-full object-cover md:h-[32rem] lg:h-[38rem]"
              />
            </div>
          ) : (
            <div className="flex h-[22rem] items-end rounded-[2rem] bg-gradient-to-br from-primary/10 via-background to-muted p-8 md:h-[32rem]">
              <p className="max-w-sm text-2xl font-semibold tracking-tight text-foreground">
                Um acompanhamento próximo em cada etapa.
              </p>
            </div>
          )}
        </div>

        <div className={cn('max-w-xl', isRight ? 'lg:pr-4' : 'lg:pl-4')}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Sobre</p>
          {richText && (
            <RichText
              data={richText}
              enableGutter={false}
              className="[&_h1]:text-3xl [&_h1]:font-bold [&_h1]:tracking-tight md:[&_h1]:text-5xl [&_h2]:text-3xl [&_h2]:font-bold [&_h2]:tracking-tight md:[&_h2]:text-5xl [&_h3]:text-2xl [&_h3]:font-semibold [&_p]:mt-5 [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-muted-foreground md:[&_p]:text-lg [&_ul]:mt-5 [&_ul]:space-y-2 [&_li]:text-muted-foreground"
            />
          )}
        </div>
      </div>
    </div>
  )
}

export default AboutBlock
