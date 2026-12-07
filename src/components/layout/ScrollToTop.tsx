import { AnimatePresence, motion } from 'motion/react'
import { FaArrowUp } from 'react-icons/fa6'
import { useScrolledPast } from '@/hooks/useScrolledPast'
import { scrollToTop } from '@/utils/scroll'

export function ScrollToTop() {
  const visible = useScrolledPast(500)

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          onClick={() => scrollToTop()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="fixed bottom-[22px] right-[25px] z-[999] flex size-[37px] animate-float cursor-pointer items-center justify-center rounded-full bg-primary text-white"
        >
          <FaArrowUp className="relative z-10 size-4" aria-hidden="true" />
          <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -ml-5 -mt-5 size-10 animate-pulse-ring rounded-full bg-primary" />
          <span aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -z-10 -ml-5 -mt-5 size-10 animate-pulse-ring-slow rounded-full bg-primary" />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
