import { useRef } from 'react'
import { useInView } from 'motion/react'
import { useAnimatedNumber } from '@/hooks/useAnimatedNumber'
import { easeInOutCubic } from '@/utils/easing'

interface CircularProgressProps {
  /** Fraction between 0 and 1. */
  value: number
  label: string
}

const SIZE = 150
const THICKNESS = 30
const RADIUS = (SIZE - THICKNESS) / 2
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
/** Same start angle as the original jquery-circle-progress options (-1.55 rad). */
const START_ANGLE_DEG = (-1.55 * 180) / Math.PI

export function CircularProgress({ value, label }: CircularProgressProps) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })
  const percent = useAnimatedNumber(value * 100, inView, {
    duration: 1200,
    easing: easeInOutCubic,
  })
  const offset = CIRCUMFERENCE * (1 - percent / 100)

  return (
    <div ref={ref} className="flex flex-col items-center">
      <div
        className="group relative size-[150px] cursor-pointer rounded-full"
        role="img"
        aria-label={`${label}: ${Math.round(value * 100)}%`}
      >
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="absolute inset-0 size-full" aria-hidden="true">
          <g transform={`rotate(${START_ANGLE_DEG} ${SIZE / 2} ${SIZE / 2})`}>
            <circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              fill="none"
              strokeWidth={THICKNESS}
              className="stroke-black/10"
            />
            <circle
              cx={SIZE / 2}
              cy={SIZE / 2}
              r={RADIUS}
              fill="none"
              strokeWidth={THICKNESS}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
              className="stroke-primary"
            />
          </g>
        </svg>
        <div className="absolute left-1/2 top-1/2 size-full -translate-x-1/2 -translate-y-1/2 scale-[0.8] rounded-full bg-secondary transition-transform duration-200 group-hover:scale-[0.85]" />
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[38px] font-semibold tabular-nums text-primary transition-transform duration-100 group-hover:scale-105">
          {Math.floor(percent)}%
        </span>
      </div>
      <p className="pt-[18px] text-2xl font-semibold text-primary">{label}</p>
    </div>
  )
}
