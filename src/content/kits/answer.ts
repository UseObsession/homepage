import { kitPathOf, kitsPath } from '../kitPaths'
import { registration } from '../prices'
import type { KitPage } from './types'

/* Answer every customer (/blueprints/answer-every-customer, 29 Nov 2026): the agent that answers customer email, calls and
   messages from its own inbox and number under one identity, with anything unsure sent to a person. Replaces Talk to
   customers (/blueprints/talk-to-customers 301s here); its lead and callback parts moved to Win every lead. Owns "ai agents
   that talk to customers" and "ai receptionist phone number". Tidewell Home Care is invented. */

const sub =
  'Every customer email and message answered, on one inbox and one number, with anything your agent is unsure of sent to a person. Every call, text and email lands in one event log.'

export const answer: KitPage = {
  id: 'answer',
  name: 'Answer every customer',
  meta: {
    path: kitPathOf.answer,
    title: 'AI agents that answer every customer: email, calls, WhatsApp',
    description:
      'AI agents that talk to customers by email, calls, texts and WhatsApp: an AI receptionist phone number and inbox under one identity, with every reply in one log.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blueprints', path: kitsPath },
      { name: 'Answer every customer', path: kitPathOf.answer },
    ],
  },

  hero: { headline: 'Every customer answered, on every channel, under one identity.', sub },

  scene: {
    steps: [
      { icon: 'mail', label: 'A customer emails a question' },
      { icon: 'chat', label: 'The agent drafts the reply in the thread' },
      { icon: 'check', label: 'It sends what it’s sure of' },
      { icon: 'phone', label: 'It holds the rest for a person' },
    ],
    who: 'Juniper, the support agent at Tidewell Home Care',
    note: 'Answered in 38 seconds, same thread',
    fleet: '70 agents · 5,200 customers answered this week',
    rows: [
      { at: '10:06:12', kind: 'email.received', text: 'Customer asks whether a visit can move from Thursday to Friday' },
      { at: '10:06:50', kind: 'email.sent', text: 'Answered in 38 s from the care plan · Friday 10:00 offered · in the same thread', tone: 'ok' },
      { at: '10:31', kind: 'email.received', text: 'Second customer asks for a refund of last month’s visit' },
      { at: '10:31', kind: 'message.sent', text: 'Held for Priya · draft attached · not sent' },
      { at: '10:34', kind: 'email.sent', text: 'Priya approved the draft · sent from the same address' },
    ],
    caption: 'One question answered in 38 seconds, one refund request held for a person with a draft. Tidewell Home Care is an invented example.',
    desk: {
      clock: 'Tue 10:31',
      value: { n: '38 s', label: 'median first reply' },
      tool: {
        kind: 'mail',
        brand: 'gmail',
        app: 'Gmail · support@tidewell.example',
        folder: 'Inbox',
        list: [
          { from: 'Tom Hargreaves', subject: 'Refund for last month’s visit', when: '10:31' },
          { from: 'Aisha Rahman', subject: 'Can Thursday’s visit move to Friday?', when: '10:06' },
          { from: 'Colin Marsh', subject: 'Invoice for October', when: '09:48' },
          { from: 'Sofia Lindqvist', subject: 'New carer introduction', when: '09:12' },
        ],
        open: {
          from: 'Tom Hargreaves',
          to: 'support@tidewell.example',
          subject: 'Refund for last month’s visit',
          body: 'Hello, my mother’s 14 October visit was cut short because the carer was called away. Could we have that visit refunded, please?',
          when: '10:31',
        },
        reply: {
          from: 'Juniper, AI assistant at Tidewell',
          body: 'Hello Tom, I’m Tidewell’s AI assistant. I’m sorry the 14 October visit was cut short. A refund needs a person to approve it, so I’ve passed your message to Priya with the details. She will reply today.',
          when: '10:34',
        },
      },
      toast: {
        from: 'Juniper',
        title: 'Send Tom the refund reply?',
        body: 'Juniper drafted it in the same thread and held it. Refunds always wait for a person.',
        no: 'Edit first',
        ok: 'Send the reply',
        done: 'Sent at 10:34',
      },
    },
  },

  pieces: {
    heading: 'One inbox, one number, every channel.',
    line: 'They share one name, so a customer reaches the same agent however they get in touch.',
    items: [
      { piece: 'email', line: 'An inbox for every question, answered in the same thread.' },
      { piece: 'phone', line: 'A US or UK number for calls and texts, with your voice agent or one we connect.' },
      { piece: 'messaging', line: 'WhatsApp, iMessage, Slack and Telegram on the same identity.' },
      { piece: 'personas', line: 'All of them under one name, free while it waits for the next message.' },
    ],
    prices: ['inbox', 'email', 'number', 'sms', 'voice', 'whatsapp', 'register'],
  },

  blueprints: {
    heading: 'Answer every message, remind every booking.',
    line: 'Ready-made jobs that answer your inbox and remind customers before every appointment, from your own address and number.',
    slugs: ['inbox-agent', 'appointment-reminders'],
  },

  who: {
    heading: 'Who runs it, and what they watch.',
    items: [
      { role: 'Support and CX teams', gets: 'Every email, text and call on one timeline per customer, with the unsure ones held for your team.', watch: 'First response time, first-contact resolution, CSAT' },
      { role: 'Operations and front desk', gets: 'Reminders sent the day before, and a new time offered to anyone who can’t make it.', watch: 'No-show rate, appointments kept, calls handled' },
      { role: 'Voice and AI operations', gets: 'A number per agent, with every call’s transcript and result (solved, booked or passed to a person) in one place.', watch: 'Calls handled, escalations, callbacks kept' },
    ],
  },

  examples: {
    heading: 'Worked examples',
    paths: ['/use-cases/ai-agent-for-customer-support', '/use-cases/ai-receptionist', '/use-cases/ai-agent-for-contact-centers'],
  },

  faq: {
    heading: 'Before your agent answers its first customer.',
    items: [
      {
        q: 'Can AI agents talk to customers by phone as well as email?',
        a: 'Yes. A persona holds the inbox, the number and the messaging channels under one name, so a reply on any of them reaches the same agent.',
      },
      {
        q: 'Can I bring my own voice agent, or use an AI receptionist phone number?',
        a: 'Yes to both. Point your voice agent at a US or UK number, or let Obsession connect one. The call’s start, end and transcript land in your event log either way.',
      },
      {
        q: 'What does it do when it’s unsure?',
        a: 'It holds the reply for a person with the draft attached. Refunds, legal questions and anything your help pages don’t cover always wait for someone on your team.',
      },
      {
        q: 'Do I need US texting registration?',
        a: `US carriers require it for business texts, and Obsession files it for you: ${registration.once} once per campaign, then ${registration.monthly} a month while it’s active.`,
        link: { label: 'What every agent keeps to', to: '/agents' },
      },
    ],
  },

  final: {
    heading: 'Give your agent its own inbox and number.',
    capture: { kind: 'waitlist', source: 'kit-answer', button: 'Start free', interest: 'voice-agent' },
  },
}
