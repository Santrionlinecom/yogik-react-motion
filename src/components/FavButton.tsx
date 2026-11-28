import { AnimatePresence, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { favStore, toast, toggleFav } from '../store'
import { guideSay } from '../guide'
import type { Room } from '../data'
import Icon from './Icon'

// Tombol favorit dengan efek "denyut" kecil saat ditambahkan.
export default function FavButton({ room, big }: { room: Room; big?: boolean }) {
  const favs = favStore.use()
  const on = favs.includes(room.slug)
  const reduce = useReducedMotion()
  return (
    <m.button
      type="button"
      className={`fav ${on ? 'on' : ''} ${big ? 'fav-big' : ''}`}
      aria-pressed={on}
      aria-label={on ? `Hapus ${room.name} dari favorit` : `Simpan ${room.name} ke favorit`}
      whileTap={{ scale: 0.82 }}
      onClick={() => {
        const added = toggleFav(room.slug)
        toast(added ? `${room.name} disimpan ke favorit.` : `${room.name} dihapus dari favorit.`, added ? 'ok' : 'info')
        if (added) guideSay('favorit')
      }}
    >
      <m.span
        key={on ? 'on' : 'off'}
        className="fav-icon"
        initial={on && !reduce ? { scale: 0.4 } : false}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 520, damping: 14 }}
      >
        <Icon name="heart" size={big ? 22 : 20} fill={on ? 'currentColor' : 'none'} />
      </m.span>
      <AnimatePresence>
        {on && !reduce && (
          <m.span
            key="ring"
            className="fav-ring"
            initial={{ scale: 0.4, opacity: 0.7 }}
            animate={{ scale: 1.9, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          />
        )}
      </AnimatePresence>
      {big && <span>{on ? 'Tersimpan' : 'Simpan'}</span>}
    </m.button>
  )
}
