import { deskMonthly, deskPlan } from '../prices'
import { CONTACT_EMAIL } from '../site'

/* The words every desk page shares (pages/Desk.tsx). Prices come from prices.ts (law 4): the month leads, billed yearly
   (Seun, 29 Nov 2026), and the year sits under it. */

const usd = (n: number) => `$${n.toLocaleString('en-US')}`

export const deskUi = {
  /* The three promises under the hero's button and above the form. */
  risk: ['Two weeks on your own work, no cost', 'Price agreed in writing before it starts', 'Start date in writing, or every dollar back'],
  /* The bar on /for/* pages (components/desk/DeskBar). */
  bar: { start: 'Start two weeks', home: 'Obsession home' },
  scene: {
    log: 'Event log',
    example: 'Example',
    real: 'Real run',
    search: 'Search events',
    events: 'events',
    delivered: 'every step logged',
    miss: 'one step waiting',
    replay: 'Replay',
  },
  seats: { label: 'Who is reading', watch: 'You’d watch', asked: 'You’ll be asked', forward: 'Send this to', copy: 'Copy the line', copied: 'Copied' },
  weeks: { label: 'The two weeks, day by day', example: 'Example figures', back: 'Handed back: no invoice, and the counts are yours to keep.', caption: 'Example figures. Your day-14 review uses your own counts.' },
  offer: {
    heading: 'You only pay if you keep it.',
    line: 'Two weeks on your real work, set up with your team, judged on your own numbers.',
    then: 'If you keep it',
  },
  /* The whole toolkit, named once on every desk page (obsession-website law 11). */
  toolkit:
    'Obsession, the toolkit for AI agents, gives every agent its own inbox, phone number and browser, under one identity and on one bill. Every email, page and step lands in your event log.',
  proof: { source: 'Read their published result' },
  price: {
    monthly: usd(deskMonthly),
    month: 'a month',
    yearly: `billed yearly, ${usd(deskPlan.from)} ${deskPlan.per}`,
    per: 'per',
    beside: 'beside',
    a: 'a month',
    perUnit: 'per',
    today: 'by hand today',
    withAgent: 'with the agent',
    back: 'back a year',
    times: 'the price',
    fiveLine: 'Five times the price',
  },
  form: {
    heading: 'Start your two weeks.',
    name: 'Your name',
    email: 'Work email',
    button: 'Start my two weeks',
    sending: 'Sending',
    note: 'Seun, one of the founders, writes back within a working day with the agreement to read before anything starts.',
    thanks: (first: string, unit: string) =>
      `Thanks${first ? `, ${first}` : ''}. Seun will write back within a working day with the agreement for your ${unit}: the price, the start date and the day of your review.`,
    errorEmail: 'Enter your work email.',
    errorWork: 'Use your work email. Personal addresses like Gmail or iCloud can’t start a desk.',
    errorUnit: 'Tell us which one to start on.',
    errorSend: `That didn’t send. Try again, or write to ${CONTACT_EMAIL}.`,
  },
  foot: { label: 'Site', links: [{ label: 'Pricing', to: '/pricing' }, { label: 'Security', to: '/security' }, { label: 'How agents behave', to: '/agents' }, { label: 'Privacy', to: '/privacy' }, { label: 'Start free', to: '/#join' }] },
  others: 'Desks for other teams',
  runs: 'What this desk runs on',
}

export const deskPrice = { monthly: deskMonthly, yearly: deskPlan.from, usd }

/* The offer and its guarantees (Seun, 29 Nov 2026: "offers and guarantees ... enticing, clear and powerful,
   professional ... so relevant to them"): what the two weeks hold, then the plan, then three promises we can keep.
   Every promise is true on the day it is made: the two weeks cost nothing whatever the result, the start date is
   written into the agreement with a full refund if it is missed, and sending waits for the team's switch. The price
   held for 24 months is a proposal for Seun and James (the PR says so). */
export type DeskOffer = { name: string; stack: { title: string; line: string }[]; guarantees: { title: string; line: string }[]; lock: string }
export function offerOf(d: { unit: { one: string }; kpi: string; baseline: string }): DeskOffer {
  const u = d.unit.one
  return {
    name: `The two-week ${u}`,
    stack: [
      { title: `Two weeks on your own ${u}`, line: 'Your real work, end to end, at no cost. Not a demo account.' },
      { title: 'Set up with your team by a founder', line: `From ${d.baseline}, so day one starts with your baseline.` },
      { title: 'A day-14 review in your numbers', line: `${cap(d.kpi)}, side by side with your last 30 days.` },
      { title: 'Every step on record, yours to keep', line: 'Each email, page and action in the event log, exported whenever you like.' },
    ],
    guarantees: [
      { title: 'Your numbers, or nothing', line: `If ${d.kpi} hasn’t moved on your own counts by day 14, hand it back. You pay nothing and keep the counts.` },
      { title: 'Your start date, in writing', line: 'The date is agreed before anything runs. If we miss it, every dollar you’ve paid comes back.' },
      { title: 'Your rules, always', line: `It drafts until you switch on sending, works only on the ${u} you chose, and one switch stops it.` },
    ],
    lock: 'The price you agree is held for 24 months.',
  }
}
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1)
