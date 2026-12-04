'use client'

import { useState } from 'react'

const ROLES = ['Embedded / firmware engineer', 'Hardware R&D team', 'Student', 'Other']

export function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState(ROLES[0])
  const [website, setWebsite] = useState('') // honeypot
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setState('sending')
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role, website }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      setState('done')
    } catch (err) {
      setMsg(err instanceof Error ? err.message : 'Something went wrong.')
      setState('error')
    }
  }

  if (state === 'done') {
    return (
      <div className="wl-done" role="status">
        <span className="wl-done-dot" />
        <h3>You&apos;re on the list.</h3>
        <p>We&apos;ll email you when your seat opens. In the meantime, keep building.</p>
      </div>
    )
  }

  return (
    <form className="wl" onSubmit={submit}>
      <fieldset className="wl-roles">
        <legend>I am a…</legend>
        {ROLES.map((r) => (
          <label key={r} className={role === r ? 'on' : ''}>
            <input type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)} />
            {r}
          </label>
        ))}
      </fieldset>
      <div className="wl-row">
        <input
          type="email"
          required
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-label="Email address"
        />
        <input className="wl-hp" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} aria-hidden="true" />
        <button type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Joining…' : 'Join the waitlist'} <i />
        </button>
      </div>
      {state === 'error' && <p className="wl-err" role="alert">{msg}</p>}
    </form>
  )
}
