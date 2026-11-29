import { deskPrice } from './ui'
import type { DeskPage } from './types'

/* P1. Support and back-office desks at consumer, fintech, payments, gaming and travel firms of 50 to 500 staff
   (/for/support-operations, 29 Nov 2026). The Clean Room plan's buyer: the COO decides, the Head of Support Operations
   or CX champions, the support or CX operations lead owns it after (plan_20k/brief.json P1; COUNCIL/plan_20k/
   sterling_penny.md). The emails it matches: _research/founder-emails-29nov/emails/P1_*.txt (subject "Blocked payment
   tickets and headcount" or "Back-office tickets missing SLA"; email 4 offers two weeks on one ticket type at no cost).
   Peer proof: Koralplay's own published result, never ours. Larkpay is invented, at a .example address. 
   Proof source (kept here, never linked on the page, Seun 29 Nov 2026): https://n8n.io/case-studies/koralplay/ */

const path = '/for/support-operations'
const m = deskPrice.usd(deskPrice.monthly)

const sub =
  'An AI agent with its own login to your back office takes one ticket type. It finds the case, fixes it, replies in the customer’s thread and logs every step, day and night.'

export const desk: DeskPage = {
  id: 'support-operations',
  play: 'P1',
  name: 'Support operations',
  meta: {
    path,
    title: 'AI agent for support tickets that need a back-office fix',
    description:
      'An AI agent with its own back-office login fixes one ticket type and replies in the customer’s thread. Two weeks on one ticket type at no cost to you.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Support operations', path },
    ],
  },

  hero: { pill: 'For support operations', headline: 'Back-office tickets: fixed and answered end to end, so headcount stops growing with volume.', sub },

  unit: { one: 'ticket type', button: 'Start two weeks on one ticket type', question: 'Which ticket type would you want it on first?', placeholder: 'Blocked withdrawals, UK' },
  start: 'Your desk starts on the date we agree in writing, with your 30-day baseline counted before then.',

  kpi: 'handling time on that ticket type',
  baseline: 'a 30-day export of that ticket type, timestamps only',

  scene: {
    steps: [
      { icon: 'mail', label: 'A customer writes in about a blocked payment' },
      { icon: 'key', label: 'The agent signs in to your back office' },
      { icon: 'check', label: 'It releases the payment, saved before it runs' },
      { icon: 'mail', label: 'It replies in the customer’s own thread' },
    ],
    who: 'Desk agent at Larkpay · Blocked withdrawals, UK',
    note: 'Fixed and answered in 71 seconds',
    fleet: '18 ticket types · 41,000 tickets a month',
    rows: [
      { at: 'Tue 09:02', kind: 'email.received', text: 'Ticket 48213 · “My withdrawal has been pending for 3 days”' },
      { at: 'Tue 09:02', kind: 'page.visited', text: 'Back office · Payments · on the desk’s own login' },
      { at: 'Tue 09:03', kind: 'blueprint.result', text: 'Payment 7781 released · saved before it ran, so it runs once' },
      { at: 'Tue 09:03', kind: 'email.sent', text: 'Reply in the customer’s thread · payment on its way today', tone: 'ok' },
      { at: 'Tue 09:03', kind: 'webhook', text: 'Ticket closed in your help desk · 71 seconds, every step attached' },
    ],
    desk: {
      tool: {
        kind: "mail",
        brand: "zendesk",
        app: "Larkpay support · Blocked payments",
        folder: "Blocked payments · UK",
        list: [
          {
            from: "Dana Okafor",
            subject: "My withdrawal has been pending for 3 days",
            when: "09:02"
          },
          {
            from: "Sam Whitfield",
            subject: "Card payment declined in Lisbon",
            when: "08:51"
          },
          {
            from: "Ana Ruiz",
            subject: "Transfer still not arrived",
            when: "08:40"
          },
          {
            from: "Tom Becker",
            subject: "Why is my account on hold?",
            when: "08:12"
          }
        ],
        open: {
          from: "Dana Okafor",
          to: "support@larkpay.example",
          subject: "My withdrawal has been pending for 3 days",
          body: "Hi, I withdrew £480 on Saturday and it still says pending. Can you sort it out please?",
          when: "09:02"
        },
        reply: {
          from: "Larkpay support",
          body: "Hi Dana, I’ve released your £480 withdrawal and it will reach your bank today. I’m the AI agent on the Larkpay team, so reply here if anything looks wrong.",
          when: "09:03"
        }
      },
      toast: {
        from: "Desk agent",
        title: "Draft reply ready · ticket 48213",
        body: "Payment 7781 is released in the back office. The reply to Dana is drafted in her thread.",
        ok: "Approve and send",
        no: "Edit",
        done: "Sent in thread"
      },
      clock: "Tue 9:03",
      value: {
        n: "71 s",
        label: "per ticket, fixed and answered"
      }
    },
    caption: 'One blocked-payment ticket, fixed in the back office and answered in the customer’s thread in 71 seconds. Larkpay is an invented example.',
  },

  waits: {
    heading: 'Back-office tickets are the ones that grow your headcount.',
    line: 'Bots and macros answer what they can read. The tickets left need someone to sign in, fix the case and write back.',
    items: [
      { title: 'Up to 15 minutes a ticket', line: 'Sign in, find the transaction, unblock it, write back. Every one by hand.' },
      { title: 'The SLA clock runs while it waits', line: 'Nobody can reply until the fix is done, so these tickets sit longest.' },
      { title: 'Headcount follows volume', line: 'A new market or a peak season adds tickets faster than you can hire for them.' },
    ],
  },

  seats: {
    heading: 'Three people decide, and each sees a different number move.',
    line: 'The COO, the head of support operations and whoever keeps the automations running.',
    items: [
      {
        id: 'decides',
        tab: 'I run operations',
        role: 'COO, or the CEO or owner',
        outcome: 'Cost per ticket falls against your last 30 days, and your next market opens without adding agents, for less than one agent’s pay.',
        watch: ['Cost per ticket', 'Agent hours on the ticket type', 'Headcount against volume', 'Complaints on the ticket type'],
        fear: {
          q: 'What if it sends a refund or a reply twice, under our name?',
          a: 'Every action is saved before it runs and checked after any restart, so it runs once. Each step sits in the event log with what it changed.',
        },
        forward: {
          to: 'your CFO',
          line: `One AI agent clears our blocked-payment tickets end to end for ${m} a month, less than one agent’s pay, with every dollar back if they miss our start date.`,
        },
        ask: 'Which ticket type would you want it on first?',
      },
      {
        id: 'champions',
        tab: 'I lead support',
        role: 'Head of Support Operations',
        outcome: 'Handling time and SLA misses drop on your worst ticket type in the first month, and your team gets the hard cases with the steps already taken.',
        watch: ['Average handling time', 'Backlog against SLA', 'First response time', 'CSAT on the ticket type'],
        fear: {
          q: 'What if a bad AI reply reaches a customer?',
          a: 'It starts on drafts your team approves. It sends on its own only once approvals hold on your tickets, and anything below the line goes to an agent with the full thread.',
        },
        forward: {
          to: 'your COO',
          line: 'It closes our blocked-payment tickets in the customer’s own thread, logs every step, costs less than one agent, and we pay nothing if our own numbers haven’t moved by day 14.',
        },
        ask: 'Which ticket type misses SLA most often?',
      },
      {
        id: 'owns',
        tab: 'I keep the automations running',
        role: 'Support or CX operations lead',
        outcome: 'You stop rescuing back-office flows at night, and every ticket shows exactly what happened, page by page.',
        watch: ['Flows broken overnight', 'Hours repairing builds', 'Tickets with a full step log'],
        fear: {
          q: 'Will the back-office session drop overnight like every other build?',
          a: 'The browser keeps the desk’s own login between tickets, so nobody re-enters it, and your back-office owner can switch that login off at any time.',
        },
        forward: {
          to: 'your head of support',
          line: 'It keeps the back-office login alive between tickets and logs every page it touches, so we stop rebuilding the flow every week.',
        },
        ask: 'Which back-office step breaks most often today?',
      },
    ],
  },

  weeks: {
    heading: 'Two weeks on one ticket type, then you decide whether to hand it back.',
    line: 'The price and the plan are agreed before it starts. On day 14 you see it against your own last 30 days.',
    days: [
      {
        day: 'Day 0',
        title: 'Agreed in writing',
        line: 'The ticket type, the market, the price of the plan and the date of your review.',
        rows: [
          { k: 'Ticket type', v: 'Blocked withdrawals, UK' },
          { k: 'Baseline', v: 'Your last 30 days, timestamps only' },
          { k: 'Plan after day 14', v: `${m} a month, agreed now` },
          { k: 'Review', v: 'Booked for day 14' },
        ],
      },
      {
        day: 'Day 1',
        title: 'Live on drafts',
        line: 'The agent fixes each case and drafts the reply. Your team approves before anything goes out.',
        rows: [
          { k: 'Tickets picked up', v: '113' },
          { k: 'Drafts approved', v: '107' },
          { k: 'Sent to a person', v: '6, with the steps already taken', tone: 'wait' },
        ],
      },
      {
        day: 'Day 7',
        title: 'Sending on its own',
        line: 'Once approvals hold, it replies without waiting. Odd cases still go to your team.',
        rows: [
          { k: 'Closed without a person', v: '71%', tone: 'ok' },
          { k: 'Minutes per ticket', v: '1.2, down from 12' },
          { k: 'Reopened', v: '2%' },
        ],
      },
      {
        day: 'Day 14',
        title: 'Your review',
        line: 'The same numbers against your last 30 days. Keep it on the plan, or hand it back.',
        rows: [
          { k: 'Agent hours back', v: '214 this fortnight', tone: 'ok' },
          { k: 'Backlog at end of day', v: 'Clear on 12 of 14 days' },
          { k: 'Every step', v: 'In the event log, with the original' },
        ],
      },
    ],
    keep: 'Keep it on the plan',
    back: 'Hand it back',
    kept: 'It stays on the plan agreed on day 0, and takes your next ticket type when you’re ready.',
  },

  proof: {
    heading: 'A payments firm published what this job is worth.',
    stat: { from: 'up to 15 min', to: 'about 70 s', label: 'per blocked-payment ticket' },
    who: 'Koralplay, a payments firm of about 85 people, took those steps off its agents and published the result. Each ticket went from up to a quarter of an hour to about 70 seconds.',
    holds: [
      { title: 'It keeps its place for weeks', line: 'Its own inbox, its back-office login and every open thread stay with it between tickets.' },
      { title: 'It never acts twice', line: 'Each step is saved before it runs and checked after any restart, so a refund or a reply can’t repeat.' },
      { title: 'Every step, with the original', line: 'Each email, back-office page and reply lands in the event log, in order, with the original.' },
    ],
  },

  price: {
    per: 'ticket type in one market',
    beside: { label: 'one support agent’s median pay', dollars: 44770, source: 'US Bureau of Labor Statistics, customer service representatives, May 2025' },
    grows: 'A second ticket type or market is another desk at the same price.',
    payback: {
      heading: 'From about 3,300 tickets a month, it pays for itself five times over.',
      line: 'Set your own numbers for one ticket type.',
      inputs: [
        { id: 'units', label: 'Tickets a month of that type', min: 500, max: 100000, step: 100, value: 3400 },
        { id: 'minutes', label: 'Minutes each by hand today', min: 3, max: 30, step: 1, value: 12, suffix: ' min' },
      ],
      model: 'hours-per-unit',
      rate: { dollars: 21.53, source: 'BLS median for customer service representatives, May 2025' },
      share: 0.7,
      after: 1.2,
      unit: 'agent hours back a year',
      note: 'Assumes the agent closes 70% of that ticket type in about 1.2 minutes each, as Koralplay published, at the BLS median of $21.53 an hour. Your day-14 review uses your own counts.',
    },
  },

  faq: {
    heading: 'The questions security, payments and support will ask.',
    items: [
      {
        q: 'Our security team won’t give an outside vendor a login to the payments back office.',
        a: 'The agent uses its own login, which your back-office owner creates, limits to one ticket type and can switch off at any time. Every page it opens and every action it takes sits in the event log. You get a written security pack, your questionnaire answered and a data processing agreement before it goes live.',
      },
      {
        q: 'What stops a retry from releasing a payment or sending a refund twice?',
        a: 'Each action is saved before it runs and checked after any restart, so it runs once. Every step sits in the event log, yours to audit.',
      },
      {
        q: 'Will customers know they are dealing with an AI?',
        a: 'Yes. The agent says it’s an AI, writes only to customers who wrote in, and every message is on record.',
      },
      {
        q: 'There’s no connector for our help desk.',
        a: 'The agent connects to your help desk the way your other tools do, through its API, or the automations you already run write the ticket update from the event log.',
      },
      {
        q: 'Our procurement won’t prepay.',
        a: 'Then sign now and be invoiced on the start date we agree in writing, at the same price. If you prepay, every dollar comes back if we miss that date.',
      },
      {
        q: 'What do the two weeks cost, and what happens after?',
        a: 'Nothing. Before they start we agree in writing the ticket type, the price of the plan and the date of your review. On day 14 you keep it on that plan or hand it back.',
      },
    ],
  },

  close: {
    heading: 'One ticket type first. Then every queue that waits on a fix.',
    line: 'The same agent takes your next ticket type and your next market, from 3,000 tickets a month to 300,000.',
    scale: ['1 ticket type', 'Every market', 'Every back-office queue'],
  },
  runs: [{ label: 'Inbox agent blueprint', to: '/blueprints/inbox-agent' }, { label: 'Browser', to: '/browser' }, { label: 'Email', to: '/email' }, { label: 'Browse blueprints', to: '/blueprints' }],
  more: { label: 'AI agent for customer support', to: '/use-cases/ai-agent-for-customer-support' },
}
