import { useEffect, useRef, useState } from 'react'
import { CALENDAR, booking as copy } from '../content/contact'
import { StatusMark } from './Logo'
import './Booking.css'

/* Seun's booking calendar (Calendly), inline: at the end of the sign-up card, after its questions, and on /contact, after
   the work email (content/contact.ts). The reader's email and name arrive filled in, and the page they booked from
   travels as the booking's utm_campaign. Calendly loads only when the calendar nears the screen. It tells the page its
   height, that its calendar is ready and when a call is booked (window messages from calendly.com, read only from this
   frame); the frame stays hidden behind a quiet month until the calendar is ready. `onBooked` writes
   the booking to the sign-up's row (lib/setup book, pages/Contact). Its colours follow the page's theme at load. */

const ORIGIN = 'https://calendly.com'

/* Any CSS colour as Calendly takes it, 6 hex digits with no #. Painted on a 1 pixel canvas, so tokens in any colour
   space come out as sRGB. */
function hexOf(value: string): string | undefined {
  if (!value) return undefined
  try {
    const c = document.createElement('canvas')
    c.width = c.height = 1
    const ctx = c.getContext('2d', { willReadFrequently: true })
    if (!ctx) return undefined
    ctx.fillStyle = '#010203'
    ctx.fillStyle = value
    ctx.fillRect(0, 0, 1, 1)
    const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
    return [r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')
  } catch {
    return undefined
  }
}

function themeOf(el: HTMLElement): Record<string, string> {
  const cs = getComputedStyle(el)
  const pick = (v: string) => hexOf(cs.getPropertyValue(v).trim())
  const out: Record<string, string> = {}
  const bg = pick('--bk-bg')
  const text = pick('--bk-text')
  const primary = pick('--bk-primary')
  if (bg) out.background_color = bg
  if (text) out.text_color = text
  if (primary) out.primary_color = primary
  return out
}

function calendarUrl({ email, name, source, el, embed }: { email: string; name?: string; source: string; el?: HTMLElement; embed: boolean }) {
  const q = new URLSearchParams()
  if (embed) {
    q.set('embed_domain', location.host)
    q.set('embed_type', 'Inline')
    q.set('hide_event_type_details', '1')
    if (el) for (const [k, v] of Object.entries(themeOf(el))) q.set(k, v)
  }
  if (name?.trim()) q.set('name', name.trim())
  if (email.trim()) q.set('email', email.trim())
  q.set('utm_source', 'useobsession.com')
  q.set('utm_medium', 'website')
  q.set('utm_campaign', source.slice(0, 60))
  return `${CALENDAR.url}?${q.toString()}`
}

const fill = (t: string, email: string) => {
  const [a, b] = t.split('{email}')
  return (
    <>
      {a}
      <span className="s-book__value">{email}</span>
      {b}
    </>
  )
}

export function Booking({ email, name, source, onBooked }: { email: string; name?: string; source: string; onBooked?: (eventId: string) => void }) {
  const box = useRef<HTMLDivElement>(null)
  const frame = useRef<HTMLIFrameElement>(null)
  const [src, setSrc] = useState<string>()
  const [height, setHeight] = useState<number>()
  const [loaded, setLoaded] = useState(false)
  const [booked, setBooked] = useState(false)
  const done = useRef(onBooked)
  done.current = onBooked
  const start = useRef({ email, name, source })

  /* Load when the calendar is within a screen of view, once. */
  useEffect(() => {
    const el = box.current
    if (!el) return
    const go = () => setSrc(calendarUrl({ ...start.current, el, embed: true }))
    if (!('IntersectionObserver' in window)) return go()
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        go()
      },
      { rootMargin: '400px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== ORIGIN || e.source !== frame.current?.contentWindow) return
      const d = e.data as { event?: unknown; payload?: { height?: unknown; event?: { uri?: unknown } } } | null
      if (!d || typeof d.event !== 'string') return
      /* Calendly speaks once its calendar is drawn in the page's colours: only then does the frame show, so the
         reader never sees its white loading screen. */
      if (/^calendly\.(event_type_viewed|profile_page_viewed|date_and_time_selected|event_scheduled)$/.test(d.event)) setLoaded(true)
      if (d.event === 'calendly.page_height') {
        const h = parseInt(String(d.payload?.height ?? ''), 10)
        if (h > 300) setHeight(Math.min(h, 1400))
      }
      if (d.event === 'calendly.event_scheduled') {
        setBooked(true)
        const uri = d.payload?.event?.uri
        done.current?.(typeof uri === 'string' ? (uri.split('/').pop() ?? '') : '')
      }
    }
    window.addEventListener('message', on)
    return () => window.removeEventListener('message', on)
  }, [])

  return (
    <div className="s-book" ref={box}>
      {booked && (
        <p className="s-book__done" role="status">
          <StatusMark state="landed" size={16} />
          <span>{fill(copy.booked, email)}</span>
        </p>
      )}
      <div className={`s-book__frame${loaded ? ' is-loaded' : ''}`} style={height ? { height } : undefined}>
        {!loaded && (
          <div className="s-book__wait" aria-hidden="true">
            <i className="s-book__wait-head" />
            <div className="s-book__wait-grid">
              {Array.from({ length: 35 }, (_, i) => (
                <i key={i} className={[9, 10, 11, 12, 16, 17, 18, 19, 23, 24].includes(i) ? 'is-open' : undefined} />
              ))}
            </div>
          </div>
        )}
        {!loaded && <p className="ob-sr">{copy.loading}</p>}
        {src && <iframe ref={frame} title={copy.frame} src={src} onLoad={() => window.setTimeout(() => setLoaded(true), 6000)} />}
      </div>
      <a className="s-book__open" href={calendarUrl({ ...start.current, embed: false })} target="_blank" rel="noopener">
        {copy.open}
      </a>
    </div>
  )
}
