import type { Metadata } from 'next'

import { RelatedPosts } from '@/blocks/RelatedPosts/Component'
import { GalleryBlock } from '@/blocks/LightGallery/Component'
import { RefinanceCalculatorBlock } from '@/blocks/RefinanceCalculator/Component'
import { PayloadRedirects } from '@/components/PayloadRedirects'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import { draftMode } from 'next/headers'
import React, { cache } from 'react'
import RichText from '@/components/RichText'

import type { Post } from '@/payload-types'

import { PostHero } from '@/heros/PostHero'
import { generateMeta } from '@/utilities/generateMeta'
import PageClient from './page.client'
import { LivePreviewListener } from '@/components/LivePreviewListener'

export async function generateStaticParams() {
  const payload = await getPayload({ config: configPromise })
  const posts = await payload.find({
    collection: 'posts',
    draft: false,
    limit: 1000,
    overrideAccess: false,
    pagination: false,
    select: {
      slug: true,
    },
  })

  const params = posts.docs.map(({ slug }) => {
    return { slug }
  })

  return params
}

type Args = {
  params: Promise<{
    slug?: string
  }>
}

export default async function Post({ params: paramsPromise }: Args) {
  const { isEnabled: draft } = await draftMode()
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const url = '/resources/' + decodedSlug
  const post = await queryPostBySlug({ slug: decodedSlug })

  if (!post) return <PayloadRedirects url={url} />

  return (
    <article className="pb-16">
      <PageClient />

      {/* Allows redirects for valid pages too */}
      <PayloadRedirects disableNotFound url={url} />

      {draft && <LivePreviewListener />}

      <PostHero post={post} />

      {Array.isArray((post as any).images) && (post as any).images.length > 0 && (
        <GalleryBlock
          blockType="gallery"
          images={(post as any).images}
          title="Galeria"
        />
      )}

      <div className="flex flex-col items-center gap-4 pt-8">
        <div className="container">
          {(() => {
            const p = post as any
            const amenityLabels: Record<string, string> = {
              garage: 'Garagem',
              elevator: 'Elevador',
              balcony: 'Varanda/Terraço',
              storage: 'Arrecadação',
              airConditioning: 'Ar condicionado',
              heating: 'Aquecimento',
              pool: 'Piscina',
              garden: 'Jardim',
              furnished: 'Mobilado',
              equippedKitchen: 'Cozinha equipada',
              security: 'Segurança',
              accessible: 'Acessibilidade',
            }
            const amenities = p?.amenities || {}
            const activeAmenities = Object.keys(amenityLabels).filter((k) => Boolean(amenities?.[k]))
            const features = Array.isArray(p?.features) ? p.features.filter((f: any) => f?.feature) : []
            if (activeAmenities.length === 0 && features.length === 0) return null
            return (
              <div className="mx-auto mb-10 max-w-[48rem]">
                <h2 className="mb-4 text-xl font-semibold tracking-tight">Comodidades e características</h2>
                {activeAmenities.length > 0 && (
                  <div className="mb-4 flex flex-wrap gap-2">
                    {activeAmenities.map((key) => (
                      <span key={key} className="rounded-full bg-primary/10 px-3 py-1.5 text-sm font-medium text-primary">
                        {amenityLabels[key]}
                      </span>
                    ))}
                  </div>
                )}
                {features.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {features.map((item: any, i: number) => (
                      <span key={i} className="rounded-full bg-muted/60 px-3 py-1.5 text-sm text-foreground">
                        {item.feature}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )
          })()}
          <div className="mt-12">
            <RefinanceCalculatorBlock
              heading="Calcule a prestação mensal"
              description="Simule rapidamente a prestação mensal estimada para este imóvel."
              defaultCurrentLoanBalance={(post as any)?.price || 250000}
              defaultNewInterestRate={3.5}
              defaultNewTermYears={30}
              showComparison={false}
              disclaimer="Simulação meramente indicativa. Os valores reais dependem das condições do banco e do seu perfil."
            />
          </div>

          {post.relatedPosts && post.relatedPosts.length > 0 && (
            <RelatedPosts
              className="mt-12 max-w-[52rem] lg:grid lg:grid-cols-subgrid col-start-1 col-span-3 grid-rows-[2fr]"
              docs={post.relatedPosts.filter((post) => typeof post === 'object')}
            />
          )}
        </div>
      </div>
    </article>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { slug = '' } = await paramsPromise
  // Decode to support slugs with special characters
  const decodedSlug = decodeURIComponent(slug)
  const post = await queryPostBySlug({ slug: decodedSlug })

  return generateMeta({ doc: post })
}

const queryPostBySlug = cache(async ({ slug }: { slug: string }) => {
  const { isEnabled: draft } = await draftMode()

  const payload = await getPayload({ config: configPromise })

  const result = await payload.find({
    collection: 'posts',
    draft,
    limit: 1,
    overrideAccess: draft,
    pagination: false,
    where: {
      slug: {
        equals: slug,
      },
    },
  })

  return result.docs?.[0] || null
})
