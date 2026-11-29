import { useEffect, useId, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { catalog } from '../../content/catalog'
import type { HomeTeam, HomeTeams as Words } from '../../content/types'
import { Mark } from '../Logo'
import { AppIcon, appByName } from '../stage/AppIcon'
import { PersonaGlyph } from './icons'
import '../stage/StageScene.css'
import './HomeTeams.css'

/* Home's section for teams that don't write code (#teams). Rebuilt 29 Nov 2026 (Seun: "the best powerful use case ...
   premium and amazing UX ... the type your own should be a use case that Obsession only can do ... camera motion journey
   realism ... brings to life how blueprint works"), on James's design ("Obsession vs n8n", 27 Nov 2026): a blueprint is
   a program that stays alive between events. Every email, call, new row and timer enters one queue; the main agent routes
   each to its thread; each thread is a long-lived agent for one person, under its own number or inbox, asleep until a
   reply or a timer wakes it, for days.

   The window is that, on the team's own desktop, across the full width:
   1-2. the job: the blueprint and the job in plain words (or, for the reader's own job, typed in their words and set up
        as a blueprint), and the agent it runs from, under its own identity;
   3.   the blueprint at work: the queue filling, the main agent routing, threads asleep, working or done;
   4.   one thread up close, in the channel it happens in, over days;
   5.   the week, where the team works, and the same job across the fleet.
   The camera bar (premium-illustration): the whole desk stays in view while a spotlight walks the journey, each window
   leaning in as its beat plays, a pointer that presses Run it, a light along the route, a hairline note, a hold; then the
   next team, until the reader picks one. Reduced motion, the prerender and no script show every window finished.
   29 Nov 2026 (Seun: "make it more wizard, screen by screen ... it's too long", "a long screen illustration, not polished"):
   the four windows are now four screens of one wizard at one height, a step rail across the top with Back and Next. The
   tour walks the steps as the story plays; pressing a step or Next stops it and shows that screen finished.
   Words: content/pages/home.ts (homeTeams). */

const bySlug = Object.fromEntries(catalog.recipes.map((r) => [r.slug, r]))
const REDUCE = '(prefers-reduced-motion: reduce)'
const BLANK = 110
const EVENT = 520
const MESSAGE = 900
const TYPE = 24
const HOLD = 4400
/* The dock's count climbs from here as the week lands. */
const BEFORE = 0.86
const CELLS = 96

type Phase = 'set' | 'press' | 'work' | 'thread' | 'res' | 'done'
const ORDER: Phase[] = ['set', 'press', 'work', 'thread', 'res', 'done']
/* The wizard's four screens, and the screen each beat of the story plays on. */
const STEPS = 4
const STEP_HOLD = 8000
const STEP_OF: Record<Phase, number> = { set: 0, press: 0, work: 1, thread: 2, res: 3, done: 3 }

const Chev = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)
const Tick = () => (
  <svg className="tm-tick" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
  </svg>
)
const Play = () => (
  <svg className="tm-tick" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M5 3.5v9l7-4.5z" className="tm-fill" />
  </svg>
)
const Pointer = () => (
  <span className="tm-pointer" aria-hidden="true">
    <svg viewBox="0 0 20 20">
      <path d="M4 2.5v13.2l3.4-3.1 2.4 5.2 2.2-1-2.4-5.1 4.6-.2z" />
    </svg>
  </span>
)
const Dots = () => (
  <span className="rs-dots" aria-hidden="true">
    <i />
    <i />
    <i />
  </span>
)
const Ob = () => (
  <span className="tm-ob" aria-hidden="true">
    <Mark size={11} />
  </span>
)

/* A numeral never ends a line apart from its word ("48 hours", "3 new patients"). */
const tie = (s: string) => s.replace(/(\d) /g, '$1 ')
const d = (n: number) => ({ ['--d' as string]: n }) as CSSProperties
function parts(fleet: string) {
  return fleet.split(' · ').map((p) => {
    const m = /^(\d[\d,]*)(\s.*)?$/.exec(p.trim())
    return m ? { n: Number(m[1].replace(/,/g, '')), rest: (m[2] ?? '').trim(), text: p } : { n: null, rest: p, text: p }
  })
}
const fmt = (n: number) => Math.round(n).toLocaleString('en-US')
/* "Priya Raman" as "Priya R." in a thread tile; company names and numbers stay whole. */
const short = (name: string) => (/^\p{Lu}\p{Ll}+ \p{Lu}\p{Ll}+$/u.test(name) ? `${name.split(' ')[0]} ${name.split(' ')[1].charAt(0)}.` : name)

