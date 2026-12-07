import type { ReactNode } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Autoplay from 'embla-carousel-autoplay'
import { useReducedMotion } from 'motion/react'
import { cn } from '@/utils/cn'

interface AutoCarouselProps {
  children: ReactNode[]
  /** Width of each slide per breakpoint, e.g. "basis-1/2 md:basis-1/5". */
  slideClassName: string
  /** Negative margin on the track that offsets the per-slide padding, e.g. "-ml-5". */
  gapClassName: string
  /** Per-slide padding that creates the gap between slides, e.g. "pl-5". */
  slidePaddingClassName: string
  className?: string
}

/**
 * Looping autoplay carousel (replaces Owl Carousel): 1.5s interval,
 * pauses on hover, supports drag/swipe.
 */
export function AutoCarousel({
  children,
  slideClassName,
  gapClassName,
  slidePaddingClassName,
  className,
}: AutoCarouselProps) {
  const reduceMotion = useReducedMotion()
  const [viewportRef] = useEmblaCarousel(
    { loop: true, align: 'start', duration: 25 },
    reduceMotion
      ? []
      : [Autoplay({ delay: 1500, stopOnInteraction: false, stopOnMouseEnter: true })],
  )

  return (
    <div ref={viewportRef} className={cn('cursor-grab overflow-hidden active:cursor-grabbing', className)}>
      <div className={cn('flex touch-pan-y', gapClassName)}>
        {children.map((child, index) => (
          <div key={index} className={cn('min-w-0 shrink-0 grow-0', slideClassName, slidePaddingClassName)}>
            {child}
          </div>
        ))}
      </div>
    </div>
  )
}
