import { useState, type FormEvent } from 'react'
import { AnimatePresence, motion, useAnimationControls } from 'motion/react'
import smsIcon from '@/assets/images/sms.svg'
import { Container } from '@/components/ui/Container'
import { Lines } from '@/components/ui/Lines'
import { Reveal } from '@/components/ui/Reveal'
import { cn } from '@/utils/cn'

type Status = 'idle' | 'invalid' | 'success'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function Newsletter() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<Status>('idle')
  const shake = useAnimationControls()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (EMAIL_PATTERN.test(email.trim())) {
      setStatus('success')
      setEmail('')
    } else {
      setStatus('invalid')
      void shake.start({ x: [0, -8, 8, -6, 6, 0], transition: { duration: 0.4 } })
    }
  }

  return (
    <section className="py-16 md:py-[90px]">
      <Container>
        <Reveal className="rounded-[20px] border-4 border-frame bg-surface px-4 py-14 text-center md:py-[70px]">
          <h2 className="text-[28px] font-semibold leading-tight text-primary sm:text-4xl md:text-[42px] lg:text-[52px]">
            <Lines text={'Sign up for our free \nweekly newsletters '} breakClassName="hidden md:block lg:hidden" />
          </h2>
          <p className="pt-4 text-base text-body">Join 80,000+ free weekly newsletter subscribers.</p>

          <form onSubmit={handleSubmit} noValidate className="mx-auto mt-10 w-full max-w-[420px] md:mt-[70px]">
            <motion.div
              animate={shake}
              className={cn(
                'flex items-center rounded-full bg-field transition-shadow duration-300 focus-within:ring-2 focus-within:ring-body',
                status === 'invalid' && 'ring-2 ring-body',
              )}
            >
              <input
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  if (status !== 'idle') setStatus('idle')
                }}
                placeholder="Enter your email"
                aria-label="Email address"
                aria-invalid={status === 'invalid'}
                aria-describedby="newsletter-feedback"
                autoComplete="email"
                className="min-w-0 flex-1 bg-transparent py-[15px] pl-8 pr-2 text-base text-body outline-none placeholder:font-normal placeholder:text-body"
              />
              <button
                type="submit"
                className="flex shrink-0 cursor-pointer items-center rounded-full bg-body px-5 py-3.5 text-lg font-medium text-secondary transition-all duration-300 hover:bg-primary active:scale-[0.97] sm:px-8"
              >
                Subscribe <img src={smsIcon} alt="" className="pl-[7px]" />
              </button>
            </motion.div>
            <div id="newsletter-feedback" role="status" aria-live="polite" className="min-h-6 pt-3 text-base font-medium text-body">
              <AnimatePresence mode="wait">
                {status !== 'idle' && (
                  <motion.p
                    key={status}
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                  >
                    {status === 'success'
                      ? 'Thanks for subscribing! You’re on the list.'
                      : 'Please enter a valid email address.'}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </form>
        </Reveal>
      </Container>
    </section>
  )
}
