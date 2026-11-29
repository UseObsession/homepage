import { sellerDesk, sellerDeskMonthly, sellerDeskYearly } from '../prices'
import type { DeskPage } from './types'

/* P7. The seller desk at companies with 300 or more sellers (/for/sales-teams, 30 Nov 2026). The CRO decides, the head of
   RevOps or GTM engineering champions it, the GTM engineer owns it after (_research/icp-files/revenue_rep_agents.json).
   The offer (Seun, 30 Nov 2026: "we can sell to b2b teams now ... build around their use case is the carrot ... learn in
   Q1 and then Q2 build it for them"): working sessions on one team's workflow in Q1 2027, a written plan with a Q2
   start date and a deposit, then 90 days for up to 50 sellers in Q2, then every seller, priced per seller (prices.ts
   sellerDesk, a proposal for James). Plan: _research/seo/seller-agents-30nov/PLAN.md. Peer proof: Ramp's own published
   story, never ours. Sources (kept here, never linked on the page, as the other desks): Gene Lee on closing OATs
   (https://www.unifygtm.com/the-jump/ramp-teardown), Parth Gujare on Ramp Revenue
   (https://x.com/ParthGujare_/status/2080716441041465427), The Signal on 11 companies that built GTM agents in-house
   (https://www.thesignal.club/p/9-lessons-from-11-growth-stage-companies). Northwind and Pell & Co are invented, at
   .example addresses. */

const path = '/for/sales-teams'
const usd = (n: number) => `$${n.toLocaleString('en-US')}`
const perSeatYear = usd(sellerDesk.perSeat)

const sub =
  'Each seller’s agent gets its own inbox and browser, and works across outbound, inbound and everything between calls. It catches every reply, recaps every call, brings in the rest of the buying group and keeps your CRM current, with every action in one event log.'

