import { useId, useState, type PointerEvent } from 'react'
import { Link } from 'react-router-dom'
import { Crumbs } from '../components/Crumbs'
import { Mark } from '../components/Logo'
import { PersonaGlyph } from '../components/persona/icons'
import { Faq } from '../components/sections/Faq'
import { FinalCta } from '../components/sections/FinalCta'
import { StageScene } from '../components/stage/StageScene'
import { Signature } from '../components/superagents/Signature'
import { kitLinks } from '../content/kitPaths'
import { kitUi } from '../content/kits'
import { personas } from '../content/pieces/personas'
import { prices } from '../content/prices'
import { superAgentsPage as p, type Door, type Source, type WhatIf } from '../content/superAgents'
import { scenesA } from '../content/superAgents/scenes-a'
import { scenesB } from '../content/superAgents/scenes-b'
import { sellerScene } from '../content/superAgents/scene-seller'
import { signature } from '../content/superAgents/signature'
import './SuperAgents.css'

/* /super-agents: the super agent thesis (30 Nov 2026; plan: _research/seo/super-agents-29nov/PLAN.md, page 2). It reads
   as a white paper with pictures: the signature (one super agent, one job, five real windows, one log), why the work is
   leaving the chat, the borrowed login, what a super agent is, equip it, give it the job, eight what ifs from companies
   already leading with agents, the climb from a task to an AI employee to a firm to an economy of blueprints, what we
   believe, scale, the rules, where it goes, and two ways to start. Every picture is near real on the design system's
   tokens (premium-illustration); every price reads content/prices.ts; real companies appear only as "what if".
   Words: content/superAgents/index.ts. */

const scenes = { ...scenesA, ...scenesB }

const glow = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

const Chev = () => (
  <svg className="th-chev" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)
const Src = ({ s }: { s: Source }) => (
  <a className="th-src" href={s.href} rel="noopener" target="_blank">
    {s.label}
  </a>
)
const Head = ({ id, heading, line, kicker }: { id: string; heading: string; line?: string; kicker?: string }) => (
  <header className="th-head">
    {kicker && <p className="th-kicker">{kicker}</p>}
    <h2 className="th-h2" id={id}>
      {heading}
    </h2>
    {line && <p className="th-line">{line}</p>}
  </header>
)

/* The pieces an agent is equipped with, priced from the price file. */
const pieceRows = [
  { icon: 'mail' as const, name: 'Inbox', what: 'Its own address, for replies and codes', price: `${prices.inbox.amount} a month` },
  { icon: 'phone' as const, name: 'Phone number', what: 'Texts, calls and sign-in codes', price: `${prices.number.amount} a month` },
  { icon: 'chat' as const, name: 'Messaging', what: 'WhatsApp, iMessage, Slack and Telegram', price: `Slack and Telegram: ${prices.chat.amount.toLowerCase()}` },
  { icon: 'browser' as const, name: 'Browser', what: 'Stays signed in to the logins you give it', price: `${prices.browser.amount} an hour` },
  { icon: 'sandbox' as const, name: 'Sandbox', what: 'Runs the code its job needs', price: `${prices.sandbox.amount} an active vCPU hour` },
  { icon: 'retry' as const, name: 'Experience', what: 'Learns from every job and improves itself', price: 'Part of the persona' },
  { icon: 'record' as const, name: 'Persona and event log', what: 'One identity, and every step it takes', price: `${prices.persona.amount} while it waits` },
]

function Problem() {
  const card = (c: typeof p.problem.before, tone: 'bad' | 'good') => (
    <article className={`th-id th-id--${tone}`} onPointerMove={glow}>
      <p className="th-id__label">{c.label}</p>
      <header className="th-id__who">
        <span className={'th-av' + (tone === 'good' ? ' th-av--agent' : '')}>{tone === 'good' ? <Mark size={16} /> : 'DR'}</span>
        <span>
          <b>{c.name}</b>
          <span>{c.role}</span>
        </span>
      </header>
      <dl className="th-id__rows">
        {c.rows.map((r) => (
          <div key={r.k}>
            <dt>{r.k}</dt>
            <dd>
              <code>{r.v}</code>
              <span className="th-id__note">{r.note}</span>
            </dd>
          </div>
        ))}
      </dl>
    </article>
  )
  return (
    <div className="th-pair">
      {card(p.problem.before, 'bad')}
      <span className="th-pair__arrow" aria-hidden="true">
        <Chev />
      </span>
      {card(p.problem.after, 'good')}
    </div>
  )
}

