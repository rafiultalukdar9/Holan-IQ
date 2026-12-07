import { betterCards } from '@/data/content'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Lines } from '@/components/ui/Lines'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function KnowMore() {
  return (
    <section className="py-16 md:py-[90px]">
      <Container>
        <SectionHeading
          title="Know More. Do Better."
          description={
            <Lines
              text={
                'HolonIQ’s intelligence platform is shaping the global impact economy, accelerating social and economic outcomes \naround the world. Our data and insights power growth, innovation and risk intelligence. '
              }
              breakClassName="hidden lg:block"
            />
          }
        />
        <div className="grid gap-6 pt-10 md:grid-cols-3 md:gap-5 md:pt-[70px] lg:gap-6">
          {betterCards.map((card, index) => (
            <Reveal key={card.id} delay={index * 0.12}>
              <article className="group relative overflow-hidden rounded-xl">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  loading="lazy"
                  className="w-full max-w-full transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute left-6 top-6 sm:left-10 sm:top-10">
                  <p className="text-base font-medium text-white">{card.category}</p>
                  <h3 className="pt-2.5 text-3xl font-semibold text-white sm:text-4xl xl:text-[40px]">
                    <Lines text={card.title} />
                  </h3>
                  <Button variant="onImage" className="mt-8 md:mt-12">
                    Read More
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
