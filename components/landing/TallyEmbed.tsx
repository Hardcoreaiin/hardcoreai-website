'use client'

import { useEffect } from 'react'

const FORM_ID = 'zEDp78'
const SRC = `https://tally.so/embed/${FORM_ID}?hideTitle=1&transparentBackground=1&dynamicHeight=1`

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void }
  }
}

/** Waitlist form hosted on Tally. Responses are collected in the Tally dashboard. */
export function TallyEmbed() {
  useEffect(() => {
    const load = () => window.Tally?.loadEmbeds()
    if (window.Tally) return load()
    const existing = document.querySelector<HTMLScriptElement>('script[src="https://tally.so/widgets/embed.js"]')
    if (existing) {
      existing.addEventListener('load', load)
      return () => existing.removeEventListener('load', load)
    }
    const s = document.createElement('script')
    s.src = 'https://tally.so/widgets/embed.js'
    s.onload = load
    s.onerror = load
    document.body.appendChild(s)
  }, [])

  return (
    <div className="lp-tally">
      <iframe
        data-tally-src={SRC}
        loading="lazy"
        width="100%"
        height="560"
        title="Join the HardcoreAI waitlist"
      />
      <p className="lp-tally-fallback">
        Form not loading? <a href={`https://tally.so/r/${FORM_ID}`} target="_blank" rel="noopener noreferrer">Open it in a new tab</a>.
      </p>
    </div>
  )
}