export const desk: DeskPage = {
  id: 'sales-teams',
  play: 'P7',
  tag: 'seller-desk',
  name: 'Sales teams',
  meta: {
    path,
    title: 'Agentic GTM for sales teams: an agent for every seller',
    description:
      'Bespoke AI agents for every seller, each with its own inbox and browser. We learn how your team sells, build around it, start with 50 sellers, then all.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Sales teams', path },
    ],
  },

  hero: { pill: 'For sales teams of 300 sellers or more', headline: 'Agentic GTM: bespoke agents for every seller, built around how your team sells.', sub },

  unit: { one: 'sales team', button: 'Plan your team’s agents', question: 'Which job would you hand your reps’ agents first?', placeholder: 'Call recaps for the mid-market team' },
  start: 'We map your workflow with you first, and your start date is written into the plan before anything runs.',
  kpi: 'minutes from a call’s end to the recap sent',
  baseline: 'your last 20 calls and 90 days of CRM activity',

  scene: {
    steps: [
      { icon: 'clock', label: 'A call ends and the transcript arrives' },
      { icon: 'mail', label: 'The agent drafts the recap' },
      { icon: 'person', label: 'The rep approves it' },
      { icon: 'retry', label: 'The deal is followed and the CRM updated' },
    ],
    who: 'Northwind sales · 500 sellers, one agent each',
    note: 'Recap sent 4 minutes after the call',
    fleet: '500 sellers · 40,000 threads held this month',
    rows: [
      { at: '11:38', kind: 'call.transcript', text: 'Pell & Co · 31 minutes · from the call tool' },
      { at: '11:40', kind: 'draft.ready', text: 'Recap and next step for Maya Chen to approve' },
      { at: '11:42', kind: 'approval.granted', text: 'Maya approved', tone: 'ok' },
      { at: '11:42', kind: 'email.sent', text: 'Recap to Dana Reyes, security summary attached' },
      { at: '11:43', kind: 'crm.updated', text: 'Stage, next step and buying group · before and after kept' },
    ],
    desk: {
      tool: {
        kind: 'table',
        brand: 'salesforce',
        app: 'Salesforce · Northwind',
        title: 'Open deals · Maya Chen',
        cols: ['Account', 'Stage', 'Next step', 'Last touch', 'Status'],
        rows: [
          ['Pell & Co', 'Evaluation', 'None', '11:38 call', 'Recap waiting'],
          ['Halden Foods', 'Proposal', 'Thu: pricing review', 'Mon', '+Replied'],
          ['Corrin Labs', 'Discovery', 'Day 7 nudge', 'Fri', '!Waiting'],
          ['Ostrava Cloud', 'Negotiation', 'Legal redlines', 'Tue', '+Meeting booked'],
          ['Bramwell Labs', 'Evaluation', 'Day 3 nudge', 'Mon', '!Waiting'],
          ['Kinfold', 'Proposal', 'Security pack sent', 'Tue', '+Replied'],
        ],
        status: 4,
        shift: { before: 'Recap waiting', after: 'Recap sent', tone: 'ok' },
        change: [
          { col: 2, to: 'Security review Fri 11 Dec' },
          { col: 3, to: '11:42 recap' },
        ],
      },
      toast: {
        from: 'Juno',
        title: 'Send Dana the recap and the security pack?',
        body: 'Next step: security review on Friday 11 December. Three CRM fields are ready to update.',
        ok: 'Send',
        no: 'Edit first',
        done: 'Sent 11:42 · nudges set for Tue and Fri',
      },
      clock: 'Thu 11:42',
      value: { n: '4 min', label: 'from a call’s end to the recap, across 500 sellers' },
    },
    caption: 'A seller’s agent turns a call into a recap, a next step and three CRM fields. Northwind and Pell & Co are invented examples.',
  },

  waits: {
    heading: 'Your sellers lose the week to the work between calls.',
    line: 'Every call leaves a recap to write, a deal to follow and fields to fill, and the best reps do it while the rest catch up on Friday.',
    items: [
      { title: 'Recaps written a day late', line: 'From memory, after the next call, when the buyer has moved on.' },
      { title: 'Deals that go quiet after one follow-up', line: 'The second and third touch fall away when the week fills up.' },
      { title: 'CRM fields filled for the forecast call', line: 'Not after each meeting, so pipeline coverage is a guess until Friday.' },
    ],
  },

  seats: {
    heading: 'Three people decide, and each sees a different number move.',
    line: 'Whoever owns the number, whoever owns the system, and the engineer who builds on it.',
    items: [
      {
        id: 'decides',
        tab: 'I run sales',
        role: 'Chief revenue officer or VP of sales',
        outcome: 'Every seller follows up like your best one, so pipeline and win rate move by team against the quarter before.',
        watch: ['Pipeline per seller', 'Win rate', 'Quota attainment', 'Time for a new seller to ramp'],
        fear: {
          q: 'What if an agent says the wrong thing to a big buyer?',
          a: 'Nothing goes until the rep approves it. It writes only to people who contacted you, replied or met with you, and it says it is an AI.',
        },
        forward: {
          to: 'your CEO',
          line: `Ramp gave every seller an agent instead of running an AI SDR. We can give ours the same, built around how we sell, at ${usd(sellerDeskMonthly)} a seller a month.`,
        },
        ask: 'Which team would you start with?',
      },
      {
        id: 'champions',
        tab: 'I run revenue operations',
        role: 'Head of RevOps or GTM engineering',
        outcome: 'Your agents ship with their own inbox, browser and one event log, so adoption and CRM data quality are numbers you can read by team.',
        watch: ['Adoption by team', 'CRM fields filled the same day', 'Data quality', 'Agents in production'],
        fear: {
          q: 'We can build this ourselves.',
          a: 'Build the agent; we give it the inbox, the browser, one identity and the event log, priced per seller, so your team ships in weeks.',
        },
        forward: {
          to: 'your CRO',
          line: 'Each seller gets an agent with its own inbox and browser and every action in one log, without us building the plumbing.',
        },
        ask: 'Which job would you hand your reps’ agents first?',
      },
      {
        id: 'owns',
        tab: 'I build the agents',
        role: 'GTM engineer',
        outcome: 'You stop building inboxes, login sessions and audit trails, and spend the quarter on the agent itself.',
        watch: ['Time to production', 'Agents in production', 'Hours on plumbing', 'Incidents'],
        fear: {
          q: 'Another system writing into Salesforce.',
          a: 'It writes only the fields you name, every write sits in the event log with the before and after, and a restart never repeats one.',
        },
        forward: {
          to: 'your head of RevOps',
          line: 'Our agents get their own inbox, browser and event log in one call, so I can ship the recap and follow-up jobs this quarter.',
        },
        ask: 'What is your agent built on today?',
      },
    ],
  },

  weeks: {
    heading: 'We learn how your team sells, then build its agents around it.',
    line: 'The plan, the measures and your start date are agreed in writing before anything runs.',
    days: [
      {
        day: 'Weeks 1 to 2',
        title: 'Your workflow mapped',
        line: 'Your outbound, your inbound, your last 20 calls and your CRM gaps, mapped with your RevOps lead and one sales manager.',
        rows: [
          { k: 'Team', v: 'Mid-market, 50 sellers' },
          { k: 'Baseline', v: 'Last 20 calls, 90 days of CRM activity' },
          { k: 'Jobs found', v: 'Replies, recaps, hand-offs, CRM fields' },
        ],
      },
      {
        day: 'Weeks 3 to 4',
        title: 'Your agents built',
        line: `Agents for your team, built on our blueprints around how you sell. The jobs, the measures and your start date are signed, with ${usd(sellerDesk.deposit)} paid and credited.`,
        rows: [
          { k: 'Start date', v: 'Written into your plan' },
          { k: 'Measures', v: 'Minutes to the recap, deals with a second touch' },
          { k: 'Order', v: 'Signed, deposit credited', tone: 'ok' },
        ],
      },
      {
        day: 'The next 90 days',
        title: 'Running for 50 sellers',
        line: 'Each seller’s agent recaps their calls, follows their deals and keeps their fields current.',
        rows: [
          { k: 'Recaps sent within 10 minutes', v: '94%', tone: 'ok' },
          { k: 'Deals with a second touch', v: '88%, up from 41%' },
          { k: 'Sends without the rep', v: 'None' },
        ],
      },
      {
        day: 'Day 90',
        title: 'Your review',
        line: 'Against the 90 days before, on your own counts. Roll out to every seller, or stop.',
        rows: [
          { k: 'Pipeline per seller', v: 'Up on the 90 days before', tone: 'ok' },
          { k: 'CRM fields filled the same day', v: '97%' },
          { k: 'Every action', v: 'In the event log, yours to export' },
        ],
      },
    ],
    keep: 'Roll out to every seller',
    back: 'Stop at day 90',
    kept: `Every seller gets an agent on the yearly seller desk, at ${perSeatYear} a seller as agreed in your plan.`,
  },

  proof: {
    heading: 'Ramp switched off its AI SDR and gave every seller an agent.',
    stat: { from: 'AI SDR', to: '90% of GTM teams', label: 'Ramp, before and after it pointed its agents at its own sellers' },
    who: 'Ramp’s AI SDR brought in about 30% of its pipeline for years. In December 2025 it switched it off and gave its sellers agents instead: each morning a rep sees the accounts to work, why, and a draft to approve. Vercel cut its inbound desk from ten SDRs to one the same way, and SafetyCulture reports twice the opportunities created. Each built it with its own engineers.',
    holds: [
      { title: 'It holds every thread for weeks', line: 'Each deal is followed in the thread the buyer started, however long they take to answer.' },
      { title: 'It never sends the same thing twice', line: 'Each recap and follow-up goes once, in the thread the buyer started, even after a restart.' },
      { title: 'Every action, with the original', line: 'Each email, page and CRM change lands in the event log, in order, with the before and after.' },
    ],
  },

  price: {
    per: 'seller',
    beside: { label: 'of a seller’s time, at 8 hours back a month and $85 an hour loaded', dollars: 8160, source: '8 hours a month is our cautious estimate; one team that built this reports 40. $85 an hour is an estimate of a seller’s loaded cost.' },
    grows: 'Customer success and the SDR desk join on the same event log, at the same price per seller.',
    payback: {
      heading: 'At 500 sellers, eight hours back a month each is worth about 20 times the price.',
      line: 'Set your own numbers.',
      inputs: [
        { id: 'sellers', label: 'Sellers on the desk', min: 50, max: 5000, step: 10, value: 500 },
        { id: 'hours', label: 'Hours back a month for each seller', min: 1, max: 40, step: 1, value: 8 },
      ],
      model: 'seats',
      rate: { dollars: 85, source: 'an estimate of a seller’s loaded hourly cost' },
      unit: 'seller hours back a year',
      note: `Counts only the hours of recaps, follow-ups and CRM fields the agent takes. The price is ${perSeatYear} a seller a year from ${sellerDesk.minSeats} sellers. Your day-90 review uses your own counts.`,
    },
  },

  faq: {
    heading: 'The questions sales, RevOps and security will ask.',
    items: [
      {
        q: 'Will AI agents replace our SDRs?',
        a: 'The agent takes the admin: answers, recaps, follow-ups and CRM fields. Your sellers keep the conversations.',
      },
      {
        q: 'What happens first, and what do we pay?',
        a: `We map one team’s workflow with you and build its agents around it, in a written plan with the jobs, the measures and your start date. You pay ${usd(sellerDesk.deposit)} when you sign the plan, credited to the first 90 days.`,
      },
      {
        q: 'What do the first 90 days cost, and what happens after?',
        a: `${usd(sellerDesk.run)} for up to ${sellerDesk.runSellers} sellers for ${sellerDesk.runDays} days, with the deposit counted. At day 90 you roll out to every seller at ${perSeatYear} a seller a year, or stop and keep the counts.`,
      },
      {
        q: 'Does the agent send anything without the rep?',
        a: 'No. Every email waits for the rep’s approval, and the agent writes only to people who contacted you, replied or met with you. It says it is an AI when it writes.',
      },
      {
        q: 'Our security team will want a review.',
        a: 'You get a written security pack, your questionnaire answered and a data processing agreement before your start date.',
      },
      {
        q: 'Which roles does it work for?',
        a: 'Every role on the sales team. SDRs get leads and replies answered, AEs get recaps and follow-ups, solutions engineers get questionnaires chased, account managers and customer success get renewals and expansion threads followed, managers get each rep’s week before the one-to-one, and RevOps sets the rules for what each agent may do alone.',
      },
      {
        q: 'Can we build our own blueprints?',
        a: 'Yes. Your GTM engineers copy one of ours or describe a new job, change any step, and it runs for every seller on the same inboxes, browsers and event log. The first weeks are where we pick which come first.',
      },
      {
        q: 'We already built our own agent. What does this add?',
        a: 'The pieces it acts with and a log of everything it did: an inbox for each seller’s agent, a browser that stays signed in, one identity and one event log. Your model and code stay yours.',
      },
    ],
  },

  close: {
    heading: 'One team first. Then every seller you have.',
    line: 'The same agents take customer success and the SDR desk, from 50 sellers to 5,000.',
    scale: ['50 sellers first', 'Every seller', 'Sales, success and SDRs'],
  },
  runs: [
    { label: 'Lead follow-up blueprint', to: '/blueprints/lead-follow-up' },
    { label: 'Inbox agent blueprint', to: '/blueprints/inbox-agent' },
    { label: 'Prospect intelligence blueprint', to: '/blueprints/prospect-intelligence' },
    { label: 'AI agents for sales teams', to: '/use-cases/ai-agents-for-sales-teams' },
  ],
  more: { label: 'AI agents for sales teams', to: '/use-cases/ai-agents-for-sales-teams' },

  terms: {
    risk: ['Agents built around how your team sells', 'Your start date in writing', 'Priced per seller, agreed before you start'],
    offer: {
      heading: 'Built around your team, then every seller.',
      line: 'Priced per seller, agreed in writing before you start.',
      then: 'For every seller after the first 90 days',
      stack: [
        { title: 'Your workflow, mapped with you', line: 'Outbound, inbound, the work between calls and the hand-offs, mapped with your RevOps lead by a founder.' },
        { title: 'Your agents and a written plan', line: `Agents built around your workflow, with the jobs, the measures and your start date in writing and ${usd(sellerDesk.deposit)} paid on signing, credited.` },
        { title: `${sellerDesk.runDays} days for up to ${sellerDesk.runSellers} sellers`, line: `${usd(sellerDesk.run)} in all, judged at day 90 on your own counts.` },
        { title: 'Every step on record, yours to keep', line: 'Each email, page and CRM change in the event log, exported whenever you like.' },
      ],
      guarantees: [
        { title: 'Your plan before your money', line: 'Nothing is paid until you sign a written plan with the jobs, the measures and the start date.' },
        { title: 'Your start date, in writing', line: 'If we miss it, every dollar you’ve paid comes back.' },
        { title: 'Your rules, always', line: 'You decide what each agent may do without asking, and one switch stops them all.' },
      ],
      lock: 'The price per seller in your plan is held for 24 months.',
    },
    money: { monthly: usd(sellerDeskMonthly), yearly: `billed yearly, ${perSeatYear} a seller, from ${sellerDesk.minSeats} sellers`, yearlyAt: sellerDeskYearly },
    weeks: { label: 'From your workflow to every seller', caption: 'Example figures. Your day-90 review uses your own counts.', back: 'Stopped at day 90: the counts and the event log are yours to keep.' },
    form: {
      heading: 'Tell us how your team sells.',
      button: 'Plan our agents',
      note: 'Seun, one of the founders, writes back within a working day to map your workflow with you.',
      interest: 'seller desk',
      thanks: (first: string) => `Thanks${first ? `, ${first}` : ''}. Seun will write back within a working day to map your team’s workflow with you, and the plan to read before anything starts.`,
    },
  },
}
