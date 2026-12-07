import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FaMinus, FaPlus } from 'react-icons/fa6'
import type { AccordionEntry } from '@/types'
import { cn } from '@/utils/cn'

interface AccordionProps {
  items: AccordionEntry[]
}

/** Single-open accordion (replaces the jQuery slideUp/slideDown plugin). */
export function Accordion({ items }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null)

  return (
    <div className="space-y-4">
      {items.map((item) => {
        const isOpen = openId === item.id
        return (
          <div key={item.id} className="rounded-lg bg-panel transition-shadow duration-300 hover:shadow-md">
            <h3>
              <button
                type="button"
                id={`accordion-trigger-${item.id}`}
                aria-expanded={isOpen}
                aria-controls={`accordion-panel-${item.id}`}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className={cn(
                  'flex w-full cursor-pointer items-center justify-between gap-4 rounded-lg border border-hairline px-4 py-[18px] text-left text-xl font-semibold transition-colors duration-200 sm:text-2xl',
                  isOpen ? 'bg-primary text-secondary' : 'text-primary',
                )}
              >
                <span>{item.title}</span>
                <span className="relative size-5 shrink-0" aria-hidden="true">
                  <FaPlus
                    className={cn(
                      'absolute inset-0 size-5 transition-all duration-300',
                      isOpen ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100',
                    )}
                  />
                  <FaMinus
                    className={cn(
                      'absolute inset-0 size-5 transition-all duration-300',
                      isOpen ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0',
                    )}
                  />
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`accordion-panel-${item.id}`}
                  role="region"
                  aria-labelledby={`accordion-trigger-${item.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="border-b border-hairline bg-white px-4 py-3 text-lg text-body">
                    {item.content}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
