import accordionImage from '@/assets/images/accordion-image.png'
import { philosophyItems } from '@/data/content'
import { Accordion } from '@/components/ui/Accordion'
import { Container } from '@/components/ui/Container'
import { Lines } from '@/components/ui/Lines'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Philosophy() {
  return (
    <section className="py-14 md:py-[55px]">
      <Container>
        <SectionHeading
          title="Holon philosophy ὅλον."
          description={
            <Lines
              text={
                'An evolving and self organizing system. Where each part is \nsimultaneously whole and part of something bigger '
              }
              breakClassName="hidden sm:block"
            />
          }
        />
        <div className="grid items-center gap-10 pt-12 md:grid-cols-2 md:gap-12 md:pt-[65px]">
          <Reveal direction="left" className="group overflow-hidden rounded-xl">
            <img
              src={accordionImage}
              alt="Holon philosophy illustration"
              loading="lazy"
              className="w-full max-w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </Reveal>
          <Reveal delay={0.1}>
            <Accordion items={philosophyItems} />
          </Reveal>
        </div>
      </Container>
    </section>
  )
}
