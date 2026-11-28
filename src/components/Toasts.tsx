import { AnimatePresence } from 'motion/react'
import * as m from 'motion/react-m'
import { dismissToast, useToasts } from '../store'
import Icon from './Icon'

export default function Toasts() {
  const list = useToasts()
  return (
    <div className="toasts" role="status" aria-live="polite">
      <AnimatePresence initial={false}>
        {list.map((t) => (
          <m.div
            key={t.id}
            layout
            className={`toast toast-${t.tone}`}
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <Icon name={t.tone === 'warn' ? 'info' : 'check'} size={18} />
            <span>{t.text}</span>
            <button type="button" aria-label="Tutup notifikasi" onClick={() => dismissToast(t.id)}>
              <Icon name="x" size={16} />
            </button>
          </m.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
