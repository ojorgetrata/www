import React from 'react'

type Props = {
  quote?: string | null
  author?: string | null
  role?: string | null
  className?: string
}

export const QuoteBlock: React.FC<Props> = ({ quote, author, role }) => {
  if (!quote) return null

  return (
    <div className="container my-16 lg:my-24">
      <div className="rounded-[2rem] bg-muted/35 px-6 py-10 md:px-10 md:py-14">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Citação</p>
        <blockquote className="mt-5 max-w-4xl text-2xl font-semibold leading-tight tracking-tight text-foreground md:text-4xl">
          “{quote}”
        </blockquote>
        {(author || role) && (
          <footer className="mt-8 flex items-center gap-3">
            <div className="h-px w-10 bg-primary/50" />
            <p className="text-sm text-muted-foreground">
              {author && <span className="font-medium text-foreground">{author}</span>}
              {author && role ? <span> · </span> : null}
              {role && <span>{role}</span>}
            </p>
          </footer>
        )}
      </div>
    </div>
  )
}
