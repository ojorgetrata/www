'use client'

import { formatDateTime } from 'src/utilities/formatDateTime'
import React from 'react'

import type { Post } from '@/payload-types'

import { Media } from '@/components/Media'
import { formatAuthors } from '@/utilities/formatAuthors'
import { Bath, BedDouble, Car, MapPin, Maximize } from 'lucide-react'
import { useLocale } from '@/providers/Locale'

const formatPrice = (price?: number | null, locale: 'pt' | 'en' = 'pt') => {
  if (typeof price !== 'number') return null
  return new Intl.NumberFormat(locale === 'en' ? 'en-GB' : 'pt-PT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price)
}


export const PostHero: React.FC<{
  post: Post
}> = ({ post }) => {
  const { t, locale } = useLocale()
  const { categories, heroImage, populatedAuthors, publishedAt } = post
  const title = (post as any).title as string | undefined
  const p = post as any

  const hasAuthors =
    populatedAuthors && populatedAuthors.length > 0 && formatAuthors(populatedAuthors) !== ''

  const price = formatPrice(p?.price, locale)
  const location = p?.location
  const area = p?.area
  const bedrooms = p?.bedrooms
  const bathrooms = p?.bathrooms
  const parkingSpaces = p?.parkingSpaces
  const yearBuilt = p?.yearBuilt
  const energyCertificate = p?.energyCertificate
  const condition = p?.condition
  const reference = p?.reference
  const listingStatus = p?.listingStatus || 'for-sale'
  const statusLabel: Record<string, string> = {
    'for-sale': t('listing.forSale'),
    reserved: t('listing.reserved'),
    sold: t('listing.sold'),
  }

  const conditionLabel: Record<string, string> = {
    novo: locale === 'en' ? 'New' : 'Novo',
    'como-novo': locale === 'en' ? 'Like new' : 'Como novo',
    usado: locale === 'en' ? 'Used' : 'Usado',
    'para-recuperar': locale === 'en' ? 'To renovate' : 'Para recuperar',
    'em-construcao': locale === 'en' ? 'Under construction' : 'Em construção',
  }

  return (
    <div className="bg-background">
      <div className="container py-8 md:py-10">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div className="overflow-hidden rounded-[1.75rem] bg-muted/30">
            <div className="relative min-h-[18rem] md:min-h-[28rem]">
              {heroImage && typeof heroImage !== 'string' ? (
                <Media fill priority imgClassName="object-cover" resource={heroImage} />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
                  {t('listing.noImage')}
                </div>
              )}
            </div>
          </div>

          <div className="flex flex-col justify-center py-2">
            <div className="mb-4 flex flex-wrap gap-2">
              <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                {statusLabel[listingStatus] || 'Para venda'}
              </span>
              {categories?.map((category, index) => {
                if (typeof category === 'object' && category !== null) {
                  const { title: categoryTitle } = category
                  const titleToUse = categoryTitle || 'Categoria'
                  return (
                    <span key={index} className="rounded-full bg-muted px-3 py-1 text-xs font-medium text-foreground">
                      {titleToUse}
                    </span>
                  )
                }
                return null
              })}
            </div>

            <h1 className="max-w-3xl text-3xl font-bold tracking-tight text-foreground md:text-5xl">
              {title || location || 'Imóvel'}
            </h1>

            {location && (
              <p className="mt-4 flex items-center gap-2 text-base text-muted-foreground">
                <MapPin className="h-4 w-4 shrink-0 text-primary" />
                <span>{location}</span>
              </p>
            )}

            {price && (
              <p className="mt-5 text-3xl font-bold tracking-tight text-primary md:text-4xl">
                {price}
              </p>
            )}

            {(typeof bedrooms === 'number' || typeof bathrooms === 'number' || typeof area === 'number' || typeof parkingSpaces === 'number') && (
              <div className="mt-8 grid grid-cols-2 gap-3 rounded-[1.5rem] bg-muted/40 p-4 sm:grid-cols-4">
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <BedDouble className="h-4 w-4" />
                    <span className="text-xs font-medium uppercase tracking-[0.08em]">{t('listing.bedrooms')}</span>
                  </div>
                  <p className="text-lg font-semibold text-foreground">{typeof bedrooms === 'number' ? bedrooms : '-'}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Bath className="h-4 w-4" />
                    <span className="text-xs font-medium uppercase tracking-[0.08em]">{t('listing.bathrooms')}</span>
                  </div>
                  <p className="text-lg font-semibold text-foreground">{typeof bathrooms === 'number' ? bathrooms : '-'}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Maximize className="h-4 w-4" />
                    <span className="text-xs font-medium uppercase tracking-[0.08em]">{t('listing.area')}</span>
                  </div>
                  <p className="text-lg font-semibold text-foreground">{typeof area === 'number' ? `${area} m²` : '-'}</p>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Car className="h-4 w-4" />
                    <span className="text-xs font-medium uppercase tracking-[0.08em]">{t('listing.parking')}</span>
                  </div>
                  <p className="text-lg font-semibold text-foreground">{typeof parkingSpaces === 'number' ? parkingSpaces : '-'}</p>
                </div>
              </div>
            )}

            {(condition || energyCertificate || yearBuilt || reference) && (
              <div className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
                {condition && (
                  <div>
                    <p className="text-muted-foreground">{t('listing.condition')}</p>
                    <p className="font-medium text-foreground">{conditionLabel[condition] || condition}</p>
                  </div>
                )}
                {energyCertificate && (
                  <div>
                    <p className="text-muted-foreground">{t('listing.energy')}</p>
                    <p className="font-medium text-foreground">{energyCertificate}</p>
                  </div>
                )}
                {yearBuilt && (
                  <div>
                    <p className="text-muted-foreground">{t('listing.yearBuilt')}</p>
                    <p className="font-medium text-foreground">{yearBuilt}</p>
                  </div>
                )}
                {reference && (
                  <div>
                    <p className="text-muted-foreground">{t('listing.reference')}</p>
                    <p className="font-medium text-foreground">{reference}</p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
              {hasAuthors && (
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-medium uppercase tracking-[0.08em]">{locale === 'en' ? 'Author' : 'Autor'}</p>
                  <p className="text-foreground">{formatAuthors(populatedAuthors)}</p>
                </div>
              )}
              {publishedAt && (
                <div className="flex flex-col gap-1">
                  <p className="text-xs font-medium uppercase tracking-[0.08em]">{locale === 'en' ? 'Published date' : 'Data de publicação'}</p>
                  <time className="text-foreground" dateTime={publishedAt}>{formatDateTime(publishedAt)}</time>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
