import { useEffect, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { kitUi } from '../../content/kits'
import { noCodePage as p } from '../../content/noCode'
import { recipe as competitors } from '../../content/recipes/competitor-tracking'
import { recipe as invoices } from '../../content/recipes/invoice-collector'
import { recipe as loads } from '../../content/recipes/load-tracking'
import { recipe as missedCalls } from '../../content/recipes/missed-call-text-back'
import { recipe as speedToLead } from '../../content/recipes/speed-to-lead-callback'
import type { Recipe } from '../../content/types'
import { useInView } from '../../hooks/useReveal'
import { PersonaGlyph } from '../persona/icons'
import { StageScene } from '../stage/StageScene'
import './NoCodeDesk.css'

/* The /no-code hero's picture (29 Nov 2026, Seun: "improve no code illustration to match same style as the use case and
   enterprise style"). One example company's teams, each running its blueprint, drawn as that team's own day on a desktop:
   the same desk the use case, team and blueprint pages carry (components/stage/StageScene), read straight from each
   blueprint's own scene, so the words never drift from the blueprint page. Team tabs above it; the desk plays its story
   (the work arrives, the one decision, the result, the fleet), then the next team's, for as long as it is on screen. A
   team the reader picks plays through, then the tour carries on. Off screen it waits. Reduced motion: no tour, and each
   desk shows finished. Team names and icons come from content/noCode.ts (console.teams). */

/* Each team's blueprint, by the team's id. */
const BY_TEAM: Record<string, Recipe> = {
  'front-desk': missedCalls,
  sales: speedToLead,
  finance: invoices,
  marketing: competitors,
  operations: loads,
}
/* Long enough for a desk's whole story and its note to land, before the desk would play it again. */
const TURN = 14000

export function NoCodeDesk() {
  const teams = p.console.teams.filter((t) => BY_TEAM[t.id]?.scene)
  const [at, setAt] = useState(0)
  const [motion, setMotion] = useState(false)
  const [round, setRound] = useState(0)
  const { ref, inView } = useInView<HTMLDivElement>(0.25)
  useEffect(() => setMotion(!window.matchMedia('(prefers-reduced-motion: reduce)').matches), [])

  /* Team by team while it is on screen. A pick restarts the clock, so the picked team plays through first. */
  useEffect(() => {
    if (!motion || !inView) return
    const t = window.setTimeout(() => setAt((i) => (i + 1) % teams.length), TURN)
    return () => window.clearTimeout(t)
  }, [at, round, motion, inView, teams.length])

  const pick = (i: number) => {
    setAt(i)
    setRound((r) => r + 1)
  }
  const team = teams[at]
  const r = BY_TEAM[team.id]

  return (
    <div ref={ref} className="ncd" data-reader={team.reader}>
      <div className="ncd-tabs" role="group" aria-label={p.console.pick}>
        {teams.map((t, i) => (
          <button key={t.id} type="button" className="ncd-tab" aria-pressed={i === at} data-reader={t.reader} onClick={() => pick(i)}>
            <span className="ncd-tab__ic" aria-hidden="true">
              <PersonaGlyph name={t.icon} />
            </span>
            <span className="ncd-tab__words">
              <b>{t.name}</b>
              <span>{BY_TEAM[t.id].name}</span>
            </span>
            {i === at && motion && inView && <i className="ncd-tab__prog" key={`${at}-${round}`} style={{ ['--turn' as string]: `${TURN}ms` } as CSSProperties} aria-hidden="true" />}
          </button>
        ))}
      </div>
      <div className="ncd-stage">
        <StageScene key={`${team.id}-${round}`} scene={r.scene!} ui={kitUi} place={team.name} />
      </div>
      <p className="ncd-more">
        <Link to={`/blueprints/${r.slug}`}>
          {r.name}
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M6 3.5 10.5 8 6 12.5" />
          </svg>
        </Link>
      </p>
    </div>
  )
}
