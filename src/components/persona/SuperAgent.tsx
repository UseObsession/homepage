import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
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

/* Home's signature picture (29 Nov 2026, Seun's asks through the day: "agents without obsession and with obsession, the
   pieces what they are, the blueprints, embodying super agents"; "you lost the blueprint colour ... make the point";
   "not show what will come when it's on its own"; "showing scale and power and up to 50"; "the ability for the agent to
   improve itself and learn"; "it still playing and moving"; "select a blueprint, it shows a different, or two, or a
   combination ... and it boosts ... hover and texture"; "the 1 to 100 million animation is clunky").

   One agent, Juno, in four frames:
   1. On its own: it can plan, write and decide; nothing else is there, and the event log shows the work it can't do.
   2. Equipped by Obsession: seven parts dock around it one by one (email, phone, messaging, browser, sandbox, event log,
      experience), each joined to it by a spoke; its own address and number fill in.
   3. A super agent: a pointer presses "Add all to Juno" and three blueprints from three types light in their colours and
      charge its ring. Each card is also a switch: the reader adds one, two or all three, and the ring, the glow, the
      status and the event log follow the choice, with a boost each time a job is added.
   4. One or 100 million: the same super agent as a fleet. One eased count runs from 1 to 100 million while the field
      lights in a wave out from Juno and the ladder's steps light as the count passes them.

   Playback: it plays while it is on screen and stops off screen (its loops pause too), picking up again when it returns;
   it loops. A frame or a blueprint the reader picks holds for a few seconds, then the tour carries on; the play control
   pauses it for good. The camera bar: the frame's subject leans in (1.06 at most) and the rest steps back, one pointer
   with a ring, a hairline note per frame. Hover: a soft light follows the cursor across every card, and a hovered piece
   lights its spoke. The prerender, no-script readers and reduced motion get frame 3 finished with all three blueprints.
   Words: content/pages/home.ts (homeProblem.agent). */

const REDUCE = '(prefers-reduced-motion: reduce)'
/* Where the stage stacks (SuperAgent.css). */
const PHONE = '(max-width: 960px)'
const ORDER: SuperAgentFrame[] = ['alone', 'equipped', 'super', 'scale']
const T = {
  alone: { fail: 400, failGap: 450, note: 1800, len: 4800 },
  equipped: { piece: 350, pieceGap: 260, log: 2400, logGap: 450, note: 3100, len: 5800 },
  super: { point: 950, press: 1850, slot: 2050, slotGap: 520, note: 4100, len: 7600 },
  scale: { start: 450, run: 4200, note: 4900, len: 8200 },
}
/* A picked frame or blueprint holds this long, then the tour carries on. */
const HOLD_PICK = 6500
/* The fleet's field: 14 by 9, Juno at the centre, lit in rings out from it. */
const COLS = 14
const ROWS = 9
const CELLS = COLS * ROWS
const SELF = Math.floor(ROWS / 2) * COLS + Math.floor(COLS / 2)
const RANK = (() => {
  const d = Array.from({ length: CELLS }, (_, k) => {
    const dx = (k % COLS) - (SELF % COLS)
    const dy = Math.floor(k / COLS) - Math.floor(SELF / COLS)
    return { k, d: Math.hypot(dx, dy * 1.15) + ((k * 7919) % 13) / 40 }
  })
  const r = new Array<number>(CELLS)
  d.sort((a, b) => a.d - b.d).forEach((x, i) => (r[x.k] = i))
  return r
})()
/* The ladder's numbers, for the count. */
const LADDER = [1, 100, 100_000, 10_000_000, 100_000_000]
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
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
/* The count, shown the way people say it: 1, 340, 52,000, 3.4 million, 100 million. */
function say(n: number) {
  if (n >= 1_000_000) {
    const m = n / 1_000_000
    return `${m >= 10 ? Math.round(m) : m.toFixed(1).replace(/\.0$/, '')} million`
  }
  if (n >= 10_000) return (Math.round(n / 1000) * 1000).toLocaleString('en-US')
  if (n >= 1000) return (Math.round(n / 100) * 100).toLocaleString('en-US')
  return Math.round(n).toLocaleString('en-US')
}
/* A soft light that follows the cursor across a card. */
const glow = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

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

type View = { frame: SuperAgentFrame; fails: number; lit: number; chosen: boolean[]; logs: number; prog: number; note: boolean; point: boolean; press: boolean }

