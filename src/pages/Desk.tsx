import { useEffect, useId, useMemo, useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { KitScene } from '../components/kit/KitScene'
import { PersonaGlyph } from '../components/persona/icons'
import { Faq } from '../components/sections/Faq'
import { deskAt, desks, type DeskPage } from '../content/desks'
import type { DeskInput, DeskPayback, SeatId } from '../content/desks/types'
import { deskPrice, deskUi as ui, offerOf } from '../content/desks/ui'
import { kitUi } from '../content/kits'
import { useInView } from '../hooks/useReveal'
import { track } from '../lib/analytics'
import { arrivedFrom, newId } from '../lib/join'
import { WAITLIST_URL, isEmail, isWorkEmail, submitSignup } from '../lib/waitlist'
import './Kit.css'
import './Desk.css'

/* A desk page (/for/SLUG, 29 Nov 2026): where a buyer lands from the $20,000 campaign's founder emails. Every word is
   content/desks; prices are prices.ts. One offer and one action: two weeks on one unit of their work, then a plan.
   In order: the hero (the camera console, components/kit/KitScene) > the work that waits > who's reading (one seat at a
   time, set by ?r= from the email) > the two weeks, day by day, ending on keep it or hand it back > a peer's published
   number and what holds for weeks > the offer, the price beside the person it replaces, the payback on their own number
   and the guarantees > the room's questions > one desk first, and the form (#start). The plan:
   _research/seo/landing-20k-29nov/PLAN.md. Pictures meet premium-illustration: motion only once in view, never under
   reduced motion, and the prerendered HTML is the finished picture with every word. */

const REDUCE = '(prefers-reduced-motion: reduce)'
function useMotion() {
  const [ok, setOk] = useState(false)
  useEffect(() => setOk(!window.matchMedia(REDUCE).matches), [])
  return ok
}

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)
const Tick = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
  </svg>
)

export function DeskAt({ path }: { path: string }) {
  const desk = deskAt(path)
  return desk ? <Desk desk={desk} /> : null
}

/* ---- The hero: the outcome in the email's words, the offer in one line, one button, the promises, the console. ---- */
function DeskHero({ desk, sub }: { desk: DeskPage; sub: string }) {
  const id = useId()
  const cut = desk.hero.headline.indexOf(': ')
  const key = cut > 0 ? desk.hero.headline.slice(0, cut + 1) : desk.hero.headline
  const claim = cut > 0 ? desk.hero.headline.slice(cut + 2) : ''
  return (
    <section className="s-pk-hero k-hero d-hero" aria-labelledby={`${id}-h`}>
      <div className="s-wrap s-pk-hero__wrap">
        <div className="s-pk-hero__words ob-anim-hero">
          <p className="s-pk-hero__tag d-hero__tag">
            <span className="s-pk-hero__dot" aria-hidden="true" />
            {desk.hero.pill}
          </p>
          <h1 className="s-pk-hero__h d-hero__h" id={`${id}-h`}>
            <span className="s-pk-hero__key">{key}</span>
            {claim && <span className="s-pk-hero__claim"> {claim}</span>}
          </h1>
          <p className="s-pk-hero__sub">{sub}</p>
          <div className="s-pk-hero__act">
            <a className="ob-btn ob-btn--lg" href="#start" data-desk-start="">
              <span className="ob-btn-label">{desk.unit.button}</span>
            </a>
            {desk.hero.second && (
              <a className="ob-btn ob-btn--lg ob-btn--secondary" href={desk.hero.second.to}>
                <span className="ob-btn-label">{desk.hero.second.label}</span>
              </a>
            )}
          </div>
          <Promises risk={desk.terms?.risk ?? ui.risk} />
        </div>
        <div className="s-pk-hero__stage s-bp-cross k-hero__stage d-hero__stage ob-anim-hero-object">
          <KitScene scene={desk.scene} ui={kitUi} kit={desk.name} />
        </div>
      </div>
    </section>
  )
}

function Promises({ risk, className = '' }: { risk: string[]; className?: string }) {
  return (
    <ul className={'d-promise ' + className}>
      {risk.map((r) => (
        <li key={r}>
          <Tick />
          {r}
        </li>
      ))}
    </ul>
  )
}

