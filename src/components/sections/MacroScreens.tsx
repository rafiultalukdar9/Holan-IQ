import { macroFeatures } from '@/data/content'
import { Container } from '@/components/ui/Container'
import { FeatureRow } from '@/components/ui/FeatureRow'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function MacroScreens() {
  return (
    <section className="bg-surface py-20 md:py-[110px]">
      <Container>
        <SectionHeading title="Macro Screens" description="Rapidly finding and sharing information" />
        {macroFeatures.map((feature) => (
          <FeatureRow key={feature.id} {...feature} />
        ))}
      </Container>
    </section>
  )
}
