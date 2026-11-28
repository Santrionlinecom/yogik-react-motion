import type { ReactNode } from 'react'
import * as m from 'motion/react-m'

type Props = { children: ReactNode; delay?: number; className?: string; as?: 'div' | 'li' | 'article' }

export default function Reveal({ children, delay = 0, className, as = 'div' }: Props) {
  const Tag = as === 'li' ? m.li : as === 'article' ? m.article : m.div
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 0.6, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </Tag>
  )
}
