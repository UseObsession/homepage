import { useEffect, useId, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { catalog } from '../../content/catalog'
import type { HomeTeams as Words } from '../../content/types'
import { describe } from '../../content/describe'
import { useInView } from '../../hooks/useReveal'
import { DescribeJob } from '../describe/DescribeJob'
import { Mark } from '../Logo'
import { AppIcon, appByName } from '../stage/AppIcon'
import '../stage/StageScene.css'
import { PersonaGlyph } from './icons'
import './HomeTeams.css'

/* Home's section for teams that don't write code (#teams, 23 Nov 2026). Seun: will non-technical teams understand they
   can use blueprints to do great things; give them a section that's clear to anyone and shows them the whole of
   Obsession. The reader picks their team, and one blueprint's window teaches the three steps in order: the blueprint
   they'd pick, the job as one plain sentence with the blanks they fill in, and the message that lands where they work,
   with the KPIs it moves under it. Then what every blueprint comes with (its own phone number, inbox and browser, proof,
   results where you work, the rules it keeps), and the two doors.

   Motion explains the order: the steps arrive one after another and each blank fills in turn, once when the window first
   enters the view and again when the reader picks another team. Under prefers-reduced-motion nothing moves; before the
   page's script runs the first team shows whole and every word is in the page. Each team wears its reader colour
   (styles/accents.css). Words: content/pages/home.ts (homeTeams); each blueprint's name and line from its own file. */

const bySlug = Object.fromEntries(catalog.recipes.map((r) => [r.slug, r]))

const Chev = ({ className }: { className: string }) => (
  <svg className={className} viewBox="0 0 16 16" aria-hidden="true" focusable="false">
    <path d="M6 3.5 10.5 8 6 12.5" />
  </svg>
)

/* A numeral never ends a line apart from its word ("48 hours", "3 new patients"). */
const tie = (s: string) => s.replace(/(\d) /g, '$1\u00a0')

const d = (n: number) => ({ ['--d' as string]: n }) as CSSProperties

/* The dock's count climbs from here as the result lands, and the tour waits this long on each team's finished picture. */
const BEFORE = 0.86
const TOUR_HOLD = 4600
/* "2,400 leads a week" -> 2400 and "leads a week"; a part that doesn't open on a number stays as words. */
function parts(fleet: string) {
  return fleet.split(' · ').map((p) => {
    const m = /^(\d[\d,]*)(\s.*)?$/.exec(p.trim())
    return m ? { n: Number(m[1].replace(/,/g, '')), rest: (m[2] ?? '').trim(), text: p } : { n: null, rest: p, text: p }
  })
}
const fmt = (n: number) => Math.round(n).toLocaleString('en-US')

export function HomeTeams({ words, id, tone }: { words: Words; id?: string; tone?: 'alt' }) {
  const hid = useId()
  const [i, setI] = useState(0)
  const { ref, inView } = useInView<HTMLDivElement>(0.15)
  const [armed, setArmed] = useState(false)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    if (inView) setSeen(true)
    else if (!seen) setArmed(true)
  }, [inView, seen])

  /* The reader's own job is the entry after the teams (words.own); its window plays the describe picture. */
  const own = !!words.own && i >= words.teams.length
  const t = words.teams[Math.min(i, words.teams.length - 1)]
  const bp = bySlug[t.slug]
  let blank = 0
  const blanks = t.sentence.filter((p) => typeof p !== 'string').length

  /* The story's clock (29 Nov 2026): the steps rise, the blanks fill, the pointer presses Run it, the result lands in the
     team's own tool and the dock's count climbs. Then, until the reader picks a team, the tour moves to the next one while
     the window is on screen. */
  const fillEnd = (3 + blanks) * 120 + 460
  const tPoint = fillEnd + 450
  const tPress = tPoint + 900
  const tLand = tPress + 280
  const tFleet = tLand + 700
  const times = { ['--t-point' as string]: `${tPoint}ms`, ['--t-press' as string]: `${tPress}ms`, ['--t-land' as string]: `${tLand}ms` } as CSSProperties
  const [motion, setMotion] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const [picked, setPicked] = useState(false)
  const [run, setRun] = useState(0)
  const [fill, setFill] = useState(1)
  const played = seen && motion
  useEffect(() => setMotion(!window.matchMedia('(prefers-reduced-motion: reduce)').matches), [])
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.2 })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, i])
  useEffect(() => {
    if (!motion || !seen || own) return
    setFill(BEFORE)
    let raf = 0
    const go = window.setTimeout(() => {
      const t0 = performance.now()
      const tick = (now: number) => {
        const k = Math.min(1, (now - t0) / 1300)
        setFill(BEFORE + (1 - BEFORE) * (1 - Math.pow(1 - k, 3)))
        if (k < 1) raf = requestAnimationFrame(tick)
      }
      raf = requestAnimationFrame(tick)
    }, tFleet)
    return () => {
      window.clearTimeout(go)
      cancelAnimationFrame(raf)
      setFill(1)
    }
  }, [motion, seen, own, i, run, tFleet])
  useEffect(() => {
    if (!motion || !seen || !onScreen || picked) return
    const n = words.teams.length
    const next = window.setTimeout(() => {
      setI((x) => (x + 1) % n)
      setRun((r) => r + 1)
    }, tFleet + TOUR_HOLD)
    return () => window.clearTimeout(next)
  }, [motion, seen, onScreen, picked, i, run, tFleet, words.teams.length])
  const scale = parts(t.scale)

  return (
    <section className="s-section h-tm" id={id} data-tone={tone} aria-labelledby={`${hid}-h`}>
      <div className="s-wrap">
        <div className="s-bp-head h-tm__head">
          <h2 className="s-bp-h" id={`${hid}-h`}>
            {words.heading}
          </h2>
          <p className="s-bp-line">{words.line}</p>
        </div>

        <div className="h-tm__grid">
          <div className="h-tm__teams" role="group" aria-label={words.teamsLabel}>
            <p className="h-tm__teams-label" aria-hidden="true">
              {words.teamsLabel}
            </p>
            {words.teams.map((x, n) => (
              <button key={x.id} type="button" className="h-tm__team" aria-pressed={n === i} onClick={() => { setPicked(true); setI(n) }} data-reader={x.reader}>
                <i className="h-tm__team-mark" aria-hidden="true" />
                <span className="h-tm__team-words">
                  <b>{x.name}</b>
                  <span>{bySlug[x.slug]?.name}</span>
                </span>
              </button>
            ))}
            {words.own && (
              <button type="button" className="h-tm__team h-tm__team--own" aria-pressed={own} onClick={() => { setPicked(true); setI(words.teams.length) }} data-reader="founders">
                <i className="h-tm__team-mark" aria-hidden="true" />
                <span className="h-tm__team-words">
                  <b>{words.own.name}</b>
                  <span>{words.own.sub}</span>
                </span>
              </button>
            )}
          </div>

          <div className="h-tm__main">
            <div
              ref={ref}
              className={'h-tm__screen rs-screen' + (seen ? ' is-in' : '') + (played ? ' is-played' : '')}
              data-armed={armed ? '' : undefined}
              data-reader={own ? 'founders' : t.reader}
              style={own ? undefined : times}
              role="group"
              aria-label={own && words.own ? words.own.name : `${t.name}: ${bp?.name ?? ''}`}
              key={`s-${i}-${run}`}
            >
              <div className="rs-bar" aria-hidden="true">
                <span className="rs-bar__mark">
                  <Mark size={13} />
                </span>
                <b>Obsession</b>
                <span>File</span>
                <span>Edit</span>
                <span className="rs-bar__hide">View</span>
                <span className="rs-bar__hide">Window</span>
                <span className="rs-bar__clock">{own ? '' : t.result.at}</span>
              </div>

              <div className={'h-tm__desk' + (own ? ' h-tm__desk--own' : '')}>
                <div className="h-tm__win">
                  <div className="h-tm__bar">
                    <span className="h-tm__dots" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="h-tm__ob" aria-hidden="true">
                      <Mark size={11} />
                    </span>
                    <span className="h-tm__crumb">
                      Blueprints<span aria-hidden="true">/</span>
                      <b>{own && words.own ? words.own.crumb : bp?.name}</b>
                    </span>
                    <span className="h-tm__tag">{words.exampleTag}</span>
                  </div>

                  {own ? (
                    <div className="h-tm__body h-tm__body--own" key="own">
                      <div className="h-tm__step">
                        <DescribeJob examples={[describe.examples[0]]} chrome={false} />
                      </div>
                    </div>
                  ) : (
                    <div className="h-tm__body" key={t.id}>
                      <div className="h-tm__step">
                        <p className="h-tm__label h-tm__anim" style={d(0)}>
                          <span className="h-tm__n">1</span>
                          {words.steps.pick}
                        </p>
                        {bp && (
                          <Link className="h-tm__bp h-tm__anim" style={d(1)} to={`/blueprints/${t.slug}`}>
                            <span className="h-tm__bp-words">
                              <b>{bp.name}</b>
                              <span>{bp.line}</span>
                            </span>
                            <span className="h-tm__bp-open">
                              {words.open}
                              <Chev className="h-tm__chev" />
                            </span>
                          </Link>
                        )}
                      </div>

                      <div className="h-tm__step">
                        <p className="h-tm__label h-tm__anim" style={d(2)}>
                          <span className="h-tm__n">2</span>
                          {words.steps.fill}
                        </p>
                        <p className="h-tm__sentence">
                          {t.sentence.map((p, n) =>
                            typeof p === 'string' ? (
                              <span key={n}>{tie(p)}</span>
                            ) : (
                              <mark key={n} className="h-tm__blank h-tm__anim" style={d(3 + blank++)}>
                                {tie(p.v)}
                              </mark>
                            ),
                          )}
                        </p>
                        {t.note && <p className="h-tm__note">{t.note}</p>}
                        <p className="h-tm__run h-tm__anim" style={d(3 + blanks)}>
                          <span className="h-tm__go">
                            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                              <path d="M5 3.5v9l7-4.5z" />
                            </svg>
                            {words.run}
                            <i className="rs-click h-tm__ring" aria-hidden="true" />
                            {motion && (
                              <span className="h-tm__pointer" aria-hidden="true">
                                <svg viewBox="0 0 20 20">
                                  <path d="M4 2.5v13.2l3.4-3.1 2.4 5.2 2.2-1-2.4-5.1 4.6-.2z" />
                                </svg>
                              </span>
                            )}
                          </span>
                        </p>
                      </div>
                    </div>
                  )}
                </div>

                {!own && (
                  <div className="h-tm__tool rs-win">
                    <div className="rs-win__bar">
                      <span className="rs-dots" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                      {appByName(t.result.app) && <AppIcon app={appByName(t.result.app)!} />}
                      <span className="rs-win__title">{`${t.result.app} · ${t.result.where}`}</span>
                    </div>
                    <div className="h-tm__msg">
                      <p className="h-tm__label">
                        <span className="h-tm__n">3</span>
                        {words.steps.get}
                      </p>
                      <div className="h-tm__post">
                        <span className="rs-av rs-av--agent" aria-hidden="true">
                          <Mark size={12} />
                        </span>
                        <div className="h-tm__post-body">
                          <p className="h-tm__msg-head">
                            <b>Obsession</b>
                            <span className="rs-chip">App</span>
                            <span className="h-tm__at">{t.result.at}</span>
                          </p>
                          <p className="h-tm__msg-title">{t.result.title}</p>
                          <ul className="h-tm__lines">
                            {t.result.lines.map((l) => (
                              <li key={l.text} data-tone={l.tone}>
                                <i aria-hidden="true" />
                                {tie(l.text)}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <ol className="h-tm__feed">
                        {t.feed.map((f, n) => (
                          <li key={f.a} data-tone={f.tone} style={{ ['--f' as string]: n }}>
                            <i aria-hidden="true" />
                            <b>{f.a}</b>
                            <span>{f.b}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}
              </div>

              {!own && (
                <div className="rs-dock h-tm__dock">
                  <p className="rs-dock__stats">
                    {scale.map((part, n) =>
                      part.n !== null ? (
                        <span className="rs-stat" key={n}>
                          <b aria-hidden="true">{fmt(part.n * (n === scale.length - 1 ? fill : 1))}</b>
                          {part.rest && <span aria-hidden="true">{part.rest}</span>}
                          <span className="sr-only">{part.text}</span>
                        </span>
                      ) : (
                        <span className="rs-stat rs-stat--words" key={n}>
                          {part.text}
                        </span>
                      ),
                    )}
                  </p>
                  <span className="rs-field" aria-hidden="true">
                    {Array.from({ length: 80 }, (_, n) => (
                      <i key={n} className={n < Math.round(80 * fill) ? (t.result.lines.some((l) => l.tone === 'fail') && n % 13 === 6 ? 'is-miss' : 'is-on') : ''} style={{ ['--c' as string]: (n % 40) + Math.floor(n / 40) * 3 }} />
                    ))}
                  </span>
                  <span className="rs-dock__end">
                    <span className="rs-dock__built">{words.built}</span>
                  </span>
                </div>
              )}
            </div>

            {!own && (
              <>
                <p className="h-tm__formats">
                  <span className="h-tm__formats-label">{words.formats.label}</span>
                  <span className="h-tm__row">
                    {words.formats.items.map((f) => (
                      <span key={f} className="h-tm__format">
                        {appByName(f) && <AppIcon app={appByName(f)!} size={14} />}
                        {f}
                      </span>
                    ))}
                  </span>
                </p>
                <p className="h-tm__kpis" data-reader={t.reader}>
                  <span className="h-tm__kpis-label">{words.kpisLabel}</span>
                  <span className="h-tm__row">
                    {t.kpis.map((k) => (
                      <span key={k} className="h-tm__kpi">
                        {k}
                      </span>
                    ))}
                  </span>
                </p>
              </>
            )}
          </div>
        </div>

        <div className="h-tm__inc">
          <p className="h-tm__inc-h">{words.includes.heading}</p>
          <ul className="h-tm__inc-list">
            {words.includes.items.map((it) => (
              <li key={it.name} className="h-tm__inc-item">
                <span className="h-tm__inc-ic" aria-hidden="true">
                  <PersonaGlyph name={it.icon} />
                </span>
                <span className="h-tm__inc-words">
                  <b>{it.name}</b>
                  <span>{it.line}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="h-tm__ctas">
          <Link className="ob-btn h-tm__cta" to={words.primary.to}>
            {words.primary.label}
            <Chev className="h-tm__chev" />
          </Link>
          <a className="ob-btn ob-btn--secondary h-tm__cta" href={words.secondary.to}>
            {words.secondary.label}
          </a>
          <span className="h-tm__free">{words.free}</span>
        </div>
      </div>
    </section>
  )
}
