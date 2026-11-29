import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { pieceChips } from '../../content/blueprint-ui'
import { catalog } from '../../content/catalog'
import { kitLinks } from '../../content/kitPaths'
import { kits } from '../../content/kits'
import type { SuperAgent as Words, SuperAgentFrame } from '../../content/types'
import { Mark } from '../Logo'
import { PersonaGlyph } from './icons'
import '../stage/StageScene.css'
import './SuperAgent.css'

/* Home's signature picture (29 Nov 2026, Seun: "illustration of agents without obsession and with obsession, the pieces what
   they are, the blueprints, embodying super agents ... premium clean realism powerful", then "you lost the blueprint colour
   ... make the point and different, do better"). One agent at the centre, its pieces in orbit around it, the blueprints on a
   shelf beside it, in three frames the reader can step through:
   1. On its own: the agent can plan, write and decide; its email and number read "None", the six places around it are
      empty, and the event log shows the work it can't do.
   2. Equipped by Obsession: the six pieces dock one by one, each spoke lighting into the agent; its own address and number
      fill in, and its ring closes.
   3. A super agent: a pointer presses "Add to Juno"; three blueprints, each in its type's colour (Talk, Watch, Test), light
      on the shelf and their colours charge the agent's ring, and each card turns from what the job is to what it's doing.
   The camera bar (premium-illustration): the frame's subject is lit and the rest steps back, one pointer with a ring, a
   hairline note per frame, a hold, then it plays again while on screen. Pressing a frame stops the tour for good. The
   prerender, no-script readers and reduced motion get frame 3 finished. Words: content/pages/home.ts (homeProblem.agent). */

const REDUCE = '(prefers-reduced-motion: reduce)'
const T = {
  alone: { fail: 400, failGap: 450, note: 1800, len: 4800 },
  equipped: { piece: 350, pieceGap: 280, log: 2300, logGap: 450, note: 3000, len: 5800 },
  super: { point: 300, press: 1250, slot: 1500, slotGap: 480, log: 1800, logGap: 520, note: 3500, len: 7200 },
  scale: { step: 500, stepGap: 750, note: 4400, len: 7800 },
}
/* The fleet's field, and how many of its places are lit at each step of the ladder (1, 100, 10,000, 1 million, 100 million). */
const CELLS = 126
const LIT = [0, 1, 14, 46, 90, CELLS]
/* The seven places around the agent, in % of the orbit, clockwise from the top. */
const POS = [
  { x: 50, y: 7 },
  { x: 82, y: 23 },
  { x: 89, y: 58 },
  { x: 73, y: 92 },
  { x: 27, y: 92 },
  { x: 11, y: 58 },
  { x: 18, y: 23 },
]
const bySlug = Object.fromEntries(catalog.recipes.map((r) => [r.slug, r]))
const readerOfType = Object.fromEntries(kitLinks.map((k) => [k.id, k.reader]))
const readerOf: Record<string, string> = Object.fromEntries(kits.flatMap((k) => (k.blueprints?.slugs ?? []).map((s) => [s, readerOfType[k.id]])))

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

type View = { frame: SuperAgentFrame; fails: number; lit: number; slots: number; logs: number; step: number; note: boolean; point: boolean; press: boolean }

