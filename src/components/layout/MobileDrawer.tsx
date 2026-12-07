import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FaAngleDown, FaXmark } from 'react-icons/fa6'
import logo from '@/assets/images/logo.png'
import { navItems } from '@/data/navigation'
import { Button } from '@/components/ui/Button'
import { useLockBodyScroll } from '@/hooks/useLockBodyScroll'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { cn } from '@/utils/cn'

interface MobileDrawerProps {
  open: boolean
  onClose: () => void
}

/** Off-canvas navigation (replaces the Bootstrap offcanvas + jQuery slideToggle). */
export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const [expanded, setExpanded] = useState<string | null>(null)
  const isDesktop = useMediaQuery('(min-width: 992px)')

  useLockBodyScroll(open)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  // The drawer is mobile-only, so close it if the viewport grows to desktop size.
  useEffect(() => {
    if (isDesktop && open) onClose()
  }, [isDesktop, open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-black/50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            className="absolute left-0 top-0 flex h-full w-[400px] max-w-full flex-col bg-primary shadow-2xl"
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center justify-between bg-primary px-4 py-4">
              <a href="#" onClick={onClose}>
                <img src={logo} alt="HolonIQ" className="h-8 w-auto" />
              </a>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="cursor-pointer rounded-full p-2 text-secondary transition-transform duration-300 hover:rotate-90"
              >
                <FaXmark className="size-5" />
              </button>
            </div>

            <div className="flex flex-1 flex-col justify-between overflow-y-auto">
              <ul className="pt-[22px]">
                {navItems.map((item) => {
                  const isExpanded = expanded === item.label
                  return (
                    <li
                      key={item.label}
                      className="group/item border-l-[5px] border-transparent transition-colors duration-300 hover:border-drawer-accent hover:bg-drawer-hover"
                    >
                      {item.children ? (
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          onClick={() => setExpanded(isExpanded ? null : item.label)}
                          className="flex w-full cursor-pointer items-center justify-between px-[23px] py-2 text-left text-lg font-medium text-secondary transition-colors duration-300 group-hover/item:text-primary"
                        >
                          {item.label}
                          <FaAngleDown
                            aria-hidden="true"
                            className={cn('size-4 transition-transform duration-[400ms]', isExpanded && 'rotate-180')}
                          />
                        </button>
                      ) : (
                        <a
                          href={item.href}
                          onClick={onClose}
                          className="block px-[23px] py-2 text-lg font-medium text-secondary transition-colors duration-300 group-hover/item:text-primary"
                        >
                          {item.label}
                        </a>
                      )}
                      <AnimatePresence initial={false}>
                        {item.children && isExpanded && (
                          <motion.ul
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            {item.children.map((child) => (
                              <li
                                key={child.mobileLabel}
                                className="border-y border-transparent bg-primary transition-colors duration-300 hover:border-secondary"
                              >
                                <a
                                  href={child.href}
                                  onClick={onClose}
                                  className="block py-2 pl-[40px] text-lg font-medium text-secondary"
                                >
                                  {child.mobileLabel}
                                </a>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  )
                })}
              </ul>

              <div className="mx-auto mb-[30px] mt-8 flex w-[calc(100%-56px)] flex-col gap-[18px] text-center">
                <Button variant="outline" onClick={onClose}>
                  Log In
                </Button>
                <Button variant="cream" onClick={onClose}>
                  Request a Demo
                </Button>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