function Equip() {
  return (
    <div className="th-equip">
      <div className="th-sheet" onPointerMove={glow}>
        <ul>
          {pieceRows.map((r) => (
            <li key={r.name}>
              <span className="th-ic" aria-hidden="true">
                <PersonaGlyph name={r.icon} />
              </span>
              <span className="th-sheet__name">
                <b>{r.name}</b>
                <span>{r.what}</span>
              </span>
              <span className="th-sheet__price">{r.price}</span>
            </li>
          ))}
        </ul>
        <p className="th-sheet__foot">
          {p.equip.pricesNote}{' '}
          <Link to="/pricing">
            See pricing
            <Chev />
          </Link>
        </p>
      </div>
      <figure className="th-code" aria-label="Creating a persona in code">
        <header className="rs-win__bar">
          <span className="rs-dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="rs-win__title">agent.ts</span>
        </header>
        <pre>
          <code>{personas.hero.code}</code>
        </pre>
      </figure>
    </div>
  )
}

function Jobs() {
  return (
    <ul className="th-jobs">
      {kitLinks.map((k) => (
        <li key={k.id} data-reader={k.reader}>
          <Link to={k.path} className="th-job" onPointerMove={glow}>
            <span className="th-ic th-ic--accent" aria-hidden="true">
              <PersonaGlyph name={k.icon} />
            </span>
            <b>{k.name}</b>
            <span>{k.line}</span>
            <Chev />
          </Link>
        </li>
      ))}
      <li className="th-jobs__own">
        <Link to={p.jobs.own.to} className="th-job th-job--own" onPointerMove={glow}>
          <span className="th-ic" aria-hidden="true">
            <PersonaGlyph name="person" />
          </span>
          <b>{p.jobs.own.title}</b>
          <span>{p.jobs.own.line}</span>
          <Chev />
        </Link>
      </li>
    </ul>
  )
}

