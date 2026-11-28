import { useEffect, useRef, useState } from 'react'
import * as m from 'motion/react-m'
import { SCENE_LABEL, type Room } from '../data'
import RoomArt from './RoomArt'
import Icon from './Icon'

// Galeri geser: scroll-snap bawaan peramban (lancar disapu jari di HP), tombol panah, titik, dan tombol keyboard.
export default function Carousel({ room }: { room: Room }) {
  const track = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const n = room.scenes.length

  useEffect(() => {
    const el = track.current
    if (!el) return
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => setIdx(Math.round(el.scrollLeft / el.clientWidth)))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const go = (i: number) => {
    const el = track.current
    if (!el) return
    const t = (i + n) % n
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: t * el.clientWidth, behavior: smooth ? 'smooth' : 'auto' })
    setIdx(t)
  }

  return (
    <section className="carousel" aria-roledescription="carousel" aria-label={`Galeri ilustrasi ${room.name}`} data-guide="galeri">
      <div
        className="car-track"
        ref={track}
        tabIndex={0}
        aria-label="Geser untuk melihat ilustrasi lain"
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') {
            e.preventDefault()
            go(idx + 1)
          } else if (e.key === 'ArrowLeft') {
            e.preventDefault()
            go(idx - 1)
          }
        }}
      >
        {room.scenes.map((s, i) => (
          <div className="car-slide" key={s} role="group" aria-roledescription="slide" aria-label={`${i + 1} dari ${n}: ${SCENE_LABEL[s]}`}>
            <RoomArt room={room} scene={s} />
            <span className="car-cap">{SCENE_LABEL[s]}</span>
          </div>
        ))}
      </div>
      <button type="button" className="car-btn car-prev" aria-label="Ilustrasi sebelumnya" onClick={() => go(idx - 1)}>
        <Icon name="chevL" />
      </button>
      <button type="button" className="car-btn car-next" aria-label="Ilustrasi berikutnya" onClick={() => go(idx + 1)}>
        <Icon name="chevR" />
      </button>
      <div className="car-dots">
        {room.scenes.map((s, i) => (
          <button key={s} type="button" aria-label={`Tampilkan ${SCENE_LABEL[s]}`} aria-current={i === idx ? 'true' : undefined} onClick={() => go(i)}>
            {i === idx && <m.span layoutId={`dot-${room.slug}`} className="car-dot-on" transition={{ type: 'spring', stiffness: 500, damping: 34 }} />}
          </button>
        ))}
      </div>
    </section>
  )
}
