/* The lead follow-up app screen (Lead follow-up, /blueprints/lead-follow-up): 1 720 x 450 window of the product, at
   rest on its finished scene; AppScreen adds .play to its root to run the story. Its look and story: css/leadfollow.css,
   loaded by the page, never imported here. Drawn for a company. Sunmere Solar is invented (sunmere-solar.example); Maria
   and Maya are invented too.
   The 1 thing: Maria’s form lands Monday at 14:02:07 and is answered at 14:02:55 (48 s); the day 2 follow-up goes in the
   same thread, she books Thursday 10:00, and the warm lead is held for Maya to take. */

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

/* One lead’s thread, then the same moments on the rail. */
const RAIL = [
  { t: 'Mon 14:02', h: 'Answered in 48 s', s: 'From Sunmere Solar’s own address', st: 'st-landed' },
  { t: 'Wed 09:00', h: 'Day 2 follow-up', s: 'Same thread, no new email', st: 'st-landed' },
  { t: 'Wed 09:21', h: 'Booked, Thu 10:00', s: 'Held for Maya to take', st: 'st-waiting' },
]

export function LeadfollowScreen() {
  return (
    <div className="il appx-il app-leadfollow"><div className="appx-fit"><div className="appx" role="img" aria-label="Lead follow-up at Sunmere Solar, an example company. Every new lead from the website form is answered by the company’s AI assistant, from its own address, and followed up in the same thread on day 2, 4 and 7 until the lead books, says no or asks for a person. Maria’s form arrives on Monday at 14:02:07 and she is answered 48 seconds later. The assistant says it is an AI and names Maya as the person one reply away. On Wednesday at 09:00 the day 2 follow-up goes in the same thread, she replies at 09:21 and is booked for a home survey on Thursday at 10:00. The warm lead is held for Maya to take, and her CRM contact is updated.">
      <div className="ax-bar">
        <span className="ax-dots" aria-hidden="true"><i /><i /><i /></span>
        <span className="ax-crumb"><b>Your company</b><span>/</span>Blueprints<span>/</span>Lead follow-up</span>
        <span className="ax-search"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="7" cy="7" r="4.25" /><path d="M10.2 10.2 13 13" /></svg>Search or type a task<span className="ax-kbd">⌘K</span></span>
        <span className="ax-team" aria-hidden="true"><span>RK</span><span>MO</span></span>
      </div>
      <div className="ax-body">
        <aside className="ax-side">
          <div className="ax-ws"><i>Y</i>Your company</div>
          <nav className="ax-nav">
            <a role="none"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M2.75 7.25 8 3l5.25 4.25V13H2.75Z" /></svg>Home</a>
            <a className="on" role="none"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2.75" y="2.75" width="4.5" height="4.5" rx="1" /><rect x="8.75" y="2.75" width="4.5" height="4.5" rx="1" /><rect x="2.75" y="8.75" width="4.5" height="4.5" rx="1" /><rect x="8.75" y="8.75" width="4.5" height="4.5" rx="1" /></svg>Blueprints<em>3</em></a>
            <a role="none"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><rect x="2.5" y="3.5" width="11" height="9" rx="1.5" /><path d="m3 4.5 5 4 5-4" strokeLinecap="round" /></svg>Threads<em>212</em></a>
            <a role="none"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"><path d="M4 2.5h8v11l-2-1.25-2 1.25-2-1.25-2 1.25Z" /><path d="M6 6h4M6 8.75h4" strokeLinecap="round" /></svg>Event log</a>
          </nav>
          <div className="ax-clients">
            <p className="ax-side-h">Running</p>
            <a className="on" role="none"><i />Lead follow-up</a><a role="none"><i />Speed-to-lead callback</a><a role="none"><i />Missed call text-back</a>
          </div>
          <div className="ax-side-f"><Sig c="st-landed" /><span><b>6,200</b> leads answered this week</span></div>
        </aside>
        <div className="ax-main">
          <header className="lf-h ax-fade">
            <h2>Lead follow-up</h2><span className="lf-meta">Sunmere Solar · day 2, 4 and 7</span>
            <span className="lf-id"><span className="lf-av"><Sig c="" /></span>wren@sunmere-solar.example</span>
          </header>

          <div className="lf-grid">
            {/* Maria’s thread: every touch from the agent’s own address, in one thread */}
            <section className="lf-th ax-fade" style={{ '--d': '.06s' }}>
              <header className="lf-thh"><b>Maria Costa</b><em>Quote form · Mon 14:02:07</em><span className="lf-thk"><i>48</i> s to reply</span></header>
              <div className="lf-m lf-m1">
                <span className="lf-sp"><time>Mon 14:02:55</time>Wren, AI assistant</span>
                <span className="lf-tx">Hi Maria, I’m Wren, Sunmere Solar’s AI assistant.</span>
                <span className="lf-tx">Maya Okafor is one reply away if you’d rather talk to her.</span>
              </div>
              <div className="lf-m lf-m2">
                <span className="lf-sp"><time>Wed 09:00</time>Wren · day 2, same thread</span>
                <span className="lf-tx">Picking up from Monday: your survey slots are</span>
                <span className="lf-tx">Thursday 10:00 or Friday 14:00. Which suits?</span>
              </div>
              <div className="lf-m lf-m3">
                <span className="lf-sp"><time>Wed 09:21</time>Maria</span>
                <span className="lf-tx">“Thursday at 10 works for us.”</span>
                <span className="lf-bk"><span className="lf-mk"><Sig c="st-landed" /></span>Booked, Thu 10:00 · day 4 and 7 stopped</span>
              </div>
            </section>

            <div className="lf-side">
              {/* the same moments on a rail */}
              <section className="lf-rail ax-fade" style={{ '--d': '.12s' }}>
                {RAIL.map((r, i) => (
                  <div key={r.t} className={`lf-n lf-n${i + 1}`}>
                    <span className="lf-mk"><Sig c={r.st} /></span>
                    <span className="lf-nt"><b>{r.h}</b><em>{r.t} · {r.s}</em></span>
                  </div>
                ))}
              </section>
              {/* the CRM card, updated as each touch lands */}
              <section className="lf-crm ax-fade" style={{ '--d': '.18s' }}>
                <header><b>CRM contact</b><em>Maria Costa</em></header>
                <div className="lf-f"><span>Stage</span><span className="lf-sg"><i>New lead</i><i>Booked</i></span></div>
                <div className="lf-f"><span>Survey</span><b>Thu 10:00</b></div>
                <div className="lf-f"><span>Property</span><b>3-bed house</b></div>
                <div className="lf-f"><span>Owner</span><b className="lf-ow"><i>MO</i>Maya Okafor</b></div>
              </section>
            </div>
          </div>

          <p className="lf-note ax-fade" style={{ '--d': '.24s' }}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><rect x="3.25" y="7" width="9.5" height="6.5" rx="1.5" /><path d="M5.5 7V5.25a2.5 2.5 0 0 1 5 0V7" /></svg><span>Only people who raised a hand</span><span>A reply, a booking or STOP ends the thread</span></p>
          <div className="ax-toast lf-toast"><Sig c="st-waiting" /><p><b>Maya, take Maria?</b><span>Booked Thu 10:00</span></p><span className="ax-btn">Take it</span></div>
        </div>
      </div>
    </div></div></div>
  )
}
