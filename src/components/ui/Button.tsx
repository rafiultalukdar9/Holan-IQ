import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/utils/cn'

export type ButtonVariant = 'solid' | 'outline' | 'cream' | 'hero' | 'ghost' | 'onImage'

const base =
  "relative isolate inline-block overflow-hidden rounded-full border px-[30px] py-2.5 text-center text-lg font-semibold " +
  "transition-[color,transform,box-shadow] duration-[400ms] ease-out active:scale-[0.97] " +
  "before:absolute before:left-0 before:top-0 before:-z-10 before:h-full before:w-0 before:content-[''] " +
  "before:transition-[width] before:duration-[400ms] hover:before:w-full " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"

/** Every variant keeps the original "colour wipe" hover and palette. */
const variants: Record<ButtonVariant, string> = {
  solid: 'border-primary bg-primary text-white before:bg-surface hover:text-primary',
  outline: 'border-white text-white before:bg-secondary hover:text-primary',
  cream: 'border-white bg-secondary text-primary before:bg-primary hover:text-secondary',
  hero: 'border-white bg-primary text-white before:bg-secondary hover:text-primary',
  ghost: 'border-primary bg-transparent text-primary before:bg-primary hover:text-secondary',
  onImage: 'border-white bg-transparent text-white before:bg-surface hover:text-primary',
}

interface ButtonProps extends ComponentPropsWithoutRef<'a'> {
  variant?: ButtonVariant
}

export function Button({ variant = 'solid', className, href = '#', ...props }: ButtonProps) {
  return <a href={href} className={cn(base, variants[variant], className)} {...props} />
}
