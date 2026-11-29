import type { Recipe } from '../types'

/* Payment chaser (/blueprints/payment-chaser). Chase until it’s done (29 Nov 2026, _research/blueprints-n8n-29nov/BUILD.md,
   PR 2). Owns "invoice chasing", "invoice chasing software", "ai accounts receivable", "chase unpaid invoices" and
   "ai invoice chaser" (Google suggestions, 29 Nov). "ai agent for accounts receivable" stays with
   /blog/ai-agent-for-accountants, which the page links.
   Rules kept on the page: sends from the business's own address; stops the minute the payment lands; a dispute goes to a
   named person; never card dunning (it doesn't retry cards or touch payment details) and never threatens.
   Tone ladder: friendly in the first 7 days, firmer from day 8 to day 21, final from day 22 (pricing.json run text).
   The run is an example (screen: paychase): Alder & Finch Design, invented, at alder-finch.example. Invoice 2041 to
   Northgate Print, £1,850, due Mon 3 Nov. Friendly reminder day 3; firmer at day 8 (Tue 11 Nov, 09:00); Northgate replies
   Wed 12 Nov 10:14 "paying Friday"; the payment lands Fri 14 Nov 11:40 and chasing stops that minute. */

export const recipe: Recipe = {
  id: 'pay-chase',
  slug: 'payment-chaser',
  name: 'Payment chaser',
  group: 'Chase until it’s done',
  line: 'Chases every overdue invoice from your own address, firmer each week, and stops the minute the payment lands.',
  gets: 'Late invoices paid with nobody chasing, each promise to pay logged, and a daily list of who owes what.',
  kit: [
    'An inbox on your domain that sends every reminder and receives every reply',
    'Your overdue invoices, read from your billing tool or a sheet',
    'Your tone ladder: friendly, firmer, final',
    'Each client’s promise to pay, logged with its date',
    'A named person for disputed invoices',
    'A daily list of who owes what',
  ],
  build: {
    line: 'Overdue invoices start the chase, and every reminder, promise, payment and dispute comes back as an event your code can handle.',
    code: `await obsession.blueprints.run("payment-chaser", {
  source: "stripe",
  tone: ["7d", "21d", "22d+"],
})

obsession.on("blueprint.result", async (e) => {
  if (e.data.status === "disputed") await slack.notify("#finance", e.data)
})`,
    events: [
      { kind: 'email.received', text: 'A client’s reply, such as a promise to pay on Friday or a question about the invoice.' },
      { kind: 'webhook.received', text: 'A payment landing in your billing tool, which stops the chase that minute.' },
      { kind: 'email.sent', text: 'Each reminder the assistant sends, in the tone for that day.' },
      { kind: 'blueprint.result', text: 'The outcome for each invoice: paid, promised or disputed, with the person it went to.' },
    ],
  },

  meta: {
    path: '/blueprints/payment-chaser',
    title: 'AI invoice chasing: chase every overdue invoice until paid',
    description:
      'Invoice chasing software for businesses and bookkeepers: each overdue invoice is chased from your own address, firmer each week, and stops the minute it is paid.',
    answer:
      'Payment chaser reads your overdue invoices from your billing tool, emails each client from your own address on your schedule, and logs every promise to pay. It stops the minute the payment lands, and sends any dispute to a named person.',
    ogImage: '/og/payment-chaser.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blueprints', path: '/blueprints' },
      { name: 'Payment chaser', path: '/blueprints/payment-chaser' },
    ],
  },

  hero: {
    headline: 'Chase every overdue invoice until it’s paid.',
    sub: 'Payment chaser reads your overdue invoices from your billing tool, emails each client from your own address on your schedule, and logs every promise to pay. It stops the minute the payment lands, and sends any dispute to a named person.',
    screen: 'paychase',
    capture: {
      kind: 'waitlist',
      source: 'recipe-pay-chase-hero',
      button: 'Start free',
      interest: 'pay-chase',
    },
  },

  scene: {
    who: 'Juno, the payments agent at Alder & Finch Design',
    note: 'Chasing stopped the minute the payment landed',
    fleet: '30 agents · 2,400 invoices chased this month',
    rows: [
      { at: 'Mon 3 Nov', kind: 'email.sent', text: 'Northgate Print, invoice 2041 · friendly reminder, due today' },
      { at: 'Tue 11 Nov', kind: 'email.sent', text: 'Day 8 · a firmer reminder, still polite' },
      { at: 'Wed 12 Nov', kind: 'email.received', text: 'Northgate replies: “Paying Friday” · promise logged', tone: 'ok' },
      { at: 'Fri 14 Nov', kind: 'webhook.received', text: 'Payment of £1,850 lands in the billing tool' },
      { at: 'Fri 14 Nov', kind: 'blueprint.result', text: 'Invoice 2041 paid · chasing stopped that minute' },
    ],
    caption: 'A promise to pay logged on Wednesday, and the chase stopped the minute the money landed on Friday. Alder & Finch Design is an invented example.',
    desk: {
      clock: 'Fri 11:40',
      value: { n: '£1,850', label: 'paid, with no chaser sent after it' },
      tool: {
        kind: 'mail',
        brand: 'gmail',
        app: 'Gmail · accounts@alder-finch.example',
        folder: 'Inbox',
        list: [
          { from: 'Ellis & Co', subject: 'Re: Invoice 2038, a question', when: '11:02' },
          { from: 'Northgate Print', subject: 'Re: Invoice 2041, now overdue', when: 'Wed' },
          { from: 'Marlow Dental', subject: 'Re: Invoice 2036', when: 'Tue' },
          { from: 'Tidewell Cafe', subject: 'Payment sent for 2039', when: 'Mon' },
          { from: 'Hale Joinery', subject: 'Re: Invoice 2033, a copy please', when: 'Mon' },
        ],
        open: {
          from: 'Ellis & Co',
          to: 'accounts@alder-finch.example',
          subject: 'Re: Invoice 2038, a question',
          body: 'Hi, we were quoted £2,400 for this job and the invoice says £2,900. Can someone explain the difference before we pay? Thanks, Hannah',
          when: '11:02',
        },
        reply: {
          from: 'Alder & Finch’s AI assistant',
          body: 'Thanks, Hannah. I’ve passed your question to Jo Barnes, who will reply today. I’ve paused reminders on this invoice. I’m Alder & Finch’s AI assistant; reply here or call us to reach a person.',
          when: '11:03',
        },
      },
      toast: {
        from: 'Juno',
        title: 'Send Ellis & Co’s question to Jo Barnes?',
        body: 'The invoice differs from the quote. Reminders on it pause until Jo replies.',
        no: 'Choose someone else',
        ok: 'Send to Jo',
        done: 'Sent to Jo at 11:03',
      },
    },
  },

  buyer: 'For small businesses, agencies, and the bookkeepers and accountants who chase invoices for many clients.',
  unit: 'overdue invoice chased to paid',
  per: 'business',
  /* What each tier includes, by its name. Its price and the rest come from the pricing JSON (content/blueprint-tiers.ts). */
  tiers: [
    { name: 'Free', includes: ['10 overdue invoices chased from your own address', 'Friendly, firmer and final reminders on your schedule', 'Each promise to pay logged'] },
    { name: 'Starter', includes: ['Clients’ simple questions answered, such as a copy of the invoice', 'Disputes sent to a named person', 'A daily list of who owes what, in Slack'] },
    { name: 'Business', includes: ['Invoices read from your billing tool, so nothing is typed in', 'Chasing stops the minute each payment lands', 'Days to get paid, each week'] },
    { name: 'Bookkeeping firm', includes: ['Each client’s invoices chased from that client’s own address', 'One daily list across every client', 'Each client’s tone and schedule kept apart'] },
  ],

  run: {
    tab: 'Overdue invoices, every day',
    recipe: 'pay-chase',
    task: 'For every overdue invoice at Alder & Finch Design, email a friendly reminder, then firmer ones on the schedule. Log every promise to pay, stop the minute a payment lands, and send any dispute to Jo Barnes.',
    targets: 'Alder & Finch Design’s overdue invoices, read from its billing tool',
    journey: ['Read the overdue invoice', 'Remind in the right tone', 'Log the promise to pay', 'Stop when paid'],
    schedule: 'Friendly in the first 7 days, firmer from day 8, final from day 22, 09:00 to 17:00 in the client’s time zone',
    report: 'Who owes what, in Slack at 09:00',
    kit: ['1 inbox: accounts@alder-finch.example', 'The billing tool, read-only', 'The tone ladder and schedule', 'Jo Barnes named for disputes'],
    events: [
      { time: 'Mon 3 Nov', text: 'Invoice 2041 to Northgate Print, £1,850, is due. Alder & Finch’s AI assistant sends a friendly reminder with a copy of the invoice and how to pay.' },
      { time: 'Tue 11 Nov', text: 'Day 8, still unpaid. A firmer reminder goes out, still polite, with the amount and the date it was due.' },
      { time: 'Wed 12 Nov', text: 'Northgate replies: “Paying Friday.” The promise is logged against the invoice, and reminders hold until Friday.' },
      { time: 'Fri 14 Nov', text: 'The payment of £1,850 lands in the billing tool at 11:40. The assistant marks invoice 2041 paid and stops chasing that minute.' },
      { time: 'Fri 14 Nov', text: 'Ellis & Co question a different invoice, 2038: £2,900 against a quote of £2,400. The assistant sends it to Jo Barnes and pauses reminders on it.' },
    ],
    finding: 'Invoice 2041 was paid on Friday at 11:40, and nobody on the team sent a reminder. The promise to pay was logged on Wednesday, and the chase stopped the minute the money landed.',
    fix: 'Jo Barnes got Ellis & Co’s question on invoice 2038 within a minute. The 09:00 list in Slack showed every other overdue invoice, its tone and the date of the next reminder.',
    ledger: 'Every reminder, reply and payment kept with its time, and the person each dispute went to.',
  },

  steps: [
    {
      title: 'Connect your invoices',
      line: 'From your billing tool or a sheet, with each client’s email and the invoice’s amount and due date.',
    },
    {
      title: 'Set the ladder',
      line: 'Friendly in the first 7 days, firmer from day 8, final from day 22, or the schedule you set, with a named person for disputes.',
    },
    {
      title: 'It chases from your address',
      line: 'Each reminder comes from your own address, with a copy of the invoice and how to pay, and replies are answered in the thread.',
    },
    {
      title: 'Paid invoices stop the chase',
      line: 'The minute a payment lands, reminders stop, and a daily list in Slack shows who still owes what.',
    },
  ],

  checks: [
    {
      group: 'Each reminder',
      items: [
        { title: 'The right tone for the day', line: 'Friendly first, firmer next, and final only after the days you set. Never a threat.' },
        { title: 'Your address', line: 'Every email comes from your own domain, so the client knows who it is from.' },
        { title: 'The right invoice', line: 'The amount, the due date and a copy of the invoice, matching your billing tool.' },
        { title: 'Says it’s an AI', line: 'Every email says it’s your business’s AI assistant, and how to reach a person.' },
      ],
    },
    {
      group: 'The replies',
      items: [
        { title: 'Promises logged', line: 'A promise to pay on a date is recorded, and reminders hold until that date.' },
        { title: 'Simple questions answered', line: 'A copy of the invoice, how to pay and the due date, from your own answers.' },
        { title: 'Disputes go to a person', line: 'A disputed invoice goes to the person you named, with the thread, and its reminders pause.' },
      ],
    },
    {
      group: 'When it stops',
      items: [
        { title: 'The minute it’s paid', line: 'A payment landing in your billing tool stops the chase that minute.' },
        { title: 'No card dunning', line: 'It doesn’t retry cards or touch payment details. It chases by email only.' },
        { title: 'A person takes over', line: 'After the final reminder, or when a client asks for a person, the invoice goes to your team.' },
      ],
    },
  ],

  outputs: {
    heading: 'Every overdue invoice comes back paid, promised or with a person.',
    items: [
      { format: 'A daily list', line: 'Who owes what, at 09:00, in Slack, a sheet or email.' },
      { format: 'Each promise', line: 'The date a client said they would pay, and whether they did.' },
      { format: 'Each dispute', line: 'The client’s question, the invoice and the person it went to.' },
      { format: 'Every reminder', line: 'Each email sent, in what tone and when, with every reply, in order.' },
      { format: 'Paid invoices', line: 'Marked paid the minute the payment lands, with the time it landed.' },
      { format: 'Days to get paid', line: 'Invoices paid, days from due date to paid and your slowest payers, each week.' },
    ],
  },

  settings: [
    { k: 'Invoices', v: 'From your billing tool, a sheet or a webhook' },
    { k: 'Tone ladder', v: 'Friendly in the first 7 days, firmer from day 8, final from day 22, or the schedule you set' },
    { k: 'Sending address', v: 'Your own domain, or each client’s own address for a bookkeeping firm' },
    { k: 'Quiet hours', v: 'Never outside 09:00 to 17:00 in the client’s time zone' },
    { k: 'Disputes', v: 'To the person you name, with the thread' },
    { k: 'The assistant', v: 'Says it’s your business’s AI assistant, and how to reach a person' },
    { k: 'Hand-off', v: 'To your team after the final reminder, or when a client asks for a person' },
    { k: 'Where it lands', v: 'Your billing tool, Slack, a sheet or a webhook' },
  ],

  table: {
    heading: 'Chasing late payers is awkward and easy to put off. The assistant never puts it off.',
    cols: ['By hand', 'With Payment chaser'],
    rows: [
      { label: 'The first reminder', values: ['When someone remembers', 'The day the invoice falls due'] },
      { label: 'The next one', values: ['Firmer when you find the time', 'Firmer on your schedule, always polite'] },
      { label: '“Paying Friday”', values: ['Remembered, or not', 'Logged, with a hold until Friday'] },
      { label: 'A payment lands', values: ['A reminder can still go out', 'Chasing stops that minute'] },
      { label: 'A disputed invoice', values: ['Buried in a thread', 'With the person you named, in a minute'] },
      { label: 'Days to get paid', values: ['Guessed', 'Counted for every invoice'] },
    ],
  },

  faq: {
    heading: 'The assistant chases from your address, stops when you’re paid and never threatens.',
    items: [
      {
        q: 'How does invoice chasing software work?',
        a: 'Payment chaser reads your overdue invoices from your billing tool or a sheet. It emails each client from your own address on your schedule, friendly first and firmer later, answers simple questions and stops the minute the payment lands.',
      },
      {
        q: 'What does an AI invoice chaser send?',
        a: 'A friendly reminder in the first 7 days, a firmer one from day 8 and a final one from day 22, or the schedule you set. Each carries the amount, the due date, a copy of the invoice and how to pay.',
      },
      {
        q: 'Does it retry cards or touch payment details?',
        a: 'No. Payment chaser is not card dunning. It never retries a card or handles payment details, and it never threatens. It chases by email and reads payments from your billing tool.',
      },
      {
        q: 'Does the assistant say it’s an AI?',
        a: 'Yes. Every email says it’s your business’s AI assistant, and how to reach a person on your team.',
        link: { label: 'What every agent keeps to', to: '/agents' },
      },
      {
        q: 'What happens when a client disputes an invoice?',
        a: 'The assistant sends the client’s message and the invoice to the person you named, pauses reminders on that invoice and tells the client a person will reply.',
      },
      {
        q: 'Can a bookkeeper use it for many clients?',
        a: 'Yes. A bookkeeping firm chases each client’s invoices from that client’s own address, with each client’s tone and schedule kept apart and one daily list across every client.',
        link: { label: 'See the AI agent for accountants guide', to: '/blog/ai-agent-for-accountants' },
      },
      {
        q: 'How does accounts receivable automation stop at the right time?',
        a: 'It reads payments from your billing tool, such as Stripe or a sheet. The minute a payment lands, the invoice is marked paid and no further reminder goes out.',
      },
      {
        q: 'What does Payment chaser cost?',
        a: 'It’s billed on the pieces it uses, at list rates: an inbox and the emails it sends. An invoice paid after the first reminder costs far less than one that needs every reminder.',
        link: { label: 'See inboxes for AI agents', to: '/email' },
      },
    ],
  },

  final: {
    heading: 'Get every overdue invoice paid, with nobody chasing.',
    sub: 'Try it on the Free plan: chase 10 overdue invoices from your own address, then watch how many days it takes to get paid.',
    capture: {
      kind: 'waitlist',
      source: 'recipe-pay-chase-final',
      button: 'Start free',
      interest: 'pay-chase',
    },
    link: { label: 'More blueprints to chase until it’s done', to: '/blueprints/chase-until-done' },
  },
}
