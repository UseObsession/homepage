import { kitPathOf, kitsPath } from '../kitPaths'
import { registration } from '../prices'
import type { KitPage } from './types'

/* Talk to customers (/blueprints/talk-to-customers): the agent that answers the phone, texts the quote and emails the
   documents, on one number and one inbox under one identity. Product Marketing book, job 1 (22 Nov 2026). */

const sub =
  'Your agent answers on its own number, texts the quote and emails the documents. Every call, text and email lands in one event log, in order.'

export const talk: KitPage = {
  id: 'talk',
  name: 'Talk to customers',
  meta: {
    path: kitPathOf.talk,
    title: 'AI agents that talk to customers: calls, texts and email',
    description:
      'Give the AI agent that answers your customers a US or UK number, texts, WhatsApp and an inbox under one identity, with every call and reply in one log.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blueprints', path: kitsPath },
      { name: 'Talk to customers', path: kitPathOf.talk },
    ],
  },

  hero: { headline: 'AI agents that talk to customers: calls, texts and email from one identity.', sub },

  scene: {
    steps: [
      { icon: 'browser', label: 'A lead fills in your form' },
      { icon: 'phone', label: 'The agent calls back in seconds' },
      { icon: 'mail', label: 'It emails the next steps' },
      { icon: 'chat', label: 'Their text lands in the same thread' },
    ],
    who: 'Rowan, the lead agent at Corvid Home Loans',
    note: 'Called back 41 seconds after the form',
    fleet: '60 agents · 2,400 leads this week',
    rows: [
      { at: '21:14:05', kind: 'webhook', text: 'Form lead from your site · refinance, $420,000' },
      { at: '21:14:46', kind: 'call.ended', text: 'Called back in 41 s · 6 min 10 s · rate options read · transcript kept', tone: 'ok' },
      { at: '21:21', kind: 'email.sent', text: 'Your rate options and the documents we need' },
      { at: '21:58', kind: 'sms.received', text: '“Payslips uploaded. Can we talk Thursday?”' },
      { at: '21:58', kind: 'webhook', text: 'Lead, transcript and reply sent to your CRM' },
    ],
    caption: 'A form at 21:14, a call back 41 seconds later, then the email and the text in one thread. Corvid Home Loans is an invented example.',
    desk: {
      clock: 'Tue 21:21',
      value: { n: '44 s', label: 'median call-back' },
      tool: {
        kind: 'table',
        brand: 'hubspot',
        app: 'Leads · Corvid Home Loans',
        title: 'New leads · tonight',
        cols: ['Lead', 'Asked for', 'Status', 'Source', 'First reply'],
        status: 2,
        rows: [
          ['Priya Raman', 'Refinance, $420,000', '', 'Website form', 'Waiting'],
          ['Marcus Bell', 'Purchase, $310,000', '+Called back', 'Zillow', '38 s'],
          ['Elena Soto', 'Refinance, $265,000', '+Booked Thu', 'Website form', '52 s'],
          ['Dev Patel', 'Home equity, $90,000', '+Docs in', 'Referral', '44 s'],
          ['Grace Kim', 'Purchase, $540,000', '+Called back', 'Website form', '1 min 2 s'],
          ['Tomás Reyes', 'Refinance, $388,000', '+Booked Fri', 'Google Ads', '47 s'],
        ],
        shift: { before: 'New lead', after: 'Called · email sent', tone: 'ok' },
        change: [{ col: 4, to: '41 s' }],
      },
      toast: {
        from: 'Rowan',
        title: 'Send Priya her rate options?',
        body: 'Rowan called her back in 41 seconds. The email lists three rates and the documents to upload.',
        no: 'Edit first',
        ok: 'Send the email',
        done: 'Sent at 21:21',
      },
    },
  },

  pieces: {
    heading: 'One number, one inbox, every channel.',
    line: 'They share one name, so a customer reaches the same agent however they get in touch.',
    items: [
      { piece: 'phone', line: 'A US or UK number for calls and texts, with your voice agent or one we connect.' },
      { piece: 'messaging', line: 'WhatsApp, iMessage, Slack and Telegram on the same identity.' },
      { piece: 'email', line: 'An inbox for quotes, documents and the replies.' },
      { piece: 'personas', line: 'All of them under one name, free while it waits.' },
    ],
    prices: ['number', 'sms', 'voice', 'inbox', 'whatsapp', 'register'],
  },

  blueprints: {
    heading: 'Answer every call, text and lead, and check what your agent says.',
    line: 'Ready-made jobs that call back, remind and chase on your behalf, and checks that call, text and chat with your own agent as a customer would.',
    slugs: ['missed-call-text-back', 'appointment-reminders', 'speed-to-lead-callback', 'document-chaser', 'voice-agent-check', 'support-bot-check', 'ai-disclosure-check'],
  },

  who: {
    heading: 'Who runs it, and what they watch.',
    items: [
      { role: 'Voice and AI operations', gets: 'A number per agent, with every transcript and outcome in one place.', watch: 'Calls handled, appointments booked, callbacks kept' },
      { role: 'Customer experience', gets: 'Calls, texts and emails from one agent, on one timeline per customer.', watch: 'First-contact resolution, response time, CSAT' },
      { role: 'Sales and RevOps', gets: 'Every new lead hears back by call, text and email within minutes.', watch: 'Speed to lead, meetings booked, conversion' },
    ],
  },

  faq: {
    heading: 'Before your agent takes its first call.',
    items: [
      {
        q: 'Can I bring my own voice agent?',
        a: 'Yes. Point it at the number, or let Obsession connect one. The call’s start, end and transcript land in your event log either way.',
      },
      {
        q: 'Can the same agent text and email?',
        a: 'Yes. A persona holds the number, the inbox and the messaging channels under one name, so a reply on any of them reaches the same agent.',
      },
      {
        q: 'Do I need US texting registration?',
        a: `US carriers require it for business texts, and Obsession files it for you: ${registration.once} once per campaign, then ${registration.monthly} a month while it’s active.`,
      },
      {
        q: 'Does the agent say it’s an AI?',
        a: 'Yes, whenever it talks to a person, by phone, text or email.',
        link: { label: 'What every agent keeps to', to: '/agents' },
      },
    ],
  },

  final: {
    heading: 'Give your agent its own number.',
    capture: { kind: 'waitlist', source: 'kit-talk', button: 'Start free', interest: 'voice-agent' },
  },
}