export function HomeTeams({ words, id, tone }: { words: Words; id?: string; tone?: 'alt' }) {
  const hid = useId()
  const all: HomeTeam[] = words.own ? [...words.teams, words.own] : words.teams
  const [i, setI] = useState(0)
  const t = all[i]
  const ownWords = words.own && t === words.own ? words.own : undefined
  const own = !!ownWords
  const bp = own ? undefined : bySlug[t.slug]
  const blanks = t.sentence.filter((p) => typeof p !== 'string').length

  const ref = useRef<HTMLDivElement>(null)
  const [motion, setMotion] = useState(false)
  const [seen, setSeen] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const [picked, setPicked] = useState(false)
  const [run, setRun] = useState(0)
  const [phase, setPhase] = useState<Phase>('done')
  const [qN, setQN] = useState(t.queue.length)
  const [mN, setMN] = useState(t.thread.items.length)
  const [typed, setTyped] = useState(ownWords?.typed.length ?? 0)
  const [fill, setFill] = useState(1)
  /* The step the reader pressed; null while the tour walks the steps. */
  const [stepPick, setStepPick] = useState<number | null>(null)

  useEffect(() => setMotion(!window.matchMedia(REDUCE).matches), [])
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      ([e]) => {
        setOnScreen(e.isIntersecting)
        if (e.isIntersecting) setSeen(true)
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  /* The story's clock. Before the reader reaches it, it waits on the empty start; off screen it waits too. */
  useEffect(() => {
    if (!motion) return
    const q = t.queue.length
    const n = t.thread.items.length
    const typedLen = ownWords?.typed.length ?? 0
    /* The reader pressed a step: that screen, finished, and no tour. */
    if (stepPick !== null) {
      setPhase('done')
      setQN(q)
      setMN(n)
      setTyped(typedLen)
      setFill(1)
      return
    }
    setPhase('set')
    setQN(0)
    setMN(0)
    setTyped(ownWords ? 0 : typedLen)
    setFill(BEFORE)
    if (!seen || !onScreen) return
    const ts: number[] = []
    const ivs: number[] = []
    let raf = 0
    const at = (ms: number, f: () => void) => ts.push(window.setTimeout(f, ms))
    let tPress = (3 + blanks) * BLANK + 900
    if (ownWords) {
      ivs.push(window.setInterval(() => setTyped((c) => Math.min(typedLen, c + 2)), TYPE))
      tPress = Math.ceil(typedLen / 2) * TYPE + 500
    }
    const tWork = tPress + 1150
    const tThread = tWork + q * EVENT + 500
    const tRes = tThread + n * MESSAGE + 300
    const tDone = tRes + 1600
    at(tPress, () => setPhase('press'))
    at(tWork, () => setPhase('work'))
    for (let k = 0; k < q; k++) at(tWork + 250 + k * EVENT, () => setQN(k + 1))
    at(tThread, () => setPhase('thread'))
    for (let k = 0; k < n; k++) at(tThread + 250 + k * MESSAGE, () => setMN(k + 1))
    at(tRes, () => {
      setPhase('res')
      const t0 = performance.now()
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / 1300)
        setFill(BEFORE + (1 - BEFORE) * (1 - Math.pow(1 - k, 3)))
        if (k < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    })
    at(tDone, () => setPhase('done'))
    /* It keeps playing (Seun, 29 Nov 2026: "it still playing and moving"): after the team the reader picked has played,
       the tour moves on to the next team too. */
    at(tDone + HOLD, () => {
      setI((x) => (x + 1) % all.length)
      setRun((r) => r + 1)
    })
    return () => {
      ts.forEach((x) => window.clearTimeout(x))
      ivs.forEach((x) => window.clearInterval(x))
      cancelAnimationFrame(raf)
    }
    // The story restarts when the team, the run or the reader's place changes; the words are fixed per team.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motion, seen, onScreen, i, run, picked, stepPick])

  const pick = (n: number) => {
    setPicked(true)
    setStepPick(null)
    setI(n)
    setRun((r) => r + 1)
  }
  const go = (k: number) => {
    setPicked(true)
    setStepPick(Math.max(0, Math.min(STEPS - 1, k)))
  }
  /* A step the reader picked holds, then the story plays again from the start. */
  useEffect(() => {
    if (!motion || stepPick === null || !onScreen) return
    const id = window.setTimeout(() => {
      setStepPick(null)
      setRun((r) => r + 1)
    }, STEP_HOLD)
    return () => window.clearTimeout(id)
  }, [motion, stepPick, onScreen])

  const past = (p: Phase) => ORDER.indexOf(phase) >= ORDER.indexOf(p)
  const focus = phase === 'set' || phase === 'press' ? 'set' : phase === 'done' ? 'none' : phase
  const pressed = past('work')
  const scale = parts(t.scale)
  const lit = Math.round(CELLS * fill)
  const bubbles = t.thread.app === 'Messages'
  const failed = t.result.rows.some((r) => r.tone === 'fail')
  const touring = motion
  /* How long this team's story runs before the tour moves on: the active tab's hairline fills over it. */
  const tPressAt = ownWords ? Math.ceil(ownWords.typed.length / 2) * TYPE + 500 : (3 + blanks) * BLANK + 900
  /* Without motion every window shows finished, whichever team is picked. */
  const qShown = motion ? qN : t.queue.length
  const mShown = motion ? mN : t.thread.items.length
  const typedShown = motion ? typed : (ownWords?.typed.length ?? 0)
  const cycle = tPressAt + 1150 + t.queue.length * EVENT + 500 + t.thread.items.length * MESSAGE + 300 + 1600 + HOLD
  /* The wizard's screen: the one the reader pressed, else the one the story is on (the first, without motion). */
  const view = stepPick ?? (motion ? STEP_OF[phase] : 0)
  /* How long the story stays on each screen, for the step's hairline. */
  const segs = [tPressAt + 1150, t.queue.length * EVENT + 500, t.thread.items.length * MESSAGE + 300, 1600 + HOLD]

  return (
    <section className="s-section h-tm" id={id} data-tone={tone} aria-labelledby={`${hid}-h`}>
      <div className="s-wrap">
        <div className="s-bp-head h-tm__head">
          <h2 className="s-bp-h" id={`${hid}-h`}>
            {words.heading}
          </h2>
          <p className="s-bp-line">{words.line}</p>
        </div>

        <div className="tm-tabs" role="group" aria-label={words.teamsLabel}>
          {all.map((x, n) => {
            const b = n < words.teams.length ? bySlug[x.slug] : undefined
            return (
              <button key={x.id} type="button" className="tm-tab" aria-pressed={n === i} onClick={() => pick(n)} data-reader={x.reader}>
                <i className="tm-tab__mark" aria-hidden="true" />
                <span className="tm-tab__words">
                  <b>{x.name}</b>
                  <span>{b ? b.name : words.own?.sub}</span>
                </span>
                {n === i && touring && seen && <i className="tm-tab__prog" key={`p-${run}`} style={{ ['--tour' as string]: `${cycle}ms` }} aria-hidden="true" />}
              </button>
            )
          })}
        </div>

        <div
          ref={ref}
          className={'tm rs-screen' + (motion && seen ? ' is-live' : '')}
          data-on={onScreen ? 'true' : 'false'}
          data-phase={phase}
          data-focus={focus}
          data-reader={t.reader}
          role="group"
          aria-label={`${t.name}: ${ownWords ? ownWords.typed : (bp?.name ?? '')}`}
        >
          <div className="rs-bar" aria-hidden="true">
            <span className="rs-bar__mark">
              <Mark size={13} />
            </span>
            <b>Obsession</b>
            <span>File</span>
            <span>Edit</span>
            <span className="rs-bar__hide">View</span>
            <span className="rs-bar__hide">Window</span>
            <span className="rs-tag tm-bar-tag">{words.exampleTag}</span>
            <span className="rs-bar__clock tm-bar-clock">{t.result.at}</span>
          </div>

          <div className="tm-rail" role="group" aria-label={words.wizard.label}>
            <span className="tm-rail__steps">
              {words.wizard.steps.map((label, k) => (
                <button key={label} type="button" className="tm-stab" aria-pressed={view === k} onClick={() => go(k)}>
                  <span className="tm-stab__n">{k + 1}</span>
                  <span className="tm-stab__t">{label}</span>
                  {motion && seen && stepPick === null && view === k && (
                    <i className="tm-stab__prog" key={`${t.id}-${run}-${k}`} style={{ ['--seg' as string]: `${segs[k]}ms` } as CSSProperties} aria-hidden="true" />
                  )}
                </button>
              ))}
            </span>
            <span className="tm-rail__nav">
              <button type="button" className="tm-nav" onClick={() => go(view - 1)} disabled={view === 0} aria-label={words.wizard.back}>
                <Chev className="tm-chev tm-chev--back" />
              </button>
              <button type="button" className="tm-nav tm-nav--next" onClick={() => go(view + 1)} disabled={view === STEPS - 1}>
                {words.wizard.next}
                <Chev className="tm-chev" />
              </button>
            </span>
          </div>

          <div className="tm-desk" key={`${t.id}-${run}`} data-step={view}>
            {/* 1-2 · The job, and the agent it runs from. */}
            <section className="tm-win tm-set" data-k="0" aria-hidden={view !== 0} data-win="set">
              <header className="rs-win__bar">
                <Dots />
                <Ob />
                <span className="rs-win__title">
                  Blueprints <span>/</span> {ownWords ? ownWords.crumb : bp?.name}
                </span>
              </header>
              <div className="tm-set__body">
                <div className="tm-step">
                  <p className="tm-label">
                    <span className="tm-n">1</span>
                    {ownWords ? ownWords.describe : words.steps.pick}
                  </p>
                  {ownWords ? (
                    <div className="tm-typed">
                      <p className="tm-typed__box">
                        {ownWords.typed.slice(0, typedShown)}
                        {typedShown < ownWords.typed.length && <i className="tm-caret" aria-hidden="true" />}
                        <span className="sr-only">{ownWords.typed.slice(typedShown)}</span>
                      </p>
                      <span className={'tm-go' + (pressed ? ' is-done' : '')}>
                        {pressed ? <Tick /> : null}
                        {pressed ? ownWords.made : ownWords.make}
                        {motion && phase === 'press' && <Pointer />}
                        {motion && phase === 'press' && <i className="rs-click tm-ring" aria-hidden="true" />}
                      </span>
                    </div>
                  ) : (
                    bp && (
                      <Link className="tm-bp" to={`/blueprints/${t.slug}`}>
                        <span className="tm-bp__words">
                          <b>{bp.name}</b>
                          <span>{bp.line}</span>
                        </span>
                        <span className="tm-bp__open">
                          {words.open}
                          <Chev className="tm-chev" />
                        </span>
                      </Link>
                    )
                  )}
                </div>

                <div className="tm-step">
                  <p className="tm-label">
                    <span className="tm-n">2</span>
                    {words.steps.fill}
                  </p>
                  {ownWords ? (
                    <dl className={'tm-fields' + (pressed ? ' is-in' : '')}>
                      {ownWords.fields.map((f, k) => (
                        <div className="tm-field" key={f.label} style={d(k)}>
                          <dt>{f.label}</dt>
                          <dd>{f.value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : (
                    <p className="tm-sentence">
                      {(() => {
                        let blank = 0
                        return t.sentence.map((p, n) =>
                          typeof p === 'string' ? (
                            <span key={n}>{tie(p)}</span>
                          ) : (
                            <mark key={n} className="tm-blank" style={d(3 + blank++)}>
                              {tie(p.v)}
                            </mark>
                          ),
                        )
                      })()}
                    </p>
                  )}
                  {t.note && <p className="tm-small">{t.note}</p>}
                </div>

                <p className="tm-wakes">
                  <span className="tm-wakes__label">{words.wakes}</span>
                  {[...new Set(t.queue.map((e) => e.kind))].map((k, n) => (
                    <span className="tm-wake" key={k} style={d(n)}>
                      {k}
                    </span>
                  ))}
                </p>

                <div className="tm-runs">
                  <span className="tm-runs__label">{words.runsFrom}</span>
                  <span className="tm-runs__who">
                    <span className="rs-av rs-av--agent" aria-hidden="true">
                      <Mark size={12} />
                    </span>
                    <span className="tm-runs__words">
                      <b>{t.agent.name}</b>
                      <span>{t.agent.ids}</span>
                    </span>
                  </span>
                  {!own && (
                    <span className={'tm-go' + (pressed ? ' is-done' : '')}>
                      {pressed ? <Tick /> : <Play />}
                      {words.run}
                      {motion && phase === 'press' && <Pointer />}
                      {motion && phase === 'press' && <i className="rs-click tm-ring" aria-hidden="true" />}
                    </span>
                  )}
                </div>
              </div>
            </section>

            {/* 3 · The blueprint at work: one queue, the main agent, a thread for each person. */}
            <section className="tm-win tm-work" data-k="1" aria-hidden={view !== 1} data-win="work">
              <header className="rs-win__bar">
                <Dots />
                <Ob />
                <span className="rs-win__title">
                  Obsession <span>·</span> {words.runs}
                </span>
                <span className="tm-live">
                  <i aria-hidden="true" />
                  Live
                </span>
              </header>
              <div className="tm-work__body">
                <p className="tm-label">
                  <span className="tm-n">3</span>
                  {words.steps.run}
                </p>
                <ol className="tm-queue">
                  {t.queue.map((e, k) => (
                    <li key={k} className={'tm-ev' + (k < qShown ? ' is-in' : '') + (k === qShown - 1 && phase === 'work' ? ' is-new' : '')}>
                      <span className="tm-ev__kind">{e.kind}</span>
                      <span className="tm-ev__who">{e.who}</span>
                    </li>
                  ))}
                </ol>
                <div className="tm-route" aria-hidden="true">
                  <span className="tm-route__line">
                    <i />
                  </span>
                  <span className="tm-route__agent">
                    <span className="rs-av rs-av--agent">
                      <Mark size={11} />
                    </span>
                    <b>Main agent</b>
                    <span>routes each event to its thread</span>
                  </span>
                  <span className="tm-route__line tm-route__line--down">
                    <i />
                  </span>
                </div>
                <ul className="tm-threads">
                  {t.threads.map((th, k) => (
                    <li key={th.name} className={'tm-th tm-th--' + th.state + (k === 0 ? ' is-follow' : '')} style={d(k)}>
                      <i className="tm-th__dot" aria-hidden="true" />
                      <span className="tm-th__name">{short(th.name)}</span>
                      <span className="tm-th__state">{th.state === 'asleep' ? 'Asleep' : th.state === 'working' ? 'Working' : 'Done'}</span>
                    </li>
                  ))}
                </ul>
                <p className="tm-open">
                  <b>{t.open}</b>
                  <span>{words.sleep}</span>
                </p>
              </div>
            </section>

            {/* 4 · One thread up close, in the channel it happens in. */}
            <section className="tm-win tm-thread" data-k="2" aria-hidden={view !== 2} data-win="thread">
              <header className="rs-win__bar">
                <Dots />
                {appByName(t.thread.app) && <AppIcon app={appByName(t.thread.app)!} />}
                <span className="rs-win__title">
                  {t.thread.app} <span>·</span> {t.thread.with}
                </span>
              </header>
              <div className="tm-thread__body">
                <p className="tm-label">
                  <span className="tm-n">4</span>
                  {words.steps.close}
                </p>
                <ol className={'tm-msgs' + (bubbles ? ' tm-msgs--bubbles' : '')}>
                  {t.thread.items.map((m, k) => (
                    <li key={k} className={'tm-msg tm-msg--' + m.who + (k < mShown ? ' is-in' : '')}>
                      <time>{m.at}</time>
                      <span className="tm-msg__text">{m.text}</span>
                    </li>
                  ))}
                </ol>
                <div className="tm-side">
                  <p className="tm-side__who">
                    {appByName(t.thread.app) && <AppIcon app={appByName(t.thread.app)!} size={16} />}
                    <span>{t.thread.with}</span>
                  </p>
                  <p className="tm-side__agent">
                    <span className="rs-av rs-av--agent" aria-hidden="true">
                      <Mark size={11} />
                    </span>
                    <span>
                      <b>{t.agent.name}</b>
                      <span>{t.agent.ids}</span>
                    </span>
                  </p>
                  <p className={'tm-stop' + (mShown >= t.thread.items.length ? ' is-in' : '')}>
                    <Tick />
                    {t.thread.stop}
                  </p>
                  <p className="tm-side__sleep">{words.sleep}</p>
                </div>
              </div>
            </section>

            {/* 5 · The week, where the team works. */}
            <section className="tm-win tm-res" data-k="3" aria-hidden={view !== 3} data-win="res">
              <header className="rs-win__bar">
                <Dots />
                {appByName(t.result.app) && <AppIcon app={appByName(t.result.app)!} />}
                <span className="rs-win__title">
                  {t.result.app} <span>·</span> {t.result.where}
                </span>
              </header>
              <div className="tm-res__body">
                <p className="tm-label">
                  <span className="tm-n">5</span>
                  {words.steps.get}
                </p>
                <p className="tm-res__title">{t.result.title}</p>
                <ul className="tm-stats">
                  {t.result.stats.map((s, k) => (
                    <li key={`${s.label}-${k}`} style={d(k)}>
                      <b>{s.n}</b>
                      <span>{s.label}</span>
                    </li>
                  ))}
                </ul>
                <ul className="tm-rows">
                  {t.result.rows.map((r, k) => (
                    <li key={r.a} data-tone={r.tone} style={d(k)}>
                      <i aria-hidden="true" />
                      <b>{r.a}</b>
                      <span>{r.b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          <div className="rs-dock tm-dock">
            <p className="rs-dock__stats">
              {scale.map((part, n) =>
                part.n !== null ? (
                  <span className="rs-stat" key={n}>
                    <b aria-hidden="true">{fmt(part.n * (n === scale.length - 1 ? fill : 1))}</b>
                    {part.rest && <span aria-hidden="true">{part.rest}</span>}
                    <span className="sr-only">{part.text}</span>
                  </span>
                ) : (
                  <span className="rs-stat rs-stat--words" key={n}>
                    {part.text}
                  </span>
                ),
              )}
            </p>
            <span className="rs-field" aria-hidden="true">
              {Array.from({ length: CELLS }, (_, n) => (
                <i
                  key={n}
                  className={(n < lit ? (failed && n % 13 === 6 ? 'is-miss' : 'is-on') : '') + (n === Math.floor(CELLS * BEFORE) ? ' is-self' : '')}
                  style={{ ['--c' as string]: (n % 32) + Math.floor(n / 32) * 3 }}
                />
              ))}
            </span>
            <span className="rs-dock__end">
              <span className="rs-dock__built">{words.built}</span>
            </span>
          </div>
        </div>

        <p className={'rs-note tm-note' + (phase === 'done' ? ' is-in' : '')} data-tone={failed ? 'fail' : 'ok'}>
          <i aria-hidden="true" />
          <span>{t.point}</span>
        </p>

        <div className="tm-under">
          <p className="h-tm__formats">
            <span className="h-tm__formats-label">{words.formats.label}</span>
            <span className="h-tm__row">
              {words.formats.items.map((f) => (
                <span key={f} className="h-tm__format">
                  {appByName(f) && <AppIcon app={appByName(f)!} size={14} />}
                  {f}
                </span>
              ))}
            </span>
          </p>
          <p className="h-tm__kpis" data-reader={t.reader}>
            <span className="h-tm__kpis-label">{words.kpisLabel}</span>
            <span className="h-tm__row">
              {t.kpis.map((k) => (
                <span key={k} className="h-tm__kpi">
                  {k}
                </span>
              ))}
            </span>
          </p>
        </div>

        <div className="h-tm__inc">
          <p className="h-tm__inc-h">{words.includes.heading}</p>
          <ul className="h-tm__inc-list">
            {words.includes.items.map((it) => (
              <li key={it.name} className="h-tm__inc-item">
                <span className="h-tm__inc-ic" aria-hidden="true">
                  <PersonaGlyph name={it.icon} />
                </span>
                <span className="h-tm__inc-words">
                  <b>{it.name}</b>
                  <span>{it.line}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="h-tm__ctas">
          <Link className="ob-btn h-tm__cta" to={words.primary.to}>
            {words.primary.label}
            <Chev className="h-tm__chev" />
          </Link>
          <a className="ob-btn ob-btn--secondary h-tm__cta" href={words.secondary.to}>
            {words.secondary.label}
          </a>
          <span className="h-tm__free">{words.free}</span>
        </div>
      </div>
    </section>
  )
}
