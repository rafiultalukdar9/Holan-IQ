import { swing } from './easing'

/** Animates the window back to the top, replacing jQuery's `.animate({ scrollTop })`. */
export function scrollToTop(duration = 1200): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const startY = window.scrollY

  if (prefersReducedMotion || startY === 0) {
    window.scrollTo(0, 0)
    return
  }

  const startTime = performance.now()
  const root = document.documentElement
  const previousBehavior = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'

  const step = (now: number) => {
    const progress = Math.min((now - startTime) / duration, 1)
    window.scrollTo(0, startY * (1 - swing(progress)))
    if (progress < 1) {
      requestAnimationFrame(step)
    } else {
      root.style.scrollBehavior = previousBehavior
    }
  }
  requestAnimationFrame(step)
}
