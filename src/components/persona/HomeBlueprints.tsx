import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { catalog } from '../../content/catalog'
import { kitLinks } from '../../content/kitPaths'
import { kits } from '../../content/kits'
import type { HomeBlueprints as Words } from '../../content/types'
import { PersonaGlyph } from './icons'
import './HomeBlueprints.css'

/* Home's blueprints (#blueprints). 30 Nov 2026 (Seun: "simplify ... the title is abstract and why it's there ... don't
   like the highlighted ones ... make it interactive but smaller ... the cards interactive and premium, not as long, but
   progressive disclosure"): one job picker. The list names each job in plain words, in the clean n8n read's order (what
   pays back first leads); picking one opens its panel beside the list: the job as a sentence, how far it scales, its
   first blueprints (each linking its page) and the link to all of them on the type's page. The last item is the
   reader's own job. Every panel is in the HTML (inactive ones hidden), so crawlers follow every link. A tab list with
   arrow keys; on a phone a tap brings the panel into view. Words: content/pages/home.ts (homeBlueprints); each type's name,
   icon and page from content/kitPaths, its blueprints from content/kits, each blueprint's name from its own file.
   Later the same day (Seun: "make these hover interactive, texture, and it automoves ... on the right beat"): on a wide
   screen the picker moves to the next job on a steady beat, one job every two bars of the film's 120 BPM, with a line
   filling under the open job; pointing at the picker holds it, moving the pointer over a job opens it, and a click or a
   key hands it to the reader for good. It moves only while on screen, never on phones (the panel sits under the list
   there) and never under reduced motion. Each job carries the site's dot texture and its reader's glow when open or
   pointed at. */

const SHOW = 4
const BEAT = 4000 // two bars at 120 BPM, the film's tempo
const nameOf = Object.fromEntries(catalog.recipes.map((r) => [r.slug, r.name]))
const slugsOf = Object.fromEntries(kits.map((k) => [k.id, (k.blueprints?.slugs ?? []).filter((s) => nameOf[s])]))

const Chev = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)
const Plus = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M8 3.5v9M3.5 8h9" />
  </svg>
)

type Kit = (typeof kitLinks)[number]

