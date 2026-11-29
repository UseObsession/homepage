/* The quotefollow app screen (Quote follow-up, /blueprints/quote-follow-up): 1 720 x 450 window of the product, at rest on
   its finished scene; AppScreen adds .play to its root to run the story. Its look and story: css/quotefollow.css, loaded by
   the page, never imported here. Drawn for a company. Hartwell Heating is invented (hartwell-heating.example).
   The 1 thing: Nadia's quote goes quiet, a day 3 check-in goes from Dan's address, her question about the loft is answered
   in the thread, and the deal moves to Won on Friday at 08:40 with nobody chasing. */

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

/* The other quotes waiting in the column (Nadia's is drawn on its own, as it opens and changes in the story). */
const CARDS: { who: string; what: string; amt: string; day: string; st: string; mark: string }[] = [
  { who: 'Tom Ellery', what: 'Solar, 12 panels', amt: '$14,200', day: 'Day 2', st: 'Asked a question', mark: 'st-needs' },
  { who: 'Greg Fisher', what: 'Loft insulation', amt: '$3,900', day: 'Day 3', st: 'Check-in sent', mark: 'st-waiting' },
  { who: 'Sam Idowu', what: 'Radiators, 6', amt: '$2,650', day: 'Day 1', st: 'Waiting', mark: 'st-waiting' },
  { who: 'Priya Shah', what: 'Boiler swap', amt: '$4,480', day: 'Day 6', st: 'With Priti', mark: 'st-needs' },
]

export function QuotefollowScreen() {
  return (
    <div className="il appx-il app-quotefollow"><div className="appx-fit"><div className="appx" role="img" aria-label="Quote follow-up at Hartwell Heating, an example installer: its AI assistant reads the quotes marked Quote sent in the CRM and checks in on each from the address of the person who sent it. Dan sent Nadia a heat pump quote on Monday at 10:00. On Thursday at 09:00, day 3, the assistant checks in from Dan's address. At 11:20 Nadia asks whether the loft has to be cleared, and at 11:21 the assistant answers in the same thread from the quote's notes, with Dan's approval. On Friday at 08:40 she signs, the deal moves from Quote sent to Won and the follow-up stops. Other quotes in the column show what each is waiting on, and one that asked a question is with Priti. The assistant says it is an AI, never changes a price on its own and stops on any answer.">
      <div className="ax-bar">
        <span className="ax-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="ax-crumb"><b>Your company</b><span>/</span>Blueprints<span>/</span>Quote follow-up</span>
        <span className="ax-search"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="7" cy="7" r="4.25" /><path d="M10.2 10.2 13 13" /></svg>Search or type a task<span className="ax-kbd">⌘K</span></span>
        <span className="ax-team" aria-hidden="true"><span>DW</span><span>PI</span></span>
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
            <a className="on" role="none"><i />Quote follow-up</a><a role="none"><i />Lead follow-up</a><a role="none"><i />Payment chaser</a>
          </div>
          <div className="ax-side-f"><Sig c="st-landed" /><span><b>212</b> quotes open</span></div>
        </aside>
        <div className="ax-main">
          <header className="qf-h ax-fade">
            <h2>Quote follow-up</h2><span className="qf-meta">Pipeline · Quote sent</span>
            <span className="qf-id"><span className="qf-av"><Sig c="" /></span>dan@hartwell-heating.example</span>
          </header>

          <div className="qf-grid">
            {/* the Quote sent column: every open quote, Nadia's first and the one that opens */}
            <section className="qf-col ax-fade" style={{ '--d': '.06s' }}>
              <div className="qf-kp">
                <span className="qf-k"><b>212</b>quotes sent</span>
                <span className="qf-k"><b className="qf-nb"><i>18</i><i>19</i></b>answered this week</span>
              </div>
              <div className="qf-cd qf-c1">
                <span className="qf-who"><b>Nadia Rao</b><em>Day 4</em></span>
                <span className="qf-wh">Heat pump · $9,400</span>
                <span className="qf-sw">
                  <span className="v0"><span className="qf-c"><span className="qf-mk"><Sig c="st-waiting" /></span>Quote sent</span></span>
                  <span className="v2"><span className="qf-c qf-done"><span className="qf-mk"><Sig c="st-landed" /></span>Won</span></span>
                </span>
              </div>
              {CARDS.map((f, i) => (
                <div key={f.who} className={`qf-cd qf-c${i + 2}`}>
                  <span className="qf-who"><b>{f.who}</b><em>{f.day}</em></span>
                  <span className="qf-wh">{f.what} · {f.amt}</span>
                  <span className="qf-c"><span className="qf-mk"><Sig c={f.mark} /></span>{f.st}</span>
                </div>
              ))}
            </section>

            {/* Nadia's card, opened: each event in the order it happened, and what the assistant made of it */}
            <section className="qf-tl ax-fade" style={{ '--d': '.12s' }}>
              <header className="qf-th">
                <b>Nadia Rao</b><em>Heat pump · quoted by Dan Mon 10:00</em>
              </header>
              <div className="qf-r qf-r1">
                <time>Thu 09:00</time><code>timer.fired</code>
                <span className="qf-tx">Day 3 · check-in sent from Dan</span>
                <span className="qf-rs"><span className="qf-mk"><Sig c="st-landed" /></span>Says it’s an AI</span>
              </div>
              <div className="qf-r qf-r2">
                <time>Thu 11:20</time><code>email.received</code>
                <span className="qf-tx">“Does the loft need clearing?”</span>
                <span className="qf-rs"><span className="qf-mk"><Sig c="st-landed" /></span>Answered at 11:21</span>
              </div>
              <div className="qf-r qf-r3">
                <time>Fri 08:40</time><code>blueprint.result</code>
                <span className="qf-tx">Quote signed</span>
                <span className="qf-rs"><span className="qf-mk"><Sig c="st-landed" /></span>Moved to Won</span>
              </div>
              <p className="qf-rule"><span>Sends as Dan</span><span>Stops on any answer</span><span>Never changes a price</span></p>
            </section>
          </div>

          <p className="qf-note ax-fade" style={{ '--d': '.18s' }}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><rect x="3.25" y="7" width="9.5" height="6.5" rx="1.5" /><path d="M5.5 7V5.25a2.5 2.5 0 0 1 5 0V7" /></svg><span>From the person who quoted</span><span>Says it’s an AI assistant</span></p>
          <div className="ax-toast qf-toast"><Sig c="st-landed" /><p><b>Nadia’s quote is signed</b><span>Moved to Won</span></p><span className="ax-btn">Open</span></div>
        </div>
      </div>
    </div></div></div>
  )
}
