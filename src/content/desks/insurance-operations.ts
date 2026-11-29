import { deskPrice } from './ui'
import type { DeskPage } from './types'

/* P6. Insurance and health operations, 100 to 5,000 staff (/for/insurance-operations, 29 Nov 2026). The VP of
   function that owns the work decides (VP or head of claims, operations or technology; never the CEO at a large firm,
   Seun 29 Nov; the founder or CEO at a smaller firm), the clinical or claims lead champions it, the claims or
   authorization operations lead owns it after (plan_20k/brief.json P6; COUNCIL/plan_20k/sterling_penny.md). The emails
   it matches: emails/P6_*.txt (email 4: two weeks on one case type at no cost). Broker document desks lead, because
   providers often answer through portals and fax (the plan's note), and health cases need a business associate
   agreement first. Peer proof: Seguros Bolívar's own published result, never ours. Harbourline Mutual and Whitlow &
   Pine are invented, at .example addresses. 
   Proof source (kept here, never linked on the page, Seun 29 Nov 2026): https://n8n.io/case-studies/seguros-bolivar/ */

const path = '/for/insurance-operations'
const m = deskPrice.usd(deskPrice.monthly)

const sub =
  'An AI agent asks for the missing document and chases by email until it arrives. It checks it is the one the case needs and hands the case back to your team, with every message on record.'

