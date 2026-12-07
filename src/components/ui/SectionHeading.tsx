import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { cn } from '@/utils/cn'

interface SectionHeadingProps {
  title: ReactNode
  description?: ReactNode
  className?: string
}

export function SectionHeading({ title, description, className }: SectionHeadingProps) {
  return (
    <Reveal className={cn('text-center', className)}>
      <h2 className="text-[28px] font-semibold leading-tight text-primary sm:text-4xl md:text-[42px] lg:text-[52px]">
        {title}
      </h2>
      {description && (
        <p className="mx-auto mt-4 text-base font-medium text-body">{description}</p>
      )}
    </Reveal>
  )
}