function AtWork({ hid }: { hid: string }) {
  const [door, setDoor] = useState<Door>('run')
  const inDoor = p.whatIfs.filter((w) => w.door === door)
  const [pick, setPick] = useState<WhatIf['id']>('toast')
  const cur = (p.whatIfs.find((w) => w.id === pick && w.door === door) ?? inDoor[0]) as WhatIf
  const scene = scenes[cur.id]
  const labels = p.atWork.fiveLabels
  return (
    <div className="th-work">
      <div className="th-doors" role="tablist" aria-label="Doors">
        {p.atWork.doors.map((d) => (
          <button
            key={d.id}
            type="button"
            role="tab"
            aria-selected={d.id === door}
            aria-controls={`${hid}-wp`}
            className={'th-door' + (d.id === door ? ' is-on' : '')}
            onClick={() => {
              setDoor(d.id)
              setPick(p.whatIfs.find((w) => w.door === d.id)!.id)
            }}
          >
            <b>{d.name}</b>
            <span>{d.who}</span>
          </button>
        ))}
      </div>
      <div className="th-cos" role="group" aria-label="Companies">
        {inDoor.map((w) => (
          <button key={w.id} type="button" className={'th-co' + (w.id === cur.id ? ' is-on' : '')} aria-pressed={w.id === cur.id} onClick={() => setPick(w.id)}>
            What if · {w.company}
          </button>
        ))}
      </div>
      <div className="th-wp" id={`${hid}-wp`} role="tabpanel">
        <div className="th-wp__intro">
          <p className="th-credit">
            {cur.credit} <Src s={cur.source} />
          </p>
          <h3 className="th-h3">{cur.whatIf}</h3>
        </div>
        <StageScene key={cur.id} scene={scene} ui={kitUi} place={cur.company} />
        <dl className="th-five">
          {(Object.keys(labels) as (keyof typeof labels)[]).map((k) => (
            <div key={k}>
              <dt>{labels[k]}</dt>
              <dd>{cur.five[k]}</dd>
            </div>
          ))}
          <div className="th-five__when">
            <dt>When</dt>
            <dd>{cur.when}</dd>
          </div>
        </dl>
      </div>
      {/* Every what if as words, so each is read without a click. */}
      <ul className="th-ifs">
        {p.whatIfs.map((w) => (
          <li key={w.id}>
            <button
              type="button"
              className={'th-if' + (w.id === cur.id ? ' is-on' : '')}
              onClick={() => {
                setDoor(w.door)
                setPick(w.id)
                document.getElementById(`${hid}-wp`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }}
            >
              <span className="th-if__co">{w.company}</span>
              <span className="th-if__q">{w.whatIf}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Sellers() {
  const s = p.sellers
  return (
    <div className="th-sell">
      <ol className="th-built">
        {s.built.map((b) => (
          <li key={b.company}>
            <b className="th-built__co">{b.company}</b>
            <span className="th-built__what">{b.built}</span>
            <span className="th-built__res">
              {b.result} <Src s={b.source} />
            </span>
          </li>
        ))}
      </ol>
      <p className="th-built__note">{s.builtNote}</p>
      <StageScene scene={sellerScene} ui={kitUi} place="Calder" />
      <div className="th-org">
        <header>
          <h3 className="th-h3">{s.further.heading}</h3>
          <p>{s.further.line}</p>
        </header>
        <ul className="th-roles">
          {s.further.roles.map((r) => (
            <li key={r.role} onPointerMove={glow}>
              <b>{r.role}</b>
              <span>{r.does}</span>
              <span className="th-roles__kpi">{r.kpi}</span>
            </li>
          ))}
        </ul>
        <ul className="th-across">
          {s.further.across.map((x) => (
            <li key={x.name}>
              <b>{x.name}</b>
              <span>{x.line}</span>
            </li>
          ))}
        </ul>
        <div className="th-further__side">
          <p>{s.further.data}</p>
          <p className="th-further__rules">{s.further.rules}</p>
        </div>
      </div>
      <ol className="th-sell__scale">
        {s.scale.map((x) => (
          <li key={x.n}>
            <b>{x.n}</b>
            <span>{x.who}</span>
          </li>
        ))}
      </ol>
      <p className="th-prose">{s.north}</p>
      <p className="th-when">{s.when}</p>
      <Link to={s.link.to} className="th-more">
        {s.link.label}
        <Chev />
      </Link>
    </div>
  )
}

function Ladder() {
  const l = p.ladder
  const bp = signature.persona.blueprints
  const visual = (id: string) => {
    if (id === 'task')
      return (
        <ol className="th-mini th-mini--log">
          {signature.log.rows.slice(1, 5).map((r) => (
            <li key={r.event + r.at}>
              <time>{r.at}</time>
              <code>{r.event}</code>
            </li>
          ))}
        </ol>
      )
    if (id === 'employee')
      return (
        <div className="th-mini th-mini--emp" data-reader="founders">
          <header>
            <span className="th-av th-av--agent">
              <Mark size={14} />
            </span>
            <span>
              <b>Juno</b>
              <span>AI agent · accounts payable</span>
            </span>
          </header>
          <ul>
            {bp.map((b) => (
              <li key={b.slug} data-reader={b.reader}>
                <i aria-hidden="true" />
                {b.name}
              </li>
            ))}
          </ul>
        </div>
      )
    if (id === 'firm')
      return (
        <div className="th-mini th-mini--firm">
          <p className="th-mini__title">{l.firm.company}</p>
          <ul>
            {l.firm.members.map((m) => (
              <li key={m.initials} className={m.agent ? 'is-agent' : ''}>
                <span className={'th-av' + (m.agent ? ' th-av--agent' : '')}>{m.initials}</span>
                <span>
                  <b>{m.name}</b>
                  <span>{m.role}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="th-mini__foot">{l.firm.foot}</p>
        </div>
      )
    return (
      <div className="th-mini th-mini--store">
        <div className="th-free">
          <p className="th-mini__title">{l.freelancer.who}</p>
          <p className="th-free__n">
            <b>{l.freelancer.count}</b>
            <span>{l.freelancer.label}</span>
          </p>
          <span className="th-free__field" aria-hidden="true">
            {Array.from({ length: 48 }, (_, k) => (
              <i key={k} className={k % 11 === 3 ? 'is-on' : ''} />
            ))}
          </span>
          <p className="th-mini__foot">{l.freelancer.line}</p>
        </div>
        <p className="th-mini__title">{l.store.label}</p>
        <ul>
          {l.store.listings.map((s) => (
            <li key={s.initials}>
              <span className="th-av">{s.initials}</span>
              <span>
                <b>{s.name}</b>
                <span>{s.by}</span>
                <span className="th-mini__line">{s.line}</span>
              </span>
              <span className="th-mini__price">{s.price}</span>
            </li>
          ))}
        </ul>
        <p className="th-mini__foot">{l.store.foot}</p>
      </div>
    )
  }
  return (
    <>
      <ol className="th-ladder">
        {l.rungs.map((r, k) => (
          <li key={r.id} className="th-rung">
            <div className="th-rung__words">
              <p className="th-rung__step">
                <span>{k + 1}</span>
                {r.step}
              </p>
              <h3 className="th-h3">{r.title}</h3>
              <p>{r.line}</p>
              <p className="th-when">{r.when}</p>
            </div>
            <div className="th-rung__pic" onPointerMove={glow}>
              {visual(r.id)}
            </div>
          </li>
        ))}
      </ol>
      <div className="th-econ">
        <blockquote className="th-quote">
          <p>{l.shopify.text}</p>
          <Src s={l.shopify.source} />
        </blockquote>
        <div className="th-apps">
          <h3 className="th-h3">{l.apps.title}</h3>
          <p>{l.apps.line}</p>
        </div>
      </div>
    </>
  )
}

export function SuperAgents() {
  const hid = useId()
  return (
    <>
      <section className="s-section th-hero" aria-labelledby={`${hid}-h`}>
        <div className="s-wrap th-hero__in">
          <Crumbs className="th-crumbs" />
          <div className="ob-anim-hero">
            <p className="th-pill">{p.hero.pill}</p>
            <h1 className="th-h1" id={`${hid}-h`}>
              {p.hero.headline}
            </h1>
            <p className="th-sub">{p.hero.sub}</p>
            <div className="th-act">
              <a className="ob-btn ob-btn--lg" href={p.hero.primary.to}>
                <span className="ob-btn-label">{p.hero.primary.label}</span>
              </a>
              <Link className="ob-btn ob-btn--lg ob-btn--secondary" to={p.hero.secondary.to}>
                <span className="ob-btn-label">{p.hero.secondary.label}</span>
              </Link>
            </div>
            <p className="th-by">{p.hero.byline}</p>
          </div>
        </div>
        <div className="s-wrap s-wrap--wide th-sig">
          <Signature />
        </div>
      </section>

      <section className="s-section th-sec" data-tone="alt" aria-labelledby={`${hid}-1`}>
        <div className="s-wrap">
          <Head id={`${hid}-1`} heading={p.shift.heading} line={p.shift.line} />
          <ul className="th-stats">
            {p.shift.stats.map((s) => (
              <li key={s.value} className="th-stat" onPointerMove={glow}>
                <b>{s.value}</b>
                <span>{s.label}</span>
                <Src s={s.source} />
              </li>
            ))}
          </ul>
          <p className="th-prose">{p.shift.walmart}</p>
        </div>
      </section>

      <section className="s-section th-sec" aria-labelledby={`${hid}-2`}>
        <div className="s-wrap">
          <Head id={`${hid}-2`} heading={p.problem.heading} line={p.problem.line} />
          <Problem />
        </div>
      </section>

      <section className="s-section th-sec" data-tone="alt" aria-labelledby={`${hid}-3`}>
        <div className="s-wrap">
          <Head id={`${hid}-3`} heading={p.definition.heading} />
          <blockquote className="th-def">
            <p>{p.definition.general}</p>
            <p className="th-def__ours">{p.definition.ours}</p>
            <Link to={p.definition.link.to} className="th-more">
              {p.definition.link.label}
              <Chev />
            </Link>
          </blockquote>
          <ol className="th-pillars">
            {p.definition.pillars.map((x, k) => (
              <li key={x.title}>
                <Link to={x.to} className="th-pillar" onPointerMove={glow}>
                  <span className="th-pillar__n">{k + 1}</span>
                  <b>{x.title}</b>
                  <span>{x.line}</span>
                  <Chev />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="s-section th-sec" id="equip" aria-labelledby={`${hid}-4`}>
        <div className="s-wrap">
          <Head id={`${hid}-4`} heading={p.equip.heading} line={p.equip.line} />
          <Equip />
        </div>
      </section>

      <section className="s-section th-sec" data-tone="alt" id="jobs" aria-labelledby={`${hid}-5`}>
        <div className="s-wrap">
          <Head id={`${hid}-5`} heading={p.jobs.heading} line={p.jobs.line} />
          <Jobs />
        </div>
      </section>

      <section className="s-section th-sec" id="what-if" aria-labelledby={`${hid}-6`}>
        <div className="s-wrap s-wrap--wide">
          <Head id={`${hid}-6`} heading={p.atWork.heading} line={p.atWork.line} />
          <AtWork hid={hid} />
        </div>
      </section>

      <section className="s-section th-sec" data-tone="alt" id="sellers" aria-labelledby={`${hid}-s`}>
        <div className="s-wrap s-wrap--wide">
          <Head id={`${hid}-s`} heading={p.sellers.heading} line={p.sellers.line} />
          <Sellers />
        </div>
      </section>

      <section className="s-section th-sec" id="ladder" aria-labelledby={`${hid}-7`}>
        <div className="s-wrap">
          <Head id={`${hid}-7`} heading={p.ladder.heading} line={p.ladder.line} />
          <Ladder />
        </div>
      </section>

      <section className="s-section th-sec" id="beliefs" aria-labelledby={`${hid}-8`}>
        <div className="s-wrap">
          <Head id={`${hid}-8`} heading={p.beliefs.heading} line={p.beliefs.line} />
          <ol className="th-beliefs">
            {p.beliefs.items.map((b, k) => (
              <li key={b.title}>
                <span className="th-beliefs__n">{String(k + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="th-h3">{b.title}</h3>
                  <p>
                    {b.line} {b.source && <Src s={b.source} />}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="s-section th-sec" data-tone="alt" id="scale" aria-labelledby={`${hid}-9`}>
        <div className="s-wrap">
          <Head id={`${hid}-9`} heading={p.scale.heading} line={p.scale.line} />
          <ol className="th-scale">
            {p.scale.steps.map((s, k) => (
              <li key={s.n} style={{ ['--k' as string]: k }}>
                <span className="th-scale__bar" aria-hidden="true" />
                <b>{s.n}</b>
                <span>{s.who}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="s-section th-sec" id="rules" aria-labelledby={`${hid}-10`}>
        <div className="s-wrap">
          <Head id={`${hid}-10`} heading={p.rules.heading} line={p.rules.line} />
          <div className="th-rules">
            {[p.rules.today, p.rules.designed].map((c, k) => (
              <div key={c.label} className={'th-rule' + (k ? ' th-rule--next' : '')} onPointerMove={glow}>
                <p className="th-rule__label">{c.label}</p>
                <ul>
                  {c.items.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="s-section th-sec" data-tone="alt" id="north-star" aria-labelledby={`${hid}-11`}>
        <div className="s-wrap">
          <Head id={`${hid}-11`} heading={p.north.heading} line={p.north.line} />
          <ol className="th-road">
            {p.north.road.map((r) => (
              <li key={r.when}>
                <b>{r.when}</b>
                <span>{r.what}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="s-section th-sec" id="start" aria-labelledby={`${hid}-12`}>
        <div className="s-wrap">
          <Head id={`${hid}-12`} heading={p.start.heading} />
          <div className="th-start">
            {[p.start.dev, p.start.team].map((c, k) => (
              <div key={c.title} className="th-door-card" data-reader={k ? 'founders' : 'developers'} onPointerMove={glow}>
                <h3 className="th-h3">{c.title}</h3>
                <p>{c.line}</p>
                <Link className={'ob-btn' + (k ? ' ob-btn--secondary' : '')} to={c.cta.to}>
                  <span className="ob-btn-label">{c.cta.label}</span>
                </Link>
              </div>
            ))}
          </div>
          <p className="th-prose th-diy">{p.start.diy}</p>
          <nav className="th-read" aria-label={p.read.heading}>
            <h3 className="th-h3">{p.read.heading}</h3>
            <ul>
              {p.read.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to}>
                    {l.label}
                    <Chev />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <p className="th-foot">{p.foot}</p>
        </div>
      </section>

      <Faq faq={p.faq} id="questions" className="s-faq--ruled" />
      <FinalCta final={p.final} id="join" />
    </>
  )
}
