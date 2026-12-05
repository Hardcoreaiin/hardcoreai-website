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

function Chip({ x, y, w, h, accent = false }: { x: number; y: number; w: number; h: number; accent?: boolean }) {
  const n = Math.max(3, Math.floor(w / 9))
  const pins: JSX.Element[] = []
  for (let i = 0; i < n; i++) {
    const px = x + 5 + i * ((w - 10) / (n - 1))
    pins.push(<line key={`t${i}`} x1={px} y1={y - 4} x2={px} y2={y} />)
    pins.push(<line key={`b${i}`} x1={px} y1={y + h} x2={px} y2={y + h + 4} />)
  }
  return (
    <g className={accent ? 'hs-mcu' : undefined}>
      <rect x={x} y={y} width={w} height={h} rx="2" className={accent ? 'bs-accent-fill' : 'bs-chip'} />
      <circle cx={x + 6} cy={y + 6} r="1.6" className="bs-dot" />
      {pins}
    </g>
  )
}

function Slab({ size, edges, children }: { size: number; edges: number[]; children?: React.ReactNode }) {
  const h = size / 2
  return (
    <>
      {edges.map((d) => (
        <g key={d} transform={`translate(0 ${d}) scale(1 .5) rotate(45)`}>
          <rect x={-h} y={-h} width={size} height={size} rx="12" className="bs-edge" />
        </g>
      ))}
      <g transform="scale(1 .5) rotate(45)">
        <rect x={-h} y={-h} width={size} height={size} rx="12" className="bs-board" />
        {children}
      </g>
    </>
  )
}

function Board({ cls, y, children }: { cls: string; y: number; children: React.ReactNode }) {
  return (
    <g className={`hs-board ${cls}`}>
      <g transform={`translate(380 ${y})`}>
        <Slab size={SIZE} edges={[8, 6, 4, 2]}>
          <g transform={`translate(${-H} ${-H})`}>{children}</g>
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
      set('--c2', win(p, 0.44, 0.5, 0.6, 0.66))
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
        <div className="lp-hero-glow" />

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
            <p>A drone, a wearable, a smart sensor. From the outside it looks simple.</p>
          </div>
          <div className="hs-cap" style={{ opacity: 'var(--c2)' }}>
            <p className="lp-mono">STEP 2</p>
            <h2>Open it up. It&apos;s a stack of circuit boards.</h2>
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
            <a href="#waitlist" className="lp-btn lp-btn--sm">Join the waitlist <i /></a>
          </div>
        </div>

        <svg className="hs-svg" viewBox="0 0 760 560" role="img" aria-label="A product opening up into circuit boards and a chip">
          <g className="bs-guides hs-guides">
            <line x1="380" y1="30" x2="380" y2="545" />
            <line x1="238" y1="100" x2="238" y2="480" />
            <line x1="522" y1="100" x2="522" y2="480" />
          </g>

          {/* boards, bottom to top so the top board draws last */}
          <Board cls="hs-b4" y={420}>
            <g className="bs-trace">
              {[40, 80, 120, 160, 200, 240].map((p) => (
                <path key={p} d={`M${p} 20 V${90 + (p % 3) * 12} H${280 - p}`} />
              ))}
            </g>
            {[40, 80, 120, 160, 200, 240].map((p) => <circle key={p} cx={p} cy="20" r="5" className="bs-pad" />)}
            <Chip x={110} y={170} w={60} h={46} />
            <rect x="30" y="230" width="60" height="26" rx="3" className="bs-chip" />
          </Board>

          <Board cls="hs-b3" y={310}>
            <g className="bs-trace">
              <path d="M60 60 H130 L160 90 H220" />
              <path d="M60 90 H110 L140 120 H220" />
              <path d="M60 120 H90 L120 150 V230" />
              <path d="M220 160 H250 L270 180 V250" />
            </g>
            <Chip x={100} y={100} w={80} h={80} />
            <Chip x={200} y={200} w={44} h={30} />
            <rect x="30" y="220" width="38" height="38" rx="3" className="bs-chip" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <rect key={i} x={230 + (i % 3) * 14} y={40 + Math.floor(i / 3) * 14} width="8" height="8" className="bs-pad" />
            ))}
          </Board>

          <Board cls="hs-b2" y={200}>
            <g className="bs-trace">
              <path d="M40 140 H110 L140 110 H240" />
              <path d="M40 170 H120 L150 200 H240" />
            </g>
            <Chip x={60} y={50} w={50} h={36} />
            <Chip x={170} y={50} w={50} h={50} />
            <rect x="150" y="190" width="70" height="50" rx="3" className="bs-chip" />
            {[0, 1, 2, 3].map((i) => <circle key={i} cx={40 + i * 18} cy="230" r="6" className="bs-pad" />)}
          </Board>

          <Board cls="hs-b1" y={92}>
            <g className="bs-trace">
              <path d="M60 60 H100 M60 80 H100 M180 60 H220 M180 80 H220" />
            </g>
            <Chip x={100} y={90} w={90} h={90} accent />
            <rect x="40" y="200" width="46" height="26" rx="13" className="bs-chip" />
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={30 + i * 28} y="252" width="8" height="8" className="bs-pad" />)}
          </Board>

          {/* the product shell: base + lid */}
          <g className="hs-shell hs-base">
            <g transform="translate(380 292)">
              <Slab size={SLAB} edges={[16, 13, 10, 7, 4]} />
            </g>
          </g>
          <g className="hs-shell hs-lid">
            <g transform="translate(380 268)">
              <Slab size={SLAB} edges={[6, 4, 2]}>
                <rect x={-SH + 22} y={-SH + 22} width={SLAB - 44} height={SLAB - 44} rx="8" className="bs-pad" />
                <circle cx="46" cy="-46" r="30" className="bs-pad" />
                <circle cx="46" cy="-46" r="16" className="bs-chip" />
                <circle cx="46" cy="-46" r="5" className="bs-dot" />
                <rect x={-SH + 44} y={SH - 58} width="14" height="14" className="bs-accent-fill" />
                {[0, 1, 2, 3].map((i) => <line key={i} x1={-SH + 80 + i * 14} y1={SH - 58} x2={-SH + 80 + i * 14} y2={SH - 44} />)}
              </Slab>
            </g>
          </g>

          {/* plain-language labels */}
          <g className="bs-notes hs-notes">
            {NOTES.map((n) => (
              <g key={n.t}>
                <line x1="545" y1={n.y + 4} x2="596" y2={n.y + 4} />
                <circle cx="545" cy={n.y + 4} r="3" className="bs-note-dot" />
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
