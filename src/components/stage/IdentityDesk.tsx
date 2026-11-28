import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'
import { pieceChips } from '../../content/blueprint-ui'
import type { HomeProblem } from '../../content/types'
import { Mark } from '../Logo'
import { PersonaGlyph } from '../persona/icons'
import { AppIcon } from './AppIcon'
import './StageScene.css'
import './IdentityDesk.css'

/* Home's borrowed login, drawn as the company's own desktop (29 Nov 2026, Seun: "realism like the with and without
   employee login ... premium amazing"). Three windows the reader knows: a Gmail inbox, the phone's Messages and the
   booking system's activity log. On a borrowed login the sign-in code lands in Maya's inbox, the customer's text reaches a
   line nobody answers, and the activity log says Maya changed the booking, so nobody can tell who did. A pointer then
   switches it to equipped by Obsession: the agent's own inbox takes the code, its own number answers, and the log names
   it, with the original kept. Under the desk, the pieces that give it each of those, each a link to its page.

   The camera bar (premium-illustration): a spotlight on the window each beat is about, a gentle lean-in (1.025), a
   pointer that presses the switch with a ring, a hairline note on each state's point, then it holds and plays again while
   on screen. The reader can switch at any time, which stops the tour for good. Under prefers-reduced-motion, in the
   prerender and without script, it shows the agent equipped, every window finished and the note drawn. */

type State = 'borrowed' | 'equipped'
type Focus = 'mail' | 'phone' | 'log' | 'none'
const REDUCE = '(prefers-reduced-motion: reduce)'
/* The beats, in ms from the start: borrowed (mail, phone, log), the pointer, then equipped (mail, phone, log). */
const T = { mail: 600, phone: 2300, log: 4000, point: 6200, press: 7100, mail2: 7500, phone2: 9100, log2: 10700, hold: 5200 }

