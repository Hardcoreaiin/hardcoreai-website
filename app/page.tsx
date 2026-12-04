import './landing.css'
import { Logo } from '@/components/landing/Logo'
import { BoardStack } from '@/components/landing/BoardStack'
import { XrayBoard } from '@/components/landing/XrayBoard'
import { WaitlistForm } from '@/components/landing/WaitlistForm'

const LINKEDIN = 'https://www.linkedin.com/company/hardcoreai/'

const LOOP = [
  {
    n: '01',
    title: 'Test the hardware',
    body: 'Probe real boards on the bench. Capture pin states, bus timings and power draw, so problems show up as data instead of a dead LED.',
  },
  {
    n: '02',
    title: 'Generate the firmware',
    body: 'Drivers and bring-up code written from the datasheet and reference manual, checked against the silicon before they ever reach a compiler.',
  },
  {
    n: '03',
    title: 'Close the loop',
    body: 'Every failure feeds the next build. R&D stops restarting from scratch and starts compounding.',
  },
]

const AUDIENCE = [
  {
    tag: 'FOR',
    title: 'Firmware & embedded engineers',
    body: 'Skip the register-hunting. Get working, traceable drivers and a faster path from schematic to a board that boots.',
  },
  {
    tag: 'FOR',
    title: 'Hardware R&D teams',
    body: 'Validate every spin sooner. Fewer surprises at bring-up means fewer respins and a shorter road to production.',
  },
  {
    tag: 'FOR',
    title: 'Students & makers',
    body: 'Learn on real hardware without losing a week to a pin conflict. Build the thing you actually imagined.',
  },
]

export default function LandingPage() {
  return (
    <main className="lp">
      <header className="lp-nav-wrap">
        <nav className="lp-nav" aria-label="Primary">
          <a href="#top" aria-label="HardcoreAI home"><Logo tone="light" /></a>
          <div className="lp-nav-links">
            <a href="#problem">Problem</a>
            <a href="#loop">The loop</a>
            <a href="#who">Who it&apos;s for</a>
          </div>
          <a href="#waitlist" className="lp-btn lp-btn--sm">Join waitlist <i /></a>
        </nav>
      </header>

      {/* HERO */}
      <section className="lp-hero" id="top">
        <div className="lp-hero-glow" />
        <h1 className="lp-display">
          From Hardware<br />Innovation to <em>Validation.</em>
        </h1>
        <p className="lp-lead">
          HardcoreAI tests your boards and writes the firmware for them, so teams go from first prototype to proven design faster.
        </p>
        <div className="lp-cta">
          <a href="#waitlist" className="lp-btn">Join the waitlist <i /></a>
          <a href="#problem" className="lp-link">See how it works ↓</a>
        </div>
        <div className="lp-stack"><BoardStack /></div>
        <p className="lp-mono lp-hero-foot">FIRMWARE · BRING-UP · VALIDATION · R&amp;D</p>
      </section>

      {/* PROBLEM */}
      <section className="lp-problem" id="problem">
        <h2 className="lp-display lp-display--md">
          Boards rarely fail on the big idea.<br />They fail on pin PB6.
          <span className="lp-accent-line">We catch it first.</span>
        </h2>
        <XrayBoard />
        <p className="lp-caption">
          Move your cursor (or finger) over the board. Conflicts, unverified clocks and timing issues surface before you flash a single byte.
        </p>
      </section>

      {/* LOOP */}
      <section className="lp-loop" id="loop">
        <p className="lp-mono lp-eyebrow">THE R&amp;D LOOP</p>
        <h2 className="lp-display lp-display--md">
          Behind every board that ships<br />are a hundred that didn&apos;t.
        </h2>
        <p className="lp-lead lp-lead--left">
          Real products are what&apos;s left after hundreds of test runs, throwaway firmware and late-night respins. HardcoreAI makes that loop tighter, so teams spend their time on the product and not on the plumbing.
        </p>
        <div className="lp-steps">
          {LOOP.map((s) => (
            <article key={s.n} className="lp-step">
              <span className="lp-mono lp-step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>
        <div className="lp-track" aria-hidden="true">
          <span>SPEC</span><span>FIRMWARE</span><span>FLASH</span><span>PROBE</span><span>MEASURE</span><span>FIX</span>
          <i />
        </div>
      </section>

      {/* WHO */}
      <section className="lp-who" id="who">
        <p className="lp-mono lp-eyebrow">WHO IT&apos;S FOR</p>
        <h2 className="lp-display lp-display--md">Built for people who build hardware.</h2>
        <div className="lp-cards">
          {AUDIENCE.map((a) => (
            <article key={a.title} className="lp-card">
              <span className="lp-mono">{a.tag}</span>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* WAITLIST */}
      <section className="lp-waitlist" id="waitlist">
        <div className="lp-hero-glow lp-hero-glow--low" />
        <h2 className="lp-display">Be first on the <em>bench.</em></h2>
        <p className="lp-lead">
          We&apos;re opening early access to engineers, labs and students building real hardware. Tell us what you&apos;re working on and we&apos;ll let you in as seats open.
        </p>
        <WaitlistForm />
      </section>

      <footer className="lp-footer">
        <Logo tone="light" size={22} />
        <p>Faster hardware R&amp;D, from test bench to firmware.</p>
        <div>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="mailto:sricharan.srikrishna@gmail.com">Contact</a>
          <span>© 2026 HardcoreAI</span>
        </div>
      </footer>
    </main>
  )
}
