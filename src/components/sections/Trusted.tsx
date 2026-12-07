import { trustedLogos } from '@/data/content'
import { AutoCarousel } from '@/components/ui/AutoCarousel'
import { Container } from '@/components/ui/Container'
import { Lines } from '@/components/ui/Lines'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

// Logos are repeated so the loop stays seamless even at 8 slides per view.
const loopedLogos = [...trustedLogos, ...trustedLogos]

export function Trusted() {
  return (
    <section className="bg-secondary py-20 md:py-[120px]">
      <Container>
        <SectionHeading
          title={<Lines text={"Trusted by the world's smartest \norganizations "} breakClassName="hidden lg:block" />}
          description={
            <Lines
              text={
                'We are proud to power forward-thinking governments, institutions, technology companies, global firms and investors \naround the world with data, insights, ideas and connections to shape the global impact economy. '
              }
              breakClassName="hidden lg:block"
            />
          }
        />
      </Container>
      <Reveal className="pt-12 md:pt-[65px]">
        <AutoCarousel
          gapClassName="-ml-5"
          slidePaddingClassName="pl-5"
          slideClassName="basis-1/2 sm:basis-1/3 md:basis-1/5 lg:basis-1/6 xl:basis-1/8"
        >
          {loopedLogos.map((logo, index) => (
            <div
              key={index}
              className="flex h-full items-center justify-center transition-transform duration-300 hover:scale-105"
            >
              <img src={logo} alt="Partner logo" draggable={false} className="max-w-full" />
            </div>
          ))}
        </AutoCarousel>
      </Reveal>
    </section>
  )
}
