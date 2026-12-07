import { values } from '@/data/content'
import { AutoCarousel } from '@/components/ui/AutoCarousel'
import { Container } from '@/components/ui/Container'
import { Lines } from '@/components/ui/Lines'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

// Repeated so the loop stays seamless when four cards fit on screen.
const loopedValues = [...values, ...values]

export function Values() {
  return (
    <section className="bg-white py-16 md:py-[70px]">
      <Container>
        <SectionHeading
          title="Our Values"
          description={
            <Lines
              text={
                'We first wrote these four values when we started HolonIQ. Not for marketing purposes, but to describe how we aspired every day to \noperate and to list the behaviors we thought it would take to build the world’s smartest source of global impact intelligence. '
              }
              breakClassName="hidden lg:block"
            />
          }
        />
        <Reveal className="pt-12 md:pt-[70px]">
          <AutoCarousel
            gapClassName="-ml-[25px]"
            slidePaddingClassName="pl-[25px]"
            slideClassName="basis-full sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
          >
            {loopedValues.map(({ id, icon: Icon, title, description }, index) => (
              <div
                key={`${id}-${index}`}
                className="h-full select-none rounded-[10px] bg-surface py-12 pl-[35px] pr-4 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg"
              >
                <Icon aria-hidden="true" className="size-[62px] text-navy" />
                <h3 className="pt-4 text-2xl font-semibold text-primary">{title}</h3>
                <p className="pt-4 text-base font-medium text-body">
                  <Lines text={description} />
                </p>
              </div>
            ))}
          </AutoCarousel>
        </Reveal>
      </Container>
    </section>
  )
}
