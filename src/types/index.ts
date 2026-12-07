import type { IconType } from 'react-icons'

export interface NavChild {
  label: string
  mobileLabel: string
  href: string
}

export interface NavItem {
  label: string
  href: string
  children?: NavChild[]
}

export interface FeatureItem {
  id: string
  title: string
  description: string
  image: string
  imageAlt: string
  /** When true the image sits on the right (desktop), otherwise on the left. */
  imageRight: boolean
}

export interface CounterItem {
  id: string
  icon: IconType
  target: number
  label: string
}

export interface BetterCard {
  id: string
  category: string
  title: string
  image: string
  imageAlt: string
}

export interface ValueItem {
  id: string
  icon: IconType
  title: string
  description: string
}

export interface AccordionEntry {
  id: string
  title: string
  content: string
}

export interface CustomerStat {
  id: string
  label: string
  /** Fraction between 0 and 1. */
  value: number
}

export interface InsightItem {
  id: string
  date: string
  title: string
  image: string
  tags: string[]
}

export interface FooterColumn {
  title: string
  links: string[]
}
