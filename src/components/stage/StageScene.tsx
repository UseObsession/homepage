import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { KitPage } from '../../content/kits/types'
import { appNames, type AppId, type DeskTool, type SceneDesk } from '../../content/stage'
import { useInView } from '../../hooks/useReveal'
import { Mark } from '../Logo'
import { AppIcon } from './AppIcon'
import './StageScene.css'

/* The reader's desk (29 Nov 2026, Seun: "improve all the illustrations ... motion and clear to understand premium up to 50
   ... real world common painful use case ... amazing motion and camera and timed properly ... this level of realism").
   The signature picture of every type of blueprint, piece, team and use case page: the reader's own day on a desktop, so
   they recognise it before they read a word. Their tool on the left (an inbox, a team chat, a spreadsheet, a terminal, a
   web page or a phone call), Obsession's notification and the agent's event log on the right, and a dock under them that
   shows the same job running across the whole fleet.

   It plays to the camera bar (premium-illustration; _research/illus/CAMERA.md), three story beats with a spotlight on the
   window each is about and a gentle lean-in (1.025):
   1. the work arrives in the reader's tool, then the agent's event log fills, row by row;
   2. Obsession asks for the one decision a person makes, and a pointer moves on an arc and presses it, with a ring;
   3. the result lands in the reader's tool, the finding lights in the log, and the dock's counter and its field of agents
      fill: the one job watched up close, then thousands like it. A hairline note states the point, it holds, and the
      story plays again while it is on screen.
   The prerender, reduced motion and no-script readers get the finished picture: the result landed, every row in the log,
   the finding lit, the dock full, the note drawn. Words are HTML; nothing hides until the script arms the figure. */

type Scene = Pick<KitPage['scene'], 'who' | 'note' | 'fleet' | 'rows' | 'caption' | 'real'> & { desk: SceneDesk }
type Ui = { log: string; example: string; real: string; replay: string; built: string }

const REDUCE = '(prefers-reduced-motion: reduce)'
/* Beats: -1 empty · 0 the work arrives · 1 the agent works · 2 the decision · 3 it lands · 4 the fleet · 5 the note. */
const LAST = 5
const ARRIVE = 600
const WORK = 1500
const ROW = 520
const POINT = 1100
const TRAVEL = 900
const LAND = 400
const FLEET = 1700
const NOTE = 1900
const HOLD = 5200
/* The share of the week already done before the job we watched lands: the counter and the field climb from here. */
const BEFORE = 0.86
const CELLS = 120

function useMotion() {
  const [ok, setOk] = useState(false)
  useEffect(() => setOk(!window.matchMedia(REDUCE).matches), [])
  return ok
}

/* "2,400 leads this week" -> 2400 and "leads this week"; a part that doesn't open on a number stays as words. */
function parts(fleet: string) {
  return fleet.split(' · ').map((p) => {
    const m = /^(\d[\d,]*)(\s.*)?$/.exec(p.trim())
    return m ? { n: Number(m[1].replace(/,/g, '')), rest: (m[2] ?? '').trim(), text: p } : { n: null, rest: p, text: p }
  })
}
const fmt = (n: number) => Math.round(n).toLocaleString('en-US')

