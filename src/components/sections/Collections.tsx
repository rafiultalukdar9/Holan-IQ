import { collectionFeatures } from '@/data/content'
import { Container } from '@/components/ui/Container'
import { FeatureRow } from '@/components/ui/FeatureRow'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function Collections() {
  return (
    <section className="bg-surface py-20 md:py-[110px]">
      <Container>
        <SectionHeading title="Collections" description="Description" />
        {collectionFeatures.map((feature) => (
          <FeatureRow key={feature.id} {...feature} />
        ))}
      </Container>
    </section>
  )
}