export function HomeBlueprints({ words, id, tone }: { words: Words; id?: string; tone?: 'alt' }) {
  const hid = useId()
  const types = words.order.map((t) => kitLinks.find((l) => l.id === t)).filter((k): k is Kit => !!k)
  const items: (Kit | null)[] = [...types, ...(words.own ? [null] : [])]
  const [on, setOn] = useState(0)
  const [auto, setAuto] = useState(true) // false once the reader clicks or uses the keys
  const [held, setHeld] = useState(false) // the pointer or focus is inside the picker
  const [live, setLive] = useState(false) // on screen, on a wide screen, motion allowed
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const box = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const el = box.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const wide = window.matchMedia('(min-width: 901px)')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let seen = false
    const sync = () => setLive(seen && wide.matches && !still.matches)
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; sync() }, { threshold: 0.35 })
    io.observe(el)
    wide.addEventListener('change', sync)
    still.addEventListener('change', sync)
    return () => { io.disconnect(); wide.removeEventListener('change', sync); still.removeEventListener('change', sync) }
  }, [])
  useEffect(() => {
    if (!auto || held || !live) return
    const t = window.setTimeout(() => setOn((o) => (o + 1) % items.length), BEAT)
    return () => window.clearTimeout(t)
  }, [on, auto, held, live, items.length])
  const moving = auto && live

  const ordered = (k: Kit) => {
    const own = slugsOf[k.id] ?? []
    const lead = (words.lead[k.id] ?? []).filter((s) => own.includes(s))
    return [...lead, ...own.filter((s) => !lead.includes(s))]
  }
  const move = (e: KeyboardEvent, i: number) => {
    const n = items.length
    const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key]
    if (to === undefined) return
    e.preventDefault()
    const j = (to + n) % n
    setAuto(false)
    setOn(j)
    tabs.current[j]?.focus()
  }
  // A real pointer move over a job opens it (a page scrolling under a still pointer doesn't).
  const point = (e: PointerEvent, i: number) => {
    if (e.pointerType === 'mouse' && (e.movementX || e.movementY) && i !== on) setOn(i)
  }
  // On a phone the panel sits under the list, so a tap brings it into view.
  const pick = (i: number) => {
    setAuto(false)
    setOn(i)
    if (typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches)
      requestAnimationFrame(() => document.getElementById(`${hid}-p${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' }))
  }

  return (
    <section className="s-section h-bp" id={id} data-tone={tone} aria-labelledby={`${hid}-h`}>
      <div className="s-wrap">
        <div className="h-bp__head">
          <div className="s-bp-head">
            <h2 className="s-bp-h" id={`${hid}-h`}>
              {words.heading}
            </h2>
            <p className="s-bp-line">{words.line}</p>
          </div>
          <Link className="h-bp__all" to={words.all.to}>
            {words.all.label}
            <Chev className="h-bp__chev" />
          </Link>
        </div>

        <div
          ref={box}
          className={'h-bp__picker' + (moving ? ' is-moving' : '') + (held ? ' is-held' : '')}
          onPointerEnter={(e) => e.pointerType === 'mouse' && setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node | null) && setHeld(false)}
        >
          <div className="h-bp__tabs" role="tablist" aria-orientation="vertical" aria-labelledby={`${hid}-h`}>
            {items.map((k, i) => (
              <button
                key={k ? k.id : 'own'}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`${hid}-t${i}`}
                aria-selected={i === on}
                aria-controls={`${hid}-p${i}`}
                tabIndex={i === on ? 0 : -1}
                className={'h-bp__tab' + (k ? '' : ' h-bp__tab--own')}
                data-reader={k?.reader}
                onClick={() => pick(i)}
                onKeyDown={(e) => move(e, i)}
                onPointerMove={(e) => point(e, i)}
              >
                <span className="h-bp__cic" aria-hidden="true">
                  {k ? <PersonaGlyph name={k.icon} /> : <Plus />}
                </span>
                <span className="h-bp__tl">{k ? (words.jobs?.[k.id]?.label ?? k.name) : words.own?.label}</span>
                <Chev className="h-bp__chev" />
                {i === on && moving && (
                  <span className="h-bp__beat" aria-hidden="true">
                    <i key={on} />
                  </span>
                )}
              </button>
            ))}
          </div>

          {items.map((k, i) => {
            if (!k && words.own) {
              const o = words.own
              return (
                <div key="own" className="h-bp__panel h-bp__panel--own" role="tabpanel" id={`${hid}-p${i}`} aria-labelledby={`${hid}-t${i}`} hidden={i !== on}>
                  <p className="h-bp__eye">{o.label}</p>
                  <p className="h-bp__pt">{o.title}</p>
                  <p className="h-bp__pl">{o.line}</p>
                  <Link className="ob-btn h-bp__cta" to={o.cta.to}>
                    <span className="ob-btn-label">{o.cta.label}</span>
                    <Chev className="h-bp__chev" />
                  </Link>
                </div>
              )
            }
            if (!k) return null
            const j = words.jobs?.[k.id]
            const slugs = ordered(k)
            return (
              <div key={k.id} className="h-bp__panel" role="tabpanel" id={`${hid}-p${i}`} aria-labelledby={`${hid}-t${i}`} hidden={i !== on} data-reader={k.reader}>
                <p className="h-bp__eye">
                  <span className="h-bp__pic" aria-hidden="true">
                    <PersonaGlyph name={k.icon} />
                  </span>
                  {`${k.name} · ${slugs.length} ${slugs.length === 1 ? words.unit.one : words.unit.many}`}
                </p>
                <p className="h-bp__pt">{j?.title ?? words.lines[k.id] ?? k.line}</p>
                {j && <p className="h-bp__scale">{j.scale}</p>}
                <ul className="h-bp__list">
                  {slugs.slice(0, SHOW).map((s) => (
                    <li key={s}>
                      <Link className="h-bp__item" to={`/blueprints/${s}`}>
                        <span>{nameOf[s]}</span>
                        <Chev className="h-bp__chev" />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link className="h-bp__more" to={k.path}>
                  {(words.allOf ?? 'All {n} blueprints').replace('{n}', String(slugs.length))}
                  <Chev className="h-bp__chev" />
                </Link>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
