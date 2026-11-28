import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import * as m from 'motion/react-m'

const MLink = m.create(Link)

type Props = { to?: string; href?: string; variant?: 'primary' | 'ghost'; children: ReactNode }

const tap = { scale: 0.96 }
const hover = { y: -2 }
const spring = { type: 'spring' as const, stiffness: 420, damping: 26 }

export default function Button({ to, href, variant = 'primary', children }: Props) {
  const cls = `btn btn-${variant}`
  if (to) {
    return (
      <MLink to={to} className={cls} whileHover={hover} whileTap={tap} transition={spring}>
        {children}
      </MLink>
    )
  }
  return (
    <m.a href={href} className={cls} whileHover={hover} whileTap={tap} transition={spring}>
      {children}
    </m.a>
  )
}
