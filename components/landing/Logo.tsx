import { useId } from 'react'

/** The HardcoreAI mark + wordmark. Mark geometry is unchanged from the original site. */
export function Logo({ tone = 'dark', size = 26 }: { tone?: 'dark' | 'light'; size?: number }) {
  const id = useId().replace(/:/g, '')
  const gid = `logo-${id}`
  return (
    <span className={`lp-logo lp-logo--${tone}`}>
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A78BFA" />
            <stop offset="1" stopColor="#4C1D95" />
          </linearGradient>
        </defs>
        <circle cx="9" cy="9" r="4" fill={`url(#${gid})`} />
        <rect x="5" y="14" width="8" height="12" rx="4" fill={`url(#${gid})`} />
        <rect x="19" y="6" width="8" height="12" rx="4" fill={`url(#${gid})`} />
        <circle cx="23" cy="23" r="4" fill={`url(#${gid})`} />
        <rect x="11" y="15.5" width="10" height="5" rx="2.5" fill={`url(#${gid})`} />
      </svg>
      <span>HARDCOREAI</span>
    </span>
  )
}
