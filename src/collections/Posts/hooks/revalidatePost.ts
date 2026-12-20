import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

import { revalidatePath, revalidateTag } from 'next/cache'

import type { Post } from '../../../payload-types'

export const revalidatePost: CollectionAfterChangeHook<Post> = ({
  doc,
  previousDoc,
  req: { payload, context },
}) => {
  if (!context.disableRevalidate) {
    const pathsToRevalidate = new Set<string>(['/resources', '/', '/home'])

    if (doc._status === 'published') {
      const path = `/resources/${doc.slug}`
      payload.logger.info(`Revalidating post at path: ${path}`)
      pathsToRevalidate.add(path)
    }

    // If the post was previously published, we need to revalidate the old path
    if (previousDoc?._status === 'published' && doc._status !== 'published') {
      const oldPath = `/resources/${previousDoc.slug}`
      payload.logger.info(`Revalidating old post at path: ${oldPath}`)
      pathsToRevalidate.add(oldPath)
    }

    if (previousDoc?.slug && previousDoc.slug !== doc?.slug) {
      pathsToRevalidate.add(`/resources/${previousDoc.slug}`)
    }

    for (const path of pathsToRevalidate) {
      revalidatePath(path)
    }
    revalidateTag('posts-sitemap')
  }
  return doc
}

export const revalidateDelete: CollectionAfterDeleteHook<Post> = ({ doc, req: { context } }) => {
  if (!context.disableRevalidate) {
    const paths = [`/resources/${doc?.slug}`, '/resources', '/', '/home']
    for (const path of paths) revalidatePath(path)
    revalidateTag('posts-sitemap')
  }

  return doc
}
