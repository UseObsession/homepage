import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { signature as s, type SignatureBeat } from '../../content/superAgents/signature'
import { useInView } from '../../hooks/useReveal'
import { Mark } from '../Logo'
import { AppIcon } from '../stage/AppIcon'
import '../stage/StageScene.css'
import './Signature.css'

/* The thesis's signature (30 Nov 2026, Seun: "make a better signature for the thesis, show how everything comes together
   for a super agent ... real logos, realistic mockups, it feels real, not abstract ... better than that in our own theme").

   One super agent, Juno, and one job on a desktop the reader knows. Its persona card sits in the middle, and five real
   windows sit around it, each joined to the card by a hairline: Gmail (it asks from its own inbox), its phone's lock
   screen (the sign-in code arrives on its own number), the supplier portal in its own browser (the same code, used four
   seconds later), its sandbox (it checks the invoice) and the team's Slack (the result lands). The event log underneath
   fills one row per step. The clock in the menu bar jumps from Monday to Tuesday while it sleeps for free.

   The camera bar (premium-illustration): seven steps, each a spotlight on the window it is about, a gentle lean-in
   (1.03), the rest stepping back, and a subtitle that states the step's point. The code travels as a chip from the phone
   to the portal: the one moment only a single identity across every piece can draw. It plays while it is on screen and
   loops; a step the reader picks holds, then the story carries on; pause stops it for good. On a phone the windows take
   turns in one frame under the card. The prerender, reduced motion and no-script readers get the finished picture: every
   window filled, every row in the log, the last subtitle. Words: content/superAgents/signature.ts. */

const REDUCE = '(prefers-reduced-motion: reduce)'
/* Where the desk stacks: the figure's own width, so it fits a page or an article column (Signature.css). */
const NARROW = 900
const LAST = s.steps.length - 1
/* Each step's sub-moments (ms from its start), and how long it holds before the next. */
const SUBS: Record<SignatureBeat, number[]> = {
  job: [300],
  ask: [500, 1600],
  reply: [300, 1000],
  signin: [200, 1000, 1900, 2600],
  check: [300, 900, 1500],
  deliver: [400, 1300],
  whole: [300],
}
const LEN: Record<SignatureBeat, number> = { job: 2400, ask: 3400, reply: 3200, signin: 4600, check: 2900, deliver: 3600, whole: 6400 }
const HOLD = 7000
/* The log's rows at the start of each step. */
const BASE = [0, 1, 2, 3, 5, 6, 8]
type Win = 'card' | 'mail' | 'chat' | 'phone' | 'web' | 'box'

function useMedia(q: string) {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const m = window.matchMedia(q)
    const on = () => setOk(m.matches)
    on()
    m.addEventListener('change', on)
    return () => m.removeEventListener('change', on)
  }, [q])
  return ok
}

/* A soft light follows the pointer across a window. */
const glow = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

const Dots = () => (
  <span className="rs-dots" aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
)

