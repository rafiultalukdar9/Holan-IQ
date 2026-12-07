import { Fragment } from 'react'

interface LinesProps {
  /** Text where "\n" marks a line break. */
  text: string
  /** Classes for the generated <br> (e.g. "hidden lg:block" for responsive breaks). */
  breakClassName?: string
}

export function Lines({ text, breakClassName }: LinesProps) {
  return (
    <>
      {text.split('\n').map((line, index) => (
        <Fragment key={index}>
          {index > 0 && <br className={breakClassName} />}
          {line}
        </Fragment>
      ))}
    </>
  )
}
