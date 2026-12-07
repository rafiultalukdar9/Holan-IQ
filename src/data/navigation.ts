import type { NavItem } from '@/types'

export const navItems: NavItem[] = [
  {
    label: 'Platform',
    href: '#',
    children: [
      { label: 'Platform-1', mobileLabel: '-Platform 1', href: '#' },
      { label: 'Platform-2', mobileLabel: '-Platform 2', href: '#' },
      { label: 'Platform-3', mobileLabel: '-Platform 3', href: '#' },
    ],
  },
  {
    label: 'Insights',
    href: '#',
    children: [
      { label: 'Insights-1', mobileLabel: '-Insights 1', href: '#' },
      { label: 'Insights-2', mobileLabel: '-Insights 2', href: '#' },
      { label: 'Insights-3', mobileLabel: '-Insights 3', href: '#' },
    ],
  },
  { label: 'Technlogy', href: '#' },
  {
    label: 'Summits',
    href: '#',
    children: [
      { label: 'Summits-1', mobileLabel: '-Summits 1', href: '#' },
      { label: 'Summits-2', mobileLabel: '-Summits 2', href: '#' },
      { label: 'Summits-3', mobileLabel: '-Summits 3', href: '#' },
    ],
  },
  { label: 'About Us', href: '#' },
]
