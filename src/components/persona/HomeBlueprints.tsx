import { useEffect, useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { catalog } from '../../content/catalog'
import { kitLinks } from '../../content/kitPaths'
import { kits } from '../../content/kits'
import type { HomeBlueprints as Words } from '../../content/types'
import { useInView } from '../../hooks/useReveal'
import { PersonaGlyph } from './icons'
import './HomeBlueprints.css'

/* Home's blueprints (#blueprints, 22 Nov 2026). On the 22 Nov call the kits became six types of blueprints, and Home
   keeps one blueprints section: each type a card (its icon, name, what the agent does and how many blueprints it holds,
   linking the type's page), its first blueprints as rows that link their own pages, and the link to every blueprint.
   Every link carries the site's learn-more cue: a chevron that steps right on hover. Each card wears its type's reader
   colour, as James's blueprint tiles did: a faint glow from its top corner and the colour on its icon (styles/accents.css). The cards rise in order once, when
   the grid enters the view; nothing moves under prefers-reduced-motion, and nothing hides before the page's script arms
   the grid. Words: content/pages/home.ts (homeBlueprints); each type's name and line from content/kitPaths, its
   blueprints from content/kits, each blueprint's name from its own file. 29 Nov 2026: the order of the cards, the blueprints
   each leads with and the card lines follow the clean n8n read (what builders build most and buyers pay for first).
   30 Nov 2026 (James: "reduce/redo this to link to those pages"; Seun: combine it with the teams section, and add that
   readers can make their own blueprint): the three types that pay back first lead as cards, each naming its first
   blueprints; a card for the reader's own blueprint follows; the other six types are one row of links to their pages. Later the same day (Seun: the names alone read abstract) each
   of the six is the job it does, with how far it scales, and its type's name under it. */

const SHOW = 3
const nameOf = Object.fromEntries(catalog.recipes.map((r) => [r.slug, r.name]))
const slugsOf = Object.fromEntries(kits.map((k) => [k.id, (k.blueprints?.slugs ?? []).filter((s) => nameOf[s])]))

const Chev = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)

export function HomeBlueprints({ words, id, tone }: { words: Words; id?: string; tone?: 'alt' }) {
  const hid = useId()
  const { ref, inView } = useInView<HTMLUListElement>(0.12)
  const [armed, setArmed] = useState(false)
  useEffect(() => {
    if (!inView) setArmed(true)
  }, [inView])
  const types = words.order.map((id) => kitLinks.find((l) => l.id === id)).filter((k): k is (typeof kitLinks)[number] => !!k)
  const top = types.slice(0, words.feature ?? types.length)
  const rest = types.slice(top.length)
  const ordered = (id: string) => {
    const own = slugsOf[id] ?? []
    const lead = (words.lead[id as keyof typeof words.lead] ?? []).filter((s) => own.includes(s))
    return [...lead, ...own.filter((s) => !lead.includes(s))]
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

        <ul ref={ref} className={'h-bp__grid' + (inView ? ' is-in' : '')} data-armed={armed ? '' : undefined}>
          {top.map((k, i) => {
            const slugs = ordered(k.id)
            return (
              <li className="h-bp__card" key={k.id} style={{ ['--i' as string]: i }} data-reader={k.reader}>
                <Link className="h-bp__type" to={k.path}>
                  <span className="h-bp__ic" aria-hidden="true">
                    <PersonaGlyph name={k.icon} />
                  </span>
                  <span className="h-bp__words">
                    <span className="h-bp__name">{k.name}</span>
                    <span className="h-bp__count">{`${slugs.length} ${slugs.length === 1 ? words.unit.one : words.unit.many}`}</span>
                  </span>
                  <Chev className="h-bp__chev" />
                </Link>
                <p className="h-bp__line">{words.lines[k.id] ?? k.line}</p>
                <p className="h-bp__names">{slugs.slice(0, SHOW).map((s) => nameOf[s]).join(' · ')}</p>
              </li>
            )
          })}
          {words.own && (
            <li className="h-bp__card h-bp__card--own" style={{ ['--i' as string]: top.length }}>
              <Link className="h-bp__type" to={words.own.to}>
                <span className="h-bp__ic" aria-hidden="true">
                  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                    <path d="M8 3.5v9M3.5 8h9" />
                  </svg>
                </span>
                <span className="h-bp__words">
                  <span className="h-bp__name">{words.own.name}</span>
                </span>
                <Chev className="h-bp__chev" />
              </Link>
              <p className="h-bp__line">{words.own.line}</p>
            </li>
          )}
        </ul>

        {rest.length > 0 && (
          <nav className="h-bp__others" aria-label={words.others}>
            <p className="h-bp__olbl">{words.others}</p>
            <ul className="h-bp__jobs">
              {rest.map((k) => {
                const j = words.jobs?.[k.id]
                return (
                  <li key={k.id} data-reader={k.reader}>
                    <Link className="h-bp__job" to={k.path}>
                      <span className="h-bp__cic" aria-hidden="true">
                        <PersonaGlyph name={k.icon} />
                      </span>
                      <span className="h-bp__jw">
                        <span className="h-bp__jt">{j?.title ?? k.name}</span>
                        <span className="h-bp__jm">{j ? (<>{k.name} · <span className="h-bp__js">{j.scale}</span></>) : (words.lines[k.id] ?? k.line)}</span>
                      </span>
                      <Chev className="h-bp__chev" />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>
        )}
      </div>
    </section>
  )
}
