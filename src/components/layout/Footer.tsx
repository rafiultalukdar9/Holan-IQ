import footerImage from '@/assets/images/footer-image.png'
import { footerColumns } from '@/data/content'
import { Container } from '@/components/ui/Container'
import { Reveal } from '@/components/ui/Reveal'

export function Footer() {
  return (
    <footer>
      <div className="bg-body pb-12 pt-20 md:pb-[70px] md:pt-[120px]">
        <Container>
          <Reveal direction="left">
            <img src={footerImage} alt="HolonIQ" loading="lazy" />
          </Reveal>
          <div className="grid gap-x-6 sm:grid-cols-2 lg:grid-cols-4">
            {footerColumns.map((column, index) => (
              <Reveal key={column.title} delay={index * 0.08} className="pt-12 md:pt-[70px]">
                <p className="text-base font-normal text-silver">{column.title}</p>
                <ul className="pt-[18px]">
                  {column.links.map((link) => (
                    <li key={link} className="py-[5px]">
                      <a
                        href="#"
                        className="inline-block text-base font-medium text-white transition-all duration-300 hover:translate-x-[3px] hover:text-silver"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </div>
      <div className="border-t border-divider bg-body p-[26px]">
        <Container>
          {/* <Reveal> */}
            <p className="text-center text-lg font-normal text-silver">copyright © 2024 Holan IQ</p>
          {/* </Reveal> */}
        </Container>
      </div>
    </footer>
  )
}
