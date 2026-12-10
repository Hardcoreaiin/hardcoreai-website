import { useId } from 'react'

/** The HardcoreAI logo: vector mark plus the brand wordmark. `size` sets the mark height. */
export function Logo({ tone = 'dark', size = 26 }: { tone?: 'dark' | 'light'; size?: number }) {
  const id = useId().replace(/:/g, '')
  const gid = `logo-${id}`
  const h = size * 1.25
  return (
    <span className={`lp-logo lp-logo--${tone}`} style={{ gap: h * 0.17 }}>
      <svg width={(h * 594) / 784} height={h} viewBox="514 113 594 784" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="514" y1="113" x2="1108" y2="897" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6b64aa" />
            <stop offset="1" stopColor="#3a1f62" />
          </linearGradient>
        </defs>
        <g fill={`url(#${gid})`}>
          <circle cx="631" cy="230" r="117" />
          <circle cx="988.5" cy="780" r="117" />
          <path d="M514 502C523 442 575 394 636 394C677 394 714 415 737 448C755 473 780 488 807 488C841 488 868 466 868 432V225C868 163 922 113 988 113C1054 113 1108 163 1108 225V505C1108 564 1054 612 988 612C944 612 906 591 886 560C870 536 845 523 818 523C783 522 755 548 754 582V785C754 845 700 893 634 893C568 893 514 845 514 783Z" />
        </g>
      </svg>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/wordmark.png" alt="HardcoreAI" width={787} height={120} style={{ height: h * 0.667, width: 'auto', marginBottom: h * 0.165 }} />
    </span>
  )
}
