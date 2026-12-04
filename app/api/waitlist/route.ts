import { NextResponse } from 'next/server'

const ROLES = ['Embedded / firmware engineer', 'Hardware R&D team', 'Student', 'Other']
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export async function POST(req: Request) {
  let body: { email?: string; role?: string; website?: string }
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  // Honeypot: bots fill this; pretend success.
  if (body.website) return NextResponse.json({ ok: true })

  const email = (body.email || '').trim().toLowerCase()
  const role = ROLES.includes(body.role || '') ? (body.role as string) : 'Other'
  if (!EMAIL.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 })
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) {
    if (process.env.NODE_ENV !== 'production') {
      console.log('[waitlist:dev, not stored]', email, role)
      return NextResponse.json({ ok: true })
    }
    return NextResponse.json({ error: 'Waitlist is temporarily unavailable.' }, { status: 503 })
  }

  const res = await fetch(`${url}/rest/v1/waitlist`, {
    method: 'POST',
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=ignore-duplicates,return=minimal',
    },
    body: JSON.stringify({ email, role }),
  })
  if (!res.ok && res.status !== 409) {
    return NextResponse.json({ error: 'Could not save your signup. Please try again.' }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
