import * as m from 'motion/react-m'

export default function HeroArt() {
  return (
    <div className="hero-art pop" aria-hidden="true">
      <div className="orbit" />
      <div className="orbit o2" />
      <div className="orbit o3" />
      <div className="spin"><span className="planet p1" /></div>
      <div className="spin s2"><span className="planet p2" /></div>
      <m.div
        className="core"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      >
        AI + saya
      </m.div>
      <span className="chip c1 slide" style={{ animationDelay: '.5s' }}>React</span>
      <span className="chip c2 slide" style={{ animationDelay: '.65s' }}>Motion</span>
      <span className="chip c3 slide" style={{ animationDelay: '.8s' }}>Diuji di HP</span>
    </div>
  )
}
