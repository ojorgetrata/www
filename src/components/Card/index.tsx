'use client'
import { cn } from '@/utilities/ui'
import useClickableCard from '@/utilities/useClickableCard'
import Link from 'next/link'
import React, { Fragment } from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'
import { Bath, BedDouble, MapPin, Maximize } from 'lucide-react'
import { useLocale } from '@/providers/Locale'

export type CardPostData = Pick<Post, 'slug' | 'categories' | 'meta'> & {
  title?: string | null
  price?: number | null
  location?: string | null
  area?: number | null
  bedrooms?: number | null
  bathrooms?: number | null
  listingStatus?: 'for-sale' | 'reserved' | 'sold' | null
}

const formatPrice = (price?: number | null, locale: 'pt' | 'en' = 'pt') => {
  if (typeof price !== 'number') return null
  return new Intl.NumberFormat(locale === 'en' ? 'en-GB' : 'pt-PT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price)
}



export const Card: React.FC<{
  alignItems?: 'center'
  className?: string
  doc?: CardPostData
  relationTo?: 'posts'
  showCategories?: boolean
  title?: string
}> = (props) => {
  const { card, link } = useClickableCard({})
  const { t, locale } = useLocale()
  const { className, doc, relationTo, showCategories, title: titleFromProps } = props

  const { slug, categories, meta, title } = (doc as any) || {}
  const { description, image: metaImage } = meta || {}

  const hasCategories = categories && Array.isArray(categories) && categories.length > 0
  const titleToUse = titleFromProps || title || doc?.location || 'Imóvel'
  const sanitizedDescription = description?.replace(/\s/g, ' ')
  const relationPath = relationTo === 'posts' ? 'resources' : relationTo
  const href = `/${relationPath}/${slug}`

  const price = formatPrice(doc?.price, locale)
  const location = doc?.location
  const area = doc?.area
  const bedrooms = doc?.bedrooms
  const bathrooms = doc?.bathrooms
  const listingStatus = doc?.listingStatus || 'for-sale'
  const statusLabel: Record<string, string> = {
    'for-sale': t('listing.forSale'),
    reserved: t('listing.reserved'),
    sold: t('listing.sold'),
  }

  return (
    <article
      className={cn(
        'group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] bg-muted/35 transition-all duration-200 hover:-translate-y-1 hover:bg-muted/55 hover:shadow-md',
        className,
      )}
      ref={card.ref}
    >
      <div className="relative overflow-hidden bg-muted/30">
        <div className="aspect-[4/3] w-full overflow-hidden">
          {!metaImage && (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-muted to-muted/40 text-sm text-muted-foreground">
              {t('listing.noImage')}
            </div>
          )}
          {metaImage && typeof metaImage !== 'string' && (
            <Media
              resource={metaImage}
              size="33vw"
              imgClassName="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          )}
        </div>

        {price && (
          <div className="absolute bottom-4 left-4 z-10">
            <span className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow">
              {price}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex flex-wrap gap-2">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
            {statusLabel[listingStatus] || 'Para venda'}
          </span>
          {hasCategories && categories?.slice(0, 2).map((category, index) => {
            if (typeof category === 'object' && category) {
              const categoryTitle = (category as any).title || 'Categoria'
              return (
                <span key={index} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">
                  {categoryTitle}
                </span>
              )
            }
            return null
          })}
        </div>

        {titleToUse && (
          <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground md:text-xl">
            <Link className="not-prose outline-none after:absolute after:inset-0 focus-visible:ring-2" href={href} ref={link.ref}>
              {titleToUse}
            </Link>
          </h3>
        )}

        {location && (
          <p className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 shrink-0 text-primary" />
            <span className="truncate">{location}</span>
          </p>
        )}

        {description && (
          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {sanitizedDescription}
          </p>
        )}

        {(typeof bedrooms === 'number' || typeof bathrooms === 'number' || typeof area === 'number') && (
          <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 border-t border-border/60 pt-4 text-sm text-foreground">
            <div className="flex items-center gap-2">
              <BedDouble className="h-4 w-4 text-muted-foreground" />
              <span>{typeof bedrooms === 'number' ? bedrooms : '-'} {t('listing.bedrooms').toLowerCase()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Bath className="h-4 w-4 text-muted-foreground" />
              <span>{typeof bathrooms === 'number' ? bathrooms : '-'} {t('listing.bathrooms').toLowerCase()}</span>
            </div>
            <div className="flex items-center gap-2">
              <Maximize className="h-4 w-4 text-muted-foreground" />
              <span>{typeof area === 'number' ? `${area} m²` : '- m²'}</span>
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
