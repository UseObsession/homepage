import type { AppId } from '../stage'

/* The thesis's signature picture (components/superagents/Signature.tsx), 30 Nov 2026. Seun: "show how everything comes
   together for a super agent ... real world ... realistic mockups and it feels real, not abstract, and it's clear ...
   better than that in our own theme". One super agent, one real job, on a desktop the reader knows: it asks from its own
   inbox, waits a day for the reply, takes the sign-in code on its own number, uses it in its own browser four seconds
   later, checks the invoice in its sandbox and posts the result where the team works. The persona card in the middle is
   what joins them, and every step lands in the event log underneath.

   Every company, person, address and number here is an example (Larkfield and Northwind are invented, at .example).
   Only today's lines appear: it says it's an AI to a person, it signs in only with the logins it is given, and it works
   within the monthly spend limit on its key. The three blueprints are real ones (content/recipes/). */

export type SignatureBeat = 'job' | 'ask' | 'reply' | 'signin' | 'check' | 'deliver' | 'whole'

export const signature = {
  label: 'One super agent and one job, from start to finish',
  caption:
    'An illustration. Larkfield and Northwind are examples. One agent with its own inbox, number, browser and sandbox, under one persona, doing one job over two days. Email and the browser ship with V1 (Feb 2027); texts and sandboxes with V2 (May 2027).',
  bar: { app: 'Juno', who: 'AI agent · Larkfield', start: 'Mon 09:00' },
  persona: {
    name: 'Juno',
    role: 'AI agent · accounts payable',
    company: 'Larkfield',
    fields: [
      { k: 'Email', v: 'juno@larkfield.example' },
      { k: 'Phone', v: '+1 415 555 0142' },
      { k: 'Browser', v: '3 supplier portals' },
      { k: 'Owner', v: 'Dana Reyes, finance lead' },
      { k: 'Limit', v: '$500 a month on its key' },
    ],
    /* Experience: what it has learned, updated as the job ends (Signature.tsx). */
    experience: { k: 'Experience', before: '212 jobs learned from', after: 'Northwind: invoices are in its portal' },
    asleep: 'Asleep · costs nothing',
    waiting: 'Asleep · waiting for Northwind',
    working: 'Working',
    done: 'Job done · asleep again',
    blueprints: [
      { slug: 'invoice-collector', name: 'Vendor invoice downloads', reader: 'founders' as const },
      { slug: 'payment-chaser', name: 'Payment chaser', reader: 'founders' as const },
      { slug: 'inbox-agent', name: 'Inbox agent', reader: 'sales' as const },
    ],
    employee: '3 blueprints on one agent: an AI employee',
  },
  mail: {
    app: 'gmail' as AppId,
    title: 'Inbox · juno@larkfield.example',
    sent: {
      from: 'Juno (AI agent, Larkfield)',
      to: 'billing@northwind-supply.example',
      subject: 'March invoice for PO-2291',
      body: 'Hi, I’m Larkfield’s AI agent for accounts payable. Could you send March’s invoice for PO-2291?',
      when: 'Mon 09:03',
    },
    reply: {
      from: 'Northwind billing',
      body: 'It’s in our supplier portal, under Documents.',
      when: 'Tue 14:40',
    },
  },
  phone: {
    time: '14:41',
    app: 'Messages',
    from: 'Northwind portal',
    text: 'Your sign-in code is 482 913',
    code: '482 913',
    to: 'To +1 415 555 0142',
  },
  browser: {
    app: 'browser' as AppId,
    url: 'portal.northwind-supply.example',
    signin: 'Enter the code we sent to +1 415 ••• 0142',
    as: 'Signed in as juno@larkfield.example',
    doc: { name: 'INV-03-118 · March', amount: '$14,200.00', action: 'Downloaded' },
  },
  sandbox: {
    app: 'terminal' as AppId,
    title: 'Sandbox · juno',
    lines: [
      { text: '$ python reconcile.py INV-03-118.pdf', tone: 'cmd' as const },
      { text: 'PO-2291 · every line matches', tone: 'dim' as const },
      { text: '✓ $14,200.00 matches the order', tone: 'ok' as const },
    ],
  },
  chat: {
    app: 'slack' as AppId,
    channel: '# finance',
    from: 'Juno',
    tag: 'AI agent',
    text: 'Northwind’s March invoice is filed: $14,200, matched to PO-2291. Payment chaser is following up the 2 still open.',
    when: '14:42',
  },
  log: {
    title: 'Event log · Juno',
    rows: [
      { at: 'Mon 09:00', event: 'blueprint.started', text: 'Vendor invoice downloads: March' },
      { at: 'Mon 09:03', event: 'email.sent', text: 'To billing@northwind-supply.example' },
      { at: 'Tue 14:40', event: 'email.received', text: 'Northwind: it’s in the portal' },
      { at: 'Tue 14:41', event: 'sms.received', text: 'Code 482 913 on +1 415 555 0142' },
      { at: 'Tue 14:41', event: 'browser.signed_in', text: 'portal.northwind-supply.example, 4 s later' },
      { at: 'Tue 14:42', event: 'sandbox.run', text: 'reconcile.py: matches PO-2291' },
      { at: 'Tue 14:42', event: 'blueprint.result', text: 'Posted to #finance in Slack' },
      { at: 'Tue 14:42', event: 'experience.updated', text: 'Next time, go straight to Northwind’s portal' },
    ],
  },
  fleet: 'Larkfield runs 4,800 agents like Juno, each asleep until an email, text or call wakes it. The same setup runs 1 agent or 100 million.',
  /* The steps the reader can pick, each with the hairline note the camera draws. `rows` is how many log rows show once
     the step lands. */
  steps: [
    { id: 'job' as SignatureBeat, label: 'The job', note: 'A blueprint gives it the job.', rows: 1 },
    { id: 'ask' as SignatureBeat, label: 'It asks', note: 'It asks from its own inbox, as itself.', rows: 2 },
    { id: 'reply' as SignatureBeat, label: 'A day later', note: 'The reply comes back to it a day later, and wakes it.', rows: 3 },
    { id: 'signin' as SignatureBeat, label: 'It signs in', note: 'One identity: the code on its number, used in its browser.', rows: 5 },
    { id: 'check' as SignatureBeat, label: 'It checks', note: 'It checks the invoice in its own sandbox.', rows: 6 },
    { id: 'deliver' as SignatureBeat, label: 'It delivers', note: 'The result lands where the team works, and it learns for next time.', rows: 8 },
    { id: 'whole' as SignatureBeat, label: 'All of it', note: 'Every step, dated, in one log.', rows: 8 },
  ],
  ui: { play: 'Play', pause: 'Pause', example: 'Example', replay: 'Play again', steps: 'Steps of the job' },
}
