import { useEffect, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { swing } from '@/utils/easing'

interface Options {
  duration?: number
  easing?: (t: number) => number
}

/** Animates from 0 to `target` once `active` becomes true. */
export function useAnimatedNumber(
  target: number,
  active: boolean,
  { duration = 2200, easing = swing }: Options = {},
): number {
  const reduceMotion = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!active) return
    if (reduceMotion) {
      setValue(target)
      return
    }

    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1)
      setValue(target * easing(progress))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [active, target, duration, easing, reduceMotion])

  return value
}