export function IdentityDesk({ p }: { p: HomeProblem }) {
  const desk = p.desk!
  const [motion, setMotion] = useState(false)
  const [state, setState] = useState<State>('equipped')
  const [focus, setFocus] = useState<Focus>('none')
  const [note, setNote] = useState(true)
  const [point, setPoint] = useState(false)
  const [press, setPress] = useState(false)
  const [picked, setPicked] = useState(false)
  const [onScreen, setOnScreen] = useState(false)
  const [run, setRun] = useState(0)
  const root = useRef<HTMLDivElement>(null)
  const target = useRef<HTMLButtonElement>(null)
  const [aim, setAim] = useState<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const ok = !window.matchMedia(REDUCE).matches
    setMotion(ok)
    if (ok) {
      setState('borrowed')
      setNote(false)
    }
  }, [])
  useEffect(() => {
    const el = root.current
    if (!el || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    if (!motion || !onScreen || picked) return
    const ts: number[] = []
    const at = (ms: number, f: () => void) => ts.push(window.setTimeout(f, ms))
    setState('borrowed')
    setFocus('none')
    setNote(false)
    setPress(false)
    setPoint(false)
    at(T.mail, () => setFocus('mail'))
    at(T.phone, () => setFocus('phone'))
    at(T.log, () => {
      setFocus('log')
      setNote(true)
    })
    at(T.point, () => {
      const r = root.current?.getBoundingClientRect()
      const b = target.current?.getBoundingClientRect()
      if (r && b) setAim({ x: b.left - r.left + b.width * 0.5, y: b.top - r.top + b.height * 0.6 })
      setFocus('none')
      setNote(false)
      setPoint(true)
    })
    at(T.press, () => {
      setPress(true)
      setState('equipped')
    })
    at(T.mail2, () => setFocus('mail'))
    at(T.mail2 + 700, () => setPoint(false))
    at(T.phone2, () => setFocus('phone'))
    at(T.log2, () => {
      setFocus('log')
      setNote(true)
    })
    at(T.log2 + T.hold, () => setRun((n) => n + 1))
    return () => ts.forEach((t) => window.clearTimeout(t))
  }, [motion, onScreen, picked, run])

  const pick = (s: State) => {
    setPicked(true)
    setPoint(false)
    setFocus('none')
    setState(s)
    setNote(true)
  }
  const on = state === 'equipped'
  const v = (pair: { borrowed: string; equipped: string }) => (on ? pair.equipped : pair.borrowed)

  return (
    <div ref={root} className={'id-desk' + (motion ? ' is-live' : '')} data-state={state} data-focus={focus}>
      <div className="id-switch" role="group" aria-label={p.states.label}>
        <button type="button" className="id-switch__opt" aria-pressed={!on} onClick={() => pick('borrowed')}>
          {p.states.alone}
        </button>
        <button ref={target} type="button" className={'id-switch__opt' + (press && !picked ? ' is-press' : '')} aria-pressed={on} onClick={() => pick('equipped')}>
          {p.states.equipped}
          {press && !picked && <i className="rs-click" aria-hidden="true" />}
        </button>
      </div>

      <div className="rs-screen id-screen">
        <div className="rs-bar" aria-hidden="true">
          <span className="rs-bar__mark">
            <Mark size={13} />
          </span>
          <b>{desk.mail.app}</b>
          <span>File</span>
          <span>Edit</span>
          <span className="rs-bar__hide">View</span>
          <span className="id-user">
            <span className={'id-user__av' + (on ? ' is-agent' : '')}>{on ? <Mark size={10} /> : 'M'}</span>
            {v(desk.user)}
          </span>
          <span className="rs-bar__clock id-clock">{desk.clock}</span>
        </div>

        <div className="id-wins">
          <section className="rs-win id-mail" data-win="mail">
            <header className="rs-win__bar">
              <span className="rs-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <AppIcon app="gmail" />
              <span className="rs-win__title">
                {desk.mail.app} <span>·</span> <span className={'id-addr' + (on ? ' is-own' : ' is-borrowed')}>{v(desk.mail.who)}</span>
              </span>
            </header>
            <ul className="id-mail__list">
              {desk.mail.rows.map((r) => (
                <li className={'id-mail__row' + (r.hot ? ' is-hot' : '')} key={r.subject}>
                  <span className="id-mail__from">{r.from}</span>
                  <span className="id-mail__subj">{r.subject}</span>
                  {r.tag && <span className={'id-tag' + (on ? ' is-own' : ' is-borrowed')}>{v(r.tag)}</span>}
                  <time>{r.when}</time>
                </li>
              ))}
            </ul>
          </section>

          <section className="rs-win id-phone" data-win="phone">
            <header className="rs-win__bar">
              <span className="rs-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <AppIcon app="messages" />
              <span className="rs-win__title">{v(desk.phone.who)}</span>
            </header>
            <div className="rs-chat rs-chat--bubbles id-thread">
              <ol className="rs-chat__list">
                <li className="rs-say">
                  <span className="rs-say__body">
                    <span className="rs-say__meta">
                      <b>{desk.phone.them.from}</b>
                      <time>{desk.phone.them.when}</time>
                    </span>
                    <span className="rs-say__text">{desk.phone.them.text}</span>
                  </span>
                </li>
                {on ? (
                  <li className="rs-say rs-say--agent id-reply">
                    <span className="rs-say__body">
                      <span className="rs-say__meta">
                        <b>Juno</b>
                        <span className="rs-chip">AI agent</span>
                        <time>{desk.phone.reply.when}</time>
                      </span>
                      <span className="rs-say__text">{desk.phone.reply.text}</span>
                    </span>
                  </li>
                ) : (
                  <li className="id-none">{desk.phone.none}</li>
                )}
              </ol>
            </div>
          </section>

          <section className="rs-win id-log" data-win="log">
            <header className="rs-win__bar">
              <span className="rs-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <AppIcon app="browser" />
              <span className="rs-win__title">
                {desk.log.app} <span>·</span> {desk.log.title}
              </span>
            </header>
            <div className="rs-table">
              <div className="rs-table__scroll">
                <table>
                  <thead>
                    <tr>
                      {desk.log.cols.map((c) => (
                        <th key={c}>{c}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="is-hot">
                      <td>{desk.log.hot.when}</td>
                      <td>{desk.log.hot.change}</td>
                      <td>
                        <span className="id-by">
                          <span className={'id-user__av' + (on ? ' is-agent' : '')} aria-hidden="true">
                            {on ? <Mark size={10} /> : 'M'}
                          </span>
                          {v(desk.log.hot.by)}
                          <span className={`rs-pill rs-pill--${on ? 'ok' : 'wait'}`}>{v(desk.log.hot.pill)}</span>
                        </span>
                      </td>
                    </tr>
                    {desk.log.rows.map((r) => (
                      <tr key={r.join()}>
                        {r.map((c, i) => (
                          <td key={i}>{c}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </div>

      <p className="id-own">
        <span className="id-own__label">{desk.own}</span>
        {p.card.act.items.map((a) => (
          <Link className="id-own__piece" to={a.to} key={a.piece}>
            <PersonaGlyph name={pieceChips[a.piece].icon} />
            {a.name}
          </Link>
        ))}
      </p>

      <p className={'rs-note id-note' + (note ? ' is-in' : '')} data-tone={on ? 'ok' : 'fail'}>
        <i aria-hidden="true" />
        <span>{v(desk.notes)}</span>
      </p>

      {motion && point && aim && (
        <span className="rs-pointer id-pointer" style={{ ['--x' as string]: `${aim.x}px`, ['--y' as string]: `${aim.y}px` } as CSSProperties} aria-hidden="true">
          <svg viewBox="0 0 20 20">
            <path d="M4 2.5v13.2l3.4-3.1 2.4 5.2 2.2-1-2.4-5.1 4.6-.2z" />
          </svg>
        </span>
      )}
    </div>
  )
}
