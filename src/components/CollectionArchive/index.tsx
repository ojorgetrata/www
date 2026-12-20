import { cn } from '@/utilities/ui'
import React from 'react'

import { Card, CardPostData } from '@/components/Card'

export type Props = {
  posts: CardPostData[]
}

export const CollectionArchive: React.FC<Props> = (props) => {
  const { posts } = props

  return (
    <div className={cn('container')}>
      <div>
        {posts?.length > 0 ? (
          <div className="grid grid-cols-4 gap-x-4 gap-y-6 sm:grid-cols-8 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-10">
            {posts?.map((result, index) => {
              if (typeof result === 'object' && result !== null) {
                return (
                  <div className="col-span-4" key={index}>
                    <Card className="h-full" doc={result} relationTo="posts" showCategories />
                  </div>
                )
              }

              return null
            })}
          </div>
        ) : (
          <div className="rounded-[1.5rem] bg-muted/30 px-6 py-14 text-center">
            <p className="text-lg font-semibold text-foreground">Nenhum imóvel encontrado</p>
            <p className="mt-2 text-sm text-muted-foreground">Tente outra categoria ou remova o filtro.</p>
          </div>
        )}
      </div>
    </div>
  )
}
