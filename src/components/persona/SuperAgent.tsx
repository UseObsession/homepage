import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { pieceChips } from '../../content/blueprint-ui'
import { catalog } from '../../content/catalog'
import type { SuperAgent as Words, SuperAgentFrame } from '../../content/types'
import { Mark } from '../Logo'
import { PersonaGlyph } from './icons'
import '../stage/StageScene.css'
import './SuperAgent.css'

/* Home's signature picture (29 Nov 2026, Seun: "illustration of agents without obsession and with obsession, the pieces what
   they are, the blueprints, embodying super agents ... premium clean realism powerful ... not too much, clear animation ...
   frame by frame"). One example agent, Juno, in three frames the reader can step through:
   1. On its own: it can plan, write and decide, but its email, phone and browser read "None", and each piece of work that
      needs it to act fails (a sign-in code with no inbox, a call with no number, a portal with no browser).
   2. Equipped by Obsession: the six pieces light one by one on the left, each joined to its card, and its own address,
      number and signed-in browser fill in. Its first events land in the event log under its own name.
   3. A super agent: a pointer presses "Add to Juno" and three blueprints slot into its job slots, each with what it does
      for the company; the event log fills with the work.
   The camera bar (premium-illustration): a spotlight on what each frame is about (the rest steps back to about half), a
   gentle lean-in on the card, one pointer with a ring, a hairline note per frame, a hold, then it plays again while on
   screen. The reader can press any frame, which stops the tour for good. The prerender, no-script readers and reduced
   motion get frame 3 finished: every piece lit, every slot filled, the log full, the note drawn. Words: content/pages/home.ts
   (homeProblem.agent). */

const REDUCE = '(prefers-reduced-motion: reduce)'
/* Each frame's beats, in ms from the frame's start; `len` is when the next frame begins. */
const T = {
  alone: { fail: 350, failGap: 420, note: 1700, len: 4800 },
  equipped: { piece: 350, pieceGap: 260, log: 2150, logGap: 450, note: 3000, len: 5800 },
  super: { point: 300, press: 1250, slot: 1500, slotGap: 450, log: 1700, logGap: 520, note: 3500, len: 7800 },
}
const bySlug = Object.fromEntries(catalog.recipes.map((r) => [r.slug, r]))

const Tick = () => (
  <svg className="sa-ic" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M3.5 8.5l3 3 6-7" />
  </svg>
)
const Cross = () => (
  <svg className="sa-ic" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
  </svg>
)
const Plus = () => (
  <svg className="sa-ic" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M8 3.5v9M3.5 8h9" />
  </svg>
)
const Chev = () => (
  <svg className="sa-chev" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)

type View = { frame: SuperAgentFrame; fails: number; lit: number; slots: number; logs: number; note: boolean; point: boolean; press: boolean }

