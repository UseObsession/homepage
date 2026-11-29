import type { Recipe } from '../types'

/* QA on your own flows (/blueprints/website-audit; the slug is kept, renamed from Website audit on 20 Nov 2026 to match
   Home's tile). Check your own journeys. Screen: ship.
   The persona version (20 Nov, James): after every release, or every morning, a new persona you define signs up to
   your own product (or a client's, with their OK) on its own inbox and number, from the country you choose. It enters
   each login code, onboards, opens every email and link, fills in each form and tries every code at checkout, each step
   dated with its screenshot, and stops before payment. Results land in Slack, a ticket, a webhook a pipeline reads, or
   the API. The run tells the `ship` screen's story (Thursday 06:02, v2.15, LAUNCH20 rejected, the 08:00 send held).
   Example. */

export const recipe: Recipe = {
  id: 'audit',
  slug: 'website-audit',
  name: 'QA on your own flows',
  group: 'Test sign-up and agents',
  line: 'A persona signs up to your product after every release and finds the step that breaks.',
  gets: 'Every step of every release as a new user meets it, screenshotted, and the step that broke.',
  kit: [
    'A new persona every run, labelled as a test',
    'Its own inbox and phone number, for every code',
    'A home connection in the country you choose',
    'Phone and desktop browsers',
    'Starts on every release, or every morning',
    'Results in Slack, a webhook or the API',
  ],

  meta: {
    path: '/blueprints/website-audit',
    title: 'Audit your website as a new customer after every release',
    description:
      'After every release a persona signs up to your product as a new user, enters each code, opens every email and link and goes to checkout, all dated.',
    answer:
      'QA on your own flows sends a new persona through your product after every release. It signs up, enters each login code, onboards, opens every email and link and goes to checkout, screenshotting each step.',
    ogImage: '/og/website-audit.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blueprints', path: '/blueprints' },
      { name: 'QA on your own flows', path: '/blueprints/website-audit' },
    ],
  },

  hero: {
    headline: 'Find the step that breaks before a new user does.',
    sub: 'QA on your own flows sends a new persona through your product after every release. It signs up, enters each login code, onboards, opens every email and link and goes to checkout, screenshotting each step.',
    screen: 'ship',
    capture: {
      kind: 'waitlist',
      source: 'recipe-website-audit-hero',
      button: 'Start free',
      interest: 'audit',
    },
  },

  scene: {
    who: 'A new-user persona at your-store.example, on release v2.15',
    note: 'The launch code is rejected at checkout',
    fleet: '40 flows · 3,400 steps checked a week',
    rows: [
      { at: 'Thu 06:02', kind: 'page.visited', text: 'v2.15 ships. A new persona signs up on a phone' },
      { at: 'Thu 06:05', kind: 'sms.received', text: 'Login code by text in 8 seconds. It works' },
      { at: 'Thu 06:07', kind: 'email.received', text: 'Welcome email in 2 minutes. Every link opens' },
      { at: 'Thu 06:09', kind: 'blueprint.result', text: 'LAUNCH20 rejected at checkout. Your 08:00 email promises it', tone: 'fail' },
      { at: 'Thu 06:10', kind: 'webhook', text: 'Posted to Releases with the screenshot' },
    ],
    caption: 'A new user’s whole path, tested after every release. The store is an invented example.',
    desk: {
      clock: 'Thu 06:10',
      value: { n: '8 min', label: 'from release to finding' },
      tool: {
        kind: 'chat',
        brand: 'teams',
        app: 'Microsoft Teams · Engineering',
        channel: 'Releases',
        style: 'channel',
        messages: [
          { from: 'Deploy bot', text: 'v2.15 is live on your-store.example.', when: 'Thu 06:02' },
          { from: 'Ngoc Anh Tran', text: 'The 08:00 launch email goes out with the code LAUNCH20.', when: 'Thu 06:03' },
          { from: 'Obsession', text: 'On v2.15 a new persona signed up and got its code in 8 seconds. At checkout LAUNCH20 was rejected, and your 08:00 email promises it. Screenshot attached. Stopped before payment.', when: 'Thu 06:10', agent: true },
        ],
      },
      toast: {
        from: 'Journey 1',
        title: 'LAUNCH20 is rejected at checkout',
        body: 'Found on v2.15 at 06:09. Your 08:00 email promises the code. Post it to Releases?',
        no: 'Not now',
        ok: 'Post to Releases',
        done: 'Posted to Releases',
      },
    },
  },

  unit: 'flow test',
  per: 'product',
  /* What each tier includes, by its name. Its price and the rest come from the pricing JSON (content/blueprint-tiers.ts). */
  tiers: [
    { name: 'Free', includes: ['A sign up, onboarding or checkout, run end to end', 'Its own inbox and number, for every login code', 'The step that broke, with its screenshot'] },
    { name: 'Indie', includes: ['A flow test each week, or when you press run', 'Slack or email when a step breaks', 'Results by webhook, API or MCP'] },
    { name: 'Every release', includes: ['Started by every deploy, or each morning', 'Phone and desktop browsers, in the country you choose', 'A ticket or webhook your pipeline reads'] },
    { name: 'Agency', includes: ['Flow tests spread across products as you choose', 'A report you can share after each release', 'Each product’s results kept apart in your event log'] },
  ],

  run: {
    tab: 'Release v2.15',
    recipe: 'audit',
    task: 'After every release, send a new persona from the UK on a phone: sign up, enter the code, open every email and try our launch code. Stop before payment.',
    targets: 'your-store.example, on phone and desktop',
    journey: ['Sign up with its own inbox', 'Enter the code from the text', 'Open every email and link', 'Stop before payment'],
    schedule: 'After every release',
    report: 'Slack, and a pass or fail for your pipeline',
    kit: ['New user · UK', 'Its own inbox', 'Its own UK number', 'Starts on every release'],
    events: [
      { time: 'Thu 06:02', text: 'v2.15 ships. A new persona signs up on a phone, with its own inbox and UK number.' },
      { time: 'Thu 06:04', text: 'Sign up done in 14 seconds.' },
      { time: 'Thu 06:05', text: 'Login code by text in 8 seconds. It works.' },
      { time: 'Thu 06:07', text: 'Welcome email in 2 minutes. Every link opens.' },
      { time: 'Thu 06:09', text: 'LAUNCH20 rejected at checkout. Your 08:00 email promises it.' },
    ],
    finding: 'The code your 08:00 launch email promises is turned away at checkout.',
    fix: 'In Slack at 06:10 with the screenshot. You held the 08:00 send at 06:11.',
    ledger: 'Every step dated and screenshotted. Stopped before payment, as asked.',
  },

  steps: [
    { title: 'Connect your releases', line: 'A deploy hook, a schedule, or a button you press.' },
    {
      title: 'A new persona every run',
      line: 'Defined by you: a new user in the UK on a phone, or a team admin in Texas on a desktop.',
    },
    {
      title: 'It takes every step',
      line: 'Sign up, login code, onboarding, emails, links, forms and every code at checkout.',
    },
    {
      title: 'Results where you work',
      line: 'Slack, a ticket, a webhook your pipeline reads or the API, with what changed since the last release.',
    },
  ],

  checks: [
    {
      group: 'Sign up, login and onboarding',
      items: [
        { title: 'Sign up', line: 'The form on phone and desktop, how long it takes, and every error it shows.' },
        { title: 'Login codes', line: 'By text or email: how long each takes to arrive, and whether it works.' },
        { title: 'Password reset', line: 'The email arrives and its link opens.' },
        { title: 'Onboarding', line: 'Every screen a new user meets after sign up, and the one where it stalls.' },
      ],
    },
    {
      group: 'Emails, links and forms',
      items: [
        { title: 'Welcome email', line: 'It arrives, how fast, and every link opens the right page.' },
        { title: 'Every link', line: 'In your pages and emails, on phone and desktop.' },
        { title: 'Forms', line: 'A test enquiry through each form, and whether it reaches your inbox or CRM.' },
        { title: 'Booking links', line: 'Each one opens to a live calendar, stopping before a slot is taken.' },
      ],
    },
    {
      group: 'Basket and checkout',
      items: [
        { title: 'Codes', line: 'Every welcome and launch code, tried at checkout.' },
        { title: 'Checkout', line: 'Delivery, totals and every step to payment. It stops there unless you give it your payment card.' },
      ],
    },
  ],

  outputs: {
    heading: 'Each release ends in your event log, dated step by step.',
    items: [
      { format: 'Slack alert', line: 'Minutes after a release, with the step, the screenshot and the time.' },
      { format: 'Ticket', line: 'Drafted for your tracker, with the steps to repeat the break.' },
      { format: 'Release history', line: 'Every release, step by step, so you see what changed.' },
      { format: 'Webhook', line: 'A pass or a fail your pipeline reads, so it can hold the release.' },
    ],
  },

  settings: [
    { k: 'Flows', v: 'Your own, or a client’s with their OK' },
    { k: 'Runs', v: 'After every deploy, on a schedule, or when you press run' },
    { k: 'Steps', v: 'Sign up, login, onboarding, forms, basket and checkout' },
    { k: 'Persona', v: 'Who signs up, and the country it connects from' },
    { k: 'Devices', v: 'Phone, desktop or both' },
    { k: 'Where it lands', v: 'Slack, a ticket, a webhook or the API' },
  ],

  faq: {
    heading: 'A new user after every release, every step dated.',
    items: [
      {
        q: 'How do I catch a broken sign up or checkout before users report it?',
        a: 'Send a new persona through it after every release. It signs up, enters each login code, opens every email and link and goes to checkout. Each step is dated with its screenshot, and a break reaches Slack in minutes.',
        link: { label: 'See how a persona works', to: '/personas' },
      },
      {
        q: 'How is this different from our tests?',
        a: 'Your tests check the code. A persona meets the flow as a new user does: the text on its own number, the email in its own inbox, the link and the code, from the country you choose.',
        link: { label: 'See inboxes for AI agents', to: '/email' },
      },
      {
        q: 'Does it need access to our code?',
        a: 'No. The persona uses your product like any new user. A deploy hook starts each run, or it runs on a schedule.',
        link: { label: 'See the API and MCP', to: '/developers' },
      },
      {
        q: 'Does it place real orders?',
        a: 'No. It goes every step to payment and stops there, unless you give it your own payment card.',
      },
      {
        q: 'Will test sign ups clutter our lists?',
        a: 'No. Every persona is labelled as a test, so you can filter it out of your lists and reports.',
      },
      {
        q: 'How far does a run go?',
        a: 'Through your sign-up, trial and checkout, up to payment. Your event log keeps each page and what it asked a new user for, with a screenshot.',
      },
      {
        q: 'Can an agency run it on client sites?',
        a: 'Yes, with each client’s OK. Every client gets its own run, every morning or after each release.',
      },
      {
        q: 'What does QA on your own flows cost?',
        a: 'It’s billed on the pieces it uses, at list rates: browser hours on phone and desktop, an inbox, and a number for each login code. Each release starts a run, so the month grows with how often you ship.',
        link: { label: 'See the cloud browser', to: '/browser' },
      },
    ],
  },

  final: {
    heading: 'Catch the break before your 08:00 email goes.',
    sub: 'Try it on the Free plan on your next release.',
    capture: {
      kind: 'waitlist',
      source: 'recipe-website-audit-final',
      button: 'Start free',
      interest: 'audit',
    },
    link: { label: 'More blueprints to test sign-up and agents', to: '/blueprints/test-sign-up-and-agents' },
  },
}
