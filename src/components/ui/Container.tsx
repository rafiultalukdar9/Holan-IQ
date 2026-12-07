import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/utils/cn'

/** Centered page container matching the original Bootstrap max-widths. */
export function Container({ className, ...props }: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={cn(
        'mx-auto w-full px-3 sm:max-w-[540px] md:max-w-[720px] lg:max-w-[960px] xl:max-w-[1140px] 2xl:max-w-[1320px]',
        className,
      )}
      {...props}
    />
  )
}
