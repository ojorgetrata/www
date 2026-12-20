import { cn } from '@/utilities/ui'
import * as React from 'react'

const Input: React.FC<
  {
    ref?: React.Ref<HTMLInputElement>
  } & React.InputHTMLAttributes<HTMLInputElement>
> = ({ type, className, ref, ...props }) => {
  return (
    <input
      className={cn(
        'flex h-11 w-full rounded-xl border border-transparent bg-muted/40 px-4 py-2 text-sm text-foreground ring-offset-background transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground/80 hover:bg-muted/55 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-0 disabled:cursor-not-allowed disabled:opacity-50 aria-[invalid=true]:bg-red-500/5 aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-red-500/40 aria-[invalid=true]:text-red-700 dark:aria-[invalid=true]:text-red-300',
        className,
      )}
      ref={ref}
      type={type}
      {...props}
    />
  )
}

export { Input }