/* ---- The work that waits: their cost of doing nothing, in 3 lines. ---- */
function DeskWaits({ desk }: { desk: DeskPage }) {
  const hid = useId()
  return (
    <section className="s-section d-waits" aria-labelledby={`${hid}-h`}>
      <div className="s-wrap">
        <div className="s-bp-head">
          <h2 className="s-bp-h" id={`${hid}-h`}>
            {desk.waits.heading}
          </h2>
          <p className="s-bp-line">{desk.waits.line}</p>
        </div>
        <ol className="d-waits__list">
          {desk.waits.items.map((w, i) => (
            <li className="d-waits__item ob-lit" key={w.title}>
              <span className="d-waits__n" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="d-waits__t">{w.title}</span>
              <span className="d-waits__l">{w.line}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ---- Who's reading: one seat at a time. The email's link sets the seat (?r=decides|champions|owns); the decider's
   seat is the prerendered one. Every panel is in the HTML for search; only the chosen one shows. ---- */
function DeskSeats({ desk, seat, setSeat }: { desk: DeskPage; seat: SeatId; setSeat: (s: SeatId) => void }) {
  const hid = useId()
  const [copied, setCopied] = useState<SeatId | null>(null)
  const copy = async (s: SeatId, line: string) => {
    try {
      await navigator.clipboard.writeText(`${line} ${location.origin}${desk.meta.path}`)
      setCopied(s)
      window.setTimeout(() => setCopied((c) => (c === s ? null : c)), 2400)
    } catch {
      /* a refused clipboard leaves the line on screen to copy by hand */
    }
  }
  return (
    <section className="s-section d-seats" id="seats" aria-labelledby={`${hid}-h`}>
      <div className="s-wrap">
        <div className="s-bp-head">
          <h2 className="s-bp-h" id={`${hid}-h`}>
            {desk.seats.heading}
          </h2>
          <p className="s-bp-line">{desk.seats.line}</p>
        </div>
        <div className="d-seats__grid">
          <div className="d-seats__pick" role="tablist" aria-label={ui.seats.label}>
            {desk.seats.items.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                id={`${hid}-t-${s.id}`}
                className="d-seats__tab"
                aria-selected={s.id === seat}
                aria-controls={`${hid}-p-${s.id}`}
                tabIndex={s.id === seat ? 0 : -1}
                onClick={() => setSeat(s.id)}
                onKeyDown={(e) => {
                  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp' && e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
                  e.preventDefault()
                  const ids = desk.seats.items.map((x) => x.id)
                  const at = ids.indexOf(seat)
                  const next = ids[(at + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : ids.length - 1)) % ids.length]
                  setSeat(next)
                  document.getElementById(`${hid}-t-${next}`)?.focus()
                }}
              >
                <b>{s.tab}</b>
                <small>{s.role}</small>
              </button>
            ))}
          </div>
          {desk.seats.items.map((s) => (
            <div className="d-seats__panel ob-lit" role="tabpanel" id={`${hid}-p-${s.id}`} aria-labelledby={`${hid}-t-${s.id}`} key={s.id} hidden={s.id !== seat}>
              <p className="d-seats__outcome">{s.outcome}</p>
              <div className="d-seats__cols">
                <div>
                  <p className="d-seats__label">{ui.seats.watch}</p>
                  <ul className="d-seats__watch">
                    {s.watch.map((w) => (
                      <li key={w}>{w}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="d-seats__label">{ui.seats.asked}</p>
                  <p className="d-seats__q">{s.fear.q}</p>
                  <p className="d-seats__a">{s.fear.a}</p>
                </div>
              </div>
              {s.forward && (
                <figure className="d-seats__fwd">
                  <figcaption className="d-seats__label">
                    {ui.seats.forward} {s.forward.to}
                  </figcaption>
                  <blockquote>{s.forward.line}</blockquote>
                  <button type="button" className="d-seats__copy" onClick={() => copy(s.id, s.forward!.line)}>
                    {copied === s.id ? ui.seats.copied : ui.seats.copy}
                  </button>
                </figure>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---- The two weeks: day 0, 1, 7 and 14 in a window of their own screen. Once in view it plays the days in turn,
   then a pointer presses Keep it; the reader takes over with a tap and autoplay stops for good. The prerender and
   reduced motion show day 14, the finding, with every control working. ---- */
const DAY_MS = 2600
function DeskWeeks({ desk }: { desk: DeskPage }) {
  const hid = useId()
  const motion = useMotion()
  const days = desk.weeks.days
  const last = days.length - 1
  const { ref, inView } = useInView<HTMLDivElement>(0.35)
  const [at, setAt] = useState(last)
  const [driven, setDriven] = useState(false)
  const [played, setPlayed] = useState(false)
  const [press, setPress] = useState(false)
  const [choice, setChoice] = useState<'keep' | 'back' | null>(null)
  useEffect(() => {
    if (!motion || !inView || driven || played) return
    const ts: number[] = []
    setAt(0)
    for (let i = 1; i <= last; i++) ts.push(window.setTimeout(() => setAt(i), i * DAY_MS))
    ts.push(window.setTimeout(() => setPress(true), last * DAY_MS + 1100))
    ts.push(
      window.setTimeout(() => {
        setPress(false)
        setPlayed(true)
      }, last * DAY_MS + 2300),
    )
    return () => ts.forEach((t) => window.clearTimeout(t))
  }, [motion, inView, driven, played, last])
  const pick = (i: number) => {
    setDriven(true)
    setPress(false)
    setAt(i)
  }
  return (
    <section className="s-section d-weeks" data-tone="alt" id="two-weeks" aria-labelledby={`${hid}-h`}>
      <div className="s-wrap">
        <div className="s-bp-head">
          <h2 className="s-bp-h" id={`${hid}-h`}>
            {desk.weeks.heading}
          </h2>
          <p className="s-bp-line">{desk.weeks.line}</p>
        </div>
        <figure className={'d-win' + (motion && !driven && !played && inView ? ' is-playing' : '')} ref={ref}>
          <div className="d-win__bar" aria-hidden="true">
            <span className="k-win__dots">
              <i />
              <i />
              <i />
            </span>
            <span className="d-win__crumb">
              <b>Obsession</b>
              <span className="d-win__more">
                <span>/</span>
                {desk.name}
                <span>/</span>
                {desk.terms?.weeks.label ?? ui.weeks.label}
              </span>
            </span>
            <span className="d-win__tag">{ui.weeks.example}</span>
          </div>
          <div className="d-win__days" role="tablist" aria-label={desk.terms?.weeks.label ?? ui.weeks.label}>
            {days.map((d, i) => (
              <button
                key={d.day}
                type="button"
                role="tab"
                id={`${hid}-d${i}`}
                aria-selected={i === at}
                aria-controls={`${hid}-dp${i}`}
                className={'d-win__day' + (i < at ? ' is-past' : '')}
                onClick={() => pick(i)}
              >
                <span className="d-win__dot" aria-hidden="true" />
                <b>{d.day}</b>
                <small>{d.title}</small>
                {i === at && motion && !driven && !played && inView && i < last && <i className="d-win__prog" key={`p-${i}`} style={{ ['--ms' as string]: `${DAY_MS}ms` }} aria-hidden="true" />}
              </button>
            ))}
          </div>
          {days.map((d, i) => (
            <div className="d-win__panel" role="tabpanel" id={`${hid}-dp${i}`} aria-labelledby={`${hid}-d${i}`} key={d.day} hidden={i !== at}>
              <p className="d-win__line">{d.line}</p>
              <dl className="d-win__rows">
                {d.rows.map((r) => (
                  <div className={'d-win__row' + (r.tone ? ` d-win__row--${r.tone}` : '')} key={r.k}>
                    <dt>{r.k}</dt>
                    <dd>{r.v}</dd>
                  </div>
                ))}
              </dl>
              {i === last && (
                <div className="d-win__decide">
                  <button type="button" className={'ob-btn d-win__keep' + (press ? ' is-press' : '')} onClick={() => setChoice('keep')} aria-pressed={choice === 'keep'}>
                    <span className="ob-btn-label">{desk.weeks.keep}</span>
                    {press && <i className="k-ring" aria-hidden="true" />}
                  </button>
                  <button type="button" className="ob-btn ob-btn--secondary" onClick={() => setChoice('back')} aria-pressed={choice === 'back'}>
                    <span className="ob-btn-label">{desk.weeks.back}</span>
                  </button>
                  {press && <span className="d-win__pointer" aria-hidden="true" />}
                </div>
              )}
              {i === last && (
                <p className="d-win__after" aria-live="polite">
                  {choice === 'keep' ? desk.weeks.kept : choice === 'back' ? (desk.terms?.weeks.back ?? ui.weeks.back) : ''}
                </p>
              )}
            </div>
          ))}
          <figcaption className="d-win__cap">{desk.terms?.weeks.caption ?? ui.weeks.caption}</figcaption>
        </figure>
      </div>
    </section>
  )
}

/* ---- A peer's published number (theirs, never ours) and what holds for weeks. ---- */
function DeskProof({ desk }: { desk: DeskPage }) {
  const hid = useId()
  const p = desk.proof
  return (
    <section className="s-section d-proof" aria-labelledby={`${hid}-h`}>
      <div className="s-wrap">
        <div className="d-proof__grid">
          <div className="d-proof__stat ob-lit">
            <h2 className="d-proof__h" id={`${hid}-h`}>
              {p.heading}
            </h2>
            <p className="d-proof__fig" aria-label={`${p.stat.label}: from ${p.stat.from} to ${p.stat.to}`}>
              <span className="d-proof__from">{p.stat.from}</span>
              <span className="d-proof__arrow" aria-hidden="true">
                <Arrow />
              </span>
              <span className="d-proof__to">{p.stat.to}</span>
            </p>
            <p className="d-proof__label">{p.stat.label}</p>
            <p className="d-proof__who">{p.who}</p>
            {p.source && (
              <a className="d-proof__src" href={p.source.url} rel="nofollow noopener" target="_blank">
                {p.source.label}
                <Arrow />
              </a>
            )}
          </div>
          <ul className="d-proof__holds">
            {p.holds.map((h, i) => (
              <li key={h.title}>
                <span className="d-proof__ic" aria-hidden="true">
                  <PersonaGlyph name={(['sleep', 'retry', 'record'] as const)[i] ?? 'check'} />
                </span>
                <span>
                  <b>{h.title}</b>
                  {h.line}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

/* ---- The payback on their own number. Wide ranges move on a log scale, so a team of 500 and one of 50,000 can both
   set theirs. Five times the price is marked on the track. ---- */
const isLog = (i: DeskInput) => i.max / Math.max(i.min, 1) >= 100
const STEPS = 1000
const toSlider = (i: DeskInput, v: number) => (isLog(i) ? Math.round((Math.log(v / i.min) / Math.log(i.max / i.min)) * STEPS) : v)
const fromSlider = (i: DeskInput, s: number) => {
  if (!isLog(i)) return s
  const raw = i.min * Math.pow(i.max / i.min, s / STEPS)
  const snapped = Math.round(raw / i.step) * i.step
  return Math.min(i.max, Math.max(i.min, Number(snapped.toFixed(2))))
}
const num = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: n < 10 ? 1 : 0 })
const roundMoney = (n: number) => (n >= 10000 ? Math.round(n / 1000) * 1000 : Math.round(n))

function worth(p: DeskPayback, a: number, b: number): { value: number; hours?: number } {
  const rate = p.rate?.dollars ?? 0
  switch (p.model) {
    case 'hours-per-unit': {
      const hours = (a * 12 * (p.share ?? 1) * Math.max(0, b - (p.after ?? 0))) / 60
      return { value: hours * rate, hours }
    }
    case 'hours-per-person': {
      const hours = a * b * 52
      return { value: hours * rate, hours }
    }
    case 'accounts': {
      const hours = a * 12 * b
      return { value: hours * rate, hours }
    }
    case 'chases': {
      const hours = (a * b * (p.minutes ?? 20) * 12) / 60
      return { value: hours * rate, hours }
    }
    case 'billings':
      return { value: a * b * 12 }
    case 'deals':
      return { value: a * b }
    case 'seats': {
      const hours = a * b * 12
      return { value: hours * rate, hours }
    }
  }
}

function Payback({ p, yearlyAt }: { p: DeskPayback; yearlyAt?: (a: number) => number }) {
  const hid = useId()
  const [va, setA] = useState(p.inputs[0].value)
  const [vb, setB] = useState(p.inputs[1].value)
  const { value, hours } = worth(p, va, vb)
  const times = value / (yearlyAt ? yearlyAt(va) : deskPrice.yearly)
  const fill = Math.min(1, times / 10)
  const field = (inp: DeskInput, v: number, set: (n: number) => void) => (
    <label className="d-pay__field" key={inp.id}>
      <span className="d-pay__lab">
        {inp.label}
        <output htmlFor={`${hid}-${inp.id}`}>
          {inp.prefix ?? ''}
          {num(v)}
          {inp.suffix ?? ''}
        </output>
      </span>
      <input
        id={`${hid}-${inp.id}`}
        type="range"
        min={isLog(inp) ? 0 : inp.min}
        max={isLog(inp) ? STEPS : inp.max}
        step={isLog(inp) ? 1 : inp.step}
        value={toSlider(inp, v)}
        onChange={(e) => set(fromSlider(inp, Number(e.target.value)))}
        aria-valuetext={`${inp.prefix ?? ''}${num(v)}${inp.suffix ?? ''}`}
      />
    </label>
  )
  const perUnit = p.model === 'hours-per-unit' && p.rate ? { agent: deskPrice.yearly / (va * 12), hand: (vb / 60) * p.rate.dollars } : null
  return (
    <div className="d-pay ob-lit" aria-labelledby={`${hid}-h`}>
      <h3 className="d-pay__h" id={`${hid}-h`}>
        {p.heading}
      </h3>
      <p className="d-pay__line">{p.line}</p>
      {field(p.inputs[0], va, setA)}
      {field(p.inputs[1], vb, setB)}
      <div className="d-pay__out" aria-live="polite">
        <p className="d-pay__big">
          <b>${num(roundMoney(value))}</b>{' '}
          <span>
            {hours !== undefined ? `${num(Math.round(hours))} ${p.unit}` : p.unit}
          </span>
        </p>
        <p className={'d-pay__times' + (times >= 5 ? ' is-five' : '')}>
          {times >= 0.1 ? `${num(Math.round(times * 10) / 10)}× ${ui.price.times}` : ''}
        </p>
      </div>
      <div className="d-pay__track" aria-hidden="true">
        <i style={{ ['--fill' as string]: fill.toFixed(3) }} />
        <span className="d-pay__tick" style={{ ['--at' as string]: '0.1' }}>
          1×
        </span>
        <span className="d-pay__tick d-pay__tick--five" style={{ ['--at' as string]: '0.5' }}>
          5×
        </span>
      </div>
      {perUnit && (
        <p className="d-pay__unit">
          <span>
            <b>${perUnit.agent.toFixed(2)}</b> a ticket {ui.price.withAgent}
          </span>
          <span>
            <b>${perUnit.hand.toFixed(2)}</b> a ticket {ui.price.today}
          </span>
        </p>
      )}
      <p className="d-pay__note">{p.note}</p>
    </div>
  )
}

/* ---- The offer: what the two weeks hold, the price beside the person it replaces (the month leads, billed yearly),
   the payback, and three guarantees. ---- */
function DeskOffer({ desk }: { desk: DeskPage }) {
  const hid = useId()
  const offer = useMemo(() => desk.terms?.offer ?? offerOf(desk), [desk])
  const head = desk.terms?.offer ?? ui.offer
  const money = desk.terms?.money
  const beside = Math.round(desk.price.beside.dollars / 12)
  return (
    <section className="s-section d-offer" id="offer" aria-labelledby={`${hid}-h`}>
      <div className="s-wrap">
        <div className="s-bp-head">
          <h2 className="s-bp-h" id={`${hid}-h`}>
            {head.heading}
          </h2>
          <p className="s-bp-line">{head.line}</p>
        </div>
        <ol className="d-offer__stack">
          {offer.stack.map((s, i) => (
            <li key={s.title} style={{ ['--i' as string]: i }}>
              <span className="d-offer__tick" aria-hidden="true">
                <Tick />
              </span>
              <b>{s.title}</b>
              <span>{s.line}</span>
            </li>
          ))}
        </ol>
        <div className="d-offer__money">
          <div className="d-price ob-lit">
            <p className="d-price__then">{head.then}</p>
            <p className="d-price__fig">
              <b>{money?.monthly ?? ui.price.monthly}</b> <span>{ui.price.month}</span>
            </p>
            <p className="d-price__per">
              {ui.price.per} {desk.price.per}
            </p>
            <p className="d-price__year">{money?.yearly ?? ui.price.yearly}</p>
            <div className="d-price__beside">
              <span className="d-price__vs">{ui.price.beside}</span>
              <p>
                <b>
                  {deskPrice.usd(beside)} {ui.price.a}
                </b>
                , {desk.price.beside.label}
              </p>
              <small>{desk.price.beside.source}</small>
            </div>
            <p className="d-price__lock">{offer.lock}</p>
            <p className="d-price__grows">{desk.price.grows}</p>
          </div>
          <Payback p={desk.price.payback} yearlyAt={money?.yearlyAt} />
        </div>
        <ul className="d-offer__guard">
          {offer.guarantees.map((g, i) => (
            <li className="ob-lit" key={g.title}>
              <span className="d-offer__shield" aria-hidden="true">
                <PersonaGlyph name={(['check', 'clock', 'stop'] as const)[i] ?? 'check'} />
              </span>
              <b>{g.title}</b>
              <span>{g.line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ---- One desk first, then the form. The form sends to the sign-up sheet (waitlist/Code.js) with the unit they
   named (First job), their seat (Role), the campaign tag (Source) and this page, as one finished row. ---- */
type Problem = { field: 'unit' | 'email' | 'form'; text: string } | null
function DeskForm({ desk, seat }: { desk: DeskPage; seat: SeatId }) {
  const question = desk.seats.items.find((s) => s.id === seat)?.ask ?? desk.unit.question
  const tag = desk.tag ?? `20k-${desk.play.toLowerCase()}`
  const words = desk.terms?.form
  const hid = useId()
  const [unit, setUnit] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [trap, setTrap] = useState('')
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [problem, setProblem] = useState<Problem>(null)
  const unitRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (sending) return
    if (!unit.trim()) {
      setProblem({ field: 'unit', text: ui.form.errorUnit })
      unitRef.current?.focus()
      return
    }
    if (!isEmail(email)) {
      setProblem({ field: 'email', text: ui.form.errorEmail })
      emailRef.current?.focus()
      return
    }
    if (!isWorkEmail(email)) {
      setProblem({ field: 'email', text: ui.form.errorWork })
      emailRef.current?.focus()
      return
    }
    setProblem(null)
    setSending(true)
    const res = await submitSignup({
      email: email.trim(),
      source: tag,
      page: desk.meta.path,
      name: name.trim(),
      company: email.split('@')[1] ?? '',
      first_job: `${question} ${unit.trim()}`.slice(0, 400),
      role: seat,
      interest: words?.interest ?? 'two-week desk',
      arrived_from: arrivedFrom(),
      website: trap,
      sid: newId(),
      step: '9',
    })
    setSending(false)
    if (res.ok) {
      setDone(true)
      if (!res.preview) track('generate_lead', { form: tag, role: seat })
    } else if (res.error === 'work_email') setProblem({ field: 'email', text: ui.form.errorWork })
    else if (res.error === 'bad_email') setProblem({ field: 'email', text: ui.form.errorEmail })
    else setProblem({ field: 'form', text: ui.form.errorSend })
  }
  const first = name.trim().split(/\s+/)[0] ?? ''
  return (
    <div className="d-form ob-lit">
      <h3 className="d-form__h">{words?.heading ?? ui.form.heading}</h3>
      <p className="d-form__start">{desk.start}</p>
      {done ? (
        <p className="d-form__thanks" role="status">
          {words ? words.thanks(first) : ui.form.thanks(first, desk.unit.one)}
        </p>
      ) : (
        <form className="d-form__form" method="post" action={WAITLIST_URL} onSubmit={submit} noValidate>
          <div className={'ob-field' + (problem?.field === 'unit' ? ' is-error' : '')}>
            <label className="ob-label" htmlFor={`${hid}-unit`}>
              {question}
            </label>
            <input
              ref={unitRef}
              id={`${hid}-unit`}
              name="first_job"
              className="ob-input"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              placeholder={desk.unit.placeholder}
              autoComplete="off"
              aria-invalid={problem?.field === 'unit' || undefined}
              aria-describedby={problem?.field === 'unit' ? `${hid}-err` : undefined}
            />
          </div>
          <div className="d-form__two">
            <div className="ob-field">
              <label className="ob-label" htmlFor={`${hid}-name`}>
                {ui.form.name}
              </label>
              <input id={`${hid}-name`} name="name" className="ob-input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
            </div>
            <div className={'ob-field' + (problem?.field === 'email' ? ' is-error' : '')}>
              <label className="ob-label" htmlFor={`${hid}-email`}>
                {ui.form.email}
              </label>
              <input
                ref={emailRef}
                id={`${hid}-email`}
                name="email"
                type="email"
                className="ob-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                inputMode="email"
                aria-invalid={problem?.field === 'email' || undefined}
                aria-describedby={problem?.field === 'email' ? `${hid}-err` : undefined}
              />
            </div>
          </div>
          <input className="d-form__trap" name="website" tabIndex={-1} autoComplete="off" value={trap} onChange={(e) => setTrap(e.target.value)} aria-hidden="true" />
          <input type="hidden" name="source" value={tag} />
          <input type="hidden" name="page" value={desk.meta.path} />
          <button type="submit" className="ob-btn ob-btn--lg d-form__btn" disabled={sending}>
            <span className="ob-btn-label">{sending ? ui.form.sending : (words?.button ?? ui.form.button)}</span>
          </button>
          <p className="d-form__err" id={`${hid}-err`} role="alert">
            {problem?.text ?? ''}
          </p>
          <p className="d-form__note">{words?.note ?? ui.form.note}</p>
        </form>
      )}
      <Promises risk={desk.terms?.risk ?? ui.risk} className="d-promise--form" />
    </div>
  )
}

function DeskClose({ desk, seat }: { desk: DeskPage; seat: SeatId }) {
  const hid = useId()
  return (
    <section className="s-section d-close" id="start" aria-labelledby={`${hid}-h`}>
      <div className="s-wrap d-close__grid">
        <div className="d-close__words">
          <h2 className="d-close__h" id={`${hid}-h`}>
            {desk.close.heading}
          </h2>
          <p className="d-close__line">{desk.close.line}</p>
          <ol className="d-close__scale" aria-label={desk.close.heading}>
            {desk.close.scale.map((s, i) => (
              <li key={s} style={{ ['--i' as string]: i }}>
                <i aria-hidden="true" />
                {s}
              </li>
            ))}
          </ol>
          <p className="d-close__kit">{ui.toolkit}</p>
          <p className="d-close__more">
            <Link to={desk.more.to}>
              {desk.more.label}
              <Arrow />
            </Link>
          </p>
        </div>
        <DeskForm desk={desk} seat={seat} />
      </div>
    </section>
  )
}

/* ---- The other desks, quietly, after the form. ---- */
function DeskOthers({ desk }: { desk: DeskPage }) {
  return (
    <nav className="s-section d-others" aria-label={ui.others}>
      <div className="s-wrap">
        <p className="d-others__label">{ui.others}</p>
        <ul>
          {desks
            .filter((d) => d.id !== desk.id)
            .map((d) => (
              <li key={d.id}>
                <Link to={d.meta.path}>{d.name}</Link>
              </li>
            ))}
        </ul>
        <span className="d-others__break" aria-hidden="true" />
        <p className="d-others__label d-others__label--runs">{ui.runs}</p>
        <ul className="d-others__runs">
          {desk.runs.map((r) => (
            <li key={r.to}>
              <Link to={r.to}>{r.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

const SEATS: SeatId[] = ['decides', 'champions', 'owns']
export function Desk({ desk }: { desk: DeskPage }) {
  const ids = desk.seats.items.map((s) => s.id)
  const [seat, setSeat] = useState<SeatId>(ids[0])
  const [linked, setLinked] = useState(false)
  const navigate = useNavigate()
  /* The seat the email's link names (?r=), once the page is in the browser: the hero then opens on that seat's outcome
     (the reader has just read email 2's point), and the seats and the form follow it. A seat this page doesn't have
     opens the decider's. A variant the link names (?k=inhouse on /for/recruiting) forwards to its own page, keeping the
     rest of the link. */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const to = desk.variants?.[q.get('k') ?? '']
    if (to) {
      q.delete('k')
      navigate(`${to}${q.size ? `?${q}` : ''}`, { replace: true })
      return
    }
    const r = q.get('r') as SeatId | null
    if (r && SEATS.includes(r) && ids.includes(r)) {
      setSeat(r)
      setLinked(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [desk.id])
  const sub = linked ? (desk.seats.items.find((s) => s.id === seat)?.outcome ?? desk.hero.sub) : desk.hero.sub
  return (
    <>
      <DeskHero desk={desk} sub={sub} />
      <DeskWaits desk={desk} />
      <DeskSeats desk={desk} seat={seat} setSeat={setSeat} />
      <DeskWeeks desk={desk} />
      <DeskProof desk={desk} />
      <DeskOffer desk={desk} />
      <Faq faq={desk.faq} id="questions" className="s-faq--ruled" />
      <DeskClose desk={desk} seat={seat} />
      <DeskOthers desk={desk} />
    </>
  )
}
