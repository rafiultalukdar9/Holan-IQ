import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { Collections } from '@/components/sections/Collections'
import { Counters } from '@/components/sections/Counters'
import { Customers } from '@/components/sections/Customers'
import { Hero } from '@/components/sections/Hero'
import { Insights } from '@/components/sections/Insights'
import { KnowMore } from '@/components/sections/KnowMore'
import { MacroScreens } from '@/components/sections/MacroScreens'
import { Newsletter } from '@/components/sections/Newsletter'
import { Philosophy } from '@/components/sections/Philosophy'
import { Trusted } from '@/components/sections/Trusted'
import { Values } from '@/components/sections/Values'

export default function App() {
  return (
    <div className="overflow-x-clip font-sans text-base selection:bg-primary selection:text-white">
      <Header />
      <main>
        <Hero />
        <MacroScreens />
        <Trusted />
        <Collections />
        <Counters />
        <KnowMore />
        <Values />
        <Philosophy />
        <Customers />
        <Insights />
        <Newsletter />
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  )
}