export function SuperAgent({ w }: { w: Words }) {
  const bps = w.blueprints.filter((b) => bySlug[b.slug])
  const full = (frame: SuperAgentFrame): View => ({
    frame,
    fails: w.fails.length,
    lit: frame === 'alone' ? 0 : w.pieces.length,
    slots: frame === 'super' || frame === 'scale' ? bps.length : 0,
    logs: frame === 'equipped' ? w.log.equipped.length : frame === 'alone' ? w.fails.length : w.log.super.length,
    step: frame === 'scale' ? w.scale.steps.length : 0,
    note: true,
    point: false,
    press: false,
  })
  const start: View = { frame: 'alone', fails: 0, lit: 0, slots: 0, logs: 0, step: 0, note: false, point: false, press: false }
  const [v, setV] = useState<View>(() => full('super'))
  const [motion, setMotion] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const [picked, setPicked] = useState(false)
  const [run, setRun] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const add = useRef<HTMLButtonElement>(null)
  const [aim, setAim] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const ok = !window.matchMedia(REDUCE).matches
    setMotion(ok)
    if (ok) setV(start)
    // Once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    setV(start)
    let t0 = 0
    for (let k = 0; k < w.fails.length; k++) at(T.alone.fail + k * T.alone.failGap, () => set({ fails: k + 1, logs: k + 1 }))
    at(T.alone.note, () => set({ note: true }))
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
    at(t0, () => set({ frame: 'scale', note: false, step: 0 }))
    for (let k = 0; k < w.scale.steps.length; k++) at(t0 + T.scale.step + k * T.scale.stepGap, () => set({ step: k + 1 }))
    at(t0 + T.scale.note, () => set({ note: true }))
    t0 += T.scale.len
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
  const giver = (label: string) => w.pieces.findIndex((p) => p.name === label)
  const equipped = on && v.lit >= w.pieces.length
  const sup = frame === 'super' || frame === 'scale'
  const charged = sup ? v.slots : 0
  const rung = w.scale.steps[Math.max(0, v.step - 1)]
  const status = frame === 'alone' ? w.status.alone : frame === 'equipped' ? (equipped ? w.status.equipped : w.status.alone) : charged >= bps.length ? w.status.super : w.status.equipped
  const tone = sup && charged >= bps.length ? 'super' : equipped ? 'ok' : 'warn'
  const note = w.frames.find((f) => f.id === frame)?.note ?? ''
  const touring = motion && !picked && onScreen
  const added = charged > 0
  /* The agent's ring takes the colours of the blueprints added to it, in order. */
  const ring = bps.map((b, k) => (k < charged ? `var(--s-accent-${readerOf[b.slug] ?? 'developers'})` : 'transparent'))
  const ringStyle = { ['--c1' as string]: ring[0], ['--c2' as string]: ring[1] ?? ring[0], ['--c3' as string]: ring[2] ?? ring[1] ?? ring[0] } as CSSProperties
  const logRows = frame === 'alone' ? w.fails.map((f) => ({ at: '', name: '', text: f, fail: true })) : (frame === 'equipped' ? w.log.equipped : w.log.super).map((e) => ({ ...e, fail: false }))

  return (
    <div ref={root} className={'sa' + (motion ? ' is-live' : '')} data-frame={frame} data-tone={tone} style={ringStyle}>
      <div className="sa-rail" role="group" aria-label={w.label}>
        {w.frames.map((f, k) => (
          <button key={f.id} type="button" className="sa-tab" aria-pressed={frame === f.id} onClick={() => pick(f.id)}>
            <span className="sa-tab__n">{k + 1}</span>
            <span className="sa-tab__t">{f.tab}</span>
            {touring && frame === f.id && <i className="sa-tab__prog" key={`${run}-${f.id}`} style={{ ['--dur' as string]: `${T[f.id].len}ms` } as CSSProperties} aria-hidden="true" />}
          </button>
        ))}
      </div>

      <div className="sa-stage">
        {/* The agent, with its pieces in orbit around it. */}
        <div className="sa-orbit">
          <svg className="sa-spokes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
            <ellipse className="sa-ring-line" cx="50" cy="50" rx="39" ry="38" />
            {POS.map((p, k) => (
              <g key={k} className={'sa-spoke' + (k < v.lit ? ' is-lit' : '')} style={{ ['--i' as string]: k } as CSSProperties}>
                <line x1="50" y1="50" x2={p.x} y2={p.y} />
                <line className="sa-spoke__light" x1={p.x} y1={p.y} x2="50" y2="50" pathLength={100} />
              </g>
            ))}
          </svg>

          <ul className="sa-pieces">
            {w.pieces.map((p, k) => (
              <li key={p.name} style={{ ['--x' as string]: `${POS[k].x}%`, ['--y' as string]: `${POS[k].y}%`, ['--i' as string]: k } as CSSProperties}>
                <Link className={'sa-piece' + (k < v.lit ? ' is-lit' : '')} to={p.to}>
                  <span className="sa-piece__ic" aria-hidden="true">
                    <PersonaGlyph name={p.icon ?? (p.piece ? pieceChips[p.piece].icon : 'persona')} />
                  </span>
                  <span className="sa-piece__words">
                    <b>{p.name}</b>
                    <span>{p.what}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <article className="sa-core" aria-label={`${w.name}, ${w.role}`} data-charged={charged}>
            <span className="sa-aura" aria-hidden="true" />
            <span className={'sa-av' + (on ? ' is-own' : '')} aria-hidden="true">
              <span className="sa-av__in">{on ? <Mark size={20} /> : w.name.charAt(0)}</span>
            </span>
            <span className="sa-name">
              <b>{w.name}</b>
              <span>{w.role}</span>
            </span>
            <span className="sa-status">
              <i aria-hidden="true" />
              {status}
            </span>
            <p className="sa-think">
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
            <span className="sa-jobs" aria-hidden="true">
              {bps.map((b, k) => (
                <i key={b.slug} data-reader={readerOf[b.slug]} className={k < charged ? 'is-in' : ''} />
              ))}
            </span>
          </article>
        </div>

        {/* The blueprints: whole jobs, each in its type's colour, added to the agent. */}
        <div className="sa-shelf">
          <div className="sa-shelf__head">
            <p className="sa-label">{w.blueprintsLabel}</p>
            <button ref={add} type="button" className={'sa-add' + (added ? ' is-done' : '') + (v.press && !picked ? ' is-press' : '')} onClick={() => pick('super')}>
              {added ? <Tick /> : <Plus />}
              {added ? w.added : w.add}
              {v.press && !picked && <i className="rs-click" aria-hidden="true" />}
            </button>
          </div>
          <ul className="sa-bps">
            {bps.map((b, k) => (
              <li key={b.slug}>
                <Link className={'sa-bp' + (k < charged ? ' is-in' : '')} to={`/blueprints/${b.slug}`} data-reader={readerOf[b.slug]}>
                  <span className="sa-bp__name">
                    {bySlug[b.slug].name}
                    <Chev />
                  </span>
                  <span className="sa-bp__line">
                    <span className="sa-bp__what">{bySlug[b.slug].line}</span>
                    <span className="sa-bp__now">
                      <i aria-hidden="true" />
                      {b.result}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* At scale: the same super agent as a fleet, each place lit in one of its blueprints' colours. */}
        <div className="sa-fleet" aria-hidden={frame !== 'scale'}>
          <div className="sa-fleet__words">
            <p className="sa-label">{w.scale.label}</p>
            <p className="sa-fleet__n">{rung.n}</p>
            <p className="sa-fleet__who">{rung.who}</p>
            <ol className="sa-ladder">
              {w.scale.steps.map((x, k) => (
                <li key={x.n} className={k < v.step ? 'is-in' : ''}>
                  {x.n}
                </li>
              ))}
            </ol>
            <p className="sa-fleet__line">{w.scale.line}</p>
            <p className="sa-fleet__built">{w.scale.built}</p>
          </div>
          <span className="sa-field" aria-hidden="true">
            {Array.from({ length: CELLS }, (_, k) => (
              <i key={k} data-reader={readerOf[bps[k % bps.length]?.slug ?? '']} className={(k < LIT[v.step] ? 'is-on' : '') + (k === 0 ? ' is-self' : '')} style={{ ['--c' as string]: k } as CSSProperties} />
            ))}
          </span>
        </div>
      </div>

      <div className="sa-log">
        <p className="sa-log__label">
          <i aria-hidden="true" />
          {w.log.label}
        </p>
        <ol className="sa-log__rows">
          {logRows.map((e, k) => (
            <li key={`${frame}-${k}`} className={(k < v.logs ? 'is-in' : '') + (e.fail ? ' is-fail' : '')}>
              {e.fail ? (
                <>
                  <Cross />
                  <span className="sa-log__text">{e.text}</span>
                </>
              ) : (
                <>
                  <time>{e.at}</time>
                  <span className="sa-log__name">{e.name}</span>
                  <span className="sa-log__text">{e.text}</span>
                </>
              )}
            </li>
          ))}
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