export const desk: DeskPage = {
  id: 'insurance-operations',
  play: 'P6',
  name: 'Insurance operations',
  meta: {
    path,
    title: 'AI agent for insurance claims waiting on broker documents',
    description:
      'An AI agent chases brokers and providers for missing documents and hands each case back complete. Two weeks on one case type at no cost to you.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Insurance operations', path },
    ],
  },

  hero: { pill: 'For insurance operations', headline: 'Cases waiting on a broker or provider: chased until the document arrives and handed back complete.', sub },

  unit: { one: 'case type', button: 'Start two weeks on one case type', question: 'Which case type would you want it on first?', placeholder: 'Commercial property claims, proof of loss' },
  start: 'Your desk starts on the date we agree in writing, with one month of your waiting cases counted before then.',
  kpi: 'days a waiting case stays open',
  baseline: 'one month of your waiting cases, counts only',

  scene: {
    steps: [
      { icon: 'record', label: 'A case is missing a document from the broker' },
      { icon: 'mail', label: 'The agent asks for it, in plain words' },
      { icon: 'retry', label: 'It chases until the document arrives' },
      { icon: 'check', label: 'Checked, and handed back complete' },
    ],
    who: 'Case desk at Harbourline Mutual · Commercial property claims',
    note: 'Handed back complete, every message on record',
    fleet: '14 case types · 12,000 waiting cases a month',
    rows: [
      { at: 'Mon 09:10', kind: 'blueprint.result', text: 'Case 31-0482 · commercial property claim · waiting on the signed proof of loss' },
      { at: 'Mon 09:11', kind: 'email.sent', text: 'To the broker at Whitlow & Pine · what’s missing and why, with the form attached' },
      { at: 'Wed 09:00', kind: 'email.sent', text: 'Same thread · a shorter reminder, the form attached again' },
      { at: 'Wed 15:26', kind: 'email.received', text: 'Broker · signed proof of loss attached' },
      { at: 'Wed 15:27', kind: 'webhook', text: 'Checked against the case · handed to the adjuster complete', tone: 'ok' },
    ],
    desk: {
      tool: {
        kind: "mail",
        brand: "outlook",
        app: "Harbourline claims · Waiting on brokers",
        folder: "Waiting on brokers",
        list: [
          {
            from: "Whitlow & Pine",
            subject: "Re: Case 31-0482, signed loss form",
            when: "15:26"
          },
          {
            from: "Marsh Lane Brokers",
            subject: "Re: Case 31-0475, repair invoice",
            when: "14:02"
          },
          {
            from: "Kent & Co",
            subject: "Re: Case 31-0469, site photos",
            when: "Tue"
          },
          {
            from: "Whitlow & Pine",
            subject: "Re: Case 31-0451, schedule",
            when: "Mon"
          }
        ],
        open: {
          from: "Whitlow & Pine",
          to: "claims@harbourline.example",
          subject: "Re: Case 31-0482, signed loss form",
          body: "Signed form attached for your client, Fenwick Bakery. Shout if you need anything else.",
          when: "15:26"
        },
        reply: {
          from: "Harbourline claims",
          body: "Thanks, that’s the form the case needed. It’s complete and with our adjuster now. I’m the AI agent on Harbourline’s claims desk.",
          when: "15:27"
        }
      },
      toast: {
        from: "Claims desk",
        title: "Document in for case 31-0482",
        body: "The signed loss form matches the case. The hand-off to the adjuster is ready.",
        ok: "Approve hand-off",
        no: "Review",
        done: "With the adjuster"
      },
      clock: "Wed 15:27",
      value: {
        n: "2 days",
        label: "to a complete case"
      }
    },
    caption: 'A claim missing the broker’s signed loss form is chased twice by email and handed to the adjuster complete two days later. Harbourline Mutual is an invented example.',
  },

  waits: {
    heading: 'Automation clears the simple cases. The slow ones wait on someone outside.',
    line: 'A broker’s signed form, a provider’s records, a missing invoice: someone on your team chases each one by hand.',
    items: [
      { title: 'Days open while you wait', line: 'Cases sit complete except for one document from outside.' },
      { title: 'Status calls from policyholders', line: 'Every day a case waits adds a call asking where it is.' },
      { title: 'Skilled staff chasing paperwork', line: 'Adjusters and reviewers spend hours on follow-ups instead of decisions.' },
    ],
  },

  seats: {
    heading: 'Three people decide, and each sees a different number move.',
    line: 'The head of the function that owns the work, the director who brings it in, and whoever runs the desk day to day.',
    items: [
      {
        id: 'decides',
        tab: 'I run claims or operations',
        role: 'VP or head of claims, operations or technology (the founder or CEO at a smaller firm)',
        outcome: 'Days waiting and backlog age fall against last quarter, without touching your core system, for less than the staff hours it replaces.',
        watch: ['Days open for waiting cases', 'Cases waiting more than a week', 'Staff hours on chasing', 'Backlog age'],
        fear: {
          q: 'Another vendor touching our core system and our data.',
          a: 'It works from the case list you give it and writes back only what you name, with no change to your core system. You get a security pack, your questionnaire answered and a data processing agreement before go-live.',
        },
        forward: {
          to: 'your COO',
          line: `The cases that wait on brokers get chased by email from our own domain and handed back complete, every step logged. It costs ${m} a month, less than the staff hours it replaces.`,
        },
        ask: 'Which case type would you want it on first?',
      },
      {
        id: 'champions',
        tab: 'I lead claims or clinical review',
        role: 'Director of claims or clinical review',
        outcome: 'Files reach your reviewers complete, and days to decision fall.',
        watch: ['Files complete on arrival', 'Days to decision', 'Reviewer hours on follow-ups'],
        fear: {
          q: 'Will it decide anything on a claim?',
          a: 'No. It asks for documents, checks they are the ones the case needs, and hands the case to your reviewer. Every decision stays with your team.',
        },
        forward: {
          to: 'your VP',
          line: 'Our reviewers get complete files instead of chasing brokers, every request and reply on record for audit, without touching our core system.',
        },
        ask: 'Which documents would you want it chasing first?',
      },
      {
        id: 'owns',
        tab: 'I run the case desk',
        role: 'Claims or authorization operations lead',
        outcome: 'Fewer status calls, and cases wait days less against last quarter.',
        watch: ['Status calls', 'Chases per case', 'Days waiting on outsiders'],
        fear: {
          q: 'Brokers and providers ignore emails.',
          a: 'Each request says exactly what’s missing and why, in one thread with the form attached, and a shorter reminder follows until it arrives.',
        },
        forward: {
          to: 'your claims lead',
          line: 'It chases every missing document in one thread until it arrives and hands the case back complete, so the desk spends its day on decisions, not follow-ups.',
        },
        ask: 'Which queue would you want it on first?',
      },
    ],
  },

  weeks: {
    heading: 'Two weeks on one case type, then you decide whether to hand it back.',
    line: 'The price and the plan are agreed before it starts. On day 14 you see days open against your last month.',
    days: [
      {
        day: 'Day 0',
        title: 'Agreed in writing',
        line: 'The case type, the documents it chases, the price of the plan and the date of your review.',
        rows: [
          { k: 'Case type', v: 'Commercial property, proof of loss' },
          { k: 'Baseline', v: 'One month of waiting cases' },
          { k: 'Plan after day 14', v: `${m} a month, agreed now` },
          { k: 'Review', v: 'Booked for day 14' },
        ],
      },
      {
        day: 'Day 1',
        title: 'Every missing document asked for',
        line: 'Each case waiting on an outsider gets a clear request in plain words.',
        rows: [
          { k: 'Cases waiting', v: '212' },
          { k: 'Requests sent', v: '212, one thread each' },
          { k: 'Returned by evening', v: '38', tone: 'ok' },
        ],
      },
      {
        day: 'Day 7',
        title: 'Chasing runs itself',
        line: 'Shorter reminders follow until each document arrives. Anything unclear goes to your team.',
        rows: [
          { k: 'Documents back', v: '71%', tone: 'ok' },
          { k: 'Sent to your team', v: '14, with the thread', tone: 'wait' },
          { k: 'Status calls', v: 'Down by half' },
        ],
      },
      {
        day: 'Day 14',
        title: 'Your review',
        line: 'Days open and cases waiting over a week, against your last month. Keep it on the plan, or hand it back.',
        rows: [
          { k: 'Days open while waiting', v: '3.1, down from 11.4', tone: 'ok' },
          { k: 'Cases over a week', v: '19, down from 84' },
          { k: 'Every request and reply', v: 'In the event log, for audit' },
        ],
      },
    ],
    keep: 'Keep it on the plan',
    back: 'Hand it back',
    kept: 'It stays on the plan agreed on day 0, and takes your next case type when you’re ready.',
  },

  proof: {
    heading: 'A 3,000-person insurer published what faster cases are worth.',
    stat: { from: '3 to 4 weeks', to: 'near real time', label: 'prior authorization turnaround' },
    who: 'Seguros Bolívar cut prior authorizations from 3 to 4 weeks to near real time without touching its 20-year-old core system, and published the result.',
    holds: [
      { title: 'It keeps every case for weeks', line: 'Each request stays in its own thread, however long the broker or provider takes.' },
      { title: 'It never chases twice', line: 'It stops the moment the document arrives, and a restart never repeats a message.' },
      { title: 'Every message, with the original', line: 'Each request, reply and hand-off lands in the event log, in order, for audit.' },
    ],
  },

  price: {
    per: 'case type',
    beside: { label: 'one claims examiner’s median pay', dollars: 78020, source: 'US Bureau of Labor Statistics, claims adjusters, appraisers, examiners and investigators, May 2025' },
    grows: 'A second case type, or the broker channel for another line, is another desk at the same price.',
    payback: {
      heading: 'From about 220 staff hours of chasing a month, it pays for itself five times over.',
      line: 'Set your own numbers for one case type.',
      inputs: [
        { id: 'cases', label: 'Cases waiting on a document a month', min: 20, max: 50000, step: 10, value: 240 },
        { id: 'chases', label: 'Chases each takes by hand', min: 1, max: 10, step: 1, value: 3 },
      ],
      model: 'chases',
      minutes: 20,
      rate: { dollars: 37.51, source: 'BLS median for claims adjusters and examiners, May 2025' },
      unit: 'staff hours back a year',
      note: 'Counts 20 minutes of staff time per chase at the BLS median of $37.51 an hour. Where clinicians do the chasing, the hours are worth more. Your day-14 review uses your own month of cases.',
    },
  },

  faq: {
    heading: 'The questions technology, compliance and claims will ask.',
    items: [
      {
        q: 'Do we have to change our core system?',
        a: 'No. It works from the case list you give it and writes back only what you name.',
      },
      {
        q: 'Health data needs a business associate agreement.',
        a: 'For health cases, a signed business associate agreement comes before any case data moves. Many desks start with broker documents, which don’t carry health data.',
      },
      {
        q: 'Providers answer through portals and fax, not email.',
        a: 'Start where they answer by email, usually brokers. Where a portal holds the document, the agent works it in a browser that keeps its login.',
      },
      {
        q: 'Will it decide anything on a claim?',
        a: 'No. It asks, checks the document is the one the case needs, and hands the case to your team. Every decision stays with a person.',
      },
      {
        q: 'Our procurement won’t prepay.',
        a: 'Then sign now and be invoiced on the start date we agree in writing, at the same price. If you prepay, every dollar comes back if we miss that date.',
      },
      {
        q: 'What do the two weeks cost, and what happens after?',
        a: 'Nothing. Before they start we agree in writing the case type, the price of the plan and the date of your review. On day 14 you keep it on that plan or hand it back.',
      },
    ],
  },

  close: {
    heading: 'One case type first. Then every case that waits on someone outside.',
    line: 'The same agent takes your next case type and your next line of business, from 900 waiting cases a month to 90,000.',
    scale: ['1 case type', 'Every line of business', 'Every document you wait on'],
  },
  runs: [{ label: 'Document chaser blueprint', to: '/blueprints/document-chaser' }, { label: 'Email', to: '/email' }, { label: 'AI agent for insurance', to: '/use-cases/ai-agent-for-insurance' }, { label: 'Browse blueprints', to: '/blueprints' }],
  more: { label: 'AI agent for insurance', to: '/use-cases/ai-agent-for-insurance' },
}
