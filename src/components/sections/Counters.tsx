import { useRef } from 'react'
import { useInView } from 'motion/react'
import counterBackground from '@/assets/images/counter-bg.png'
import { counters } from '@/data/content'
import type { CounterItem } from '@/types'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'

function Counter({ item, active, index }: { item: CounterItem; active: boolean; index: number }) {
  const value = useAnimatedNumber(item.target, active, { duration: 2200 })
  const Icon = item.icon

  return (
    <Reveal delay={index * 0.12} className="group py-10 text-center md:py-[55px]">
      <div className="mx-auto flex size-[70px] items-center justify-center rounded-full border border-secondary text-[35px] text-secondary transition-all duration-500 group-hover:-translate-y-1 group-hover:bg-secondary group-hover:text-primary">
        <Icon aria-hidden="true" />
      </div>
      <p
        aria-label={`${item.target}+ ${item.label}`}
        className="pt-[22px] text-5xl font-bold tabular-nums text-secondary sm:text-6xl lg:text-[68px]"
      >
        {Math.floor(value)}+
      </p>
      <p className="pt-[7px] text-[19px] font-medium text-secondary">{item.label}</p>
    </Reveal>
  )
}

export function Counters() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -120px 0px' })

  return (
    <section
      ref={ref}
      style={{ backgroundImage: `url(${counterBackground})` }}
      className="relative isolate bg-cover bg-fixed bg-center bg-no-repeat py-5 before:absolute before:inset-0 before:-z-10 before:bg-black/20 before:content-['']"
    >
      <Container className="grid md:grid-cols-3">
        {counters.map((item, index) => (
          <Counter key={item.id} item={item} active={inView} index={index} />
        ))}
      </Container>
    </section>
  )
}
