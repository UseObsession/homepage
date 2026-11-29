/* The paychase app screen (Payment chaser, /blueprints/payment-chaser): 1 720 x 450 window of the product, at rest on
   its finished scene; AppScreen adds .play to its root to run the story. Its look and story: css/paychase.css, loaded by
   the page, never imported here. Drawn for a company. Alder & Finch Design is invented (alder-finch.example).
   The 1 thing: invoice 2041 to Northgate Print gets a firmer reminder on day 8 (still polite), a promise to pay on Friday
   is logged, and chasing stops the minute the payment lands. */

const SIG = (
  <g className="sig-rot">
    <path className="sig-ring" d="M88.57 39.402A40 40 0 1 1 60.598 11.43V21.668A29.319 30.387 0 1 0 77.478 39.402Z" />
    <path className="sig-gap" d="M60.598 11.43A40 40 0 0 1 88.57 39.402H77.478A29.319 30.387 0 0 0 60.598 21.668Z" />
    <g className="sig-orb"><path className="sig-sq" d="M65.404 16.011h18.585v18.585h-18.585Z" /></g>
  </g>
)
const Sig = ({ c }: { c: string }) => (
  <svg className={`sig ${c}`} viewBox="2 2 96 96" aria-hidden="true">{SIG}</svg>
)

/* A step of the tone ladder: sent (landed), not yet due (a dashed box), or the one a person has to see (needs you). */
type Cell = [kind: 'ok' | 'no' | 'bad', text: string]
const Step = ({ c }: { c: Cell }) => (
  <span className={`pc-c pc-${c[0]}`}>
    <span className="pc-mk">{c[0] === 'no' ? <i className="pc-box" /> : <Sig c={c[0] === 'ok' ? 'st-landed' : 'st-needs'} />}</span>
    {c[1]}
  </span>
)

/* The open invoices below Northgate's (its own row is drawn separately, as its cells change in the story). */
const FILES: { who: string; day: string; amt: string; steps: [Cell, Cell, Cell]; st: string; mark: string }[] = [
  { who: 'Marlow Dental', day: 'Day 2', amt: '£640', steps: [['ok', 'Sent'], ['no', 'Day 8'], ['no', 'Day 22']], st: 'Friendly sent', mark: 'st-waiting' },
  { who: 'Hale Joinery', day: 'Day 5', amt: '£1,120', steps: [['ok', 'Sent'], ['no', 'Day 8'], ['no', 'Day 22']], st: 'Copy sent', mark: 'st-waiting' },
  { who: 'Ellis & Co', day: 'Day 9', amt: '£2,900', steps: [['ok', 'Sent'], ['ok', 'Sent'], ['bad', 'Paused']], st: 'With Jo', mark: 'st-needs' },
  { who: 'Tidewell Cafe', day: 'Day 24', amt: '£380', steps: [['ok', 'Sent'], ['ok', 'Sent'], ['ok', 'Sent']], st: 'Final sent', mark: 'st-waiting' },
]

