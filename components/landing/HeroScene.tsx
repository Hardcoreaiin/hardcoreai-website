'use client'

import { useEffect, useRef } from 'react'

/**
 * Scroll-driven story: a finished product -> lid lifts -> boards separate -> the chip is highlighted.
 * Scroll progress (0..1) is turned into CSS variables on the stage; the SVG and captions react to them.
 */

const SIZE = 280
const H = SIZE / 2
const SLAB = 330
const SH = SLAB / 2

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const ease = (v: number) => { const t = clamp(v); return t * t * (3 - 2 * t) }
const seg = (p: number, a: number, b: number) => ease((p - a) / (b - a))
/** fades in over [a,b], holds, fades out over [c,d] */
const win = (p: number, a: number, b: number, c: number, d: number) => seg(p, a, b) * (1 - seg(p, c, d))

function Chip({ x, y, w, h, mark, mcu = false }: { x: number; y: number; w: number; h: number; mark?: string; mcu?: boolean }) {
  const n = Math.max(3, Math.floor(w / 8))
  const pins: JSX.Element[] = []
  for (let i = 0; i < n; i++) {
    const px = x + 5 + i * ((w - 10) / (n - 1))
    pins.push(<line key={`t${i}`} x1={px} y1={y - 4} x2={px} y2={y} />)
    pins.push(<line key={`b${i}`} x1={px} y1={y + h} x2={px} y2={y + h + 4} />)
    const py = y + 5 + i * ((h - 10) / (n - 1))
    pins.push(<line key={`l${i}`} x1={x - 4} y1={py} x2={x} y2={py} />)
    pins.push(<line key={`r${i}`} x1={x + w} y1={py} x2={x + w + 4} y2={py} />)
  }
  return (
    <g className={mcu ? 'hs-mcu' : 'hs-ic'}>
      <rect x={x} y={y} width={w} height={h} rx="2.5" className="hs-chip" />
      <circle cx={x + 7} cy={y + 7} r="1.8" className="hs-chip-dot" />
      {mark && (
        <text x={x + w / 2} y={y + h / 2 + 3} textAnchor="middle" className="hs-chip-text">{mark}</text>
      )}
      {pins}
    </g>
  )
}

/** Capacitor / resistor style small parts. */
function Part({ x, y, w = 10, h = 5 }: { x: number; y: number; w?: number; h?: number }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="1" className="hs-part" />
      <rect x={x} y={y} width="2.5" height={h} className="hs-pad" />
      <rect x={x + w - 2.5} y={y} width="2.5" height={h} className="hs-pad" />
    </g>
  )
}

function Via({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="3.2" className="hs-pad" />
      <circle cx={x} cy={y} r="1.2" className="hs-hole" />
    </g>
  )
}

function Corners() {
  return (
    <>
      {[[14, 14], [SIZE - 14, 14], [14, SIZE - 14], [SIZE - 14, SIZE - 14]].map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r="6.5" className="hs-pad" />
          <circle cx={cx} cy={cy} r="3.4" className="hs-hole" />
        </g>
      ))}
    </>
  )
}

function Slab({ size, tone, edges, children }: { size: number; tone: 'pcb' | 'case'; edges: number[]; children?: React.ReactNode }) {
  const h = size / 2
  return (
    <g className={`hs-tone-${tone}`}>
      {edges.map((d) => (
        <g key={d} transform={`translate(0 ${d}) scale(1 .5) rotate(45)`}>
          <rect x={-h} y={-h} width={size} height={size} rx="12" className="hs-edge" />
        </g>
      ))}
      <g transform="scale(1 .5) rotate(45)">
        <rect x={-h} y={-h} width={size} height={size} rx="12" className="hs-face" />
        {children}
      </g>
    </g>
  )
}

