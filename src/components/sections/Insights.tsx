import { insights } from '@/data/content'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'
import { Lines } from '@/components/ui/Lines'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Insights() {
  return (
    <section className="py-16 md:pb-[70px] md:pt-[90px]">
      <Container>
        <SectionHeading
          title="Latest Insights"
          description={
            <Lines
              text={
                'Global Insights from HolonIQ’s Intelligence Unit. \nPowered by our Global Impact Intelligence Platform. '
              }
              breakClassName="hidden md:block lg:hidden"
            />
          }
        />
        <div className="grid gap-6 pt-10 md:grid-cols-2 md:pt-[65px] lg:grid-cols-3">
          {insights.map((insight, index) => (
            <Reveal key={insight.id} delay={index * 0.12} className="h-full">
              <article className="group flex h-full flex-col rounded-[10px] bg-surface px-[22px] pb-[35px] pt-[22px] shadow-[rgba(0,0,0,0.05)_0px_1px_2px_0px] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <span className="text-base text-body">{insight.date}</span>
                <h3 className="pt-3 text-xl font-medium text-body">{insight.title}</h3>
                <div className="mt-6 overflow-hidden rounded-lg">
                  <img
                    src={insight.image}
                    alt={insight.title.trim()}
                    loading="lazy"
                    className="w-full max-w-full transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-2.5 pt-6">
                  {insight.tags.map((tag) => (
                    <a
                      key={tag}
                      href="#"
                      className="rounded-full bg-white p-2.5 text-base font-medium text-muted transition-all duration-300 hover:-translate-y-0.5 hover:text-primary hover:underline"
                    >
                      {tag}
                    </a>
                  ))}
                </div>
                <div className="mt-auto pt-[22px]">
                  <Button variant="ghost">Read More</Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
