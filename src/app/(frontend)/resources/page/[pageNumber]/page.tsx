import type { Metadata } from 'next/types'

import { CollectionArchive } from '@/components/CollectionArchive'
import { PageRange } from '@/components/PageRange'
import { Pagination } from '@/components/Pagination'
import configPromise from '@payload-config'
import { getPayload } from 'payload'
import React from 'react'
import Link from 'next/link'
import PageClient from './page.client'
import { notFound } from 'next/navigation'

export const dynamic = 'force-dynamic'

type Args = {
  params: Promise<{
    pageNumber: string
  }>
  searchParams: Promise<{ category?: string }>
}

export default async function Page({ params: paramsPromise, searchParams: searchParamsPromise }: Args) {
  const { pageNumber } = await paramsPromise
  const { category } = await searchParamsPromise
  const payload = await getPayload({ config: configPromise })

  const sanitizedPageNumber = Number(pageNumber)
  if (!Number.isInteger(sanitizedPageNumber) || sanitizedPageNumber < 1) notFound()

  const categoriesRes = await payload.find({
    collection: 'categories',
    depth: 0,
    limit: 100,
    overrideAccess: false,
    sort: 'title',
    select: { title: true, slug: true } as any,
  })
  const selectedCategory = categoriesRes.docs.find((c: any) => c.slug === category)

  const posts = await payload.find({
    collection: 'posts',
    depth: 1,
    limit: 12,
    page: sanitizedPageNumber,
    overrideAccess: false,
    where: selectedCategory
      ? {
          categories: {
            in: [selectedCategory.id],
          },
        }
      : undefined,
    select: {
      title: true,
      slug: true,
      categories: true,
      meta: true,
      price: true,
      location: true,
      area: true,
      bedrooms: true,
      bathrooms: true,
      listingStatus: true,
    } as any,
  })

  if (sanitizedPageNumber > 1 && posts.docs.length === 0) notFound()

  return (
    <div className="pb-20 pt-10 md:pt-14">
      <PageClient />
      <div className="container mb-10">
        <div className="max-w-[52rem]">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Imóveis</p>
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl">Imóveis disponíveis</h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Descubra oportunidades selecionadas com toda a informação essencial para tomar a melhor decisão.
          </p>
        </div>
      </div>

      <div className="container mb-8">
        <div className="flex flex-col gap-5 rounded-[1.5rem] bg-muted/30 p-4 md:flex-row md:items-center md:justify-between md:p-5">
          <div className="flex flex-wrap gap-2">
            <Link
              href="/resources"
              className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                !selectedCategory ? 'bg-primary text-primary-foreground' : 'bg-background text-muted-foreground hover:text-foreground'
              }`}
            >
              Todos
            </Link>
            {categoriesRes.docs.map((cat: any) => {
              const active = selectedCategory?.slug === cat.slug
              return (
                <Link
                  key={cat.id}
                  href={`/resources?category=${encodeURIComponent(cat.slug)}`}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active ? 'bg-primary text-primary-foreground' : 'bg-background text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {cat.title}
                </Link>
              )
            })}
          </div>

          <PageRange collection="posts" currentPage={posts.page} limit={12} totalDocs={posts.totalDocs} />
        </div>
      </div>

      <CollectionArchive posts={posts.docs} />

      <div className="container mt-10">
        {posts?.page && posts?.totalPages > 1 && (
          <Pagination
            page={posts.page}
            totalPages={posts.totalPages}
            searchParams={selectedCategory?.slug ? `category=${encodeURIComponent(selectedCategory.slug)}` : ''}
          />
        )}
      </div>
    </div>
  )
}

export async function generateMetadata({ params: paramsPromise }: Args): Promise<Metadata> {
  const { pageNumber } = await paramsPromise
  return {
    title: `Imóveis - Página ${pageNumber || ''}`,
  }
}
