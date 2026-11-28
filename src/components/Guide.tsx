import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { AnimatePresence, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { EVENTS, GREETING, onGuideSay, POSE_W, REACTIONS, routeKey, SCRIPTS, type Line, type Pose } from '../guide'
import { tourStore } from '../store'

// Pojok tempat pemandu boleh berdiri, urut prioritas: kanan-bawah, kiri-bawah, kanan-atas, kiri-atas.
type Anchor = 'br' | 'bl' | 'tr' | 'tl'
const ANCHORS: Anchor[] = ['br', 'bl', 'tr', 'tl']
// side = gelembung di samping figur; stack = di atas (pojok bawah) atau di bawah (pojok atas) figur.
type Place = 'side' | 'stack'

// Elemen yang tidak boleh tertutup pemandu sama sekali.
const GUARD =
  'a[href], button, [data-cta], input, select, textarea, .chip, .err, .bnav, [data-guard], .cal-day, .toast, .stepper'
// Boleh tertutup figur kecil sesaat, tapi tidak oleh gelembung teks.
const SOFT = 'h1, h2, label, .price-total, .step-list'
// Teks pembuka halaman: figur sebaiknya tidak menutupinya bila masih ada pojok lain yang lega.
const SOFT_FIG = 'h1, h2, .eyebrow, .lede, .lede-sm, .step-list, .crumbs, .room-meta'
// Yang sama sekali tidak boleh tertutup figur di pojok atas.
const HARD_FIG = 'h1, h2, .eyebrow, .step-list, .crumbs'
// Untuk teks, ukur baris teksnya (bukan kotak blok selebar kontainer) supaya figur boleh berdiri di samping judul pendek.
const TEXTY = new Set(['H1', 'H2', 'P', 'LABEL'])

type R = { left: number; right: number; top: number; bottom: number }
const hit = (a: R, b: R, pad = 4) =>
  a.left < b.right + pad && a.right > b.left - pad && a.top < b.bottom + pad && a.bottom > b.top - pad

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

function visibleRects(sel: string, root: HTMLElement | null) {
  const vh = window.innerHeight
  const out: R[] = []
  document.querySelectorAll<HTMLElement>(sel).forEach((el) => {
    if (root && root.contains(el)) return
    const r = el.getBoundingClientRect()
    if (r.width === 0 || r.height === 0 || r.bottom < 0 || r.top > vh) return
    if (getComputedStyle(el).visibility === 'hidden') return
    if (TEXTY.has(el.tagName)) {
      const range = document.createRange()
      range.selectNodeContents(el)
      for (const lr of Array.from(range.getClientRects())) if (lr.width && lr.height) out.push(lr)
      return
    }
    out.push(r)
  })
  return out
}

export default function Guide() {
  const enabled = tourStore.use()
  const { pathname } = useLocation()
  const rk = routeKey(pathname)
  const reduce = useReducedMotion()
  const [ready, setReady] = useState(false)
  const [line, setLine] = useState<Line>(GREETING)
  const [pose, setPose] = useState<Pose>('salam')
  const [bubble, setBubble] = useState(false)
  const [anchor, setAnchor] = useState<Anchor>('br')
  const [tucked, setTucked] = useState(false)
  const [hoverPose, setHoverPose] = useState<Pose | null>(null)
  const [party, setParty] = useState(0)
  const rootRef = useRef<HTMLDivElement>(null)
  const figRef = useRef<HTMLDivElement>(null)
  const bubbleRef = useRef<HTMLDivElement | null>(null)
  const anchorRef = useRef<Anchor>('br')
  const bubbleOn = useRef(false)
  const sectionLine = useRef<Line | null>(null)
  const holdUntil = useRef(0)
  const reactIdx = useRef(0)
  const closeTimer = useRef(0)
  const userSaid = useRef(false)
  bubbleOn.current = bubble
  anchorRef.current = anchor

  // Muncul setelah halaman tenang, agar tidak membebani muatan awal (LCP/TBT).
  useEffect(() => {
    const go = () => setReady(true)
    const hasIdle = 'requestIdleCallback' in window
    const id = hasIdle ? window.requestIdleCallback(go, { timeout: 1800 }) : window.setTimeout(go, 900)
    return () => {
      if (hasIdle) window.cancelIdleCallback(id)
      else clearTimeout(id)
    }
  }, [])

  // ---- Arah tunjuk: pose kiri/kanan/atas/bawah sesuai letak elemen yang dijelaskan ----
  const poseFor = useCallback((l: Line, target: HTMLElement | null): Pose => {
    if (!l.point || !target || !figRef.current) return l.pose
    const f = figRef.current.getBoundingClientRect()
    const t = target.getBoundingClientRect()
    const fx = f.left + f.width / 2
    const fy = f.top + f.height * 0.35
    // titik terdekat pada elemen sasaran
    const tx = Math.min(Math.max(fx, t.left + 12), t.right - 12)
    const ty = Math.min(Math.max(fy, t.top + 12), t.bottom - 12)
    const dx = tx - fx
    const dy = ty - fy
    if (Math.abs(dx) < 40 && Math.abs(dy) < 40) return l.pose
    if (Math.abs(dy) > Math.abs(dx) * 1.3) return dy < 0 ? 'atas' : 'bawah'
    return dx < 0 ? 'kiri' : 'kanan'
  }, [])

  const flash = (el: HTMLElement | null) => {
    if (!el) return
    el.classList.remove('guided')
    void el.offsetWidth
    el.classList.add('guided')
    window.setTimeout(() => el.classList.remove('guided'), 1600)
  }

  const say = useCallback(
    (l: Line, opts: { ms?: number; user?: boolean; target?: HTMLElement | null } = {}) => {
      userSaid.current = !!opts.user
      const target = opts.target ?? (l.target ? document.querySelector<HTMLElement>(l.target) : null)
      setLine(l)
      setPose(poseFor(l, target))
      if (l.point) flash(target)
      setBubble(true)
      window.clearTimeout(closeTimer.current)
      const mobile = window.innerWidth < 720
      const dur = opts.ms ?? (mobile ? 4600 : 7500)
      closeTimer.current = window.setTimeout(() => setBubble(false), dur)
    },
    [poseFor],
  )

  // Sapaan pertama per sesi.
  useEffect(() => {
    if (!ready || !enabled) return
    let greeted = false
    try {
      greeted = sessionStorage.getItem('ea-sapa') === '1'
      sessionStorage.setItem('ea-sapa', '1')
    } catch {
      /* abaikan */
    }
    if (!greeted) {
      holdUntil.current = Date.now() + 5200
      say(GREETING, { ms: window.innerWidth < 720 ? 6000 : 7500 })
    }
  }, [ready, enabled, say])

  // Muat lebih dulu pose yang akan dipakai di rute ini (±13 KB per pose).
  useEffect(() => {
    if (!ready) return
    const script = SCRIPTS[rk] ?? {}
    const poses = new Set<Pose>([...Object.values(script).map((l) => l.pose), 'kiri', 'atas', 'dadah', 'jempol'])
    if (rk === '/pesan') ['pikir', 'kaca', 'kaget', 'sukses'].forEach((p) => poses.add(p as Pose))
    poses.forEach((p) => {
      const i = new Image()
      i.src = `/guide/${p}.webp`
    })
  }, [ready, rk])

  // Bagian aktif = bagian yang melewati tengah layar.
  useEffect(() => {
    if (!ready || !enabled) return
    const script = SCRIPTS[rk]
    if (!script) return
    let current = ''
    let timer = 0
    const io = new IntersectionObserver(
      (entries) => {
        const vis = entries.filter((e) => e.isIntersecting)
        if (!vis.length) return
        const el = vis[vis.length - 1].target as HTMLElement
        const key = el.dataset.guide || ''
        if (key === current || !script[key]) return
        current = key
        sectionLine.current = script[key]
        const wait = Math.max(0, holdUntil.current - Date.now())
        window.clearTimeout(timer)
        timer = window.setTimeout(() => {
          if (sectionLine.current === script[key]) say(script[key], { target: el })
        }, wait + 120)
      },
      { rootMargin: '-30% 0px -45% 0px' },
    )
    // Elemen bisa muncul setelah hidrasi; amati ulang sesudah sebentar.
    const observe = () => document.querySelectorAll<HTMLElement>('[data-guide]').forEach((el) => io.observe(el))
    observe()
    const t2 = window.setTimeout(observe, 600)
    return () => {
      io.disconnect()
      clearTimeout(timer)
      clearTimeout(t2)
    }
  }, [ready, enabled, rk, say])

  // Kejadian dari halaman (langkah pemesanan, filter kosong, favorit, sukses).
  useEffect(() => {
    if (!ready || !enabled) return
    return onGuideSay((key) => {
      const l = EVENTS[key]
      if (!l) return
      holdUntil.current = Date.now() + 4000
      sectionLine.current = null
      if (key === 'sukses') setParty((p) => p + 1)
      // tunggu tata letak langkah baru selesai sebelum mengukur arah tunjuk
      window.setTimeout(() => say(l, key === 'sukses' ? { ms: 7000 } : {}), 140)
    })
  }, [ready, enabled, say])

  // ---- Penempatan: figur & gelembung tidak boleh menutupi kontrol ----
  const bubbleBlocked = useCallback((node: HTMLElement) => {
    const root = rootRef.current
    const br = node.getBoundingClientRect()
    return visibleRects(GUARD, root).some((g) => hit(g, br, 6)) || visibleRects(SOFT, root).some((g) => hit(g, br, 0))
  }, [])

  // Geometri pojok: figur selalu ditata di kanan-bawah oleh CSS lalu digeser dengan transform
  // (transform tidak dihitung sebagai pergeseran tata letak / CLS).
  const geo = useCallback(() => {
    const fig = figRef.current
    const vw = document.documentElement.clientWidth
    const vh = window.innerHeight
    const nav = document.querySelector('.bnav')
    const nr = nav ? nav.getBoundingClientRect() : null
    const head = document.querySelector('.site-header')
    return {
      vw,
      mg: vw < 720 ? 10 : 18,
      w: fig ? fig.offsetWidth : 72,
      h: fig ? fig.offsetHeight : 100,
      navTop: nr && nr.height ? nr.top : vh,
      headBottom: head ? Math.max(0, head.getBoundingClientRect().bottom) : 0,
    }
  }, [])
  const rectAt = useCallback(
    (a: Anchor): R => {
      const g = geo()
      const left = a[1] === 'r' ? g.vw - g.mg - g.w : g.mg
      const top = a[0] === 'b' ? g.navTop - g.mg - g.h : g.headBottom + g.mg
      return { left, right: left + g.w, top, bottom: top + g.h }
    },
    [geo],
  )
  const applyAnchor = useCallback(
    (a: Anchor) => {
      const root = rootRef.current
      if (!root) return
      const base = rectAt('br')
      const t = rectAt(a)
      root.style.setProperty('--gx', `${Math.round(t.left - base.left)}px`)
      root.style.setProperty('--gy', `${Math.round(t.top - base.top)}px`)
      root.dataset.anchor = a
    },
    [rectAt],
  )
  const figBlockedAt = useCallback(
    (a: Anchor) => {
      const fr = rectAt(a)
      return visibleRects(GUARD, rootRef.current).some((g) => hit(g, fr)) || visibleRects(HARD_FIG, rootRef.current).some((g) => hit(g, fr, 2))
    },
    [rectAt],
  )

  // Cari pojok + posisi gelembung yang tidak menutupi apa pun. Gelembung baru terlihat setelah lolos uji ini.
  // Posisi sekarang dicoba lebih dulu (supaya tidak bolak-balik), lalu hasilnya dicek ulang pada frame berikutnya.
  const verifyRaf = useRef(0)
  const placeBubble = useCallback(
    (node: HTMLElement, again = true) => {
      const root = rootRef.current
      if (!root || !node.isConnected) return
      const cur = anchorRef.current
      const curPlace = (root.dataset.place as Place) || 'side'
      const places: Place[] = curPlace === 'stack' ? ['stack', 'side'] : ['side', 'stack']
      const order = [cur, ...ANCHORS.filter((a) => a !== cur)]
      for (const a of order) {
        if (a !== cur && figBlockedAt(a)) continue
        applyAnchor(a)
        for (const p of places) {
          root.dataset.place = p
          if (!bubbleBlocked(node)) {
            node.style.visibility = 'visible'
            if (a !== cur) {
              anchorRef.current = a
              setAnchor(a)
            }
            if (again) {
              cancelAnimationFrame(verifyRaf.current)
              verifyRaf.current = requestAnimationFrame(() => {
                if (bubbleOn.current && node.isConnected && bubbleBlocked(node)) placeBubble(node, false)
              })
            }
            return
          }
        }
      }
      applyAnchor(cur)
      if (userSaid.current) {
        // pengguna sendiri menyapa: tampilkan sebentar saja
        root.dataset.place = 'stack'
        node.style.visibility = 'visible'
        window.clearTimeout(closeTimer.current)
        closeTimer.current = window.setTimeout(() => setBubble(false), 2600)
        return
      }
      node.style.visibility = 'hidden'
      setBubble(false)
    },
    [bubbleBlocked, figBlockedAt, applyAnchor],
  )

  const bubbleNode = (node: HTMLDivElement | null) => {
    bubbleRef.current = node
    if (!node) return
    const test = () => node.isConnected && bubbleOn.current && placeBubble(node)
    test()
    requestAnimationFrame(test)
    window.setTimeout(test, 120)
    window.setTimeout(test, 260)
    window.setTimeout(test, 420)
  }

  useEffect(() => {
    if (!ready || !enabled) return
    let raf = 0
    const check = () => {
      raf = 0
      const fig = figRef.current
      if (!fig) return
      const root = rootRef.current
      const R4 = { br: rectAt('br'), bl: rectAt('bl'), tr: rectAt('tr'), tl: rectAt('tl') }
      const rect = (a: Anchor) => R4[a]
      const guards = visibleRects(GUARD, root)
      const soft = visibleRects(SOFT_FIG, root)
      const hard = visibleRects(HARD_FIG, root)
      const free = (a: Anchor) => !guards.some((g) => hit(g, rect(a)))
      const clean = (a: Anchor) => free(a) && !soft.some((g) => hit(g, rect(a), 0))
      const okTop = (a: Anchor) => free(a) && !hard.some((g) => hit(g, rect(a), 2))
      const cur = anchorRef.current
      const bn = bubbleRef.current
      const talking = bubbleOn.current && bn
      // Saat bicara, tetap di pojok sekarang selama figur tidak menutupi apa pun (gelembung menentukan pojoknya).
      let next: Anchor | null = clean(cur) && (talking || cur === 'br' || !clean('br')) ? cur : null
      // Bila tak ada pojok yang benar-benar lega, pojok bawah boleh menutupi teks isi sesaat; pojok atas tidak (judul halaman).
      if (!next) next = ANCHORS.find(clean) ?? (['br', 'bl'] as Anchor[]).find(free) ?? (['tr', 'tl'] as Anchor[]).find(okTop) ?? null
      if (next) {
        setTucked(false)
        if (next !== cur || root?.dataset.anchor !== next) {
          anchorRef.current = next
          applyAnchor(next)
          setAnchor(next)
        }
      } else setTucked(true)
      if (talking) placeBubble(bn)
    }
    const req = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    const onScroll = () => {
      userSaid.current = false
      req()
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', req)
    const t = window.setInterval(req, 400)
    req()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', req)
      clearInterval(t)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [ready, enabled, pathname, placeBubble, rectAt, applyAnchor])

  // Pindah halaman: kembali ke pojok kanan-bawah, tutup gelembung lama.
  useIsoLayoutEffect(() => {
    setAnchor('br')
    anchorRef.current = 'br'
    setTucked(false)
    setBubble(false)
    const root = rootRef.current
    if (root) {
      root.style.setProperty('--gx', '0px')
      root.style.setProperty('--gy', '0px')
      root.dataset.anchor = 'br'
      root.dataset.place = 'side'
    }
  }, [pathname])

  // data-anchor / data-place diatur langsung oleh pengukur (bukan oleh render React) supaya tidak tertimpa nilai lama.
  const rootNode = (node: HTMLDivElement | null) => {
    rootRef.current = node
    if (node && !node.dataset.anchor) {
      node.dataset.anchor = anchorRef.current
      node.dataset.place = 'side'
    }
  }

  useEffect(() => () => window.clearTimeout(closeTimer.current), [])

  // Beri ruang di kaki halaman agar tautan terakhir tidak tertutup pemandu.
  useEffect(() => {
    document.documentElement.classList.toggle('has-guide', ready && enabled)
  }, [ready, enabled])

  const react = () => {
    const r = REACTIONS[reactIdx.current % REACTIONS.length]
    reactIdx.current++
    holdUntil.current = Date.now() + 3500
    say(r, { ms: 4500, user: true })
  }

  if (!ready) return null

  if (!enabled) {
    return (
      <button type="button" className="guide-pill" onClick={() => tourStore.set(true)} aria-label="Tampilkan pemandu tur developer">
        <img src="/guide/sapa.webp" alt="" width={POSE_W.sapa} height={432} />
        <span>Tur</span>
      </button>
    )
  }

  let shown: Pose = hoverPose ?? pose
  // Di pojok kiri, pose \"tunjuk kiri\" tidak masuk akal bila sasaran ada di kanan; arah dihitung ulang tiap ucapan.
  if (anchor[1] === 'l' && shown === 'silakan') shown = 'kanan'

  return (
    <div
      ref={rootNode}
      className="guide"
      data-tucked={tucked || undefined}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setBubble(false)
      }}
    >
      <p className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {bubble ? line.text : ''}
      </p>
      <div className="guide-bubble-slot" aria-hidden="true">
        <AnimatePresence mode="wait">
          {bubble && (
            <m.div
              key={line.text}
              ref={bubbleNode}
              className="guide-bubble"
              style={{ visibility: 'hidden' }}
              initial={{ opacity: 0, y: 8, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            >
              <span className="guide-kicker">Mode tur developer</span>
              <p>{line.text}</p>
            </m.div>
          )}
        </AnimatePresence>
      </div>
      <div className="guide-fig" ref={figRef}>
        {!reduce && party > 0 && <Confetti key={party} />}
        <button
          type="button"
          className="guide-char"
          aria-label="Sapa pemandu (Yogik)"
          onClick={react}
          onPointerEnter={(e) => {
            if (e.pointerType === 'mouse') setHoverPose('dadah')
          }}
          onPointerLeave={() => setHoverPose(null)}
        >
          <span className="guide-plate" aria-hidden="true" />
          <span className="guide-bob">
            <AnimatePresence initial={false}>
              <m.img
                key={shown}
                src={`/guide/${shown}.webp`}
                alt=""
                width={POSE_W[shown]}
                height={432}
                decoding="async"
                draggable={false}
                initial={{ opacity: 0, y: 10, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ type: 'spring', stiffness: 380, damping: 26 }}
              />
            </AnimatePresence>
          </span>
        </button>
        <button type="button" className="guide-close" aria-label="Sembunyikan pemandu tur" onClick={() => tourStore.set(false)}>
          <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">
            <path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}

const BITS = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2
  return { x: Math.cos(a) * (46 + (i % 3) * 12), y: Math.sin(a) * (40 + (i % 4) * 10) - 30, c: ['#0d6b5e', '#e0a43a', '#d4574a', '#3f7fb5'][i % 4], r: (i * 47) % 360 }
})

function Confetti() {
  return (
    <span className="confetti" aria-hidden="true">
      {BITS.map((b, i) => (
        <m.i
          key={i}
          style={{ background: b.c }}
          initial={{ x: 0, y: 0, opacity: 1, rotate: 0, scale: 0.6 }}
          animate={{ x: b.x, y: [0, b.y, b.y + 60], opacity: [1, 1, 0], rotate: b.r, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut', delay: (i % 5) * 0.03 }}
        />
      ))}
    </span>
  )
}
