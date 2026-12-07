import type { FeatureItem } from '@/types'
import { Button } from './Button'
import { Reveal } from './Reveal'
import { cn } from '@/utils/cn'

/** Image + copy row shared by the "Macro Screens" and "Collections" sections. */
export function FeatureRow({ title, description, image, imageAlt, imageRight }: FeatureItem) {
  return (
    <div className="mt-12 grid items-center gap-8 md:mt-20 md:grid-cols-2 md:gap-12 lg:gap-16">
      <Reveal
        direction="left"
        className={cn('order-1 group', imageRight ? 'md:order-2 md:text-end' : 'md:order-1')}
      >
        <div className={cn('overflow-hidden rounded-xl', imageRight && 'md:ml-auto')}>
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="w-full max-w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
        </div>
      </Reveal>
      <Reveal className={cn('order-2', imageRight ? 'md:order-1' : 'md:order-2')} delay={0.1}>
        <h2 className="text-[28px] font-semibold leading-tight text-primary sm:text-4xl md:text-[34px] lg:text-[44px] xl:text-[52px]">
          {title}
        </h2>
        <p className="mt-4 text-base font-medium text-body">{description}</p>
        <Button className="mt-8 md:mt-10">Learn More</Button>
      </Reveal>
    </div>
  )
}
