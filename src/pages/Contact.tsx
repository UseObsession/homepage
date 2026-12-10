import { useId, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { Booking } from '../components/Booking'
import { capture as errors } from '../content/capture'
import { contactPage as p } from '../content/contact'
import { track } from '../lib/analytics'
import { arrivedFrom, companyFromEmail, newId } from '../lib/join'
import { isEmail, isWorkEmail, submitSignup } from '../lib/waitlist'
import { NoticeHero } from './Notice'
import './Contact.css'

/* /contact (content/contact.ts, 11 Dec 2026). The work email first, saved to the sign-up sheet the moment it's given
   (a row of its own, source "contact"); then 2 ways on, side by side on a wide screen and as 2 tabs on a narrow one:
   pick a time in Seun's calendar (components/Booking, the email filled in) or send a message. A message lands in the
   sheet's Anything else column and finishes the row, which emails the founders every answer; a booking lands in Next
   step, which emails them too (waitlist/Code.js), so the script needs no change. */

type Way = 'time' | 'message'

function Icon({ way }: { way: Way }) {
  return way === 'time' ? (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <rect x="3" y="4.5" width="14" height="12" rx="2.5" />
      <path d="M3 8.5h14M7 2.75v3.5M13 2.75v3.5" />
      <circle cx="10" cy="12.5" r="1.1" />
    </svg>
  ) : (
    <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      <path d="M3.5 5.5A2 2 0 0 1 5.5 3.5h9a2 2 0 0 1 2 2v6.5a2 2 0 0 1-2 2H9l-3.5 2.75V14H5.5a2 2 0 0 1-2-2z" />
      <path d="M7 7.75h6M7 10.25h4" />
    </svg>
  )
}

const fillEmail = (t: string, email: string) => {
  const [a, b] = t.split('{email}')
  return (
    <>
      {a}
      <span className="s-contact__value">{email}</span>
      {b}
    </>
  )
}

export function Contact() {
  const uid = useId()
  const id = (k: string) => `${uid}-${k}`
  const [email, setEmail] = useState('')
  const [trap, setTrap] = useState('')
  const [saved, setSaved] = useState<{ email: string; sid: string; preview: boolean } | null>(null)
  const [busy, setBusy] = useState(false)
  const [emailError, setEmailError] = useState('')
  const [way, setWay] = useState<Way>('time')
  const [name, setName] = useState('')
  const [company, setCompany] = useState('')
  const [text, setText] = useState('')
  const [msgError, setMsgError] = useState('')
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [live, setLive] = useState('')
  const sid = useRef<{ email: string; sid: string } | null>(null)
  const emailField = useRef<HTMLInputElement>(null)
  const ways = useRef<HTMLDivElement>(null)

  async function saveEmail(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (busy) return
    const address = email.trim()
    const flag = (t: string) => {
      setEmailError(t)
      setLive(t)
      emailField.current?.focus()
    }
    if (!address) return flag(errors.errors.emailEmpty)
    if (!isEmail(address)) return flag(errors.errors.emailBad)
    if (!isWorkEmail(address)) return flag(errors.errors.emailPersonal)
    setEmailError('')
    setBusy(true)
    setLive(p.email.sending)
    const id = sid.current?.email === address ? sid.current.sid : newId()
    sid.current = { email: address, sid: id }
    const res = await submitSignup({ email: address, sid: id, step: '1', source: 'contact', page: p.meta.path, offer: 'contact', arrived_from: arrivedFrom(), website: trap })
    setBusy(false)
    if (!res.ok) {
      if (res.error === 'bad_email') return flag(errors.errors.emailBad)
      if (res.error === 'work_email') return flag(errors.errors.emailPersonal)
      return flag(res.error === 'rate_limited' ? errors.errors.limited : errors.errors.server)
    }
    if (!res.preview) track('generate_lead', { form: 'contact' })
    setCompany((c) => c || companyFromEmail(address))
    setSaved({ email: address, sid: id, preview: res.preview })
    setLive(p.time.title)
    requestAnimationFrame(() => ways.current?.focus())
  }

  async function sendMessage(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!saved || sending) return
    if (!text.trim()) {
      setMsgError(p.message.errors.text)
      setLive(p.message.errors.text)
      return
    }
    setMsgError('')
    setSending(true)
    setLive(p.message.sending)
    const res = await submitSignup({
      email: saved.email,
      sid: saved.sid,
      step: '9',
      source: 'contact',
      page: p.meta.path,
      name: name.trim(),
      company: company.trim(),
      note: text.trim().slice(0, 1000),
      at: String(Date.now()),
    })
    setSending(false)
    if (!res.ok) {
      const t = res.error === 'rate_limited' ? errors.errors.limited : errors.errors.server
      setMsgError(t)
      setLive(t)
      return
    }
    if (!res.preview) track('contact_message', { form: 'contact' })
    setSent(true)
    setLive(p.message.sent.replace('{email}', saved.email))
  }

  function booked(eventId: string) {
    if (!saved) return
    const clean = eventId.replace(/[^A-Za-z0-9-]/g, '').slice(0, 64)
    if (!saved.preview)
      void submitSignup({
        email: saved.email,
        sid: saved.sid,
        source: 'contact',
        page: p.meta.path,
        next_step: clean ? `Booked a 20-minute call (Calendly ${clean})` : 'Booked a 20-minute call',
        at: String(Date.now()),
      })
    track('book_call', { from: 'contact' })
  }

  const change = () => {
    setSaved(null)
    setSent(false)
    requestAnimationFrame(() => emailField.current?.focus())
  }

  return (
    <>
      <NoticeHero headline={p.headline} sub={p.sub} />
      <section className="s-section s-contact" aria-label={p.headline}>
        <div className="s-wrap">
          <div className={`s-contact__card${saved ? ' is-open' : ''}`}>
            {!saved ? (
              <div className="s-contact__start">
                <form className="s-contact__email" onSubmit={saveEmail} noValidate>
                  <label className="s-contact__label" htmlFor={id('email')}>
                    {p.email.label}
                  </label>
                  <div className="s-contact__row">
                    <input
                      ref={emailField}
                      id={id('email')}
                      className="ob-input s-contact__input"
                      type="email"
                      name="email"
                      autoComplete="email"
                      inputMode="email"
                      placeholder={p.email.placeholder}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      aria-invalid={emailError ? true : undefined}
                      aria-describedby={emailError ? id('email-err') : undefined}
                    />
                    <button className="ob-btn ob-btn--lg s-contact__go" type="submit" disabled={busy} aria-busy={busy || undefined}>
                      <span className="ob-btn-label">{p.email.button}</span>
                      <svg className="ob-btn-glyph ob-btn-arrow" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                        <path d="M3.5 8h9M9 4.5 12.5 8 9 11.5" />
                      </svg>
                    </button>
                  </div>
                  {emailError && (
                    <p className="s-contact__err" id={id('email-err')}>
                      {emailError}
                    </p>
                  )}
                  <input className="s-contact__trap" type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={trap} onChange={(e) => setTrap(e.target.value)} />
                </form>
                <ul className="s-contact__ways">
                  {p.ways.map((w) => (
                    <li key={w.id}>
                      <span className="s-contact__icon">
                        <Icon way={w.id} />
                      </span>
                      <span>
                        <b>{w.title}</b>
                        <span>{w.line}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <>
                <div className="s-contact__who">
                  <span className="s-contact__who-email">{saved.email}</span>
                  <button type="button" className="s-contact__change" onClick={change}>
                    {p.change}
                  </button>
                </div>
                <div className="s-contact__tabs" role="group" aria-label={p.headline}>
                  {(['time', 'message'] as Way[]).map((w) => (
                    <button
                      key={w}
                      type="button"
                      aria-pressed={way === w}
                      aria-controls={id(`pane-${w}`)}
                      className="s-contact__tab"
                      onClick={() => setWay(w)}
                    >
                      <Icon way={w} />
                      {w === 'time' ? p.time.title : p.message.title}
                    </button>
                  ))}
                </div>
                <div className="s-contact__panes" ref={ways} tabIndex={-1} data-way={way}>
                  <section className="s-contact__pane s-contact__pane--time" id={id('pane-time')} aria-labelledby={id('h-time')}>
                    <h2 className="s-contact__h" id={id('h-time')}>
                      <Icon way="time" />
                      {p.time.title}
                    </h2>
                    <p className="s-contact__line">{p.time.line}</p>
                    <Booking email={saved.email} name={name} source="contact" onBooked={booked} />
                  </section>
                  <section className="s-contact__pane s-contact__pane--message" id={id('pane-message')} aria-labelledby={id('h-message')}>
                    <h2 className="s-contact__h" id={id('h-message')}>
                      <Icon way="message" />
                      {p.message.title}
                    </h2>
                    <p className="s-contact__line">{p.message.line}</p>
                    {sent ? (
                      <p className="s-contact__sent" role="status">
                        {fillEmail(p.message.sent, saved.email)}
                      </p>
                    ) : (
                      <form className="s-contact__form" onSubmit={sendMessage} noValidate>
                        <div className="s-contact__pair">
                          <div className="s-contact__field">
                            <label className="s-contact__label" htmlFor={id('name')}>
                              {p.message.name.label}
                            </label>
                            <input id={id('name')} className="ob-input" type="text" autoComplete="name" placeholder={p.message.name.placeholder} value={name} onChange={(e) => setName(e.target.value)} />
                          </div>
                          <div className="s-contact__field">
                            <label className="s-contact__label" htmlFor={id('company')}>
                              {p.message.company.label}
                            </label>
                            <input id={id('company')} className="ob-input" type="text" autoComplete="organization" placeholder={p.message.company.placeholder} value={company} onChange={(e) => setCompany(e.target.value)} />
                          </div>
                        </div>
                        <div className="s-contact__field">
                          <label className="s-contact__label" htmlFor={id('text')}>
                            {p.message.text.label}
                          </label>
                          <textarea
                            id={id('text')}
                            className="ob-input s-contact__text"
                            rows={6}
                            maxLength={1000}
                            placeholder={p.message.text.placeholder}
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            aria-invalid={msgError ? true : undefined}
                            aria-describedby={msgError ? id('text-err') : undefined}
                          />
                          {msgError && (
                            <p className="s-contact__err" id={id('text-err')}>
                              {msgError}
                            </p>
                          )}
                        </div>
                        <button className="ob-btn ob-btn--secondary s-contact__send" type="submit" disabled={sending} aria-busy={sending || undefined}>
                          <span className="ob-btn-label">{p.message.button}</span>
                        </button>
                      </form>
                    )}
                  </section>
                </div>
              </>
            )}
          </div>
          <p className="s-contact__foot">
            {p.foot.text}{' '}
            <Link className="s-contact__link" to={p.foot.to}>
              {p.foot.link}
            </Link>
            {' · '}
            <a className="s-contact__link" href={`mailto:${p.direct}`}>
              {p.direct}
            </a>
          </p>
          <p className="ob-sr" role="status" aria-live="polite">
            {live}
          </p>
        </div>
      </section>
    </>
  )
}
