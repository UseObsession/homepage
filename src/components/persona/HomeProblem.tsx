import { useId } from 'react'
import { Link } from 'react-router-dom'
import type { HomeProblem as Words } from '../../content/types'
import { SuperAgent } from './SuperAgent'
import './HomeProblem.css'

/* Home's problem and answer (#act), right after the hero. 29 Nov 2026 (Seun: the hero is "We turn AI agents into super
   agents, equipped for any job"; under it, "illustration of agents without obsession and with obsession, the pieces what
   they are, the blueprints, embodying super agents"): the heading says it, and one figure shows it frame by frame
   (components/persona/SuperAgent): an agent on its own, equipped by Obsession, then given blueprints. Then the links to
   every piece and every blueprint. 30 Nov 2026 (James: "keep the existing simple one with the tree illustration under the
   hero"): the four-frame picture is back here, heading on the left like every section; the hero film moved down the page
   (components/herofilm/HomeFilm); the links under the picture stay off (Seun: not needed). Words: content/pages/home.ts
   (homeProblem). */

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
          <SuperAgent w={p.agent} />
          <figcaption className="h-pr__cap">{p.caption}</figcaption>
        </figure>

      </div>
    </section>
  )
}
