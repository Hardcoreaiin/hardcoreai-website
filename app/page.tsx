import './landing.css'
import { Logo } from '@/components/landing/Logo'
import { HeroScene } from '@/components/landing/HeroScene'
import { XrayBoard } from '@/components/landing/XrayBoard'
import { CALENDLY, WAITLIST } from '@/components/landing/links'

const LINKEDIN = 'https://www.linkedin.com/company/hardcoreai/'

const LOOP = [
  {
    n: '01',
    title: 'Test the hardware',
    body: 'We check real boards on the bench. Does every part respond? Does it behave the way the designer expected?',
  },
  {
    n: '02',
    title: 'Write the code',
    body: 'HardcoreAI writes the firmware, the software that lives inside the chip, straight from the official manuals.',
  },
  {
    n: '03',
    title: 'Learn and repeat',
    body: 'Every failure makes the next version better. Each round is faster than the last, instead of starting over.',
  },
]

const AUDIENCE = [
  {
    title: 'Embedded engineers',
    body: 'Spend less time digging through manuals and chasing wiring mistakes. Get working code and a clear view of what is wrong.',
  },
  {
    title: 'Students & makers',
    body: 'Learn on real hardware without losing a week to one small mistake. Build the thing you actually imagined.',
  },
  {
    title: 'Hardware teams',
    body: 'Hardware is slow and costly to get wrong. We shorten the road from first prototype to a proven, shippable product.',
  },
]

// Chip families and tools listed by the product itself. Shown as plain names: no partnership is implied.
const CHIPS = ['STMicroelectronics', 'Espressif', 'Nordic', 'NXP', 'Infineon', 'Microchip', 'Arduino', 'Raspberry Pi', 'RISC-V']
const TOOLS = ['STM32CubeIDE', 'ESP-IDF', 'PlatformIO', 'Keil', 'GCC', 'Git']

const PROMISES = [
  {
    title: 'Straight from the datasheet',
    body: 'Code is written from the chip maker\u2019s official manuals, not from guesses.',
  },
  {
    title: 'Proven on real boards',
    body: 'We check how the hardware actually behaves on the bench, not only how it should.',
  },
  {
    title: 'You have the final say',
    body: 'You get readable code. Review it, build it with your own tools and decide what goes on your board.',
  },
]

export default function LandingPage() {
  return (
    <main className="lp">
      <header className="lp-nav-wrap">
        <nav className="lp-nav" aria-label="Primary">
          <a href="#top" aria-label="HardcoreAI home"><Logo tone="light" /></a>
          <div className="lp-nav-links">
            <a href="#problem">Why</a>
            <a href="#loop">How</a>
            <a href="#who">Who it&apos;s for</a>
          </div>
          <div className="lp-nav-actions">
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn--sm lp-btn--ghost lp-nav-call">Book a sales call</a>
            <a href={WAITLIST} target="_blank" rel="noopener noreferrer" className="lp-btn lp-btn--sm">Join waitlist <i /></a>
          </div>
        </nav>
      </header>

      {/* HERO: scroll story from product to boards to chip */}
      <HeroScene />

      {/* PROBLEM */}
      <section className="lp-problem" id="problem">
        <h2 className="lp-display lp-display--md">
          Hardware rarely fails on the big idea.<br />It fails on a tiny mistake.
          <span className="lp-accent-line">We find it first.</span>
        </h2>
        <XrayBoard />
        <p className="lp-caption">
          Move your cursor (or finger) over the board. Clashes, missing checks and wiring slips show up before they cost you weeks.
        </p>
      </section>

      {/* LOOP */}
      <section className="lp-loop" id="loop">
        <p className="lp-mono lp-eyebrow">HOW IT WORKS</p>
        <h2 className="lp-display lp-display--md">
          Behind every product that ships<br />are hundreds that didn&apos;t.
        </h2>
        <p className="lp-lead lp-lead--left">
          Great hardware comes from testing, fixing and trying again, many times over. HardcoreAI makes that loop faster, so your team spends its time on the product and not on the busywork.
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
          <span>IDEA</span><span>CODE</span><span>LOAD</span><span>TEST</span><span>FIX</span><span>SHIP</span>
          <i />
        </div>
      </section>

      {/* ECOSYSTEM */}
      <section className="lp-eco" id="ecosystem">
        <div className="lp-eco-inner">
          <p className="lp-mono lp-eco-eyebrow">ECOSYSTEM</p>
          <h2 className="lp-display lp-display--md">Built for the chips you already use.</h2>
          <p className="lp-eco-lead">
            HardcoreAI is made to work with the microcontroller families on your bench, and with the tools you already build in.
          </p>
          <p className="lp-mono lp-eco-label">CHIPS AND BOARDS</p>
          <ul className="lp-eco-chips">
            {CHIPS.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <p className="lp-mono lp-eco-label">TOOLS</p>
          <ul className="lp-eco-tools">
            {TOOLS.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="lp-eco-note">Names and trademarks belong to their owners. Listing them does not imply partnership or endorsement.</p>
        </div>
      </section>

      {/* WHO */}
      <section className="lp-who" id="who">
        <p className="lp-mono lp-eyebrow">WHO IT&apos;S FOR</p>
        <h2 className="lp-display lp-display--md">For everyone behind a hardware product.</h2>
        <div className="lp-cards">
          {AUDIENCE.map((a) => (
            <article key={a.title} className="lp-card">
              <span className="lp-mono">FOR</span>
              <h3>{a.title}</h3>
              <p>{a.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* TRUST */}
      <section className="lp-trust" id="trust">
        <div className="lp-eco-inner">
          <p className="lp-mono lp-eco-eyebrow">WHAT YOU CAN EXPECT</p>
          <h2 className="lp-display lp-display--md">No black box. No guesswork.</h2>
          <div className="lp-steps">
            {PROMISES.map((p) => (
              <article key={p.title} className="lp-step">
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
          <p className="lp-trust-call">
            Have a question about your hardware?{' '}
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer">Talk to a person →</a>
          </p>
        </div>
      </section>

      {/* WAITLIST */}
      <section className="lp-waitlist" id="waitlist">
        <h2 className="lp-display">Be first on the <em>bench.</em></h2>
        <p className="lp-lead">
          We&apos;re opening early access to engineers, students and hardware teams. Tell us what you&apos;re building and we&apos;ll let you in as seats open.
        </p>
        <a href={WAITLIST} target="_blank" rel="noopener noreferrer" className="lp-btn lp-join">Join the waitlist <i /></a>
        <p className="lp-call">
          Prefer to talk first?{' '}
          <a href={CALENDLY} target="_blank" rel="noopener noreferrer">Book a call here →</a>
        </p>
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
