import { useCallback, useState } from 'react'
import { FaBarsStaggered } from 'react-icons/fa6'
import logo from '@/assets/images/logo.png'
import searchIcon from '@/assets/images/search-normal.svg'
import { Container } from '@/components/ui/Container'
import { Button } from '@/components/ui/Button'
import { useScrolledPast } from '@/hooks/useScrolledPast'
import { cn } from '@/utils/cn'
import { DesktopNav } from './DesktopNav'
import { MobileDrawer } from './MobileDrawer'

export function Header() {
  const scrolled = useScrolledPast(40)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300',
          scrolled ? 'bg-primary shadow-[0_6px_24px_rgba(0,0,0,0.3)]' : 'bg-transparent',
        )}
      >
        <Container className="flex items-center justify-between py-4">
          <a href="#" className="flex items-center transition-opacity hover:opacity-80">
            <img src={logo} alt="HolonIQ" className="h-8 w-auto max-w-full" />
          </a>

          <DesktopNav />

          <div className="hidden items-center lg:flex">
            <a
              href="#"
              aria-label="Search"
              className="inline-block p-2 transition-transform duration-300 hover:scale-110"
            >
              <img src={searchIcon} alt="" />
            </a>
            <Button variant="outline" className="mx-[17px]">
              Log In
            </Button>
            <Button variant="cream">Request a Demo</Button>
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={drawerOpen}
            className="cursor-pointer rounded-full p-2 text-secondary transition-transform duration-300 hover:scale-110 lg:hidden"
          >
            <FaBarsStaggered className="size-5" />
          </button>
        </Container>
      </header>
      <MobileDrawer open={drawerOpen} onClose={closeDrawer} />
    </>
  )
}
