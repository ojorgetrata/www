'use client'

import React, { useEffect, useId, useMemo, useState } from 'react'
import PhotoSwipeLightbox from 'photoswipe/lightbox'
import 'photoswipe/style.css'
import { ChevronLeft, ChevronRight } from 'lucide-react'

import type { GalleryBlock as GalleryBlockProps } from '@/payload-types'
import { getMediaUrl } from '@/utilities/getMediaUrl'

type GalleryMedia = {
  url?: string | null
  alt?: string | null
  width?: number | null
  height?: number | null
  updatedAt?: string | null
  thumbnailURL?: string | null
}

export const GalleryBlock: React.FC<GalleryBlockProps> = (props) => {
  const { title } = props as any
  // Support both new `images` field and legacy `columns` field
  const images = ((props as any).images || (props as any).columns || []) as Array<{
    media?: GalleryMedia | string | null
  }>

  const id = useId().replace(/:/g, '')
  const galleryId = `gallery-${id}`
  const [startIndex, setStartIndex] = useState(0)
  const [visibleCount, setVisibleCount] = useState(3)

  useEffect(() => {
    const update = () => {
      if (window.innerWidth < 640) setVisibleCount(1)
      else if (window.innerWidth < 768) setVisibleCount(2)
      else setVisibleCount(3)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const items = useMemo(() => {
    return (images || [])
      .map((col) => {
        const media = col?.media as GalleryMedia | string | null | undefined
        if (!media || typeof media !== 'object') return null

        const src = getMediaUrl(media.url, media.updatedAt)
        const thumb = getMediaUrl(media.thumbnailURL || media.url, media.updatedAt)
        const width = media.width || 1600
        const height = media.height || 1000

        if (!src) return null

        return {
          src,
          thumb,
          width,
          height,
          alt: media.alt || '',
        }
      })
      .filter(Boolean) as Array<{ src: string; thumb: string; width: number; height: number; alt: string }>
  }, [images])

  const maxStart = Math.max(0, items.length - visibleCount)
  const canPrev = startIndex > 0
  const canNext = startIndex < maxStart
  const visibleItems = items.slice(startIndex, startIndex + visibleCount)

  useEffect(() => {
    if (startIndex > maxStart) setStartIndex(maxStart)
  }, [startIndex, maxStart])

  useEffect(() => {
    if (!items.length) return

    const lightbox = new PhotoSwipeLightbox({
      gallery: `#${galleryId}`,
      children: 'a.pswp-item',
      pswpModule: () => import('photoswipe'),
      showHideAnimationType: 'zoom',
      padding: { top: 24, bottom: 24, left: 16, right: 16 },
    })

    lightbox.init()

    return () => {
      lightbox.destroy()
    }
  }, [galleryId, items.length])

  if (!items.length) return null

  return (
    <div className="container my-10 md:my-14">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-primary">Galeria</p>
          {title && <h2 className="text-3xl font-bold tracking-tight md:text-4xl">{title}</h2>}
          {items.length > visibleCount && (
            <p className="mt-3 text-sm text-muted-foreground">
              A mostrar {Math.min(startIndex + 1, items.length)}-{Math.min(startIndex + visibleCount, items.length)} de {items.length} imagens
            </p>
          )}
        </div>

        {items.length > visibleCount && (
          <div className="flex items-center gap-2 self-start sm:self-auto">
            <button
              type="button"
              aria-label="Imagem anterior"
              onClick={() => setStartIndex((v) => Math.max(0, v - 1))}
              disabled={!canPrev}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-muted/50 text-foreground transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Próxima imagem"
              onClick={() => setStartIndex((v) => Math.min(maxStart, v + 1))}
              disabled={!canNext}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-muted/50 text-foreground transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        )}
      </div>

      <div id={galleryId} className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 md:gap-4">
        {visibleItems.map((item, index) => (
          <a
            key={`${item.src}-${startIndex + index}`}
            href={item.src}
            data-pswp-width={item.width}
            data-pswp-height={item.height}
            target="_blank"
            rel="noreferrer"
            className="pswp-item group relative block overflow-hidden rounded-[1.25rem] bg-muted/30"
          >
            <div className="aspect-[4/3]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.thumb}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}
