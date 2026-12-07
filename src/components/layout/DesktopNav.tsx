import { FaChevronDown } from 'react-icons/fa6'
import { navItems } from '@/data/navigation'

export function DesktopNav() {
  return (
    <nav aria-label="Primary" className="hidden items-center lg:flex">
      <ul className="flex items-center">
        {navItems.map((item) => (
          <li key={item.label} className="group relative">
            <a
              href={item.href}
              className="inline-flex items-center px-3 py-2 text-lg font-medium text-white transition-opacity hover:opacity-80"
            >
              {item.label}
              {item.children && (
                <FaChevronDown
                  aria-hidden="true"
                  className="ml-[5px] size-[13px] transition-transform duration-300 group-hover:rotate-180 group-focus-within:rotate-180"
                />
              )}
            </a>
            {item.children && (
              <ul className="invisible absolute left-[5px] top-full min-w-[160px] translate-y-3 overflow-hidden rounded bg-primary opacity-0 shadow-[5px_7px_15px_2px_rgba(82,90,101,0.12)] transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-[7px] group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-[7px] group-hover:opacity-100">
                {item.children.map((child) => (
                  <li key={child.label}>
                    <a
                      href={child.href}
                      className="block px-[15px] py-2.5 text-lg font-medium text-white transition-colors duration-300 hover:bg-secondary hover:text-primary"
                    >
                      {child.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}
