import { motion, useReducedMotion } from 'motion/react'
import heroBackground from '@/assets/images/header-bg.png'
import { Button } from '@/components/ui/Button'
import { Container } from '@/components/ui/Container'

const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const } },
}

export function Hero() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-black">
      <img
        src={heroBackground}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover object-center"
      />
      <Container className="relative pb-24 pt-36 sm:pb-32 sm:pt-40 lg:pb-[200px] lg:pt-[200px]">
        <motion.div
          initial={reduceMotion ? false : 'hidden'}
          animate="show"
          transition={{ staggerChildren: 0.15 }}
        >
          <motion.h1
            variants={item}
            className="text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-[64px]"
          >
            Global Impact Intelligence Platform
          </motion.h1>
          <motion.p variants={item} className="pt-5 text-base font-medium text-white">
            The world's leading impact intelligence platform
          </motion.p>
          <motion.div variants={item} className="flex flex-wrap gap-x-[17px] gap-y-4 pt-10">
            <Button variant="hero">Platform Overview</Button>
            <Button variant="cream">Open Jobs</Button>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  )
}