function Board({ cls, y, children }: { cls: string; y: number; children: React.ReactNode }) {
  return (
    <g className={`hs-board ${cls}`}>
      <g transform={`translate(380 ${y})`}>
        <Slab size={SIZE} tone="pcb" edges={[8, 6, 4, 2]}>
          <g transform={`translate(${-H} ${-H})`}>
            <rect x="9" y="9" width={SIZE - 18} height={SIZE - 18} rx="8" className="hs-silk-line" />
            <Corners />
            {children}
          </g>
        </Slab>
      </g>
    </g>
  )
}

const NOTES = [
  { y: 92, t: 'THE BRAIN', s: 'runs the code' },
  { y: 200, t: 'SENSORS & POWER', s: 'sense and energise' },
  { y: 310, t: 'MAIN BOARD', s: 'connects everything' },
  { y: 420, t: 'TEST RIG', s: 'checks it all works' },
]

export function HeroScene() {
  const scene = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sc = scene.current
    const st = stage.current
    if (!sc || !st) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let raf = 0

    const apply = (p: number) => {
      const set = (k: string, v: number) => st.style.setProperty(k, v.toFixed(4))
      set('--h', 1 - seg(p, 0.05, 0.16))
      set('--lid', seg(p, 0.27, 0.44))
      set('--lido', 1 - seg(p, 0.32, 0.44))
      set('--shello', 1 - seg(p, 0.36, 0.48))
      set('--bo', seg(p, 0.32, 0.4))
      set('--e', seg(p, 0.4, 0.68))
      set('--f', seg(p, 0.7, 0.8))
      set('--c1', win(p, 0.12, 0.18, 0.3, 0.36))
      set('--c2', win(p, 0.4, 0.46, 0.6, 0.66))
      set('--c3', win(p, 0.7, 0.76, 0.86, 0.9))
      set('--c4', seg(p, 0.9, 0.95))
      set('--bar', p)
    }
    const update = () => {
      raf = 0
      const r = sc.getBoundingClientRect()
      const total = r.height - window.innerHeight
      apply(total > 0 ? clamp(-r.top / total) : 1)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }

    if (reduce) {
      apply(1)
      sc.classList.add('hs-static')
      return
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section className="lp-scene" id="top" ref={scene}>
      <div className="hs-stage" ref={stage}>
        {/* opening headline */}
        <div className="hs-intro">
          <h1 className="lp-display">
            From Hardware<br />Innovation to <em>Validation.</em>
          </h1>
          <p className="lp-lead">
            HardcoreAI tests your hardware and writes the code that runs it, so teams get from first prototype to proven product faster.
          </p>
          <div className="lp-cta">
            <a href="#waitlist" className="lp-btn">Join the waitlist <i /></a>
            <a href="#problem" className="lp-link">See how it works ↓</a>
          </div>
        </div>

        {/* captions that replace the headline as you scroll */}
        <div className="hs-caps" aria-live="polite">
          <div className="hs-cap" style={{ opacity: 'var(--c1)' }}>
            <p className="lp-mono">STEP 1</p>
            <h2>This is a product.</h2>
            <p>An autonomous robot that sees, thinks and drives. From the outside it looks simple.</p>
          </div>
          <div className="hs-cap" style={{ opacity: 'var(--c2)' }}>
            <p className="lp-mono">STEP 2</p>
            <h2>Open it up. The brains are circuit boards.</h2>
            <p>Dozens of tiny parts that all have to work together, in a robot, a car, a drone or a medical device.</p>
          </div>
          <div className="hs-cap" style={{ opacity: 'var(--c3)' }}>
            <p className="lp-mono">STEP 3</p>
            <h2>At the centre is a tiny brain.</h2>
            <p>A chip that runs code called firmware. Without it, the hardware does nothing.</p>
          </div>
          <div className="hs-cap hs-cap--last" style={{ opacity: 'var(--c4)', pointerEvents: 'auto' }}>
            <p className="lp-mono">STEP 4</p>
            <h2>Getting it right takes hundreds of tests.</h2>
            <p>HardcoreAI does the testing and writes the firmware, so you reach a working product sooner.</p>
            <a href="#waitlist" className="lp-btn lp-btn--sm">Join the waitlist <i /></a>
          </div>
        </div>

        <svg className="hs-svg" viewBox="0 0 760 560" role="img" aria-label="A product opening up into green circuit boards and a chip">
          <defs>
            <linearGradient id="hs-pcb" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#14583b" />
              <stop offset="1" stopColor="#0a3a27" />
            </linearGradient>
            <linearGradient id="hs-case" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#2a2d2c" />
              <stop offset="1" stopColor="#121413" />
            </linearGradient>
            <linearGradient id="hs-chipg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#222524" />
              <stop offset="1" stopColor="#090a0a" />
            </linearGradient>
          </defs>

          <g className="hs-guides">
            <line x1="380" y1="30" x2="380" y2="545" />
            <line x1="238" y1="100" x2="238" y2="480" />
            <line x1="522" y1="100" x2="522" y2="480" />
          </g>

          {/* boards, bottom to top so the top board draws last */}
          <Board cls="hs-b4" y={420}>
            <g className="hs-trace">
              {[40, 80, 120, 160, 200, 240].map((p) => (
                <path key={p} d={`M${p} 30 V${96 + (p % 3) * 12} H${280 - p}`} />
              ))}
            </g>
            {[40, 80, 120, 160, 200, 240].map((p) => <circle key={p} cx={p} cy="30" r="5" className="hs-pad" />)}
            <Chip x={110} y={165} w={60} h={46} mark="ADC" />
            <Part x={40} y={232} w={14} h={7} />
            <Part x={60} y={232} w={14} h={7} />
            <Part x={200} y={236} w={14} h={7} />
            <text x="206" y="262" className="hs-silk">TEST RIG</text>
          </Board>

          <Board cls="hs-b3" y={310}>
            <g className="hs-trace">
              <path d="M60 60 H130 L160 90 H220" />
              <path d="M60 90 H110 L140 120 H220" />
              <path d="M60 120 H90 L120 150 V230" />
              <path d="M220 160 H250 L270 180 V250" />
              <path d="M150 190 V230 H200" />
            </g>
            <Chip x={100} y={100} w={80} h={70} mark="BUS" />
            <Chip x={200} y={200} w={44} h={30} mark="PWR" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} x={230 + (i % 3) * 14} y={40 + Math.floor(i / 3) * 14} width="8" height="8" className="hs-pad" />
            ))}
            <Part x={34} y={220} w={14} h={7} />
            <Part x={34} y={234} w={14} h={7} />
            <Via x={150} y={190} /><Via x={120} y={150} /><Via x={270} y={180} />
            <text x="40" y="262" className="hs-silk">MAIN BOARD</text>
          </Board>

          <Board cls="hs-b2" y={200}>
            <g className="hs-trace">
              <path d="M40 140 H110 L140 110 H240" />
              <path d="M40 170 H120 L150 200 H240" />
              <path d="M96 86 V120" />
            </g>
            <Chip x={60} y={50} w={50} h={36} mark="IMU" />
            <Chip x={170} y={50} w={50} h={50} mark="SENS" />
            <rect x="150" y="190" width="70" height="50" rx="3" className="hs-part" />
            <rect x="155" y="195" width="60" height="40" rx="2" className="hs-silk-line" />
            {[0, 1, 2, 3].map((i) => <circle key={i} cx={40 + i * 18} cy="230" r="6" className="hs-pad" />)}
            <Via x={240} y={110} /><Via x={240} y={200} />
            <text x="40" y="262" className="hs-silk">SENSORS</text>
          </Board>

          <Board cls="hs-b1" y={92}>
            <g className="hs-trace">
              <path d="M60 60 H100 M60 80 H100 M180 60 H220 M180 80 H220 M60 100 H100 M180 100 H220" />
            </g>
            <Chip x={100} y={90} w={90} h={90} mark="HC-32" mcu />
            <rect x="40" y="200" width="46" height="26" rx="13" className="hs-part" />
            <Part x={206} y={200} w={14} h={7} />
            <Part x={206} y={214} w={14} h={7} />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={30 + i * 28} y="244" width="8" height="8" className="hs-pad" />)}
            <text x="120" y="228" className="hs-silk">MCU MODULE</text>
          </Board>

          {/* the product shell: base + lid */}
          <g className="hs-shell hs-base">
            <g transform="translate(380 292)">
              <Slab size={SLAB} tone="case" edges={[16, 13, 10, 7, 4]} />
              {[[-112, 58, -24], [-44, 104, -24], [44, 104, 24], [112, 58, 24]].map(([x, y, r]) => (
                <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${r})`}>
                  <ellipse cx="0" cy="0" rx="17" ry="25" className="hs-wheel" />
                  <ellipse cx="0" cy="0" rx="9" ry="14" className="hs-hub" />
                  <ellipse cx="0" cy="0" rx="3" ry="4.5" className="hs-wheel" />
                </g>
              ))}
            </g>
          </g>
          <g className="hs-shell hs-lid">
            <g transform="translate(380 268)">
              <Slab size={SLAB} tone="case" edges={[6, 4, 2]}>
                <rect x={-SH + 20} y={-SH + 20} width={SLAB - 40} height={SLAB - 40} rx="9" className="hs-line" />
                <rect x={-SH + 28} y={-SH + 28} width={SLAB - 56} height={SLAB - 56} rx="6" className="hs-line hs-line--dim" />
                <circle cx="44" cy="-44" r="32" className="hs-line" />
                <circle cx="44" cy="-44" r="20" className="hs-lens" />
                <circle cx="44" cy="-44" r="8" className="hs-lens-core" />
                <rect x={-SH + 46} y={SH - 60} width="12" height="12" className="hs-led" />
                {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-SH + 78 + i * 13} y1={SH - 62} x2={-SH + 78 + i * 13} y2={SH - 46} className="hs-line" />)}
              </Slab>
              <g className="hs-lidar">
                <ellipse cx="0" cy="-2" rx="40" ry="20" className="hs-lidar-base" />
                <path d="M-36 -26 V-4 A36 18 0 0 0 36 -4 V-26 Z" className="hs-lidar-body" />
                <ellipse cx="0" cy="-26" rx="36" ry="18" className="hs-lidar-top" />
                <ellipse cx="0" cy="-26" rx="21" ry="10.5" className="hs-lidar-ring" />
                <circle cx="0" cy="-26" r="2.6" className="hs-led-dot" />
              </g>
            </g>
          </g>

          {/* labels for the product (step 1) */}
          <g className="hs-pnotes">
            <line x1="338" y1="262" x2="262" y2="190" /><circle cx="338" cy="262" r="3" className="hs-note-dot" />
            <text x="254" y="190" textAnchor="end" className="hs-note-t">LIDAR EYE</text>
            <text x="254" y="205" textAnchor="end" className="hs-note-s">sees the world</text>
            <line x1="446" y1="262" x2="520" y2="206" /><circle cx="446" cy="262" r="3" className="hs-note-dot" />
            <text x="528" y="206" className="hs-note-t">CAMERA</text>
            <text x="528" y="221" className="hs-note-s">reads the road</text>
            <line x1="285" y1="372" x2="228" y2="418" /><circle cx="285" cy="372" r="3" className="hs-note-dot" />
            <text x="220" y="418" textAnchor="end" className="hs-note-t">DRIVE WHEELS</text>
            <text x="220" y="433" textAnchor="end" className="hs-note-s">move it around</text>
          </g>

          {/* plain-language labels */}
          <g className="hs-notes">
            {NOTES.map((n) => (
              <g key={n.t}>
                <line x1="545" y1={n.y + 4} x2="596" y2={n.y + 4} />
                <circle cx="545" cy={n.y + 4} r="3" className="hs-note-dot" />
                <text x="604" y={n.y + 2} className="hs-note-t">{n.t}</text>
                <text x="604" y={n.y + 17} className="hs-note-s">{n.s}</text>
              </g>
            ))}
          </g>
        </svg>

        <div className="hs-scrollhint lp-mono" aria-hidden="true">SCROLL</div>
        <div className="hs-bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  )
}