export function StageScene({ scene, ui, place }: { scene: Scene; ui: Ui; place: string }) {
  const motion = useMotion()
  const { ref, inView } = useInView<HTMLElement>(0.25)
  const [seen, setSeen] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const [beat, setBeat] = useState(LAST)
  const [rows, setRows] = useState(scene.rows.length)
  const [point, setPoint] = useState(false)
  const [press, setPress] = useState(false)
  const [fill, setFill] = useState(1)
  const [run, setRun] = useState(0)
  const [ring, setRing] = useState(0)
  const desk = useRef<HTMLDivElement>(null)
  const okBtn = useRef<HTMLSpanElement>(null)
  const [aim, setAim] = useState<{ x: number; y: number } | null>(null)

  const n = scene.rows.length
  const toned = scene.rows.map((r, i) => (r.tone ? i : -1)).filter((i) => i >= 0)
  const at = toned.length ? toned[toned.length - 1] : n - 1
  const tone = scene.rows[at]?.tone ?? 'ok'
  const before = Math.max(1, at)
  const decideAt = ARRIVE + WORK + before * ROW + 300
  const landAt = decideAt + POINT + TRAVEL + LAND
  const fleetAt = landAt + FLEET
  const noteAt = fleetAt + NOTE

  useEffect(() => {
    if (inView) setSeen(true)
  }, [inView])
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref])

  /* Armed but not yet seen: the empty desk, so the story plays from its start when the reader reaches it. */
  useEffect(() => {
    if (motion && !seen) {
      setBeat(-1)
      setRows(0)
      setFill(BEFORE)
    }
  }, [motion, seen])

  useEffect(() => {
    if (!motion || !seen || !onScreen) return
    const ts: number[] = []
    const at$ = (ms: number, f: () => void) => ts.push(window.setTimeout(f, ms))
    setBeat(-1)
    setRows(0)
    setFill(BEFORE)
    setPoint(false)
    setPress(false)
    setAim(null)
    at$(ARRIVE, () => setBeat(0))
    at$(ARRIVE + WORK, () => setBeat(1))
    for (let i = 0; i < at; i++) at$(ARRIVE + WORK + i * ROW + 120, () => setRows(i + 1))
    at$(decideAt, () => setBeat(2))
    at$(decideAt + POINT, () => {
      /* Aim at the button where it sits at this width. */
      const d = desk.current?.getBoundingClientRect()
      const b = okBtn.current?.getBoundingClientRect()
      if (d && b) setAim({ x: b.left - d.left + b.width * 0.55, y: b.top - d.top + b.height * 0.6 })
      setPoint(true)
    })
    at$(decideAt + POINT + TRAVEL, () => setPress(true))
    at$(landAt, () => setBeat(3))
    for (let i = at; i < n; i++) at$(landAt + (i - at) * 240, () => setRows(i + 1))
    at$(landAt + 900, () => setPoint(false))
    at$(fleetAt, () => setBeat(4))
    at$(noteAt, () => setBeat(5))
    at$(noteAt + HOLD, () => setRun((r) => r + 1))
    return () => {
      ts.forEach((t) => window.clearTimeout(t))
      setBeat(LAST)
      setRows(n)
      setFill(1)
      setPoint(false)
      setPress(false)
      setAim(null)
    }
  }, [motion, seen, onScreen, run, at, n, decideAt, landAt, fleetAt, noteAt])

  /* The dock's counters and field climb from BEFORE to the full week as the fleet beat plays. */
  useEffect(() => {
    if (!motion || beat !== 4) return
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400)
      const e = 1 - Math.pow(1 - k, 3)
      setFill(BEFORE + (1 - BEFORE) * e)
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [motion, beat])

  const arrived = beat >= 0
  const landed = beat >= 3
  const done = press || landed
  const focus = beat === 0 || beat === 3 ? 'tool' : beat === 1 ? 'log' : beat === 2 ? 'toast' : beat === 4 ? 'dock' : 'none'
  const fleet = parts(scene.fleet)
  const lit = Math.round(CELLS * fill)
  const self = Math.floor(CELLS * BEFORE)
  const replay = () => {
    setRun((r) => r + 1)
    setRing((r) => r + 1)
  }

  return (
    <figure
      ref={ref}
      className={'rs' + (motion && seen ? ' is-live' : '') + (landed ? ' is-landed' : '') + (arrived ? ' is-arrived' : '')}
      data-beat={beat}
      data-focus={focus}
      data-tone={tone}
      data-armed={motion && !seen ? '' : undefined}
    >
      {/* Invented example rows: out of search snippets (as the consoles are) and out of llms-full.txt, which reads the
          caption instead (scripts/prerender.mjs). */}
      <div className="rs-screen" data-nosnippet="" data-llms="skip">
        <div className="rs-bar" aria-hidden="true">
          <span className="rs-bar__mark">
            <Mark size={13} />
          </span>
          <b>{appNames[scene.desk.tool.brand]}</b>
          <span>File</span>
          <span>Edit</span>
          <span className="rs-bar__hide">View</span>
          <span className="rs-bar__hide">Window</span>
          <span className="rs-bar__clock">{scene.desk.clock}</span>
        </div>

        <div className="rs-desk" ref={desk} key={`d-${run}`}>
          <section className="rs-win rs-tool" data-win="tool">
            <Tool tool={scene.desk.tool} arrived={arrived} landed={landed} done={scene.desk.toast.done} />
          </section>

          <aside className={'rs-toast' + (beat >= 2 ? ' is-in' : '') + (done ? ' is-done' : '')} data-win="toast">
            <span className="rs-toast__app">
              <span className="rs-av rs-av--agent" aria-hidden="true">
                <Mark size={12} />
              </span>
              <b>Obsession</b>
              <span className="rs-toast__kind">{scene.desk.toast.from}</span>
              <time>now</time>
            </span>
            <span className="rs-toast__title">{scene.desk.toast.title}</span>
            <span className="rs-toast__body">{scene.desk.toast.body}</span>
            <span className="rs-toast__acts">
              <span className="rs-toast__no">{scene.desk.toast.no}</span>
              <span className={'rs-toast__ok' + (press && !landed ? ' is-press' : '')} ref={okBtn}>
                {done ? (
                  <>
                    <Tick />
                    {scene.desk.toast.done}
                  </>
                ) : (
                  scene.desk.toast.ok
                )}
                {press && !landed && <i className="rs-click" aria-hidden="true" />}
              </span>
            </span>
          </aside>

          <section className="rs-win rs-log" data-win="log">
            <header className="rs-win__bar">
              <Dots />
              <span className="rs-app rs-app--ob" aria-hidden="true">
                <Mark size={11} />
              </span>
              <span className="rs-win__title">
                Obsession <span>·</span> {ui.log}
              </span>
              <span className={'rs-tag' + (scene.real ? ' rs-tag--real' : '')}>{scene.real ? ui.real : ui.example}</span>
            </header>
            <p className="rs-log__who">
              <span className="rs-live" aria-hidden="true" />
              {scene.who}
            </p>
            <ol className="rs-log__rows">
              {scene.rows.map((r, i) => (
                <li
                  className={'rs-row' + (i < rows ? ' is-in' : '') + (i === at ? ` is-found rs-row--${r.tone ?? 'ok'}` : '') + (r.tone && i !== at ? ` rs-row--${r.tone}` : '')}
                  key={`${r.at}-${i}`}
                >
                  <span className="rs-row__meta">
                    <time>{r.at}</time>
                    <span className="rs-row__kind">{r.kind}</span>
                  </span>
                  <span className="rs-row__text">{r.text}</span>
                </li>
              ))}
            </ol>
          </section>

          {motion && point && aim && (
            <span className="rs-pointer" style={{ ['--x' as string]: `${aim.x}px`, ['--y' as string]: `${aim.y}px` } as CSSProperties} aria-hidden="true">
              <svg viewBox="0 0 20 20">
                <path d="M4 2.5v13.2l3.4-3.1 2.4 5.2 2.2-1-2.4-5.1 4.6-.2z" />
              </svg>
            </span>
          )}
        </div>

        <div className="rs-dock" data-win="dock">
          <p className="rs-dock__stats">
            {fleet.map((p, i) =>
              p.n !== null ? (
                <span className="rs-stat" key={i}>
                  <b aria-hidden="true">{fmt(p.n * (i === fleet.length - 1 || fleet.length === 1 ? fill : 1))}</b>
                  {p.rest && <span aria-hidden="true">{p.rest}</span>}
                  <span className="sr-only">{p.text}</span>
                </span>
              ) : (
                <span className="rs-stat rs-stat--words" key={i}>
                  {p.text}
                </span>
              ),
            )}
            {scene.desk.value && (
              <span className="rs-stat rs-stat--value">
                <b>{scene.desk.value.n}</b>
                {scene.desk.value.label}
              </span>
            )}
          </p>
          <span className="rs-field" aria-hidden="true">
            {Array.from({ length: CELLS }, (_, i) => (
              <i
                key={i}
                className={(i < lit ? (tone === 'fail' && i % 11 === 5 ? 'is-miss' : 'is-on') : '') + (i === self ? ' is-self' : '')}
                style={{ ['--c' as string]: (i % 40) + Math.floor(i / 40) * 3 }}
              />
            ))}
          </span>
          <span className="rs-dock__end">
            <span className="rs-dock__built">{ui.built}</span>
            {motion && (
              <button type="button" className="rs-replay" onClick={replay} aria-label={`${ui.replay}: ${place}`}>
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M3.2 8a4.8 4.8 0 1 0 1.5-3.5" />
                  <path d="M3 2.6v2.6h2.6" />
                </svg>
                {ui.replay}
                {ring > 0 && <i className="rs-click" key={ring} aria-hidden="true" />}
              </button>
            )}
          </span>
        </div>
      </div>
      <p className={'rs-note' + (beat === LAST ? ' is-in' : '')}>
        <i aria-hidden="true" />
        <span>{scene.note}</span>
      </p>
      <figcaption className="rs-cap">{scene.caption}</figcaption>
    </figure>
  )
}