export function SuperAgent({ w }: { w: Words }) {
  const bps = w.blueprints.filter((b) => bySlug[b.slug])
  const full = (frame: SuperAgentFrame): View => ({
    frame,
    fails: w.fails.length,
    lit: frame === 'alone' ? 0 : w.pieces.length,
    slots: frame === 'super' ? bps.length : 0,
    logs: frame === 'equipped' ? w.log.equipped.length : frame === 'super' ? w.log.super.length : 0,
    note: true,
    point: false,
    press: false,
  })
  const [v, setV] = useState<View>(() => full('super'))
  const [motion, setMotion] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const [picked, setPicked] = useState(false)
  const [run, setRun] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const add = useRef<HTMLButtonElement>(null)
  const [aim, setAim] = useState<{ x: number; y: number } | null>(null)

  /* With motion allowed, the story starts on its own frame before the reader reaches it. */
  useEffect(() => {
    const ok = !window.matchMedia(REDUCE).matches
    setMotion(ok)
    if (ok) setV({ frame: 'alone', fails: 0, lit: 0, slots: 0, logs: 0, note: false, point: false, press: false })
  }, [])
  useEffect(() => {
    const el = root.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.35 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  /* The tour: the three frames in turn, then again while the figure is on screen. */
  useEffect(() => {
    if (!motion || !onScreen || picked) return
    const ts: number[] = []
    const at = (ms: number, f: () => void) => ts.push(window.setTimeout(f, ms))
    const set = (p: Partial<View>) => setV((x) => ({ ...x, ...p }))
    setV({ frame: 'alone', fails: 0, lit: 0, slots: 0, logs: 0, note: false, point: false, press: false })
    let t0 = 0
    for (let k = 0; k < w.fails.length; k++) at(t0 + T.alone.fail + k * T.alone.failGap, () => set({ fails: k + 1 }))
    at(t0 + T.alone.note, () => set({ note: true }))
    t0 += T.alone.len
    at(t0, () => set({ frame: 'equipped', note: false, logs: 0 }))
    for (let k = 0; k < w.pieces.length; k++) at(t0 + T.equipped.piece + k * T.equipped.pieceGap, () => set({ lit: k + 1 }))
    for (let k = 0; k < w.log.equipped.length; k++) at(t0 + T.equipped.log + k * T.equipped.logGap, () => set({ logs: k + 1 }))
    at(t0 + T.equipped.note, () => set({ note: true }))
    t0 += T.equipped.len
    at(t0, () => set({ frame: 'super', note: false, logs: 0, slots: 0 }))
    at(t0 + T.super.point, () => {
      const r = root.current?.getBoundingClientRect()
      const b = add.current?.getBoundingClientRect()
      if (r && b) setAim({ x: b.left - r.left + b.width * 0.5, y: b.top - r.top + b.height * 0.6 })
      set({ point: true })
    })
    at(t0 + T.super.press, () => set({ press: true }))
    for (let k = 0; k < bps.length; k++) at(t0 + T.super.slot + k * T.super.slotGap, () => set({ slots: k + 1 }))
    at(t0 + T.super.press + 900, () => set({ point: false }))
    for (let k = 0; k < w.log.super.length; k++) at(t0 + T.super.log + k * T.super.logGap, () => set({ logs: k + 1 }))
    at(t0 + T.super.note, () => set({ note: true }))
    t0 += T.super.len
    at(t0, () => setRun((n) => n + 1))
    return () => ts.forEach((x) => window.clearTimeout(x))
    // The words are fixed; the tour restarts when it is seen again or loops.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motion, onScreen, picked, run])

  const pick = (f: SuperAgentFrame) => {
    setPicked(true)
    setV(full(f))
  }

  const frame = v.frame
  const on = frame !== 'alone'
  /* Its identity fills as the piece that gives it lights: email (0), phone (1), browser (3). */
  const giver = (label: string) => w.pieces.findIndex((p) => p.name === label)
  const status = frame === 'alone' ? w.status.alone : frame === 'equipped' ? (v.lit >= w.pieces.length ? w.status.equipped : w.status.alone) : v.slots >= bps.length ? w.status.super : w.status.equipped
  const tone = frame === 'alone' || (frame === 'equipped' && v.lit < w.pieces.length) ? 'warn' : 'ok'
  const logs = frame === 'equipped' ? w.log.equipped : frame === 'super' ? w.log.super : []
  const note = w.frames.find((f) => f.id === frame)?.note ?? ''
  const touring = motion && !picked && onScreen
  const added = frame === 'super' && v.slots > 0

  return (
    <div ref={root} className={'sa' + (motion ? ' is-live' : '')} data-frame={frame} data-tone={tone}>
      <div className="sa-rail" role="group" aria-label={w.label}>
        {w.frames.map((f, k) => (
          <button key={f.id} type="button" className="sa-tab" aria-pressed={frame === f.id} onClick={() => pick(f.id)}>
            <span className="sa-tab__n">{k + 1}</span>
            {f.tab}
            {touring && frame === f.id && <i className="sa-tab__prog" key={`${run}-${f.id}`} style={{ ['--dur' as string]: `${T[f.id].len}ms` } as CSSProperties} aria-hidden="true" />}
          </button>
        ))}
      </div>

      <div className="sa-stage">
        {/* The pieces: what each is, joined to the card once it is equipped. */}
        <div className="sa-col sa-pieces">
          <p className="sa-label">{w.piecesLabel}</p>
          <ul className="sa-list">
            {w.pieces.map((p, k) => (
              <li key={p.piece} style={{ ['--i' as string]: k } as CSSProperties}>
                <Link className={'sa-piece' + (k < v.lit ? ' is-lit' : '')} to={p.to}>
                  <span className="sa-piece__ic" aria-hidden="true">
                    <PersonaGlyph name={pieceChips[p.piece].icon} />
                  </span>
                  <span className="sa-piece__words">
                    <b>{p.name}</b>
                    <span>{p.what}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* The agent's card: what it can do, who it is, and its jobs. */}
        <article className="sa-card" aria-label={`${w.name}, ${w.role}`}>
          <header className="sa-who">
            <span className={'sa-av' + (on ? ' is-own' : '')} aria-hidden="true">
              {on ? <Mark size={13} /> : w.name.charAt(0)}
            </span>
            <span className="sa-name">
              <b>{w.name}</b>
              <span>{w.role}</span>
            </span>
            <span className="sa-status">
              <i aria-hidden="true" />
              {status}
            </span>
          </header>

          <p className="sa-think">
            <span className="sa-k">{w.think.label}</span>
            {w.think.items.map((t) => (
              <span className="sa-chip" key={t}>
                <Tick />
                {t}
              </span>
            ))}
          </p>

          <dl className="sa-ids">
            {w.ids.map((d) => {
              const own = on && v.lit > giver(d.label)
              return (
                <div key={d.label} className={own ? 'is-own' : 'is-none'}>
                  <dt>{d.label}</dt>
                  <dd>
                    <span className="sa-none">{d.none}</span>
                    <span className="sa-val">{d.value}</span>
                  </dd>
                </div>
              )
            })}
          </dl>

          <div className="sa-work">
            <p className="sa-k">{w.slots.label}</p>
            <div className="sa-work__cells">
              <ul className="sa-fails" aria-hidden={frame !== 'alone'}>
                {w.fails.map((f, k) => (
                  <li key={f} className={k < v.fails ? 'is-in' : ''}>
                    <Cross />
                    {f}
                  </li>
                ))}
              </ul>
              <ul className="sa-slots" aria-hidden={frame === 'alone'}>
                {bps.map((b, k) => (
                  <li key={b.slug} className={k < v.slots ? 'is-in' : ''}>
                    <span className="sa-slot__empty">
                      <Plus />
                      {w.slots.empty}
                    </span>
                    <span className="sa-slot__job">
                      <i aria-hidden="true" />
                      <b>{bySlug[b.slug].name}</b>
                      <span>{b.result}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>

        {/* The blueprints: whole jobs, added to the agent. */}
        <div className="sa-col sa-bps">
          <div className="sa-bps__head">
            <p className="sa-label">{w.blueprintsLabel}</p>
            <button ref={add} type="button" className={'sa-add' + (added ? ' is-done' : '') + (v.press && !picked ? ' is-press' : '')} onClick={() => pick('super')}>
              {added ? <Tick /> : <Plus />}
              {added ? w.added : w.add}
              {v.press && !picked && <i className="rs-click" aria-hidden="true" />}
            </button>
          </div>
          <ul className="sa-list">
            {bps.map((b, k) => (
              <li key={b.slug} style={{ ['--i' as string]: k } as CSSProperties}>
                <Link className={'sa-bp' + (k < v.slots ? ' is-in' : '')} to={`/blueprints/${b.slug}`}>
                  <span className="sa-bp__words">
                    <b>{bySlug[b.slug].name}</b>
                    <span>{bySlug[b.slug].line}</span>
                  </span>
                  <Chev />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="sa-log">
        <p className="sa-log__label">
          <i aria-hidden="true" />
          {w.log.label}
        </p>
        <ol className="sa-log__rows">
          {logs.length === 0 ? (
            <li className="sa-log__none">{w.log.none}</li>
          ) : (
            logs.map((e, k) => (
              <li key={`${frame}-${e.at}`} className={k < v.logs ? 'is-in' : ''}>
                <time>{e.at}</time>
                <span className="sa-log__name">{e.name}</span>
                <span className="sa-log__text">{e.text}</span>
              </li>
            ))
          )}
        </ol>
      </div>

      <p className={'rs-note sa-note' + (v.note ? ' is-in' : '')}>
        <i aria-hidden="true" />
        <span>{note}</span>
      </p>

      {motion && v.point && aim && !picked && (
        <span className="rs-pointer sa-pointer" style={{ ['--x' as string]: `${aim.x}px`, ['--y' as string]: `${aim.y}px` } as CSSProperties} aria-hidden="true">
          <svg viewBox="0 0 20 20">
            <path d="M4 2.5v13.2l3.4-3.1 2.4 5.2 2.2-1-2.4-5.1 4.6-.2z" />
          </svg>
        </span>
      )}
    </div>
  )
}
