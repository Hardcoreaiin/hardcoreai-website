'use client'

import { useEffect, useRef } from 'react'

const W = 900
const H = 440

function BoardArt() {
  const header = Array.from({ length: 21 }, (_, i) => 200 + i * 20)
  const mcuPins = Array.from({ length: 8 }, (_, i) => 160 + i * 17)
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="xb-svg" fill="none" aria-hidden="true">
      {/* board */}
      <rect x="120" y="50" width="660" height="350" rx="14" />
      {[[145, 75], [755, 75], [145, 375], [755, 375]].map(([cx, cy]) => (
        <circle key={`${cx}${cy}`} cx={cx} cy={cy} r="8" />
      ))}
      {/* usb-c */}
      <rect x="86" y="190" width="68" height="84" rx="6" />
      <rect x="100" y="214" width="40" height="36" rx="4" />
      {/* headers */}
      {header.map((x) => (
        <g key={x}>
          <rect x={x - 5} y="68" width="10" height="10" />
          <rect x={x - 5} y="372" width="10" height="10" />
        </g>
      ))}
      {/* MCU */}
      <rect x="380" y="150" width="140" height="140" rx="4" />
      <circle cx="396" cy="166" r="4" />
      {mcuPins.map((p) => (
        <g key={p}>
          <line x1="380" y1={p} x2="370" y2={p} />
          <line x1="520" y1={p} x2="530" y2={p} />
          <line x1={p + 220} y1="150" x2={p + 220} y2="140" />
          <line x1={p + 220} y1="290" x2={p + 220} y2="300" />
        </g>
      ))}
      {/* imu */}
      <rect x="640" y="170" width="76" height="76" rx="4" />
      <circle cx="654" cy="184" r="3" />
      {/* regulator + crystal */}
      <rect x="200" y="290" width="60" height="44" rx="3" />
      <rect x="320" y="320" width="56" height="26" rx="13" />
      {/* caps */}
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={560 + i * 18} y="300" width="10" height="18" />
      ))}
      {/* traces */}
      <path d="M530 195 H575 L595 175 H640" />
      <path d="M530 228 H640" />
      <path d="M370 195 H330 L305 220 V290" />
      <path d="M410 300 V325 L396 339 H376" />
      <path d="M440 140 V100 L430 78" />
      <path d="M460 140 V100 L470 78" />
      <path d="M480 140 V90" />
      <path d="M154 232 H260 L290 202 H330" />
    </svg>
  )
}

const TAGS = [
  { x: 56, y: 28, kind: 'conflict', k: 'CLASH', t: 'Two features fight over one pin' },
  { x: 33, y: 80, kind: 'warn', k: 'NOT CHECKED', t: 'The chip’s timing source' },
  { x: 72, y: 62, kind: 'ok', k: 'ALL GOOD', t: 'Motion sensor talks to the chip' },
]

export function XrayBoard() {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    let raf = 0
    let manual = false
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const set = (x: number, y: number) => {
      el.style.setProperty('--mx', `${x}px`)
      el.style.setProperty('--my', `${y}px`)
    }
    const tick = (t: number) => {
      if (!manual) {
        const r = el.getBoundingClientRect()
        set(r.width * (0.5 + 0.34 * Math.sin(t / 2600)), r.height * (0.5 + 0.26 * Math.sin(t / 1700 + 1)))
      }
      raf = requestAnimationFrame(tick)
    }
    const onMove = (e: PointerEvent) => {
      manual = true
      const r = el.getBoundingClientRect()
      set(e.clientX - r.left, e.clientY - r.top)
    }
    const onLeave = () => { manual = false }
    if (reduce) set(el.clientWidth * 0.5, el.clientHeight * 0.5)
    else raf = requestAnimationFrame(tick)
    el.addEventListener('pointermove', onMove)
    el.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', onMove)
      el.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div className="xb" ref={root}>
      <div className="xb-layer xb-base"><BoardArt /></div>
      <div className="xb-layer xb-reveal">
        <BoardArt />
        {TAGS.map((t) => (
          <div key={t.k} className={`xb-tag xb-tag--${t.kind}`} style={{ left: `${t.x}%`, top: `${t.y}%` }}>
            <b>{t.k}</b>
            <span>{t.t}</span>
          </div>
        ))}
      </div>
      <div className="xb-lens" aria-hidden="true"><i>X-RAY</i></div>
      {/* always-visible flagged component */}
      <div className="xb-flag" aria-hidden="true">
        <div className="xb-flag-box" />
        <div className="xb-tag xb-tag--static"><b>PROBLEM</b><span>One pin, two jobs</span></div>
      </div>
    </div>
  )
}
