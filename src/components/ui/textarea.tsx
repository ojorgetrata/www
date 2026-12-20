import { cn } from '@/utilities/ui'
import * as React from 'react'

const Textarea: React.FC<
  {
    ref?: React.Ref<HTMLTextAreaElement>
  } & React.TextareaHTMLAttributes<HTMLTextAreaElement>
> = ({ className, ref, ...props }) => {
  return (
    <textarea
      className={cn(
        'flex min-h-[140px] w-full rounded-xl border border-transparent bg-muted/40 px-4 py-3 text-sm text-foreground ring-offset-background transition-colors placeholder:text-muted-foreground/80 hover:bg-muted/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:bg-red-500/5 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-500/40 aria-[invalid=true]:text-red-700 dark:aria-[invalid=true]:text-red-300',
        className,
      )}
      ref={ref}
      {...props}
    />
  )
}

export { Textarea }
