'use client'

import { useEffect, useRef } from 'react'
import { CALENDLY, WAITLIST } from './links'

/**
 * Scroll-driven story: a finished product -> lid lifts -> boards separate -> the chip is highlighted.
 * Scroll progress (0..1) is turned into CSS variables on the stage; the SVG and captions react to them.
 */

const SIZE = 280
const H = SIZE / 2
const PROD_Y = 292
const PX = [95, 285, 475, 665]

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

function Board({ cls, y, from, children }: { cls: string; y: number; from: number; children: React.ReactNode }) {
  const style = {
    transformOrigin: `380px ${y}px`,
    ['--dx' as string]: `${from - 380}px`,
    ['--dy' as string]: `${PROD_Y - y}px`,
  } as React.CSSProperties
  return (
    <g className={`hs-board ${cls}`} style={style}>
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


const PRODUCTS = [
  { src: '/products/drone.png', label: 'DRONE' },
  { src: '/products/robot.png', label: 'ROBOT' },
  { src: '/products/car.png', label: 'ELECTRIC CAR' },
  { src: '/products/medical.png', label: 'MEDICAL DEVICE' },
]

function Products() {
  const S = 176
  return (
    <g className="hs-products">
      {PRODUCTS.map((p, i) => (
        <g key={p.label} transform={`translate(${PX[i]} ${PROD_Y - 12})`} className="hs-prod">
          <image href={p.src} x={-S / 2} y={-S / 2} width={S} height={S} className="hs-photo" preserveAspectRatio="xMidYMid slice" />
          <text x="0" y={S / 2 + 8} textAnchor="middle" className="hs-plabel">{p.label}</text>
        </g>
      ))}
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
    let raf = 0

    const apply = (p: number) => {
      const set = (k: string, v: number) => st.style.setProperty(k, v.toFixed(4))
      set('--h', 1 - seg(p, 0.05, 0.16))
      set('--po', 1 - seg(p, 0.3, 0.44))
      set('--bo', seg(p, 0.28, 0.36))
      set('--m', seg(p, 0.32, 0.6))
      set('--f', seg(p, 0.74, 0.84))
      set('--c1', win(p, 0.12, 0.18, 0.28, 0.34))
      set('--c2', win(p, 0.38, 0.44, 0.62, 0.68))
      set('--c3', win(p, 0.72, 0.78, 0.88, 0.92))
      set('--c4', seg(p, 0.92, 0.96))
      set('--bar', p)
    }
    // Runs every frame while mounted: some phone browsers pause scroll events during momentum scrolling,
    // so reading the position directly is the most reliable way to keep the story in sync.
    // The animation is driven by the user's own scrolling, so it also runs when "reduce motion" is on.
    let last = ''
    const tick = () => {
      const r = sc.getBoundingClientRect()
      const key = Math.round(r.top * 2) + ':' + window.innerHeight
      if (key !== last) {
        last = key
        const total = r.height - window.innerHeight
        apply(total > 0 ? clamp(-r.top / total) : 1)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => { if (raf) cancelAnimationFrame(raf) }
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
            <a href={WAITLIST} target="_blank" rel="noopener noreferrer" className="lp-btn">Join the waitlist <i /></a>
            <a href="#problem" className="lp-link">See how it works ↓</a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="lp-link lp-call-m">Book a sales call →</a>
          </div>
        </div>

        {/* captions that replace the headline as you scroll */}
        <div className="hs-caps" aria-live="polite">
          <div className="hs-cap" style={{ opacity: 'var(--c1)' }}>
            <p className="lp-mono">STEP 1</p>
            <h2>Robots. Drones. Cars. Medical devices.</h2>
            <p>Very different products on the outside.</p>
          </div>
          <div className="hs-cap" style={{ opacity: 'var(--c2)' }}>
            <p className="lp-mono">STEP 2</p>
            <h2>Inside, they all run on circuit boards.</h2>
            <p>Dozens of tiny parts that all have to work together.</p>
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
            <a href={WAITLIST} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn--sm">Join the waitlist <i /></a>
          </div>
        </div>

        <svg className="hs-svg" viewBox="0 0 760 560" role="img" aria-label="Four different products, each with a green circuit board that lines up into one stack">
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

          <Products />

          <g className="hs-guides">
            <line x1="380" y1="30" x2="380" y2="545" />
            <line x1="238" y1="100" x2="238" y2="480" />
            <line x1="522" y1="100" x2="522" y2="480" />
          </g>

          {/* boards, bottom to top so the top board draws last */}
          <Board cls="hs-b4" from={PX[3]} y={420}>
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

          <Board cls="hs-b3" from={PX[2]} y={310}>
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

          <Board cls="hs-b2" from={PX[1]} y={200}>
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

          <Board cls="hs-b1" from={PX[0]} y={92}>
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
