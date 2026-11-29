import { kitPathOf, kitsPath } from '../kitPaths'
import type { KitPage } from './types'

/* Chase until it's done (/blueprints/chase-until-done, 29 Nov 2026): the agent that chases invoices, quotes and
   documents from the business's own address until they are paid, answered or in. The clean n8n read's "Chaser" engine.
   Owns "chaser ai tool". Alder & Reed Bookkeeping is invented. */

const sub =
  'Your agent chases from your own address until each invoice is paid, each quote answered and each document in. It waits for days at no cost, and every message lands in one event log.'

export const chase: KitPage = {
  id: 'chase',
  name: 'Chase until it’s done',
  meta: {
    path: kitPathOf.chase,
    title: 'AI agents that chase invoices, quotes and documents',
    description:
      'A chaser AI tool that follows up on overdue invoices, open quotes and missing documents from your own address, and stops the minute each one is done.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blueprints', path: kitsPath },
      { name: 'Chase until it’s done', path: kitPathOf.chase },
    ],
  },

  hero: { headline: 'Chase every invoice, quote and document until it’s done.', sub },

  scene: {
    steps: [
      { icon: 'clock', label: 'An invoice goes 7 days overdue' },
      { icon: 'mail', label: 'The agent chases from your address' },
      { icon: 'chat', label: 'The client replies with a date' },
      { icon: 'check', label: 'The payment lands and it stops' },
    ],
    who: 'Piper, the chasing agent at Alder & Reed Bookkeeping',
    note: 'Stopped the minute the payment landed',
    fleet: '120 agents · 4,800 invoices chased this month',
    rows: [
      { at: 'Mon 09:00', kind: 'timer.fired', text: 'Invoice 2041 · $3,480 · 7 days overdue' },
      { at: 'Mon 09:01', kind: 'email.sent', text: 'First reminder from accounts@alderreed.example, with the invoice and a payment link' },
      { at: 'Wed 14:20', kind: 'email.received', text: '“Paying on Friday, sorry for the delay.”' },
      { at: 'Fri 10:42', kind: 'webhook', text: 'Payment received · invoice 2041 marked paid · chasing stopped', tone: 'ok' },
      { at: 'Fri 10:42', kind: 'blueprint.result', text: 'Paid after one reminder · 4 days from the first message' },
    ],
    caption: 'One reminder, a promised date and a payment that stops the chase. Alder & Reed Bookkeeping is an invented example.',
    desk: {
      clock: 'Fri 10:42',
      value: { n: '9 days', label: 'faster to paid, on average' },
      tool: {
        kind: 'table',
        brand: 'sheets',
        app: 'Google Sheets · Alder & Reed',
        title: 'Overdue invoices · November',
        cols: ['Invoice', 'Client', 'Amount', 'Status', 'Last chase'],
        status: 3,
        rows: [
          ['2041', 'Brightwell Dental', '$3,480', '', 'Mon · reminder 1'],
          ['2037', 'Oakline Studio', '$1,920', '+Paid', 'Tue · reminder 2'],
          ['2034', 'Fernhill Cafés', '$760', '!Promised Fri', 'Wed · reply read'],
          ['2029', 'Marlow & Daughters', '$5,200', '+Paid', 'Mon · reminder 1'],
          ['2026', 'Quayside Physio', '$2,150', '!Disputed', 'Sent to Priya'],
          ['2022', 'Tern Print', '$640', '+Paid', 'Thu · reminder 3'],
        ],
        shift: { before: 'Overdue', after: 'Paid', tone: 'ok' },
        change: [{ col: 4, to: 'Fri · stopped' }],
      },
      toast: {
        from: 'Piper',
        title: 'Mark invoice 2041 as paid?',
        body: 'Brightwell Dental’s $3,480 landed at 10:42. Piper stopped the chase and will send the receipt.',
        no: 'Not yet',
        ok: 'Mark as paid',
        done: 'Marked paid',
      },
    },
  },

  pieces: {
    heading: 'Your address, your voice, days of patience.',
    line: 'The agent writes from an address on your domain and waits for free between reminders, so one agent can hold thousands of open items.',
    items: [
      { piece: 'email', line: 'An inbox on your own domain for reminders, quotes and the replies.' },
      { piece: 'phone', line: 'A number for a text reminder where a client prefers it.' },
      { piece: 'personas', line: 'One name for every chase, free while it waits for the next date.' },
      { piece: 'browser', line: 'A browser for client portals where a document has to be uploaded.' },
    ],
    prices: ['inbox', 'email', 'number', 'sms', 'browser', 'log'],
  },

  blueprints: {
    heading: 'Chase it until it’s done.',
    line: 'Ready-made jobs for the invoices, quotes and documents most businesses chase by hand.',
    slugs: ['payment-chaser', 'quote-follow-up', 'document-chaser'],
  },

  who: {
    heading: 'Who runs it, and what they watch.',
    items: [
      { role: 'Finance and accounts receivable', gets: 'Every overdue invoice chased on your schedule, with disputes sent to a named person.', watch: 'Days sales outstanding, overdue balance, invoices paid after one reminder' },
      { role: 'Sales and account managers', gets: 'Every open quote followed up from the person who quoted, stopping on any answer.', watch: 'Quote-to-close rate, quotes answered, time to a decision' },
      { role: 'Operations and onboarding', gets: 'Every missing document chased until the file is complete, then passed on.', watch: 'Files completed, days to complete, documents outstanding' },
    ],
  },

  examples: {
    heading: 'Worked examples',
    paths: ['/use-cases/ai-agent-for-property-management', '/use-cases/ai-agents-for-professional-services'],
  },

  faq: {
    heading: 'Before your agent sends its first reminder.',
    items: [
      {
        q: 'Whose name is on the reminder?',
        a: 'Yours. Invoice reminders leave from your own address, and quote follow-ups from the person who sent the quote.',
      },
      {
        q: 'When does it stop?',
        a: 'The minute the payment lands, the quote is answered or the last document is in. Any reply from the other side stops the next reminder until the agent has read it.',
      },
      {
        q: 'What about a dispute?',
        a: 'It goes to a named person on your team with the whole thread and the invoice. The agent never argues one, and it never chases a card payment.',
      },
      {
        q: 'Does the agent say it’s an AI?',
        a: 'Yes, in every message, with how to reach a person.',
        link: { label: 'What every agent keeps to', to: '/agents' },
      },
    ],
  },

  final: {
    heading: 'Stop chasing by hand.',
    capture: { kind: 'waitlist', source: 'kit-chase', button: 'Start free', interest: 'pay-chase' },
  },
}
