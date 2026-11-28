import { piecePaths } from '../piecePaths'
import { prices } from '../prices'
import type { PiecePage } from './types'

/* Email (/email), 21 Nov 2026: inboxes for AI agents. One call makes an inbox; the agent sends and receives, threads and
   attachments are kept, codes and confirm links are read out for it, and each new email reaches the developer's webhook.
   Written for US agent builders, for teams who take only this piece as much as for those who take them all. Prices are
   read from prices.ts, never retyped. */

const sub =
  'Obsession’s email API for AI agents gives each agent its own inbox in one call. It sends and receives, keeps every thread and attachment, and your app hears about each new email as it lands.'

const code = `import { Obsession } from "obsession"

const obsession = new Obsession({ apiKey: process.env.OBSESSION_API_KEY })

// An inbox of its own, ready to send and receive
const inbox = await obsession.inboxes.create()

// Send from inbox.address
await inbox.send({
  to: "maria@larkfield.example",
  subject: "Your refund is on its way",
  text: "We sent $42.00 back to your card this morning.",
})

// Each reply reaches your webhook, in its thread
await obsession.events.subscribe({
  url: "https://your-app.example/hooks/email",
  events: ["email.received"],
})`

export const email: PiecePage = {
  id: 'email',
  name: 'Email',
  meta: {
    path: piecePaths.email,
    title: 'Email for AI agents: an inbox per agent, by API · Obsession',
    description:
      'Email for AI agents: one API call gives each agent its own inbox. It sends and receives, keeps threads and files, and calls your webhook on each new email.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Email', path: piecePaths.email },
    ],
  },

  hero: {
    headline: 'Email API for AI agents: give each agent its own inbox',
    sub,
    code,
  },

  scene: {
    heading: 'Its own inbox, so the code comes to the agent.',
    line: 'Most sign-ups send a link or a code by email. With its own address, the agent receives it, opens it and carries on, and every email after it stays in the thread.',
    steps: [
      { icon: 'browser', label: 'It signs up on a supplier portal' },
      { icon: 'mail', label: 'The link lands in its own inbox' },
      { icon: 'check', label: 'It opens the link and carries on' },
      { icon: 'record', label: 'Every email after is kept' },
    ],
    who: 'Ada, the purchasing agent at northpine.example',
    note: 'Sign-in link opened 4 seconds after arriving',
    fleet: '500 inboxes · 41,000 emails a week',
    rows: [
      { at: '10:02:11', kind: 'page.visited', text: 'supplier.example/register · ada@northpine.example · screenshot saved' },
      { at: '10:02:19', kind: 'email.received', text: '“Confirm your email” · link inside' },
      { at: '10:02:23', kind: 'page.visited', text: 'Link opened 4 s after it arrived · account active', tone: 'ok' },
      { at: '10:40', kind: 'email.received', text: 'Your trade price list · PDF attached' },
      { at: 'Fri 09:00', kind: 'email.received', text: '“Prices rise 6% on 1 December”' },
    ],
    caption: 'An agent with its own address signs up, confirms by email and keeps every message after. Northpine is an invented example.',
    desk: {
      clock: 'Tue 10:02',
      value: { n: '4 s', label: 'from the link arriving to an active account' },
      tool: {
        kind: 'mail',
        brand: 'gmail',
        app: 'Gmail · ada@northpine.example',
        folder: 'Inbox',
        list: [
          { from: 'Supplier accounts', subject: 'Confirm your email', when: '10:02' },
          { from: 'Northpine finance', subject: 'Supplier forms for November', when: '09:15' },
          { from: 'Dock schedule', subject: 'Thursday deliveries', when: 'Mon' },
          { from: 'Accounts team', subject: 'Invoice 4471 approved', when: 'Mon' },
        ],
        open: {
          from: 'Supplier accounts <accounts@supplier.example>',
          to: 'ada@northpine.example',
          subject: 'Confirm your email',
          body: 'Thanks for registering. Open this link to confirm ada@northpine.example and activate your trade account.',
          when: '10:02',
        },
        reply: {
          from: 'Ada, purchasing agent at Northpine',
          body: 'Thanks, my email is confirmed. I’m an AI agent buying for Northpine. Please send your current trade price list to this address.',
          when: '10:02',
        },
      },
      toast: {
        from: 'Ada',
        title: 'Send the confirmation reply?',
        body: 'Ada opened the link 4 seconds after it arrived. Ask the supplier for the trade price list?',
        no: 'Edit first',
        ok: 'Send reply',
        done: 'Sent at 10:02',
      },
    },
  },
  can: {
    heading: 'An email inbox for AI agents, with every thread kept.',
    line: 'Everything a person does with an inbox, done through code.',
    items: [
      { title: 'An inbox in one call', line: 'A new address for each agent, user or task, ready the moment the call returns.' },
      { title: 'Send and receive', line: 'Plain text or HTML, to anyone. Replies land back in the same inbox.' },
      { title: 'Threads kept for you', line: 'Replies are grouped by conversation, so your agent reads the whole exchange first.' },
      { title: 'Attachments both ways', line: 'Send files, and get every file that arrives: invoices, PDFs, images and calendar invites.' },
      { title: 'Codes read for you', line: 'Verification codes and confirm links are pulled out of each email, so a sign-up finishes without a person.' },
      { title: 'A webhook for every email', line: 'Your app gets each new message as it lands, with its thread and its files.' },
    ],
  },

  events: ['email.received', 'email.sent'],

  price: {
    heading: 'Pay for the inboxes your agents keep and the mail they move.',
    line: 'Inboxes are billed by the month, email by the thousand.',
  },

  together: {
    heading: 'Add a piece when the job needs one.',
    line: 'One API key and one bill cover every piece.',
    items: [
      { piece: 'phone', line: 'A number beside the inbox, for sites that check a text code after the email one.' },
      { piece: 'messaging', line: 'Carry on the same conversation on WhatsApp or iMessage when the person moves there.' },
      { piece: 'browser', line: 'Sign up on a site in the browser, then confirm it from the inbox.' },
      { piece: 'sandbox', line: 'Run code on the files that arrive, such as a spreadsheet or a PDF invoice.' },
      { piece: 'personas', line: 'Put the inbox, a number and a browser under one name.' },
    ],
  },

  faq: {
    heading: 'Real mail, handled by your agent from the first message.',
    items: [
      {
        q: 'What is an email API for AI agents?',
        a: 'An API that gives an agent its own inbox. The agent sends and receives email through code, and a webhook tells your app about each new message.',
        link: { label: 'AgentMail, Twilio, Browserbase and E2B in one API', to: '/compare/agentmail-twilio-browserbase-e2b' },
      },
      {
        q: 'Can I use only the email API?',
        a: 'Yes. Start with inboxes, and add a phone number, a browser or a sandbox when a job needs one, on the same key and bill.',
      },
      {
        q: 'How does my agent receive email?',
        a: 'Subscribe your URL to email.received with obsession.events.subscribe, and each new message is posted to it with its thread and attachments. Any inbox can also be read through the API.',
      },
      {
        q: 'Can my agents send from our own domain?',
        a: 'Yes. Add your domain once, with the DNS records we give you, and every inbox can send from it, signed so it reaches the inbox.',
      },
      {
        q: 'What does an inbox cost?',
        a: `${prices.inbox.name}: ${prices.inbox.amount} ${prices.inbox.unit}. ${prices.email.name}: ${prices.email.amount} ${prices.email.unit}. ${prices.inbox.note}`,
      },
    ],
  },

  final: {
    heading: 'Give every agent its own inbox.',
    capture: { kind: 'waitlist', button: 'Start free', interest: 'any', source: 'piece-email' },
  },
}
