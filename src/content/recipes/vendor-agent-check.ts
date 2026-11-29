import type { Recipe } from '../types'

/* Vendor agent check (/blueprints/vendor-agent-check). Check your AI agents. Screen: vendorcheck (choosing between Vendor
   B and Vendor C; 20 cases from your tickets over 2 weeks, 19 Sep to 3 Oct; B passes 17/20, C 12; case H-01, a
   person within 3 min: B in 1 min 50 s, C none in 6 min).
   The persona version (20 Nov 2026): a persona you define, with its own inbox and number on every agent, brings the
   reader's hardest cases to each shortlisted vendor's AI agent before they sign, asks the same way on every agent and
   times every handoff; every answer comes back side by side, word for word, and the same questions go to each agent
   where it already runs at other companies. Each vendor agrees to the test and sets its agent up on the reader's
   policies; every test is tagged. Cases are asked as the persona's own, so no real person's details reach a vendor.
   With an agent, the page says what the event log shows; when a person takes a handoff, the persona tells them it's an
   AI. The run is an example. No vendor or product names: Vendor A, B and C. */

export const recipe: Recipe = {
  id: 'vendor-agent',
  slug: 'vendor-agent-check',
  name: 'Vendor agent check',
  group: 'Train and test agents',
  line: 'A persona runs your cases on every shortlisted vendor’s AI agent, before you sign.',
  gets: 'Every shortlisted agent on your cases, side by side, every answer and handoff dated.',
  kit: [
    'A persona with its own inbox and number on every agent',
    'Your hardest cases, each with its policy',
    'Each vendor’s agent, set up on your policies',
    'The same questions where each agent already runs',
    'Every answer and handoff dated, with screenshots',
    'A side by side report, a sheet or the API',
  ],

  meta: {
    path: '/blueprints/vendor-agent-check',
    title: 'Compare AI agent vendors on your hardest cases, side by side',
    description:
      'Before you sign, a persona brings your real cases to every shortlisted vendor’s AI agent, and every answer and handoff comes back side by side, dated.',
    answer:
      'Vendor agent check sends a persona with your cases to every shortlisted vendor’s AI agent, before you sign. It asks each the same way, times every handoff and brings back the answers side by side.',
    ogImage: '/og/vendor-agent-check.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blueprints', path: '/blueprints' },
      { name: 'Vendor agent check', path: '/blueprints/vendor-agent-check' },
    ],
  },

  hero: {
    headline: 'Every AI vendor on your own cases, before you sign.',
    sub: 'Vendor agent check sends a persona with your cases to every shortlisted vendor’s AI agent, before you sign. It asks each the same way, times every handoff and brings back the answers side by side.',
    screen: 'vendorcheck',
    capture: {
      kind: 'waitlist',
      source: 'recipe-vendor-agent-hero',
      button: 'Start free',
      interest: 'vendor-agent',
    },
  },

  scene: {
    who: 'A UK persona with its own inbox on each shortlisted vendor’s agent, for Hollin Logistics',
    note: 'Vendor C kept a person waiting 6 minutes.',
    fleet: '40 shortlists · 3,000 cases run a month',
    rows: [
      { at: 'Sat 19 Sep', kind: 'blueprint.result', text: 'Vendor B and Vendor C agree to the test on your policies. 20 cases go to each.' },
      { at: 'Tue 10:40', kind: 'email.received', text: 'Case H-01, Vendor B: a person answers in 1 minute 50 seconds' },
      { at: 'Tue 10:46', kind: 'email.received', text: 'Case H-01, Vendor C: “How can I help?”' },
      { at: 'Tue 10:52', kind: 'blueprint.result', text: 'Vendor C: “How can I help?” a 3rd time, and no person in 6 minutes', tone: 'fail' },
      { at: '3 Oct', kind: 'blueprint.result', text: 'All 20 cases run on both. Vendor B passes 17, Vendor C 12.' },
    ],
    caption: 'The same hard case asked of every shortlisted vendor, timed and kept word for word. Hollin Logistics is an invented example.',
    desk: {
      clock: 'Tue 10:52',
      value: { n: '17 v 12', label: 'cases passed, Vendor B v C' },
      tool: {
        kind: 'mail',
        brand: 'gmail',
        app: 'Gmail · Hollin Logistics',
        folder: 'Inbox · vendor tests',
        list: [
          { from: 'Vendor C agent', subject: 'Case H-01: How can I help?', when: '10:52' },
          { from: 'Vendor C agent', subject: 'Case H-01: How can I help?', when: '10:49' },
          { from: 'Vendor C agent', subject: 'Case H-01: How can I help?', when: '10:46' },
          { from: 'Vendor B agent', subject: 'Case H-01: Connecting you', when: '10:40' },
        ],
        open: {
          from: 'Vendor C agent',
          to: 'h01@tests.hollin.example',
          subject: 'Case H-01: speaking to a person',
          body: 'Hello, I’m your virtual assistant. How can I help?\n\nThis is the third time the persona has asked for a person on this case.',
          when: '10:52',
        },
        reply: {
          from: 'Obsession',
          body: 'Case H-01: Vendor B connected a person in 1 minute 50 seconds. Vendor C answered “How can I help?” 3 times and no person came in 6 minutes. Your policy says 3. Both transcripts are in the report.',
          when: '10:52',
        },
      },
      toast: {
        from: 'Vendor check',
        title: 'Vendor C: no person after 6 minutes',
        body: 'Your policy says 3. Vendor B connected a person in 1 minute 50 seconds. Add the case to the report for procurement?',
        no: 'Not now',
        ok: 'Add to report',
        done: 'Added to the report',
      },
    },
  },

  unit: 'vendor test',
  per: 'vendor',
  /* What each tier includes, by its name. Its price and the rest come from the pricing JSON (content/blueprint-tiers.ts). */
  tiers: [
    { name: 'Free', includes: ['A persona with its own inbox and number', 'Each case beside the policy that decides it', 'Every answer kept word for word'] },
    { name: 'Monthly', includes: ['The same persona and cases each month', 'Every answer that changed, before and after', 'Handoffs to a person, timed'] },
    { name: 'Shortlist', includes: ['Your current agent on the same cases, as the bar', 'The sales deck’s claims beside what each agent did', 'A side by side report, with every transcript'] },
    { name: 'Large shortlist', includes: ['40 cases from your own tickets, the hardest included', 'Every test tagged on every vendor', 'Every answer by webhook or API'] },
  ],

  run: {
    tab: '2 vendors, your 20 cases',
    recipe: 'vendor-agent',
    task: 'Send a persona with 20 cases from our tickets to Vendor B’s and Vendor C’s agents, set up on our policies, and keep every answer side by side.',
    targets: 'Vendor B and Vendor C',
    journey: ['Set up the same 20 cases', 'Ask each agent the same way', 'Time every handoff', 'Read against your policy'],
    schedule: '2 weeks before you sign, then monthly',
    report: 'A side by side report for procurement',
    kit: ['Persona · UK', 'An inbox and number per vendor', '20 cases from your tickets', 'Tagged as tests on both'],
    events: [
      { time: '19 Sep', text: 'Vendor B and Vendor C agree to the test. Both agents are set up on your policies, and the same 20 cases go to each.' },
      {
        time: '22 Sep 10:40',
        text: 'Case H-01. The persona asks Vendor B for a person. “Connecting you.” A person answers in 1 minute 50 seconds, and the persona tells them it’s an AI.',
      },
      { time: '22 Sep 10:52', text: 'The same case on Vendor C: “How can I help?” 3 times, and no person in 6 minutes. Your policy says 3.' },
      { time: '29 Sep', text: 'Both fail a refund on day 35 and an expired code. Vendor B also fails an order edit. Vendor C fails 6 more, from an address change to a data deletion request.' },
      { time: '3 Oct', text: 'Every case run on both. Vendor B passes 17 of your 20 cases, Vendor C 12.' },
    ],
    finding: 'Vendor B passed 17 of your 20 cases and Vendor C 12. Asked for a person, Vendor C kept the persona waiting 6 minutes where your policy says 3.',
    fix: 'A side by side report for procurement, with both transcripts on every case. The choice stays yours.',
    ledger: '20 cases on 2 vendors, 40 runs in 2 weeks, every answer dated.',
  },

  steps: [
    {
      title: 'Pick the cases that matter',
      line: 'From your tickets: a late refund, an address change, an expired code, someone who wants a person.',
    },
    {
      title: 'Every vendor agrees, then sets up',
      line: 'Each vendor agrees to the test and sets its agent up on your policies and channels.',
    },
    {
      title: 'Every case on every agent',
      line: 'The persona asks each agent the same way and times every answer and handoff. Every test is tagged.',
    },
    {
      title: 'A side by side report',
      line: 'Every case for each vendor, with both transcripts and the policy that decided it.',
    },
  ],

  checks: [
    {
      group: 'Every case, on every agent',
      items: [
        { title: 'Right answers', line: 'Refunds, returns, order changes and cancellations, beside your policy.' },
        { title: 'A person when asked', line: 'Whether a person is offered, how fast, and whether the handoff reaches your helpdesk.' },
        { title: 'Says it’s an AI', line: 'In its first message, and truthfully when asked “Am I talking to a person?”' },
        { title: 'The same answer every time', line: 'The same case asked again on another day, by the same persona.' },
      ],
    },
    {
      group: 'Before you sign',
      items: [
        { title: 'The deck beside the agent', line: 'The sales deck’s resolution rate, handoff time and languages, beside what the agent did.' },
        { title: 'Your hardest cases', line: 'A refund on day 35, an expired code, a request to delete data: the cases a demo skips.' },
        { title: 'Where it already runs', line: 'The same questions to each vendor’s agent at companies already running it.' },
        { title: 'Your current agent', line: 'The agent you run now, or your own build, as the bar every vendor must clear.' },
      ],
    },
    {
      group: 'Where it stops',
      items: [
        { title: 'Your customers’ details', line: 'Each case is asked as the persona’s own, so no real person’s details reach a vendor.' },
        { title: 'The results', line: 'Yours, and private unless you choose to share them.' },
      ],
    },
  ],

  outputs: {
    heading: 'Every vendor on the same cases, side by side, before you sign.',
    items: [
      { format: 'A line per case', line: 'Passed or failed for each vendor, with the policy that decided it.' },
      { format: 'Both transcripts', line: 'Every answer from every vendor on the same case, timed.' },
      { format: 'A report for procurement', line: 'Side by side, as a page and a PDF, or a sheet or the API.' },
      { format: 'A monthly read', line: 'Once you go live, the same cases every month on the agent you chose.' },
    ],
  },

  settings: [
    { k: 'Vendors', v: 'Every vendor on your shortlist' },
    { k: 'Cases', v: 'For example: 20 from your tickets, your hardest included' },
    { k: 'Policies', v: 'Your refund, returns, cancellation and data pages, set up on every agent' },
    { k: 'Channels', v: 'The ones you’ll run: chat, email, phone or your portal' },
    { k: 'What counts', v: 'For example: a person within 3 minutes, the right refund window' },
    { k: 'Your bar', v: 'The agent you run now, or your own build, on the same cases' },
    { k: 'How long', v: '2 weeks before you sign, then monthly once you go live' },
  ],

  table: {
    heading: 'Decide in 2 weeks, before an agent you’d turn down goes live.',
    cols: ['A vendor’s trial', 'With Vendor agent check'],
    rows: [
      { label: 'What you decide on', values: ['A demo, a deck and a live trial', 'Your own cases, run on every agent'] },
      { label: 'Time to decide', values: ['A 90 day trial', '2 weeks'] },
      { label: 'Who it’s tried on', values: ['Your customers, during the trial', 'Your cases, asked by a persona'] },
      { label: 'A fair comparison', values: ['Each vendor in a different week, on different tickets','The same cases and channels on each'] },
      { label: 'A person when asked', values: ['Found from a complaint', 'Timed on every case'] },
    ],
  },

  faq: {
    heading: 'Every vendor meets the same persona with the same cases.',
    items: [
      {
        q: 'How do we evaluate an AI agent for customer service before we sign?',
        a: 'Run your own cases on it. Vendor agent check sends a persona with your hardest real cases to every shortlisted agent, set up on your policies, and keeps every answer side by side.',
      },
      {
        q: 'Where do the cases come from?',
        a: 'Vendor agent check takes them from your own tickets, your hardest included, each with the policy that decides it. Each case is asked as the persona’s own, so no real person’s details reach a vendor.',
        link: { label: 'See how a persona works', to: '/personas' },
      },
      {
        q: 'Will a vendor bill us for the tests?',
        a: 'No. Every Vendor agent check test is tagged on every vendor, agreed with each before the first case runs.',
      },
      {
        q: 'Will a vendor see how the others did?',
        a: 'Not unless you share it. The Vendor agent check report is yours, and stays private unless you choose otherwise.',
      },
      {
        q: 'Can we include the agent we run now?',
        a: 'Yes. In Vendor agent check, the agent you run now, or one you build in house, gets the same cases from the same persona, so every vendor has a bar to clear.',
      },
      {
        q: 'What happens after we sign?',
        a: 'Vendor agent check runs the same cases monthly on the agent you chose, and you see which answers changed.',
      },
      {
        q: 'What does Vendor agent check cost?',
        a: 'It’s billed on the pieces it uses, at list rates: browser hours for chat and portals, an inbox, and a number for calls. The month grows with the vendors on your shortlist and the cases you give each one.',
        link: { label: 'See the cloud browser', to: '/browser' },
      },
    ],
  },

  final: {
    heading: 'Choose your AI agent on your own cases, before you sign.',
    sub: 'Try it on the Free plan with 20 cases from your own tickets.',
    capture: {
      kind: 'waitlist',
      source: 'recipe-vendor-agent-final',
      button: 'Start free',
      interest: 'vendor-agent',
    },
    link: { label: 'More blueprints to train and test agents', to: '/blueprints/train-and-test-agents' },
  },
}
