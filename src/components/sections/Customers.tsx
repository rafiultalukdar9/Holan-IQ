import { customerStats } from '@/data/content'
import { CircularProgress } from '@/components/ui/CircularProgress'
import { Container } from '@/components/ui/Container'
import { Lines } from '@/components/ui/Lines'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Customers() {
  return (
    <section className="bg-secondary py-14 md:py-[55px]">
      <Container>
        <SectionHeading
          title="Our Customers"
          description={
            <Lines
              text={
                'We are proud to power forward-thinking governments, institutions, technology companies, \ninsights, ideas and connections to shape the global impact economy. '
              }
              breakClassName="hidden md:block"
            />
          }
        />
        <div className="grid gap-y-12 pt-12 sm:grid-cols-2 md:pt-[62px] lg:grid-cols-4">
          {customerStats.map((stat, index) => (
            <Reveal key={stat.id} delay={index * 0.1}>
              <CircularProgress value={stat.value} label={stat.label} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  )
}
