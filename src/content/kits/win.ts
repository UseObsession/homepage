import { kitPathOf, kitsPath } from '../kitPaths'
import { registration } from '../prices'
import type { KitPage } from './types'

/* Win every lead (/blueprints/win-every-lead, 29 Nov 2026): the agent that answers a lead in a minute and follows up until
   they book, from its own number and inbox. Split out of Talk to customers (the blueprints-from-n8n plan,
   _research/blueprints-n8n-29nov/). Owns "lead response automation". Harbour & Finch Windows is invented. */

const sub =
  'Every lead and reply answered in a minute, then followed up until they book, from your agent’s own number and inbox. Every call, text and email lands in one event log.'

export const win: KitPage = {
  id: 'win',
  name: 'Win every lead',
  meta: {
    path: kitPathOf.win,
    title: 'AI agents that answer and follow up every lead',
    description:
      'Lead response automation on its own number and inbox: every lead answered in a minute and followed up until they book, with every step in one event log.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blueprints', path: kitsPath },
      { name: 'Win every lead', path: kitPathOf.win },
    ],
  },

  hero: { headline: 'Every lead answered in a minute, by email, call or text, and followed up until they book.', sub },

  scene: {
    steps: [
      { icon: 'browser', label: 'A lead asks for a quote' },
      { icon: 'chat', label: 'The agent texts back in seconds' },
      { icon: 'mail', label: 'It follows up on day 2 and day 4' },
      { icon: 'check', label: 'They book a visit' },
    ],
    who: 'Wren, the lead agent at Harbour & Finch Windows',
    note: 'Followed up until she booked',
    fleet: '90 agents · 3,600 leads followed up this week',
    rows: [
      { at: '08:02:10', kind: 'webhook', text: 'Quote request from your site · 6 sash windows, Bristol' },
      { at: '08:02:49', kind: 'sms.sent', text: 'Texted back in 39 s · says it’s your AI assistant · two visit times offered', tone: 'ok' },
      { at: 'Wed 09:00', kind: 'email.sent', text: 'Day 2 follow-up: photos of finished sash windows and the visit times' },
      { at: 'Fri 12:14', kind: 'sms.received', text: '“Saturday 10am works. Can you bring colour samples?”' },
      { at: 'Fri 12:15', kind: 'webhook', text: 'Booked for Sat 10:00 · lead, thread and slot sent to your CRM' },
    ],
    caption: 'A quote request at 08:02, a text 39 seconds later, then two follow-ups until the lead books. Harbour & Finch Windows is an invented example.',
    desk: {
      clock: 'Fri 12:14',
      value: { n: '39 s', label: 'median first reply' },
      tool: {
        kind: 'chat',
        brand: 'messages',
        app: 'Messages · Harbour & Finch Windows',
        channel: 'Hannah Okafor',
        style: 'bubbles',
        messages: [
          { from: 'Wren', text: 'Hi Hannah, this is Wren, the AI assistant at Harbour & Finch Windows. Thanks for asking about six sash windows. Would Saturday 10am or Monday 4pm suit for a free visit?', when: 'Mon 08:03', agent: true },
          { from: 'Hannah Okafor', text: 'Saturday 10am works. Can you bring colour samples?', when: 'Fri 12:14' },
          { from: 'Wren', text: 'Booked for Saturday 10am. Our surveyor will bring the colour samples. I’ve emailed the details.', when: 'Fri 12:15', agent: true },
        ],
      },
      toast: {
        from: 'Wren',
        title: 'Book Hannah for Saturday 10am?',
        body: 'Wren has followed up twice since Monday. Hannah chose Saturday and asked for colour samples.',
        no: 'Edit first',
        ok: 'Book the visit',
        done: 'Booked for Saturday 10:00',
      },
    },
  },

  pieces: {
    heading: 'Its own number and inbox, from the first minute.',
    line: 'They share one name, so a lead hears back from the same agent by text and by email.',
    items: [
      { piece: 'phone', line: 'A US or UK number for the first text and for calls, with your voice agent or one we connect.' },
      { piece: 'email', line: 'An inbox for the follow-ups, the quotes and every reply.' },
      { piece: 'messaging', line: 'WhatsApp and iMessage on the same identity, where your leads already are.' },
      { piece: 'personas', line: 'One name for all of it, free while it waits between follow-ups.' },
    ],
    prices: ['number', 'sms', 'voice', 'inbox', 'email', 'register'],
  },

  blueprints: {
    heading: 'Answer every lead, then follow up.',
    line: 'Ready-made jobs that reply to new leads and missed calls in seconds, and keep following up until they book.',
    slugs: ['lead-follow-up', 'speed-to-lead-callback', 'missed-call-text-back'],
  },

  who: {
    heading: 'Who runs it, and what they watch.',
    items: [
      { role: 'Sales leaders', gets: 'Every new lead contacted and followed up on the days you set, with the thread in your CRM.', watch: 'Speed to lead, meetings booked, pipeline created' },
      { role: 'SDR and inside sales managers', gets: 'Replies and bookings from every lead source, with warm conversations handed to a rep.', watch: 'Contact rate, reply rate, meetings booked per rep' },
      { role: 'Revenue operations', gets: 'One agent across forms, calls and your CRM, with every step in an event log.', watch: 'Lead response time, leads untouched after 24 hours, conversion by source' },
    ],
  },

  examples: {
    heading: 'Worked examples',
    paths: ['/use-cases/ai-sdr', '/use-cases/ai-receptionist', '/use-cases/ai-agent-for-home-services'],
  },

  faq: {
    heading: 'Before your agent contacts its first lead.',
    items: [
      {
        q: 'Who does it write to?',
        a: 'Only people who raised a hand: a form, a quote request, a call or a reply. It never sends to a bought list.',
      },
      {
        q: 'Does the agent say it’s an AI?',
        a: 'Yes, in its first message and whenever it talks to a person, and it names the person who is one reply away.',
        link: { label: 'What every agent keeps to', to: '/agents' },
      },
      {
        q: 'What happens when a lead replies?',
        a: 'The agent answers from your own answers, offers times from your calendar and books the visit. A lead who asks for a person goes to your team with the whole thread.',
      },
      {
        q: 'Do I need US texting registration?',
        a: `US carriers require it for business texts, and Obsession files it for you: ${registration.once} once per campaign, then ${registration.monthly} a month while it’s active.`,
      },
    ],
  },

  final: {
    heading: 'Answer your next lead in a minute.',
    capture: { kind: 'waitlist', source: 'kit-win', button: 'Start free', interest: 'lead-follow' },
  },
}
