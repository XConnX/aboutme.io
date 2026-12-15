import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring, useTransform, animate } from 'framer-motion'

export const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Interactive particle network that reacts to the pointer */
export function NetworkCanvas() {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current, cx = cv.getContext('2d')
    let w, h, pts, raf, dpr = Math.min(window.devicePixelRatio || 1, 2)
    const mouse = { x: -999, y: -999 }
    const init = () => {
      w = cv.width = innerWidth * dpr; h = cv.height = innerHeight * dpr
      cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'
      const n = Math.min(110, Math.floor((innerWidth * innerHeight) / 14000))
      pts = Array.from({ length: n }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35 * dpr, vy: (Math.random() - .5) * .35 * dpr }))
    }
    const move = e => { mouse.x = e.clientX * dpr; mouse.y = e.clientY * dpr }
    const leave = () => { mouse.x = mouse.y = -999 }
    const link = 130 * dpr
    const draw = () => {
      cx.clearRect(0, 0, w, h)
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0 || p.x > w) p.vx *= -1
        if (p.y < 0 || p.y > h) p.vy *= -1
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy)
        if (d < 160 * dpr) { p.x += dx / d * 1.2; p.y += dy / d * 1.2 }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y)
          if (d < link) { cx.strokeStyle = `rgba(0,255,156,${(1 - d / link) * .22})`; cx.lineWidth = dpr * .8; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(b.x, b.y); cx.stroke() }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y)
        if (md < 220 * dpr) { cx.strokeStyle = `rgba(34,211,238,${(1 - md / (220 * dpr)) * .5})`; cx.beginPath(); cx.moveTo(a.x, a.y); cx.lineTo(mouse.x, mouse.y); cx.stroke() }
        cx.fillStyle = 'rgba(0,255,156,.75)'; cx.beginPath(); cx.arc(a.x, a.y, 1.4 * dpr, 0, 7); cx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    init(); addEventListener('resize', init); addEventListener('pointermove', move); document.addEventListener('pointerleave', leave)
    if (!reduced) draw(); else { draw(); cancelAnimationFrame(raf) }
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', init); removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave) }
  }, [])
  return <canvas ref={ref} className="network" aria-hidden />
}

/* Soft glow that follows the cursor */
export function CursorGlow() {
  const x = useMotionValue(-500), y = useMotionValue(-500)
  const sx = useSpring(x, { stiffness: 120, damping: 20 }), sy = useSpring(y, { stiffness: 120, damping: 20 })
  useEffect(() => {
    const m = e => { x.set(e.clientX - 250); y.set(e.clientY - 250) }
    addEventListener('pointermove', m); return () => removeEventListener('pointermove', m)
  }, [])
  return <motion.div className="cursor-glow" style={{ x: sx, y: sy }} aria-hidden />
}

/* Text that decrypts from random glyphs when it scrolls into view */
const GLYPHS = '!<>-_\\/[]{}=+*^?#$%&01アカサ'
export function Scramble({ text, className, as: Tag = 'span' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [out, setOut] = useState(text)
  useEffect(() => {
    if (!inView || reduced) return
    let frame = 0; const total = text.length * 3 + 10
    const id = setInterval(() => {
      frame++
      setOut(text.split('').map((c, i) => (c === ' ' ? ' ' : frame > i * 3 + 8 ? c : GLYPHS[Math.random() * GLYPHS.length | 0])).join(''))
      if (frame >= total) clearInterval(id)
    }, 28)
    return () => clearInterval(id)
  }, [inView, text])
  return <Tag ref={ref} className={className} aria-label={text}>{out}</Tag>
}

/* Typewriter cycling through roles */
export function Typewriter({ words }) {
  const [i, setI] = useState(0), [n, setN] = useState(0), [del, setDel] = useState(false)
  useEffect(() => {
    const w = words[i]
    let t
    if (!del && n < w.length) t = setTimeout(() => setN(n + 1), 80)
    else if (!del) t = setTimeout(() => setDel(true), 1500)
    else if (n > 0) t = setTimeout(() => setN(n - 1), 40)
    else { setDel(false); setI((i + 1) % words.length) }
    return () => clearTimeout(t)
  }, [n, del, i, words])
  return <span className="typed">&gt; {words[i].slice(0, n)}<span className="caret">▋</span></span>
}

/* Card with 3D tilt + spotlight that follows the pointer */
export function TiltCard({ children, className = '', max = 8, ...rest }) {
  const ref = useRef(null)
  const rx = useMotionValue(0), ry = useMotionValue(0)
  const srx = useSpring(rx, { stiffness: 200, damping: 18 }), sry = useSpring(ry, { stiffness: 200, damping: 18 })
  const onMove = e => {
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height
    ref.current.style.setProperty('--mx', px * 100 + '%'); ref.current.style.setProperty('--my', py * 100 + '%')
    if (!reduced && e.pointerType === 'mouse') { ry.set((px - .5) * max * 2); rx.set(-(py - .5) * max * 2) }
  }
  const onLeave = () => { rx.set(0); ry.set(0) }
  return (
    <motion.div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }} className={'card spot ' + className} {...rest}>
      {children}
    </motion.div>
  )
}

/* Button that is pulled toward the cursor */
export function Magnetic({ children, className = '', ...rest }) {
  const ref = useRef(null)
  const x = useMotionValue(0), y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 250, damping: 15 }), sy = useSpring(y, { stiffness: 250, damping: 15 })
  const onMove = e => {
    if (e.pointerType !== 'mouse') return
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - r.left - r.width / 2) * .3); y.set((e.clientY - r.top - r.height / 2) * .3)
  }
  return (
    <motion.a ref={ref} onPointerMove={onMove} onPointerLeave={() => { x.set(0); y.set(0) }}
      style={{ x: sx, y: sy }} whileTap={{ scale: .95 }} className={'btn ' + className} {...rest}>
      {children}
    </motion.a>
  )
}

/* Number that counts up when visible */
export function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: n => setV(Math.round(n)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{v}{suffix}</span>
}

/* Fade-up reveal wrapper */
export const Reveal = ({ children, delay = 0, y = 30, className, ...rest }) => (
  <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }} transition={{ duration: .7, delay, ease: [0.16, 1, 0.3, 1] }} {...rest}>
    {children}
  </motion.div>
)

export { useTransform }