export function SuperAgent({ w }: { w: Words }) {
  const bps = w.blueprints.filter((b) => bySlug[b.slug])
  const all = bps.map(() => true)
  const none = bps.map(() => false)
  const full = (frame: SuperAgentFrame, chosen: boolean[] = all): View => ({
    frame,
    fails: w.fails.length,
    lit: frame === 'alone' ? 0 : w.pieces.length,
    chosen: frame === 'super' || frame === 'scale' ? chosen : none,
    logs: 99,
    prog: frame === 'scale' ? 1 : 0,
    note: true,
    point: false,
    press: false,
  })
  const start: View = { frame: 'alone', fails: 0, lit: 0, chosen: none, logs: 0, prog: 0, note: false, point: false, press: false }
  const [v, setV] = useState<View>(() => full('super'))
  const [motion, setMotion] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const [picked, setPicked] = useState(false)
  const [pickId, setPickId] = useState(0)
  const [paused, setPaused] = useState(false)
  const [from, setFrom] = useState<SuperAgentFrame>('alone')
  const [run, setRun] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const add = useRef<HTMLButtonElement>(null)
  const [aim, setAim] = useState<{ x: number; y: number } | null>(null)

  /* Phones (the SEO council, 29 Nov 2026: the frames moved the page under the reader, a layout shift of 0.13 against
     Google's 0.1). There the stage stacks the agent, its parts and the blueprints, so each frame is a different height.
     There the parts and then the blueprints take turns in the space under the agent, and the stage holds the height of
     the taller of the two, measured once per width on hidden copies (every part docked, every blueprint in); the fleet
     sits over it, as on a desktop. */
  /* The frames before a super agent are shorter than that held height, so on a phone their agent sits in the middle of
     the stage, moved there with a transform, which never moves the page. */
  const centre = () => {
    const st = stage.current
    if (!st) return
    if (!window.matchMedia(PHONE).matches) return void st.style.removeProperty('--sa-y')
    const cs = getComputedStyle(st)
    let bottom = parseFloat(cs.paddingTop)
    for (const c of Array.from(st.children) as HTMLElement[]) {
      const s = getComputedStyle(c)
      if (s.position === 'absolute' || s.display === 'none') continue
      bottom = Math.max(bottom, c.offsetTop + c.offsetHeight)
    }
    const free = st.clientHeight - parseFloat(cs.paddingBottom) - bottom
    st.style.setProperty('--sa-y', `${Math.max(0, Math.round(free / 2))}px`)
  }
  const chosenKey = v.chosen.join('')
  useLayoutEffect(centre, [v.frame, v.lit, chosenKey])

  useLayoutEffect(() => {
    const st = stage.current
    const box = root.current
    if (!st || !box || !box.parentElement) return
    const phone = window.matchMedia(PHONE)
    let width = -1
    const fit = () => {
      if (!phone.matches) {
        st.style.minHeight = ''
        width = -1
        return
      }
      if (box.clientWidth === width) return
      width = box.clientWidth
      const tall = (frame: SuperAgentFrame) => {
        const ghost = document.createElement('div')
        ghost.className = 'sa'
        ghost.dataset.frame = frame
        ghost.setAttribute('aria-hidden', 'true')
        ghost.style.cssText = `position:absolute;top:0;left:0;width:${width}px;visibility:hidden;pointer-events:none`
        const copy = st.cloneNode(true) as HTMLElement
        copy.style.minHeight = ''
        copy.querySelectorAll('.sa-piece').forEach((p) => p.classList.add('is-lit'))
        copy.querySelectorAll('.sa-bp').forEach((p) => p.classList.add('is-in'))
        ghost.appendChild(copy)
        box.parentElement!.appendChild(ghost)
        const h = copy.getBoundingClientRect().height
        ghost.remove()
        return h
      }
      st.style.minHeight = `${Math.ceil(Math.max(tall('equipped'), tall('super')))}px`
      centre()
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(box)
    phone.addEventListener('change', fit)
    document.fonts?.ready.then(() => {
      width = -1
      fit()
    })
    return () => {
      ro.disconnect()
      phone.removeEventListener('change', fit)
    }
  }, [])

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
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  /* The tour: the frames in turn from `from`, then again from the start, for as long as the figure is on screen. */
  useEffect(() => {
    if (!motion || !onScreen || picked || paused) return
    const ts: number[] = []
    let raf = 0
    const at = (ms: number, f: () => void) => ts.push(window.setTimeout(f, ms))
    const set = (p: Partial<View>) => setV((x) => ({ ...x, ...p }))
    const blank = { note: false, point: false, press: false, prog: 0, logs: 0 }
    let t0 = 0
    for (let i = ORDER.indexOf(from); i < ORDER.length; i++) {
      const f = ORDER[i]
      const t = t0
      if (f === 'alone') {
        at(t, () => setV(start))
        for (let k = 0; k < w.fails.length; k++) at(t + T.alone.fail + k * T.alone.failGap, () => set({ fails: k + 1, logs: k + 1 }))
        at(t + T.alone.note, () => set({ note: true }))
        t0 += T.alone.len
      } else if (f === 'equipped') {
        at(t, () => set({ ...blank, frame: 'equipped', lit: 0, chosen: none }))
        for (let k = 0; k < w.pieces.length; k++) at(t + T.equipped.piece + k * T.equipped.pieceGap, () => set({ lit: k + 1 }))
        for (let k = 0; k < w.log.equipped.length; k++) at(t + T.equipped.log + k * T.equipped.logGap, () => set({ logs: k + 1 }))
        at(t + T.equipped.note, () => set({ note: true }))
        t0 += T.equipped.len
      } else if (f === 'super') {
        at(t, () => set({ ...blank, frame: 'super', lit: w.pieces.length, chosen: none }))
        at(t + T.super.point, () => {
          const r = root.current?.getBoundingClientRect()
          const b = add.current?.getBoundingClientRect()
          if (r && b) setAim({ x: b.left - r.left + b.width * 0.5, y: b.top - r.top + b.height * 0.6 })
          set({ point: true })
        })
        at(t + T.super.press, () => set({ press: true }))
        for (let k = 0; k < bps.length; k++) at(t + T.super.slot + k * T.super.slotGap, () => set({ chosen: bps.map((_, j) => j <= k), logs: k + 1 }))
        at(t + T.super.press + 900, () => set({ point: false }))
        at(t + T.super.note, () => set({ note: true }))
        t0 += T.super.len
      } else {
        at(t, () => set({ ...blank, frame: 'scale', lit: w.pieces.length, chosen: all, logs: 99 }))
        at(t + T.scale.start, () => {
          const s0 = performance.now()
          const tick = (now: number) => {
            const k = Math.min(1, (now - s0) / T.scale.run)
            set({ prog: ease(k) })
            if (k < 1) raf = requestAnimationFrame(tick)
          }
          raf = requestAnimationFrame(tick)
        })
        at(t + T.scale.note, () => set({ note: true }))
        t0 += T.scale.len
      }
    }
    at(t0, () => {
      setFrom('alone')
      setRun((n) => n + 1)
    })
    return () => {
      ts.forEach((x) => window.clearTimeout(x))
      cancelAnimationFrame(raf)
    }
    // The words are fixed; the tour restarts when it is seen again, loops, or resumes after a pick.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motion, onScreen, picked, paused, run, from])

  /* What the reader picked holds, then the tour carries on from the next frame. */
  useEffect(() => {
    if (!motion || !picked || paused || !onScreen) return
    const t = window.setTimeout(() => setPicked(false), HOLD_PICK)
    return () => window.clearTimeout(t)
  }, [motion, picked, pickId, paused, onScreen])

  const next = (f: SuperAgentFrame) => ORDER[(ORDER.indexOf(f) + 1) % ORDER.length]
  const hold = () => {
    setPicked(true)
    setPickId((n) => n + 1)
  }
  const pick = (f: SuperAgentFrame) => {
    hold()
    setV(full(f))
    setFrom(next(f))
  }
  /* A blueprint card is a switch: one, two or all three. */
  const choose = (k: number) => {
    hold()
    setV((x) => {
      const base = x.frame === 'super' || x.frame === 'scale' ? x.chosen : none
      return full('super', base.map((c, j) => (j === k ? !c : c)))
    })
    setFrom('scale')
  }
  const addAll = () => {
    hold()
    setV(full('super'))
    setFrom('scale')
  }
  const toggle = () => {
    if (paused) {
      setPaused(false)
      setPicked(false)
    } else {
      setPaused(true)
      setV((x) => full(x.frame, x.frame === 'super' ? x.chosen : all))
      setFrom(next(v.frame))
    }
  }

  const frame = v.frame
  const on = frame !== 'alone'
  const giver = (label: string) => w.pieces.findIndex((p) => p.name === label)
  const equipped = on && v.lit >= w.pieces.length
  const sup = frame === 'super' || frame === 'scale'
  const picks = bps.filter((_, k) => sup && v.chosen[k])
  const n = picks.length
  const status = frame === 'alone' ? w.status.alone : !equipped ? w.status.alone : n === 0 ? w.status.equipped : n === 1 ? w.status.one : w.status[frame].replace('{n}', String(n))
  const tone = n > 0 ? 'super' : equipped ? 'ok' : 'warn'
  const note = w.frames.find((f) => f.id === frame)?.note ?? ''
  const touring = motion && !picked && !paused && onScreen
  const holding = motion && picked && !paused && onScreen

  /* Juno's ring, glow and the big number take the colours of the blueprints it has, in order. */
  const cols = picks.map((b) => `var(--s-accent-${readerOf[b.slug] ?? 'developers'})`)
  const paint = {
    ['--c1' as string]: cols[0] ?? 'var(--ob-text-2)',
    ['--ring' as string]: cols.length ? `conic-gradient(${cols.map((c, i) => `${c} ${(i * 100) / cols.length}% ${((i + 1) * 100) / cols.length}%`).join(', ')})` : 'none',
    ['--aura' as string]: cols.length ? `conic-gradient(from 200deg, ${[...cols, cols[0]].join(', ')})` : 'none',
    ['--grad' as string]: cols.length ? `linear-gradient(95deg, ${(cols.length > 1 ? cols : [cols[0], cols[0]]).join(', ')})` : 'none',
  } as CSSProperties

  /* The count for frame 4, on a log scale so every step of the ladder gets its moment. */
  const count = Math.pow(10, 8 * v.prog)
  const rungAt = LADDER.reduce((r, x, i) => (count >= x * 0.999 ? i : r), 0)
  const rung = w.scale.steps[rungAt]
  const litCells = Math.round(CELLS * v.prog)
  const fleetCols = (picks.length ? picks : bps).map((b) => readerOf[b.slug])

  const logRows =
    frame === 'alone'
      ? w.fails.map((f) => ({ at: '', name: '', text: f, kind: 'fail' as const }))
      : frame === 'equipped'
        ? w.log.equipped.map((e) => ({ ...e, kind: 'ok' as const }))
        : picks.length
          ? picks.map((b) => ({ ...b.event, kind: 'ok' as const }))
          : [{ at: '', name: '', text: w.log.pick, kind: 'pick' as const }]

  return (
    <div ref={root} className={'sa' + (motion ? ' is-live' : '')} data-frame={frame} data-tone={tone} data-on={onScreen ? 'true' : 'false'} style={paint}>
      <div className="sa-controls">
        <div className="sa-rail" role="group" aria-label={w.label}>
          {w.frames.map((f, k) => (
            <button key={f.id} type="button" className="sa-tab" aria-pressed={frame === f.id} onClick={() => pick(f.id)}>
              <span className="sa-tab__n">{k + 1}</span>
              <span className="sa-tab__t">{f.tab}</span>
              {(touring || holding) && frame === f.id && (
                <i className="sa-tab__prog" key={`${run}-${pickId}-${f.id}-${holding ? 'hold' : 'play'}`} style={{ ['--dur' as string]: `${holding ? HOLD_PICK : T[f.id].len}ms` } as CSSProperties} aria-hidden="true" />
              )}
            </button>
          ))}
        </div>
        {motion && (
          <button type="button" className="sa-play" onClick={toggle} aria-label={paused ? w.controls.play : w.controls.pause} title={paused ? w.controls.play : w.controls.pause}>
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              {paused ? <path d="M5.5 3.8v8.4l6.6-4.2z" /> : <path d="M5.5 4v8M10.5 4v8" />}
            </svg>
          </button>
        )}
      </div>

      <div ref={stage} className="sa-stage">
        {/* The agent, with its parts in orbit around it. */}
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
                <Link className={'sa-piece sa-lux' + (k < v.lit ? ' is-lit' : '')} to={p.to} onPointerMove={glow}>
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

          <article className="sa-core sa-lux" aria-label={`${w.name}, ${w.role}`} data-charged={n} onPointerMove={glow}>
            <span className="sa-aura" key={`aura-${n}`} aria-hidden="true" />
            <span className={'sa-av' + (on ? ' is-own' : '')} aria-hidden="true">
              <span className="sa-av__in">{on ? <Mark size={20} /> : w.name.charAt(0)}</span>
            </span>
            <span className="sa-name">
              <b>{w.name}</b>
              <span>{w.role}</span>
            </span>
            <span className="sa-status" key={`status-${n}`}>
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
                <i key={b.slug} data-reader={readerOf[b.slug]} className={sup && v.chosen[k] ? 'is-in' : ''} />
              ))}
            </span>
          </article>
        </div>

        {/* The blueprints: whole jobs, each in its type's colour. Each card is a switch. */}
        <div className="sa-shelf">
          <div className="sa-shelf__head">
            <p className="sa-label">{w.blueprintsLabel}</p>
            <button ref={add} type="button" className={'sa-add' + (n === bps.length ? ' is-done' : '') + (v.press && touring ? ' is-press' : '')} onClick={addAll}>
              {n === bps.length ? <Tick /> : <Plus />}
              {n === bps.length ? w.added : w.add}
              {v.press && touring && <i className="rs-click" aria-hidden="true" />}
            </button>
          </div>
          <ul className="sa-bps">
            {bps.map((b, k) => {
              const inn = sup && v.chosen[k]
              const name = bySlug[b.slug].name
              return (
                <li key={b.slug}>
                  <div className={'sa-bp sa-lux' + (inn ? ' is-in' : '')} data-reader={readerOf[b.slug]} onPointerMove={glow}>
                    <button type="button" className="sa-bp__toggle" aria-pressed={inn} onClick={() => choose(k)}>
                      <span className="sa-bp__name">
                        {name}
                        <span className="sa-switch" aria-hidden="true">
                          <i />
                        </span>
                      </span>
                      <span className="sa-bp__line">
                        <span className="sa-bp__what">{bySlug[b.slug].line}</span>
                        <span className="sa-bp__now">
                          <i aria-hidden="true" />
                          {b.result}
                        </span>
                      </span>
                      <span className="sr-only">{w.toggle}</span>
                    </button>
                    <Link className="sa-bp__open" to={`/blueprints/${b.slug}`} title={w.open}>
                      <span className="sr-only">{`${w.open}: ${name}`}</span>
                      <Chev />
                    </Link>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        {/* The ladder in words, outside the fleet, which is hidden from screen readers until its frame. */}
        <p className="sr-only">{w.scale.steps.map((x) => `${x.n}: ${x.who}`).join('. ')}</p>

        {/* At scale: the same super agent as a fleet. */}
        <div className="sa-fleet" aria-hidden={frame !== 'scale'}>
          <div className="sa-fleet__words">
            <p className="sa-label">{w.scale.label}</p>
            <p className="sa-fleet__n" aria-hidden="true">
              {say(count)}
            </p>
            <p className="sa-fleet__who">{rung.who}</p>
            <ol className="sa-ladder">
              {w.scale.steps.map((x, k) => (
                <li key={x.n} className={v.prog > 0 && k <= rungAt ? 'is-in' : ''}>
                  {x.n}
                </li>
              ))}
            </ol>
            <p className="sa-fleet__line">{w.scale.line}</p>
            <p className="sa-fleet__built">{w.scale.built}</p>
          </div>
          <span className="sa-field" aria-hidden="true">
            {Array.from({ length: CELLS }, (_, k) => (
              <i key={k} data-reader={fleetCols[k % fleetCols.length]} className={(RANK[k] < litCells ? 'is-on' : '') + (k === SELF ? ' is-self' : '')} />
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
            <li key={`${frame}-${e.text}`} className={(k < v.logs ? 'is-in' : '') + ` is-${e.kind}`}>
              {e.kind === 'ok' ? (
                <>
                  <time>{e.at}</time>
                  <span className="sa-log__name">{e.name}</span>
                  <span className="sa-log__text">{e.text}</span>
                </>
              ) : (
                <>
                  {e.kind === 'fail' ? <Cross /> : <Plus />}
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

      {motion && v.point && aim && touring && (
        <span className="rs-pointer sa-pointer" style={{ ['--x' as string]: `${aim.x}px`, ['--y' as string]: `${aim.y}px` } as CSSProperties} aria-hidden="true">
          <svg viewBox="0 0 20 20">
            <path d="M4 2.5v13.2l3.4-3.1 2.4 5.2 2.2-1-2.4-5.1 4.6-.2z" />
          </svg>
        </span>
      )}
    </div>
  )
}
