import { useId } from 'react'
import { Link } from 'react-router-dom'
import type { HomeProblem as Words } from '../../content/types'
import { HeroFilm } from '../herofilm/HeroFilm'
import './HomeProblem.css'

/* Home's problem and answer (#act), right after the hero. 29 Nov 2026 (Seun: the hero is "We turn AI agents into super
   agents, equipped for any job"; under it, "illustration of agents without obsession and with obsession, the pieces what
   they are, the blueprints, embodying super agents"): the heading says it, and one figure shows it frame by frame
   (components/persona/SuperAgent): an agent on its own, equipped by Obsession, then given blueprints. 30 Nov 2026: the
   figure is now the hero film (components/herofilm, generated from the mockup in _research/illus/home-hero-30nov): six
   example stories in four acts each. Then the links to every piece and every blueprint. Words: content/pages/home.ts (homeProblem). */

const Arrow = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)

/* The line under the heading may hold one link to a page of the site, written [text](/path). */
function withLink(text: string) {
  const m = /\[([^\]]+)\]\((\/[^)\s]+)\)/.exec(text)
  if (!m) return text
  return (
    <>
      {text.slice(0, m.index)}
      <Link className="h-pr__a" to={m[2]}>
        {m[1]}
      </Link>
      {text.slice(m.index + m[0].length)}
    </>
  )
}

export function HomeProblem({ problem, id, tone }: { problem: Words; id?: string; tone?: 'alt' }) {
  const hid = useId()
  const p = problem
  return (
    <section className="s-section h-pr" id={id} data-tone={tone} aria-labelledby={`${hid}-h`}>
      <div className="s-wrap">
        <div className="s-bp-head h-pr__head">
          <h2 className="s-bp-h" id={`${hid}-h`}>
            {p.heading.split(/(?<=\.)\s+/).map((l) => (
              <span className="h-pr__h-line" key={l}>
                {l}{' '}
              </span>
            ))}
          </h2>
          {p.line && <p className="s-bp-line">{withLink(p.line)}</p>}
        </div>

        <figure className="h-pr__fig">
          <HeroFilm label={p.caption} />
          <figcaption className="h-pr__cap">{p.caption}</figcaption>
        </figure>

        <p className="h-pr__links">
          {p.links.map((l) =>
            l.to.startsWith('/') ? (
              <Link key={l.to} className="h-pr__more" to={l.to}>
                {l.label}
                <Arrow />
              </Link>
            ) : (
              <a key={l.to} className="h-pr__more" href={l.to}>
                {l.label}
                <Arrow />
              </a>
            ),
          )}
        </p>
      </div>
    </section>
  )
}