function Dots() {
  return (
    <span className="rs-dots" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  )
}

function Tick() {
  return (
    <svg className="rs-tick" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M3.5 8.5 6.5 11.5 12.5 4.5" />
    </svg>
  )
}

/* Which columns a narrow screen keeps: tablets the first three and the status, phones the first and the status. */
function colCls(i: number, status: number) {
  if (i === 0 || i === status) return undefined
  return i >= 3 ? 'rs-col--wide' : 'rs-col--mid'
}

/* A status pill: before the agent acts, then after. */
function Pill({ text, tone }: { text: string; tone: 'ok' | 'fail' | 'wait' | 'idle' }) {
  return <span className={`rs-pill rs-pill--${tone}`}>{text}</span>
}

function Bar({ title, url, app }: { title: string; url?: string; app: AppId }) {
  return (
    <header className="rs-win__bar">
      <Dots />
      <AppIcon app={app} />
      {url ? (
        <span className="rs-url">
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <rect x="4" y="7" width="8" height="6" rx="1.2" />
            <path d="M5.8 7V5.4a2.2 2.2 0 0 1 4.4 0V7" />
          </svg>
          {url}
        </span>
      ) : (
        <span className="rs-win__title">{title}</span>
      )}
    </header>
  )
}

/* The reader's own tool, by kind. `arrived` reveals the work; `landed` the result. */
function Tool({ tool, arrived, landed, done }: { tool: DeskTool; arrived: boolean; landed: boolean; done: string }) {
  const cls = (base: string, show: boolean) => base + (show ? ' is-in' : '')
  switch (tool.kind) {
    case 'mail':
      return (
        <>
          <Bar title={tool.app} app={tool.brand} />
          <div className="rs-mail">
            <ul className="rs-mail__list">
              <li className="rs-mail__folder">{tool.folder}</li>
              {tool.list.map((r, i) => (
                <li className={i === 0 ? cls('rs-mail__row is-on rs-arrive', arrived) : 'rs-mail__row'} key={`${i}-${r.subject}`}>
                  <span className="rs-mail__from">
                    {i === 0 && !landed && <i className="rs-unread" aria-hidden="true" />}
                    {r.from}
                    <time>{r.when}</time>
                  </span>
                  <span className="rs-mail__subj">{r.subject}</span>
                </li>
              ))}
            </ul>
            <article className={cls('rs-mail__open rs-arrive', arrived)}>
              <p className="rs-mail__h">{tool.open.subject}</p>
              <div className="rs-msg">
                <span className="rs-av" aria-hidden="true">
                  {tool.open.from.charAt(0)}
                </span>
                <div className="rs-msg__text">
                  <p className="rs-msg__meta">
                    <b>{tool.open.from}</b> <span>to {tool.open.to}</span>
                    <time>{tool.open.when}</time>
                  </p>
                  <p>{tool.open.body}</p>
                </div>
              </div>
              <div className={cls('rs-msg rs-msg--out rs-land', landed)}>
                <span className="rs-av rs-av--agent" aria-hidden="true">
                  <Mark size={12} />
                </span>
                <div className="rs-msg__text">
                  <p className="rs-msg__meta">
                    <b>{tool.reply.from}</b> <span className="rs-chip">AI agent</span>
                    <time>{tool.reply.when}</time>
                  </p>
                  <p>{tool.reply.body}</p>
                  <Done text={done} />
                </div>
              </div>
            </article>
          </div>
        </>
      )
    case 'chat': {
      const last = tool.messages.length - 1
      return (
        <>
          <Bar title={tool.app} app={tool.brand} />
          <div className={'rs-chat rs-chat--' + tool.style}>
            <p className="rs-chat__head">{tool.channel}</p>
            <ol className="rs-chat__list">
              {tool.messages.map((m, i) => (
                <li
                  className={cls('rs-say' + (m.agent ? ' rs-say--agent' : '') + (i === last && m.agent ? ' rs-land' : ' rs-arrive'), i === last && m.agent ? landed : arrived)}
                  key={i}
                >
                  <span className={'rs-av' + (m.agent ? ' rs-av--agent' : '')} aria-hidden="true">
                    {m.agent ? <Mark size={12} /> : m.from.charAt(0)}
                  </span>
                  <span className="rs-say__body">
                    <span className="rs-say__meta">
                      <b>{m.from}</b>
                      {m.agent && <span className="rs-chip">AI agent</span>}
                      <time>{m.when}</time>
                    </span>
                    <span className="rs-say__text">{m.text}</span>
                    {i === last && m.agent && <Done text={done} />}
                  </span>
                </li>
              ))}
            </ol>
            <p className="rs-chat__compose" aria-hidden="true">
              {tool.style === 'channel' ? `Message ${tool.channel.replace(/\s/g, '')}` : 'Text message'}
              <svg viewBox="0 0 16 16" focusable="false">
                <path d="M2.5 8 13.5 3l-3.6 10-2.3-4.1z" />
              </svg>
            </p>
          </div>
        </>
      )
    }
    case 'table':
      return (
        <>
          <Bar title={tool.app} app={tool.brand} />
          <div className="rs-table">
            <p className="rs-table__head">
              <b>{tool.title}</b>
              <span className="rs-search" aria-hidden="true">
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="7" cy="7" r="4.25" />
                  <path d="M10.2 10.2 13 13" />
                </svg>
                Search
              </span>
            </p>
            <div className="rs-table__scroll">
              <table>
                <thead>
                  <tr>
                    {tool.cols.map((c, i) => (
                      <th key={c} className={colCls(i, tool.status)}>
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {tool.rows.map((row, ri) => (
                    <tr key={ri} className={ri === 0 ? cls('is-hot rs-arrive', arrived) : undefined}>
                      {row.map((cell, ci) => {
                        const isStatus = ci === tool.status
                        const swap = ri === 0 && landed ? tool.change?.find((c) => c.col === ci) : undefined
                        if (isStatus && ri === 0) {
                          return (
                            <td key={ci} className={colCls(ci, tool.status)}>
                              <Pill text={landed ? tool.shift.after : tool.shift.before} tone={landed ? tool.shift.tone : 'wait'} />
                            </td>
                          )
                        }
                        const mark = cell.charAt(0)
                        const t = mark === '+' ? 'ok' : mark === '!' ? 'wait' : mark === 'x' && cell.charAt(1) === ' ' ? 'fail' : 'idle'
                        const text = swap ? swap.to : isStatus ? cell.replace(/^[+!]|^x /, '') : cell
                        return (
                          <td key={ci} className={colCls(ci, tool.status)}>
                            {isStatus ? <Pill text={text} tone={t} /> : text}
                          </td>
                        )
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )
    case 'term':
      return (
        <>
          <Bar title={tool.app} app={tool.brand} />
          <pre className="rs-term">
            {tool.lines.map((l, i) => {
              const late = l.tone === 'ok' || l.tone === 'fail'
              return (
                <span className={cls('rs-term__line' + (l.tone ? ` rs-term__line--${l.tone}` : '') + (late ? ' rs-land' : ' rs-arrive'), late ? landed : arrived)} key={i}>
                  {l.text}
                  {'\n'}
                </span>
              )
            })}
          </pre>
        </>
      )
    case 'page':
      return (
        <>
          <Bar title={tool.url} url={tool.url} app={tool.brand} />
          <div className={cls('rs-page rs-arrive', arrived)}>
            <p className="rs-page__title">{tool.title}</p>
            <dl className="rs-page__lines">
              {tool.lines.map((l) => (
                <div className="rs-page__line" key={l.label}>
                  <dt>{l.label}</dt>
                  <dd>{l.value}</dd>
                </div>
              ))}
            </dl>
            <p className="rs-page__shift">
              <Pill text={landed ? tool.shift.after : tool.shift.before} tone={landed ? tool.shift.tone : 'wait'} />
              <Done text={done} />
            </p>
          </div>
        </>
      )
    case 'call':
      return (
        <>
          <Bar title={tool.app} app={tool.brand} />
          <div className={cls('rs-call rs-arrive', arrived)}>
            <p className="rs-call__who">
              <span className="rs-av" aria-hidden="true">
                {tool.caller.charAt(0)}
              </span>
              <span>
                <b>{tool.caller}</b>
                <span>{tool.number}</span>
              </span>
              <span className="rs-wave" aria-hidden="true">
                {Array.from({ length: 14 }, (_, i) => (
                  <i key={i} style={{ ['--w' as string]: i, ['--h' as string]: `${30 + ((i * 37) % 70)}%` }} />
                ))}
              </span>
              <time>{tool.length}</time>
            </p>
            <ol className="rs-call__lines">
              {tool.lines.map((l, i) => (
                <li className={'rs-line rs-line--' + l.who} key={i}>
                  <span>{l.who === 'agent' ? 'Agent' : tool.caller.split(' ')[0]}</span>
                  {l.text}
                </li>
              ))}
            </ol>
            <p className="rs-page__shift">
              <Pill text={landed ? tool.shift.after : tool.shift.before} tone={landed ? tool.shift.tone : 'wait'} />
              <Done text={done} />
            </p>
          </div>
        </>
      )
  }
}

/* What the person's one decision did, on the result itself. */
function Done({ text }: { text: string }) {
  return (
    <span className="rs-done rs-land-chip">
      <Tick />
      {text}
    </span>
  )
}