export function PaychaseScreen() {
  return (
    <div className="il appx-il app-paychase"><div className="appx-fit"><div className="appx" role="img" aria-label="Payment chaser at Alder & Finch Design, an example design studio: its AI assistant emails each client with an overdue invoice from the studio’s own address, friendly in the first 7 days, firmer from day 8 and final from day 22. Invoice 2041 to Northgate Print, for 1,850 pounds, was due on Monday 3 November and got a friendly reminder. On Tuesday 11 November, day 8, a firmer reminder goes out, still polite. On Wednesday Northgate replies that it will pay on Friday, and the promise is logged. On Friday at 11:40 the payment lands, the invoice is marked paid and the chasing stops that minute. Other invoices show where each stands, and Ellis & Co’s disputed invoice is with a named person, Jo, with its reminders paused. The assistant never retries cards or touches payment details, never threatens, and says it is an AI.">
      <div className="ax-bar">
        <span className="ax-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="ax-crumb"><b>Your company</b><span>/</span>Blueprints<span>/</span>Payment chaser</span>
        <span className="ax-search"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="7" cy="7" r="4.25" /><path d="M10.2 10.2 13 13" /></svg>Search or type a task<span className="ax-kbd">⌘K</span></span>
        <span className="ax-team" aria-hidden="true"><span>SA</span><span>PN</span></span>
      </div>
      <div className="ax-body">
        <aside className="ax-side">
          <div className="ax-ws"><i>Y</i>Your company</div>
          <nav className="ax-nav">
            <a role="none"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M2.75 7.25 8 3l5.25 4.25V13H2.75Z" /></svg>Home</a>
            <a className="on" role="none"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2.75" y="2.75" width="4.5" height="4.5" rx="1" /><rect x="8.75" y="2.75" width="4.5" height="4.5" rx="1" /><rect x="2.75" y="8.75" width="4.5" height="4.5" rx="1" /><rect x="8.75" y="8.75" width="4.5" height="4.5" rx="1" /></svg>Blueprints<em>3</em></a>
            <a role="none"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M2.5 9.5h3l1 2h3l1-2h3M2.5 9.5 4 3.5h8l1.5 6v3.25h-11Z" /></svg>Needs you<span className="ax-badge">1</span></a>
            <a role="none"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M4 2.5h8v11l-2-1.25-2 1.25-2-1.25-2 1.25Z" /><path d="M6 6h4M6 8.75h4" strokeLinecap="round" /></svg>Event log</a>
          </nav>
          <div className="ax-clients">
            <p className="ax-side-h">Running</p>
            <a className="on" role="none"><i />Payment chaser</a><a role="none"><i />Document chaser</a><a role="none"><i />Appointment reminders</a>
          </div>
          <div className="ax-side-f"><Sig c="st-landed" /><span><b>212</b> invoices open</span></div>
        </aside>
        <div className="ax-main">
          <header className="pc-h ax-fade">
            <h2>Payment chaser</h2><span className="pc-meta">Overdue invoices</span>
            <span className="pc-id"><span className="pc-av"><Sig c="" /></span>accounts@alder-finch.example</span>
          </header>

          {/* every open invoice: the tone ladder as three steps, and where each invoice stands */}
          <section className="pc-fl ax-fade" style={{ '--d': '.06s' }}>
            <div className="pc-kp">
              <span className="pc-k"><b>212</b>invoices open</span>
              <span className="pc-k"><b className="pc-nb"><i>6</i><i>7</i></b>paid today</span>
              <span className="pc-k"><b>9.4</b>days to get paid</span>
              <span className="pc-k"><b>3</b>with your team</span>
            </div>
            <div className="pc-hd"><span>Client</span><span>Amount</span><span>Friendly</span><span>Firmer</span><span>Final</span><span>Where it stands</span></div>
            <div className="pc-ln pc-l1">
              <span className="pc-who"><b>Northgate Print</b><em>Day 11</em></span>
              <span className="pc-amt">£1,850</span>
              <Step c={['ok', 'Sent']} />
              <span className="pc-sw">
                <span className="v0"><Step c={['no', 'Day 8']} /></span>
                <span className="v2"><Step c={['ok', 'Sent']} /></span>
              </span>
              <span className="pc-sw pc-fi">
                <span className="v0"><Step c={['no', 'Day 22']} /></span>
                <span className="v2"><Step c={['no', 'Not needed']} /></span>
              </span>
              <span className="pc-sw pc-st">
                <span className="v0"><span className="pc-c"><span className="pc-mk"><Sig c="st-waiting" /></span>Chasing</span></span>
                <span className="v1"><span className="pc-c"><span className="pc-mk"><Sig c="st-waiting" /></span>Paying Fri</span></span>
                <span className="v2"><span className="pc-c pc-done"><span className="pc-mk"><Sig c="st-landed" /></span>Paid</span></span>
              </span>
            </div>
            {FILES.map((f, i) => (
              <div key={f.who} className={`pc-ln pc-l${i + 2}`}>
                <span className="pc-who"><b>{f.who}</b><em>{f.day}</em></span>
                <span className="pc-amt">{f.amt}</span>
                {f.steps.map((d, j) => <Step key={j} c={d} />)}
                <span className="pc-c"><span className="pc-mk"><Sig c={f.mark} /></span>{f.st}</span>
              </div>
            ))}
          </section>

          {/* Northgate's invoice, as it happened: each event in the order it arrived, and what the assistant made of it */}
          <section className="pc-tl ax-fade" style={{ '--d': '.12s' }}>
            <header className="pc-th">
              <b>Northgate Print</b><em>Invoice 2041 · due Mon 3 Nov</em>
              <span className="pc-ts">Friendly, firmer, final</span>
            </header>
            <div className="pc-r pc-r1">
              <time>Tue 09:00</time><code>email.sent</code><span className="pc-tx">Firmer reminder, day 8</span>
              <span className="pc-rs"><span className="pc-mk"><Sig c="st-landed" /></span>Still polite, copy attached</span>
            </div>
            <div className="pc-r pc-r2">
              <time>Wed 10:14</time><code>email.received</code><span className="pc-tx">“Paying Friday”</span>
              <span className="pc-rs"><span className="pc-mk"><Sig c="st-landed" /></span>Promise logged</span>
            </div>
            <div className="pc-r pc-r3">
              <time>Fri 11:40</time><code>webhook.received</code><span className="pc-tx">Payment of £1,850</span>
              <span className="pc-rs"><span className="pc-mk"><Sig c="st-landed" /></span>Matched to 2041</span>
            </div>
            <div className="pc-r pc-r4">
              <time>Fri 11:40</time><code>blueprint.result</code><span className="pc-tx">Paid</span>
              <span className="pc-rs"><span className="pc-mk"><Sig c="st-landed" /></span>Chasing stopped that minute</span>
            </div>
          </section>

          <p className="pc-note ax-fade" style={{ '--d': '.18s' }}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><rect x="3.25" y="7" width="9.5" height="6.5" rx="1.5" /><path d="M5.5 7V5.25a2.5 2.5 0 0 1 5 0V7" /></svg><span>Never retries a card or threatens</span><span>Says it’s an AI assistant</span></p>
          <div className="ax-toast pc-toast"><Sig c="st-landed" /><p><b>Invoice 2041 is paid</b><span>Chasing stopped</span></p><span className="ax-btn">Open</span></div>
        </div>
      </div>
    </div></div></div>
  )
}
