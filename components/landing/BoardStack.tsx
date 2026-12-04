/** Exploded isometric stack of four boards, white line-art on black. */

const SIZE = 280
const H = SIZE / 2

function Chip({ x, y, w, h, accent = false }: { x: number; y: number; w: number; h: number; accent?: boolean }) {
  const pins: JSX.Element[] = []
  const n = Math.max(3, Math.floor(w / 9))
  for (let i = 0; i < n; i++) {
    const px = x + 5 + i * ((w - 10) / (n - 1))
    pins.push(<line key={`t${i}`} x1={px} y1={y - 4} x2={px} y2={y} />)
    pins.push(<line key={`b${i}`} x1={px} y1={y + h} x2={px} y2={y + h + 4} />)
  }
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="2" className={accent ? 'bs-accent-fill' : 'bs-chip'} />
      <circle cx={x + 6} cy={y + 6} r="1.6" className="bs-dot" />
      {pins}
    </g>
  )
}

function Layer({ y, delay, label, children }: { y: number; delay: string; label: string; children: React.ReactNode }) {
  return (
    <g className="bs-layer" style={{ ['--from' as string]: `${(240 - y) * 0.8}px`, animationDelay: delay }} data-label={label}>
      <g transform={`translate(380 ${y})`}>
        {/* thickness */}
        {[8, 6, 4, 2].map((d) => (
          <g key={d} transform={`translate(0 ${d}) scale(1 .5) rotate(45)`}>
            <rect x={-H} y={-H} width={SIZE} height={SIZE} rx="10" className="bs-edge" />
          </g>
        ))}
        <g transform="scale(1 .5) rotate(45)">
          <rect x={-H} y={-H} width={SIZE} height={SIZE} rx="10" className="bs-board" />
          <g transform={`translate(${-H} ${-H})`}>{children}</g>
        </g>
      </g>
    </g>
  )
}

export function BoardStack() {
  return (
    <svg className="bs" viewBox="0 0 760 560" role="img" aria-label="Exploded view of four stacked circuit boards">
      {/* guides */}
      <g className="bs-guides">
        <line x1="380" y1="40" x2="380" y2="540" />
        <line x1="238" y1="110" x2="238" y2="470" />
        <line x1="522" y1="110" x2="522" y2="470" />
      </g>

      {/* 04 test fixture (bottom) */}
      <Layer y={420} delay="0.15s" label="04">
        <g className="bs-trace">
          {[40, 80, 120, 160, 200, 240].map((p) => (
            <path key={p} d={`M${p} 20 V${90 + (p % 3) * 12} H${280 - p}`} />
          ))}
        </g>
        {[40, 80, 120, 160, 200, 240].map((p) => (
          <circle key={p} cx={p} cy="20" r="5" className="bs-pad" />
        ))}
        <Chip x={110} y={170} w={60} h={46} />
        <rect x="30" y="230" width="60" height="26" rx="3" className="bs-chip" />
      </Layer>

      {/* 03 carrier PCB */}
      <Layer y={310} delay="0.3s" label="03">
        <g className="bs-trace">
          <path d="M60 60 H130 L160 90 H220" />
          <path d="M60 90 H110 L140 120 H220" />
          <path d="M60 120 H90 L120 150 V230" />
          <path d="M220 160 H250 L270 180 V250" />
        </g>
        <Chip x={100} y={100} w={80} h={80} accent />
        <Chip x={200} y={200} w={44} h={30} />
        <rect x="30" y="220" width="38" height="38" rx="3" className="bs-chip" />
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <rect key={i} x={230 + (i % 3) * 14} y={40 + Math.floor(i / 3) * 14} width="8" height="8" className="bs-pad" />
        ))}
      </Layer>

      {/* 02 sensor + power */}
      <Layer y={200} delay="0.45s" label="02">
        <g className="bs-trace">
          <path d="M40 140 H110 L140 110 H240" />
          <path d="M40 170 H120 L150 200 H240" />
        </g>
        <Chip x={60} y={50} w={50} h={36} />
        <Chip x={170} y={50} w={50} h={50} />
        <rect x="150" y="190" width="70" height="50" rx="3" className="bs-chip" />
        {[0, 1, 2, 3].map((i) => (
          <circle key={i} cx={40 + i * 18} cy="230" r="6" className="bs-pad" />
        ))}
      </Layer>

      {/* 01 MCU module (top) */}
      <Layer y={92} delay="0.6s" label="01">
        <g className="bs-trace">
          <path d="M60 60 H100 M60 80 H100 M180 60 H220 M180 80 H220" />
        </g>
        <Chip x={100} y={90} w={90} h={90} accent />
        <rect x="40" y="200" width="46" height="26" rx="13" className="bs-chip" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <rect key={i} x={30 + i * 28} y="252" width="8" height="8" className="bs-pad" />
        ))}
      </Layer>

      {/* annotations */}
      <g className="bs-notes">
        {[
          { y: 92, t: '01  MCU MODULE' },
          { y: 200, t: '02  SENSORS + POWER' },
          { y: 310, t: '03  CARRIER PCB' },
          { y: 420, t: '04  TEST FIXTURE' },
        ].map((n) => (
          <g key={n.t}>
            <line x1="545" y1={n.y + 4} x2="600" y2={n.y + 4} />
            <circle cx="545" cy={n.y + 4} r="3" className="bs-note-dot" />
            <text x="608" y={n.y + 8}>{n.t}</text>
          </g>
        ))}
      </g>
    </svg>
  )
}