export function Signature() {
  const reduce = useMedia(REDUCE)
  const [motion, setMotion] = useState(false)
  useEffect(() => setMotion(!window.matchMedia(REDUCE).matches), [reduce])
  const { ref, inView } = useInView<HTMLElement>(0.25)
  const [narrow, setNarrow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('ResizeObserver' in window)) return
    const ro = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < NARROW))
    ro.observe(el)
    return () => ro.disconnect()
  }, [ref])
  const [seen, setSeen] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const [beat, setBeat] = useState(LAST)
  const [sub, setSub] = useState(9)
  const [paused, setPaused] = useState(false)
  const [pick, setPick] = useState(0)
  const picked = useRef(false)

  useEffect(() => {
    if (inView) setSeen(true)
  }, [inView])
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])
  /* Armed but not yet reached: the first step, so the story plays from its start. */
  useEffect(() => {
    if (motion && !seen) {
      setBeat(0)
      setSub(0)
    }
  }, [motion, seen])

  const id = s.steps[beat].id
  useEffect(() => {
    if (!motion || !seen) return
    if (!onScreen || paused) return void setSub(9)
    setSub(0)
    const ts: number[] = []
    SUBS[id].forEach((ms, i) => ts.push(window.setTimeout(() => setSub(i + 1), ms)))
    ts.push(
      window.setTimeout(() => {
        picked.current = false
        setBeat((b) => (b >= LAST ? 0 : b + 1))
      }, picked.current ? HOLD : LEN[id]),
    )
    return () => ts.forEach(clearTimeout)
  }, [motion, seen, onScreen, paused, beat, id, pick])

  const choose = (k: number) => {
    picked.current = true
    setBeat(k)
    setPick((n) => n + 1)
  }

  /* Shown once step k reaches its sub-moment n (and for every later step). */
  const on = (k: number, n = 0) => beat > k || (beat === k && sub >= n)
  const live = motion && seen && beat < LAST
  const frame = motion && narrow

  const rows = (() => {
    const inc: Record<SignatureBeat, number> = {
      job: sub >= 1 ? 1 : 0,
      ask: sub >= 1 ? 1 : 0,
      reply: sub >= 2 ? 1 : 0,
      signin: (sub >= 1 ? 1 : 0) + (sub >= 4 ? 1 : 0),
      check: sub >= 3 ? 1 : 0,
      deliver: (sub >= 1 ? 1 : 0) + (sub >= 2 ? 1 : 0),
      whole: 0,
    }
    return BASE[beat] + inc[id]
  })()
  const status =
    id === 'job'
      ? sub >= 1
        ? s.persona.working
        : s.persona.asleep
      : id === 'ask'
        ? sub >= 2
          ? s.persona.waiting
          : s.persona.working
        : id === 'reply'
          ? sub >= 2
            ? s.persona.working
            : s.persona.waiting
          : id === 'deliver'
            ? sub >= 2
              ? s.persona.done
              : s.persona.working
            : id === 'whole'
              ? s.persona.done
              : s.persona.working
  const statusTone = status === s.persona.working ? 'ok' : status === s.persona.done ? 'done' : 'idle'
  const clock = beat === 0 ? 'Mon 09:00' : beat === 1 ? 'Mon 09:03' : beat === 2 ? (sub >= 1 ? 'Tue 14:40' : 'Mon 09:03') : beat === 3 ? 'Tue 14:41' : 'Tue 14:42'
  const focus: Win[] =
    id === 'job' ? ['card'] : id === 'ask' || id === 'reply' ? ['mail'] : id === 'signin' ? (sub >= 3 ? ['web'] : ['phone']) : id === 'check' ? ['box'] : id === 'deliver' ? ['chat'] : []
  /* On a phone, the one window the frame shows. */
  const shown: Win = focus.find((w) => w !== 'card') ?? (id === 'job' ? 'mail' : 'chat')
  const win = (w: Win) => {
    const f = focus.includes(w)
    const cls = (live && f ? ' is-focus' : '') + (live && !f && w !== 'card' ? ' is-dim' : '') + (frame && w === shown ? ' is-shown' : '')
    return cls
  }
  const thread = (w: Win, k: number) => (focus.includes(w) && live ? 'is-lit' : on(k, 1) ? 'is-on' : '')
  const codeIn = on(3, 3)
  const fly = id === 'signin' && sub === 2 ? 'to' : id === 'signin' && sub === 1 ? 'from' : 'off'

  return (
    <figure
      ref={ref}
      className={'sg' + (motion ? ' is-live' : '') + (frame ? ' is-frame' : '') + (live ? ' is-playing' : '')}
      data-step={id}
      aria-label={s.label}
    >
      <div className="rs-screen sg-screen">
        <div className="rs-bar sg-bar" aria-hidden="true">
          <span className="rs-bar__mark">
            <Mark size={14} />
          </span>
          <b>{s.bar.app}</b>
          <span>{s.bar.who}</span>
          <span className="rs-bar__clock sg-clock">{clock}</span>
        </div>

        <div className="sg-desk">
          <svg className="sg-threads" viewBox="0 0 1000 560" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <path className={thread('mail', 1)} d="M336 128 C354 128 352 112 370 112" />
            <path className={thread('chat', 5)} d="M336 420 C356 420 350 300 370 300" />
            <path className={thread('phone', 3)} d="M664 128 C646 128 648 112 630 112" />
            <path className={thread('web', 3)} d="M664 420 C644 420 650 300 630 300" />
            <path className={thread('box', 4)} d="M500 383 L500 406" />
          </svg>

          {/* The persona: what joins every piece. */}
          <section className={'sg-card' + win('card')} data-reader="founders" onPointerMove={glow} aria-label={`${s.persona.name}, ${s.persona.role}`}>
            <i className="sg-spot" aria-hidden="true" />
            <header className="sg-card__head">
              <span className="sg-ring" aria-hidden="true">
                <Mark size={20} />
              </span>
              <span>
                <b className="sg-card__name">{s.persona.name}</b>
                <span className="sg-card__role">{s.persona.role}</span>
              </span>
            </header>
            <span className={`sg-status sg-status--${statusTone}`}>{status}</span>
            <dl className="sg-fields">
              {s.persona.fields.map((f) => (
                <div key={f.k}>
                  <dt>{f.k}</dt>
                  <dd>{f.v}</dd>
                </div>
              ))}
              <div className={'sg-exp' + (on(5, 2) ? ' is-new' : '')}>
                <dt>{s.persona.experience.k}</dt>
                <dd>{on(5, 2) ? s.persona.experience.after : s.persona.experience.before}</dd>
              </div>
            </dl>
            <ul className="sg-bps" aria-label="Its blueprints">
              {s.persona.blueprints.map((b, k) => (
                <li key={b.slug} data-reader={b.reader} className={k === 0 ? (on(0, 1) ? 'is-run' : '') : on(5, 2) ? 'is-run' : ''}>
                  <i aria-hidden="true" />
                  {b.name}
                </li>
              ))}
            </ul>
            <p className={'sg-emp' + (on(5, 2) ? ' is-in' : '')}>{s.persona.employee}</p>
          </section>

          {/* Gmail: it asks from its own inbox, and the reply comes back to it. */}
          <section className={'rs-win sg-win sg-mail' + win('mail')} onPointerMove={glow} aria-label="Gmail">
            <header className="rs-win__bar">
              <Dots />
              <AppIcon app={s.mail.app} />
              <span className="rs-win__title">{s.mail.title}</span>
            </header>
            <div className="sg-mail__body">
              <p className="sg-mail__subject">{s.mail.sent.subject}</p>
              <article className={'sg-msg' + (on(1, 1) ? ' is-in' : '')}>
                <span className="rs-av rs-av--agent">J</span>
                <div>
                  <p className="sg-msg__from">
                    <b>{s.mail.sent.from}</b>
                    <time>{s.mail.sent.when}</time>
                  </p>
                  <p className="sg-msg__to">to {s.mail.sent.to}</p>
                  <p className="sg-msg__text">{s.mail.sent.body}</p>
                </div>
              </article>
              <article className={'sg-msg sg-msg--in' + (on(2, 2) ? ' is-in' : '')}>
                <span className="rs-av">N</span>
                <div>
                  <p className="sg-msg__from">
                    <b>{s.mail.reply.from}</b>
                    <time>{s.mail.reply.when}</time>
                  </p>
                  <p className="sg-msg__text">{s.mail.reply.body}</p>
                </div>
              </article>
            </div>
          </section>

          {/* Its phone: the code arrives on its own number. */}
          <section className={'sg-win sg-phone' + win('phone')} onPointerMove={glow} aria-label="Its phone">
            <div className="sg-phone__glass">
              <span className="sg-phone__island" aria-hidden="true" />
              <p className="sg-phone__day">{clock.startsWith('Mon') ? 'Monday' : 'Tuesday'}</p>
              <p className="sg-phone__time">{beat >= 3 ? s.phone.time : clock.slice(4)}</p>
              <div className={'sg-note-card' + (on(3, 1) ? ' is-in' : '')}>
                <p className="sg-note-card__app">
                  <AppIcon app="messages" size={16} />
                  {s.phone.app}
                  <span>now</span>
                </p>
                <p className="sg-note-card__from">{s.phone.from}</p>
                <p className="sg-note-card__text">
                  Your sign-in code is <b className="sg-code">{s.phone.code}</b>
                </p>
                <p className="sg-note-card__to">{s.phone.to}</p>
              </div>
            </div>
          </section>

          {/* Its browser: the same code, used four seconds later, then the invoice. */}
          <section className={'rs-win sg-win sg-web' + win('web')} onPointerMove={glow} aria-label="Its browser">
            <header className="rs-win__bar">
              <Dots />
              <AppIcon app={s.browser.app} />
              <span className="rs-url">
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <rect x="4" y="7" width="8" height="6" rx="1.2" />
                  <path d="M5.8 7V5.4a2.2 2.2 0 0 1 4.4 0V7" />
                </svg>
                {s.browser.url}
              </span>
            </header>
            <div className="sg-web__body">
              <p className="sg-web__brand">Northwind Supply · Supplier portal</p>
              {!on(3, 4) ? (
                <div className="sg-signin">
                  <p>{s.browser.signin}</p>
                  <span className="sg-boxes" aria-hidden="true">
                    {s.phone.code.replace(' ', '').split('').map((d, k) => (
                      <i key={k} className={codeIn ? 'is-in' : ''} style={{ transitionDelay: `${k * 45}ms` }}>
                        {codeIn ? d : ''}
                      </i>
                    ))}
                  </span>
                </div>
              ) : (
                <div className="sg-docs">
                  <span className="sg-as">{s.browser.as}</span>
                  <div className="sg-doc">
                    <span>{s.browser.doc.name}</span>
                    <b>{s.browser.doc.amount}</b>
                    <span className="rs-done">
                      <svg className="rs-tick" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                        <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
                      </svg>
                      {s.browser.doc.action}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* The code, travelling from its number to its browser. */}
          <span className="sg-fly" data-fly={fly} aria-hidden="true">
            {s.phone.code}
          </span>

          {/* Its sandbox: it checks the invoice. */}
          <section className={'rs-win sg-win sg-box' + win('box')} onPointerMove={glow} aria-label="Its sandbox">
            <header className="rs-win__bar">
              <Dots />
              <AppIcon app={s.sandbox.app} />
              <span className="rs-win__title">{s.sandbox.title}</span>
            </header>
            <pre className="sg-term">
              {s.sandbox.lines.map((l, k) => (
                <span key={k} className={`sg-term__${l.tone}` + (on(4, k + 1) ? ' is-in' : '')}>
                  {l.text}
                </span>
              ))}
            </pre>
          </section>

          {/* Slack: the result lands where the team works. */}
          <section className={'rs-win sg-win sg-chat' + win('chat')} onPointerMove={glow} aria-label="Slack">
            <header className="rs-win__bar">
              <Dots />
              <AppIcon app={s.chat.app} />
              <span className="rs-win__title">{s.chat.channel}</span>
            </header>
            <div className="sg-chat__body">
              <article className="sg-post">
                <span className="rs-av">D</span>
                <div>
                  <p className="sg-msg__from">
                    <b>Dana Reyes</b>
                    <time>09:12</time>
                  </p>
                  <p className="sg-msg__text">Is Northwind’s March invoice in yet?</p>
                </div>
              </article>
              <article className={'sg-post' + (on(5, 1) ? ' is-in' : '') + ' sg-post--agent'}>
                <span className="rs-av rs-av--agent">J</span>
                <div>
                  <p className="sg-msg__from">
                    <b>{s.chat.from}</b>
                    <span className="sg-tag">{s.chat.tag}</span>
                    <time>{s.chat.when}</time>
                  </p>
                  <p className="sg-msg__text">{s.chat.text}</p>
                </div>
              </article>
            </div>
          </section>
        </div>

        <p className="sg-sub" aria-live="off">
          <span className="sg-sub__n">{beat + 1}</span>
          <span className="sg-sub__t" key={`${beat}-${pick}`}>
            {s.steps[beat].note}
          </span>
          <span className="rs-tag sg-sub__tag">{s.ui.example}</span>
        </p>
      </div>

      {/* The event log: every step, dated. Every row keeps its place, so nothing shifts as it fills. */}
      <section className="rs-win sg-log" aria-label={s.log.title}>
        <header className="rs-win__bar">
          <span className="rs-app rs-app--ob" aria-hidden="true">
            <Mark size={12} />
          </span>
          <span className="rs-win__title">{s.log.title}</span>
        </header>
        <ol className="sg-log__rows">
          {s.log.rows.map((r, k) => (
            <li key={r.event + k} className={(k < rows ? 'is-in' : '') + (k === rows - 1 && live ? ' is-new' : '') + (frame && (k < rows - 3 || k >= Math.max(rows, 3)) ? ' is-out' : '')}>
              <time>{r.at}</time>
              <code>{r.event}</code>
              <span>{r.text}</span>
            </li>
          ))}
        </ol>
        <p className={'sg-fleet' + (on(6, 1) ? ' is-in' : '')}>{s.fleet}</p>
      </section>

      <div className="sg-rail" role="group" aria-label={s.ui.steps}>
        {s.steps.map((st, k) => (
          <button key={st.id} type="button" className={'sg-step' + (k === beat ? ' is-on' : '') + (k < beat ? ' is-past' : '')} aria-pressed={k === beat} onClick={() => choose(k)}>
            <span className="sg-step__n">{k + 1}</span>
            <span className="sg-step__l">{st.label}</span>
            {k === beat && live && !paused && <i className="sg-step__bar" style={{ animationDuration: `${picked.current ? HOLD : LEN[st.id]}ms` }} key={pick} />}
          </button>
        ))}
        {motion && (
          <button type="button" className="sg-play" aria-label={paused ? s.ui.play : s.ui.pause} onClick={() => setPaused((p) => !p)}>
            {paused ? (
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M5 3.5v9l7-4.5z" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                <path d="M5 3.5v9M11 3.5v9" />
              </svg>
            )}
          </button>
        )}
      </div>
      <figcaption className="sg-cap">{s.caption}</figcaption>
    </figure>
  )
}
