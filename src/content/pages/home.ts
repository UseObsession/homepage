import { pieceOrder, piecePaths } from '../piecePaths'
import type { PieceId } from '../prices'
import type { HomePieces, Page, PersonaIcon } from '../types'

/* Home (/), the pieces rewrite (21 Nov 2026, James): Obsession sells the pieces an AI agent needs (email, phone,
   messaging, browser, sandbox) through one API and one bill, and the persona that puts them under one identity. Two
   readers: developers who take one piece or many (nothing stops a company using only the email), and teams who pick a
   recipe and we run it. A recipe is a job that runs on Obsession beside the pieces, one of ours or a developer's own,
   and writes its results to the event log: 1 per account, where every event from every piece, persona and recipe lands
   (James, 21 Nov). The persona is the bundle, not the headline. The page reads, in order
   (pages/Home.tsx): 1 the hero: what we sell, "One API, one bill.", the 2 buttons, the copyable call and 3 facts >
   2 #pieces: "One API, not five vendors.", the 6 pieces as 1 sheet, each linking to its page (content/piecePaths.ts)
   with the call that starts it (James, 22 Nov: the claim moved here and its own section went) >
   3 #personas: the pieces under one identity, as a stacked slab diagram of 5 parts (James, 22 Nov: inbox and number,
   browser and sandbox, each 1 slab) >
   4 #how: how it works, 1 section in place of the fleet timeline and the delivery plates (James, 21 Nov): set up
   once, then the loop through your event log as 1 picture, then the link to every channel's code on /developers
   (components/persona/HomeHowItWorks) > 5 #recipes: blueprints beside the pieces, 5 tiles, the web behind the login
   as 1 of them, to its use case page >
   6 #build: the code > 7 #questions: 5 for a first-time reader (the developer ones live on /developers) >
   8 #join: the early access form. James, 22 Nov: the shorter Home; "Wakes in milliseconds, not minutes" (its 50 ms is
   in the loop picture), the channel cards (the questions and /developers list them), 3 tiles and 2 questions left.
   Home shows no prices and no pricing link (James, 20 Nov): prices live in content/prices.ts, on /pricing and the piece
   pages. Nothing here bills by the minute. The product is described as designed (50 ms, free while a persona waits),
   never with build-state caveats; country is a feature, never the pitch. People and companies are invented, at .example
   addresses, with US numbers in the 555-01XX range kept for fiction, and carry no "Example" tag. Never name a
   competitor, never "AI customers"; a persona is never defined as a customer. */

/* The 6 pieces, in the nav's order (pieceOrder); each cell links to its page (piecePaths). */
const PIECES: Record<PieceId, { icon: PersonaIcon; name: string; line: string; call: string }> = {
  email: {
    icon: 'mail',
    name: 'Email',
    line: 'Inboxes your agents send and receive from, with threads and attachments.',
    call: 'obsession.inboxes.create()',
  },
  phone: {
    icon: 'phone',
    name: 'Phone',
    line: 'Numbers that send and receive texts and calls, with your own voice agent or ours.',
    call: 'obsession.numbers.create({ country: "US" })',
  },
  messaging: {
    icon: 'chat',
    name: 'Messaging',
    line: 'iMessage lines, Slack and Telegram, and WhatsApp for support, sales, bookings and notifications.',
    call: 'obsession.messaging.connect({ channel: "imessage" })',
  },
  browser: {
    icon: 'browser',
    name: 'Browser',
    line: 'A cloud browser on a home connection that stays signed in.',
    call: 'obsession.browsers.create({ home: "US" })',
  },
  sandbox: {
    icon: 'sandbox',
    name: 'Sandbox',
    line: 'A computer to run code in, started only when a task needs it.',
    call: 'obsession.sandboxes.create()',
  },
  personas: {
    icon: 'persona',
    name: 'Personas',
    line: 'Every piece under one identity, free while it waits.',
    call: 'obsession.personas.create({ inbox: true, phone: "US" })',
  },
}

const pieces: HomePieces = {
  heading: 'One API, not five vendors.',
  line: 'An inbox, a number, messaging, a browser and a sandbox, on one key and one bill.',
  items: pieceOrder.map((id) => ({ ...PIECES[id], to: piecePaths[id], whole: id === 'personas' })),
}

/* Every form on Home is the early access form. Its line ("Free plan, no credit card.") is content/join.ts. */
const access = {
  kind: 'waitlist',
  button: 'Start free',
  interest: 'any',
} as const

export const page: Page = {
  meta: {
    path: '/',
    /* 10 Dec 2026 (Seun, after the trust hero shipped in #127): the title carries "ai agents for business" (about 3,600 US
       searches a month, no owner on the site) with the pieces people type; "ai super agent(s)" moves to /super-agents, whose
       title already carries it. The H1 is the brand line. */
    title: 'AI agents for business: own inbox, phone and browser · Obsession',
    description:
      'AI agents you can trust on real business jobs: each gets its own inbox, phone number and browser on one API and one bill. Build in code or pick a blueprint.',
    /* The sentence AI assistants quote. Its first sentence opens the first answer below (scripts/prerender.mjs). */
    /* Its first sentence must be on the page (scripts/prerender.mjs): since Home's questions went (23 Nov 2026), it opens
       with the headline's first line. */
    answer:
      'Run AI agents you can trust on real business jobs. Obsession is the toolkit for AI agents: every agent gets its own inbox, phone number and browser, plus messaging and a sandbox, through one API and one bill. Developers build on the pieces; every other team picks a blueprint, and Obsession runs the job. Every email, text, call and page lands in your event log.',
    /* The share card's second line, under the headline, so the two never repeat. */
    ogLine: 'An inbox, a phone number and a browser for every agent.',
    ogImage: '/og/home.png',
  },

  hero: {
    /* No pill: the form's own line under the box says "Free plan, no credit card", so the hero says it once. */
    /* 29 Nov 2026 (Seun: "we are going with We turn AI agents into super agents, equipped for any job" for the hero). James's
       21 Nov line, "The toolkit for AI agents. One API, one bill.", moved to the /developers hero the same day, at Seun's word. */
    /* 9 Dec 2026 (James): trust and real business jobs lead; Seun's 29 Nov line stays in the description and on /super-agent. */
    headline: 'Run AI agents you can trust\non real business jobs.',
    /* 23 Nov 2026 (Seun, version 1 of the hero copy): the whole toolkit in one sentence (every piece, under one identity),
       then both ways in, so a developer and a team that doesn't code each see their door on the first screen. */
    /* 9 Dec 2026 (James): what each agent gets and what it runs on, then why it can be trusted. */
    sub: 'Each agent gets its own email inbox, phone number and browser, on a runtime built for business work that takes days. Your rules and approvals sit outside the prompt, a crash never sends an action twice, and every step is logged with its email or screenshot.',
    /* The hero's main action (23 Nov 2026): the email form, then the sign-up card asks which way in. */
    capture: { ...access, source: 'home-hero' },
    /* The scale and the proof, under the form. */
    /* 26 Nov 2026 (Seun): scale is shown to 100 million, never a lower top; the hero itself stays as James set it. */
    note: 'One agent or 100 million. Every email, text, call and page lands in your event log.',
    secondary: { label: 'Browse blueprints', to: '/blueprints' },
    /* 3 facts, true by design: no prices, no country. 50 ms is James's figure (20 Nov). */
    proof: [
      { value: '1 API', label: 'for every piece, on one bill' },
      { value: '50 ms', label: 'to act on a new message' },
      { value: 'Free', label: 'while a persona waits' },
    ],
    consoleHeading: [],
  },

  personaStart: {
    primary: { label: 'Start free', to: '#join' },
    chip: { code: 'obsession.personas.create({ inbox: true, phone: "US", browser: true })', copy: 'Copy the code', copied: 'Copied' },
    doors: {
      dev: { label: 'For developers', cta: { label: 'See the API and MCP', to: '/developers' } },
      noCode: {
        label: 'For anyone who doesn’t code',
        line: 'Choose a ready-made job, set it up in plain language, and get results in the tools you already use.',
        cta: { label: 'Browse blueprints', to: '/blueprints' },
      },
    },
    form: true,
  },

  /* The share image's card (scripts/og.mjs): 1 persona's events in the event log, Juno of the slab diagram, through 3 pieces. */
  shareFindings: {
    title: 'Juno, Larkfield bookings',
    aside: 'Event log',
    rows: [
      { company: 'Email', finding: '“Can we move to Friday?”', when: '09:04' },
      { company: 'WhatsApp', finding: 'A table for 4 at 7', when: '12:30' },
      { company: 'Call', finding: 'A booking question, 2 min', when: '18:40' },
    ],
    foot: 'Every email, text and call, dated',
  },

  homePieces: pieces,

  /* The blueprints (#blueprints, 22 Nov 2026): one section, after the persona. On the 22 Nov call the kits became six
     types of blueprints and the two Home sections became this one (components/persona/HomeBlueprints). The heading keeps
     James's words from 22 Nov; blueprints serve developers too, so it no longer opens "For teams without engineers". */
  homeBlueprints: {
    /* 26 Nov 2026: the problem section already says "Not building agents? Pick a blueprint.", so this one names the types
       (nine since 29 Nov: Talk to customers split into Win, Chase and Answer). */
    /* 30 Nov 2026 (Seun: "simplify the blueprint section, the title is abstract and why it's there"): what the section
       holds, said plainly, and why the reader cares. */
    heading: 'Multi-day business jobs on a durable engine.',
    line: 'Pick a job and Obsession runs it every day, or describe your own. Results land in the tools you already use.',
    unit: { one: 'blueprint', many: 'blueprints' },
    more: 'more',
    all: { label: 'Browse blueprints', to: '/blueprints' },
    /* 30 Nov 2026 (Seun: "interactive but smaller ... progressive disclosure"): one picker; each job in plain words, its
       sentence and how far it scales open in its panel. */
    allOf: 'All {n} blueprints for this job',
    jobs: {
      win: { label: 'Follow up every lead', title: 'Every lead answered in a minute, then followed up until they book.', scale: '1 lead or 100,000 a month' },
      chase: { label: 'Chase invoices and documents', title: 'Invoices, quotes and documents chased until they’re paid, answered or in.', scale: '10 a week or 10,000' },
      answer: { label: 'Answer every customer', title: 'Every customer email and message answered, with anything unsure sent to a person.', scale: '1 inbox or 1,000' },
      portals: { label: 'Check every portal', title: 'Every portal you log into, checked before 9am.', scale: '1 portal or 1,000' },
      watch: { label: 'Watch your competitors', title: 'Competitors’ prices, offers and emails, watched every morning.', scale: '5 competitors or 5,000' },
      buy: { label: 'Order, book and match receipts', title: 'Supplies reordered, trips booked and every receipt matched.', scale: '10 orders a month or 10,000' },
      build: { label: 'Give each user an agent', title: 'An inbox, a number and a browser for every user of your app.', scale: '1 user or 100 million' },
      test: { label: 'Test your sign-up and agent', title: 'Your sign-up and AI agent tested as a new customer, after every release.', scale: '1 site or 10,000' },
      train: { label: 'Score your AI agents', title: 'Your AI agents scored on real tasks, every night.', scale: '1 agent or 100,000' },
    },
    own: { label: 'Describe your own job', title: 'Describe the job in your own words.', line: 'We set it up as a blueprint that runs for you, every day, and results land where you work.', cta: { label: 'Describe your job', to: '/blueprints#your-own' } },
    order: ['win', 'chase', 'answer', 'portals', 'watch', 'buy', 'build', 'test', 'train'],
    lead: {
      win: ['lead-follow-up', 'speed-to-lead-callback', 'missed-call-text-back'],
      chase: ['payment-chaser', 'quote-follow-up', 'document-chaser'],
      answer: ['inbox-agent', 'appointment-reminders'],
      portals: ['prior-authorization-status', 'load-tracking', 'invoice-collector'],
      watch: ['prospect-intelligence', 'competitor-tracking', 'price-watch'],
      buy: ['supplier-reorder-agent', 'order-receipt-ledger', 'travel-booking-agent'],
      build: ['imessage-assistant', 'outbound-agent-check', 'sales-agent-check'],
      test: ['mystery-shopper', 'lead-leaks', 'support-bot-check'],
      train: ['nightly-agent-evaluation', 'drift-watch', 'vendor-agent-check'],
    },
    lines: {
      win: 'Every lead and reply answered in a minute, then followed up until they book',
      chase: 'Invoices, quotes and documents chased until they’re paid, answered or in',
      answer: 'Every customer email and message answered, with anything unsure sent to a person',
      portals: 'Every portal you log into, read each morning: approvals, loads and invoices sent where you work',
      watch: 'Competitors, prospects and accounts watched as a customer, and what changed each morning',
      buy: 'Supplies reordered, trips booked, every receipt matched',
      build: 'An inbox, a number and an assistant for every user of your product',
      test: 'Your own sign-up, emails and AI agent’s answers, tested the way a customer meets them',
      train: 'Your AI agents scored on real tasks, every night and after every change',
    },
  },

  /* The hero film's section (#teams), 30 Nov 2026 (James: "move this to the bottom to the 'Your team ...'"): six example
     teams, each an agent before Obsession, equipped, on a real job, then at scale (components/herofilm). */
  homeFilm: {
    heading: 'Your team defines the job. Obsession runs it, every day.',
    line: 'Set up a job once as a blueprint and spin up as many agents as it takes, from one to millions. Or build your own agents from the pieces.',
    caption: 'Six example AI agents: each on its own, then equipped by Obsession, given blueprints for a real job, and run at scale. Every company and person is invented; real tools keep their logos.',
  },

  /* For teams that don't write code (#teams, 23 Nov 2026, components/persona/HomeTeams). Seun: will non-technical teams
     understand they can use blueprints to achieve amazing things; a clear-to-anyone section that gives them the full
     view. Five teams, each one blueprint that lives on the site today, its job as a sentence with blanks, what lands
     and the KPIs it moves. Every company, number and message is an example. */
  homeTeams: {
    heading: 'Your team defines the job. Obsession runs it, every day.',
    /* 26 Nov 2026: the blueprints section above defines a blueprint, so this line shows the team using one. */
    line: 'Pick a blueprint or describe your own job, and results land where you already work.',
    /* The last tab: a B2B job only Obsession can do, typed in the reader's words (29 Nov 2026, Seun: "type your own but
       b2b"). Prospecting with proof (_research/prospecting-proof-25nov): a persona signs up to each target account as a
       new customer, through self-serve sign-ups only, never a demo or contact-sales form, stays for 30 days, and puts what
       broke, with the proof, on the account's record for its AE. */
    own: {
      id: 'own',
      name: 'Your own job',
      sub: 'Described in your words',
      crumb: 'New blueprint',
      reader: 'sales',
      slug: '',
      describe: 'Describe the job in your words',
      typed: 'Sign up to each of our 5,000 target accounts as a new customer, stay in their product for 30 days, keep every email, text and onboarding step, and put the first thing that breaks on each account in Salesforce with the proof, for its account executive.',
      make: 'Make it a blueprint',
      made: 'We set it up as a blueprint',
      fields: [
        { label: 'Where', value: 'Each of 5,000 target accounts, as a new customer' },
        { label: 'When', value: 'Every day for 30 days after sign-up' },
        { label: 'Do', value: 'Keep every email, text and step, and find what breaks' },
        { label: 'Results to', value: 'Each account’s record in Salesforce, with the proof' },
      ],
      sentence: [],
      agent: { name: 'The prospect personas', ids: '5,000 inboxes and numbers · one for each account' },
      thread: {
        app: 'Gmail',
        with: 'Orbitly · a new customer’s inbox',
        items: [
          { at: 'Day 0', who: 'note', text: 'Signed up at orbitly.example as a new customer' },
          { at: 'Day 0', who: 'them', text: 'Welcome to Orbitly. Confirm your email to start your 14-day trial.' },
          { at: 'Day 3', who: 'them', text: 'Get started: connect your inbox in 3 steps' },
          { at: 'Day 14', who: 'note', text: 'Trial ended · no reminder came · the upgrade page shows an error' },
          { at: 'Day 14', who: 'agent', text: 'Orbitly: no trial-ending email, and the upgrade page fails. Screenshots saved, and a first line written for Jordan, its account executive.' },
        ],
        stop: 'Watched for 14 days · the break and its proof in Salesforce',
      },
      queue: [
          { kind: 'row.added', who: 'Orbitly · target account' },
          { kind: 'email.received', who: 'Orbitly · confirm your email' },
          { kind: 'page.visited', who: 'Kinfold · onboarding step 3' },
          { kind: 'timer.fired', who: 'Orbitly · trial day 14' },
          { kind: 'page.visited', who: 'Orbitly · upgrade page error' },
        ],
      threads: [
          { name: 'Orbitly', state: 'working' },
          { name: 'Kinfold', state: 'asleep' },
          { name: 'Bramwell Labs', state: 'done' },
          { name: 'Tessmore', state: 'asleep' },
          { name: 'Ostrava Cloud', state: 'working' },
          { name: 'Harbourline', state: 'done' },
          { name: 'Cobalt Desk', state: 'asleep' },
          { name: 'Fernway', state: 'asleep' },
          { name: 'Pipewell', state: 'done' },
        ],
      open: '5,000 threads open, one for each account',
      result: {
        app: 'Salesforce',
        where: 'Target accounts',
        at: 'Mon 08:00',
        title: 'This month · 5,000 accounts watched',
        stats: [
          { n: '5,000', label: 'accounts signed up' },
          { n: '1,140', label: 'with a break and its proof' },
          { n: '30 days', label: 'each account watched' },
        ],
        rows: [
          { a: 'Orbitly', b: 'No trial-end email · upgrade page fails', tone: 'fail' },
          { a: 'Kinfold', b: 'Welcome email took 6 hours', tone: 'warn' },
          { a: 'Bramwell Labs', b: 'Every step worked for 30 days', tone: 'ok' },
        ],
      },
      scale: '5,000 personas · 150,000 emails and steps kept a month',
      point: 'Every target account watched, every break proven',
      kpis: ['Reply rate', 'Meetings booked', 'Pipeline'],
    },
    teamsLabel: 'Your team',
    steps: { pick: 'Choose a blueprint', fill: 'Set it up in plain language', run: 'One queue, a thread for each person', close: 'One thread, over days', get: 'The week, where you work' },
    wizard: { label: 'How the blueprint runs, step by step', steps: ['Set up the job', 'It runs', 'One thread, over days', 'Your week'], back: 'Back', next: 'Next' },
    open: 'See the blueprint',
    formats: { label: 'Also delivered to', items: ['Gmail', 'HubSpot', 'Salesforce', 'Clay', 'Google Sheets', 'A PDF report', 'Your AI assistant', 'Any tool you use'] },
    kpisLabel: 'Measured in',
    exampleTag: 'Example',
    /* 29 Nov 2026 (Seun: "the best powerful use case ... only us can do this ... the full power of Obsession that shows the
       value", and for the last tab "type your own ... b2b"). Every team runs the job the clean n8n read says pays first
       (Obsession Clean Room, 27 to 28 Nov 2026), from the agent's own number or inbox, holding each person in one thread for
       days until it's done, at the volume a real team runs it. The window shows one person's thread up close and the week
       behind it. Every company, person and figure is an example. */
    run: 'Run it',
    runsFrom: 'Runs from',
    built: 'Built for millions of agents',
    runs: 'Runs',
    sleep: 'A thread sleeps at no cost until a reply or a timer wakes it.',
    wakes: 'Wakes on',
    teams: [
      {
        id: 'sales',
        name: 'Sales and RevOps',
        reader: 'sales',
        slug: 'speed-to-lead-callback',
        sentence: ['Call ', { v: 'every new lead from our 3 forms' }, ' within ', { v: '60 seconds' }, ', text ', { v: 'anyone who misses the call' }, ', follow up for ', { v: '30 days' }, ' until they book, and hand ', { v: 'each booking' }, ' to ', { v: 'their loan officer' }, '.'],
        agent: { name: 'Rowan, the lead agent', ids: '+1 512 555 0142 · rowan@corvid.example' },
        thread: {
          app: 'Messages',
          with: 'Priya Raman · refinance, $420,000',
          items: [
            { at: 'Tue 21:14', who: 'note', text: 'Form lead · called in 41 seconds, no answer' },
            { at: 'Tue 21:15', who: 'agent', text: 'Hi Priya, it’s Rowan, Corvid Home Loans’ AI assistant. I just tried you about your refinance. When suits you for a call?' },
            { at: 'Thu 09:00', who: 'agent', text: 'Your rate options are in your inbox, with the 3 documents we need. Shall I book you a call?' },
            { at: 'Thu 12:41', who: 'them', text: 'Yes please. Friday at 10?' },
            { at: 'Thu 12:41', who: 'agent', text: 'Booked: Friday 10:00 with Sam, your loan officer. I’ll send a reminder.' },
          ],
          stop: 'Replied on day 3 · booked · handed to Sam',
        },
        queue: [
          { kind: 'row.added', who: 'Priya Raman · website form' },
          { kind: 'call.ended', who: 'Priya Raman · no answer' },
          { kind: 'timer.fired', who: 'Elena Soto · day 4 follow-up' },
          { kind: 'sms.received', who: 'Marcus Bell · “Monday works”' },
          { kind: 'email.received', who: 'Dev Patel · documents' },
        ],
        threads: [
          { name: 'Priya Raman', state: 'working' },
          { name: 'Marcus Bell', state: 'done' },
          { name: 'Elena Soto', state: 'asleep' },
          { name: 'Dev Patel', state: 'working' },
          { name: 'Grace Kim', state: 'done' },
          { name: 'Tomás Reyes', state: 'asleep' },
          { name: 'Aisha Bello', state: 'asleep' },
          { name: 'Kenji Aoki', state: 'done' },
          { name: 'Noor Karimi', state: 'asleep' },
        ],
        open: '2,400 threads open, one for each lead',
        result: {
          app: 'HubSpot',
          where: 'New leads',
          at: 'Fri 17:30',
          title: 'This week · 2,400 new leads',
          stats: [
            { n: '44 s', label: 'median first call' },
            { n: '612', label: 'meetings booked' },
            { n: '188', label: 'still in follow-up' },
          ],
          rows: [
            { a: 'Priya Raman', b: 'Booked Fri 10:00 · Sam', tone: 'ok' },
            { a: 'Marcus Bell', b: 'Called in 38 s · booked Mon', tone: 'ok' },
            { a: 'Elena Soto', b: 'Day 4 · texted, no reply yet', tone: 'warn' },
          ],
        },
        scale: '60 agents · 2,400 leads a week',
        point: 'Every lead followed up until it books',
        kpis: ['Speed to lead', 'Meetings booked', 'Pipeline'],
      },
      {
        id: 'desks',
        name: 'Front desks',
        reader: 'founders',
        slug: 'missed-call-text-back',
        sentence: ['Text back ', { v: 'every missed call at our 30 clinics' }, ' within ', { v: '10 seconds' }, ', answer ', { v: 'prices and opening hours' }, ', book ', { v: 'the visit' }, ' in ', { v: 'our calendar' }, ', and send ', { v: 'a reminder the day before' }, '.'],
        agent: { name: 'The front desk agent', ids: '30 numbers · one for each clinic' },
        thread: {
          app: 'Messages',
          with: '+1 512 555 0148 · Larkspur Dental Eastside',
          items: [
            { at: 'Mon 18:52', who: 'note', text: 'Missed call, after hours' },
            { at: 'Mon 18:52', who: 'agent', text: 'Sorry we missed you, this is Larkspur Dental Eastside’s AI assistant. Can I help you book a visit?' },
            { at: 'Mon 18:54', who: 'them', text: 'Anything Saturday morning? A filling came out.' },
            { at: 'Mon 18:54', who: 'agent', text: 'Saturday 9:30 with Dr Lee is free. Shall I book it?' },
            { at: 'Mon 18:55', who: 'them', text: 'Yes please' },
            { at: 'Fri 09:00', who: 'agent', text: 'Reminder: Saturday 9:30 with Dr Lee at Larkspur Eastside. Reply C to change it.' },
          ],
          stop: 'Booked from a missed call · reminder sent',
        },
        queue: [
          { kind: 'call.received', who: '+1 512 555 0148 · missed' },
          { kind: 'sms.sent', who: 'Eastside · in 8 seconds' },
          { kind: 'sms.received', who: '“Anything Saturday?”' },
          { kind: 'timer.fired', who: 'Riverside · reminder for tomorrow' },
          { kind: 'call.received', who: '+1 512 555 0193 · missed' },
        ],
        threads: [
          { name: 'Eastside · 0148', state: 'working' },
          { name: 'Riverside · 0193', state: 'done' },
          { name: 'North Park · 0121', state: 'asleep' },
          { name: 'Eastside · 0177', state: 'done' },
          { name: 'Hill Top · 0160', state: 'asleep' },
          { name: 'Riverside · 0109', state: 'working' },
          { name: 'Quay St · 0134', state: 'done' },
          { name: 'Mill Lane · 0152', state: 'asleep' },
          { name: 'Eastside · 0188', state: 'asleep' },
        ],
        open: '4,800 threads this month, one for each caller',
        result: {
          app: 'Google Sheets',
          where: 'Missed calls',
          at: 'Fri 18:00',
          title: 'This month · 30 clinics',
          stats: [
            { n: '4,800', label: 'missed calls texted back' },
            { n: '1,130', label: 'visits booked' },
            { n: '8 s', label: 'median reply' },
          ],
          rows: [
            { a: 'Eastside', b: '214 texted back · 61 booked', tone: 'ok' },
            { a: 'Riverside', b: '188 texted back · 49 booked', tone: 'ok' },
            { a: 'North Park', b: '3 asked for a person', tone: 'warn' },
          ],
        },
        scale: '30 numbers · 4,800 missed calls a month',
        point: 'Every missed call answered and booked',
        kpis: ['Visits booked', 'Calls answered'],
      },
      {
        id: 'finance',
        name: 'Finance and accounting',
        reader: 'marketing',
        slug: 'document-chaser',
        sentence: ['Ask ', { v: 'each of our 1,460 clients' }, ' for ', { v: 'their year-end records' }, ', chase by ', { v: 'email and text' }, ' until ', { v: 'every file is in' }, ', check ', { v: 'each file as it arrives' }, ', and flag ', { v: 'anything wrong' }, ' in ', { v: '#finance' }, '.'],
        agent: { name: 'The records agent', ids: 'records@hollisco.example · +44 20 7946 0321' },
        thread: {
          app: 'Gmail',
          with: 'Marlow Bakery · year-end records',
          items: [
            { at: '1 Mar', who: 'agent', text: 'Hi Jo, it’s the records assistant at Hollis & Co. For your year end we need your bank statements, payroll and sales invoices.' },
            { at: '8 Mar', who: 'agent', text: 'A reminder: your year-end records are due on 31 March. Upload them here.' },
            { at: '12 Mar', who: 'them', text: 'Bank statements and payroll attached. Invoices to follow.' },
            { at: '12 Mar', who: 'agent', text: 'Thanks, both checked. Still needed: the sales invoices for February and March.' },
            { at: '19 Mar', who: 'them', text: 'Invoices attached.' },
          ],
          stop: 'Chased for 18 days · every file in and checked',
        },
        queue: [
          { kind: 'row.added', who: 'Marlow Bakery · year end' },
          { kind: 'email.sent', who: 'Marlow Bakery · the records we need' },
          { kind: 'timer.fired', who: 'Teague Studio · day 7 reminder' },
          { kind: 'email.received', who: 'Marlow Bakery · 2 files attached' },
          { kind: 'sms.sent', who: 'Fenwick Dental · day 10 nudge' },
        ],
        threads: [
          { name: 'Marlow Bakery', state: 'working' },
          { name: 'Teague Studio', state: 'asleep' },
          { name: 'Fenwick Dental', state: 'working' },
          { name: 'Orchard Way Ltd', state: 'done' },
          { name: 'Pale Ridge Coffee', state: 'done' },
          { name: 'Castle Road Garage', state: 'asleep' },
          { name: 'Alder & Sons', state: 'asleep' },
          { name: 'Brindle Pet Co', state: 'done' },
          { name: 'Quay Street Dental', state: 'asleep' },
        ],
        open: '1,460 threads open, one for each client',
        result: {
          app: 'Slack',
          where: '#finance',
          at: 'Mon 09:00',
          title: 'Year-end records · 1,460 clients',
          stats: [
            { n: '1,212', label: 'sent everything' },
            { n: '248', label: 'still being chased' },
            { n: '5,900', label: 'files checked' },
          ],
          rows: [
            { a: 'Marlow Bakery', b: 'Every file in · checked', tone: 'ok' },
            { a: 'Teague Studio', b: 'Second reminder sent', tone: 'warn' },
            { a: 'Fenwick Dental', b: 'Sent last year’s · asked again', tone: 'fail' },
          ],
        },
        scale: '1,460 clients · 9,000 reminders a month',
        point: 'Every client chased until every file is in',
        kpis: ['Files in on time', 'Hours back'],
      },
      {
        id: 'support',
        name: 'Support and CX',
        reader: 'developers',
        slug: 'inbox-agent',
        sentence: ['Answer ', { v: 'every email to support@' }, ' within ', { v: '2 minutes' }, ' from ', { v: 'our help centre' }, ', keep ', { v: 'each customer in one thread' }, ', and hand ', { v: 'refunds and complaints' }, ' to ', { v: 'the support lead' }, '.'],
        agent: { name: 'Mia, the support agent', ids: 'support@fernhill.example' },
        thread: {
          app: 'Zendesk',
          with: 'Camila Duarte · order 55120',
          items: [
            { at: 'Mon 08:14', who: 'them', text: 'Where is my order 55120? It was due on Friday.' },
            { at: 'Mon 08:15', who: 'agent', text: 'Hi Camila, I’m Mia, Fernhill’s AI support agent. Order 55120 is with the courier and arrives tomorrow by 12:00. Here’s the tracking link.' },
            { at: 'Wed 10:02', who: 'them', text: 'It arrived, but the lamp is cracked.' },
            { at: 'Wed 10:03', who: 'agent', text: 'I’m sorry. I’ve passed this to Nadia, our support lead, with your photos. You’ll hear from her today.' },
            { at: 'Wed 10:03', who: 'note', text: 'Handed to Nadia with a summary and the whole thread' },
          ],
          stop: 'One thread for 3 days · handed to a person',
        },
        queue: [
          { kind: 'email.received', who: 'Camila Duarte · order 55120' },
          { kind: 'email.sent', who: 'Camila Duarte · in 1 min' },
          { kind: 'email.received', who: 'Ewan Gallagher · change address' },
          { kind: 'email.received', who: 'Camila Duarte · “the lamp is cracked”' },
          { kind: 'email.sent', who: 'Nadia · Camila’s thread, with a summary' },
        ],
        threads: [
          { name: 'Camila Duarte', state: 'working' },
          { name: 'Ewan Gallagher', state: 'done' },
          { name: 'Lindiwe Dube', state: 'done' },
          { name: 'Haruto Mori', state: 'asleep' },
          { name: 'Sofia Nunez', state: 'done' },
          { name: 'Luca Ferri', state: 'working' },
          { name: 'Mei Tanaka', state: 'asleep' },
          { name: 'Kofi Mensah', state: 'done' },
          { name: 'Ines Duarte', state: 'asleep' },
        ],
        open: '5,000 threads this week, one for each customer',
        result: {
          app: 'Slack',
          where: '#support',
          at: 'Thu 17:00',
          title: 'This week · 5,000 emails',
          stats: [
            { n: '1:40', label: 'median first reply' },
            { n: '4,688', label: 'answered' },
            { n: '312', label: 'handed to the team' },
          ],
          rows: [
            { a: 'Order 55120', b: 'With Nadia · summary attached', tone: 'warn' },
            { a: 'Order 55133', b: 'Answered in 1 min 12 s', tone: 'ok' },
            { a: 'Order 55141', b: 'Size swap sent in 58 s', tone: 'ok' },
          ],
        },
        scale: '30 agents · 5,000 emails a week',
        point: 'Every customer kept in one thread',
        kpis: ['First reply time', 'Tickets solved', 'Customer satisfaction'],
      },
      {
        id: 'agencies',
        name: 'Agencies',
        reader: 'agencies',
        slug: 'mystery-shopper',
        sentence: ['Shop ', { v: 'all 120 client stores' }, ' as ', { v: 'a first-time shopper' }, ' ', { v: 'every week' }, ', wait ', { v: '48 hours' }, ' for every email, and send ', { v: 'each missing one, with its screenshot' }, ' to ', { v: 'a report per client' }, '.'],
        note: 'With each store owner’s OK.',
        agent: { name: 'The shopper personas', ids: '120 inboxes · one for each client store' },
        thread: {
          app: 'Gmail',
          with: 'Client 12 · new shopper’s inbox',
          items: [
            { at: 'Mon 09:00', who: 'note', text: 'Signed up · left a basket · started checkout' },
            { at: 'Mon 09:01', who: 'them', text: 'Welcome to Brightleaf. Here’s 10% off your first order.' },
            { at: 'Mon 14:00', who: 'them', text: 'New in: the winter skincare edit' },
            { at: 'Wed 09:00', who: 'note', text: '48 hours · no basket reminder, no checkout email' },
            { at: 'Wed 09:00', who: 'agent', text: 'Client 12: no basket or checkout reminder in 48 hours. The screenshots are in the client’s report.' },
          ],
          stop: 'Two missing emails found · in the client’s report',
        },
        queue: [
          { kind: 'page.visited', who: 'Client 12 · signed up, basket left' },
          { kind: 'email.received', who: 'Client 12 · welcome, 10% off' },
          { kind: 'page.visited', who: 'Client 30 · code refused at checkout' },
          { kind: 'timer.fired', who: 'Client 12 · 48 hours up' },
          { kind: 'email.received', who: 'Client 41 · basket reminder' },
        ],
        threads: [
          { name: 'Client 12', state: 'working' },
          { name: 'Client 30', state: 'working' },
          { name: 'Client 41', state: 'done' },
          { name: 'Client 57', state: 'done' },
          { name: 'Client 63', state: 'asleep' },
          { name: 'Client 70', state: 'asleep' },
          { name: 'Client 88', state: 'done' },
          { name: 'Client 94', state: 'asleep' },
          { name: 'Client 102', state: 'asleep' },
        ],
        open: '120 shopper threads, one for each client store',
        result: {
          app: 'Slack',
          where: '#clients',
          at: 'Fri 16:00',
          title: 'Client stores · 120 shopped this week',
          stats: [
            { n: '114', label: 'welcome email in 5 min' },
            { n: '9', label: 'no basket reminder' },
            { n: '120', label: 'client reports sent' },
          ],
          rows: [
            { a: 'Client 12 · skincare', b: 'No basket reminder in 48 h', tone: 'fail' },
            { a: 'Client 30 · coffee', b: 'Welcome code refused', tone: 'warn' },
            { a: 'Client 41 · apparel', b: 'Every journey passed', tone: 'ok' },
          ],
        },
        scale: '120 stores · 1,900 emails kept a week',
        point: 'Every client store shopped, every gap shown',
        kpis: ['Clients kept', 'Revenue per client'],
      },
      {
        id: 'marketing',
        name: 'Marketing and CRM',
        reader: 'marketing',
        slug: 'competitor-tracking',
        sentence: ['Sign up to ', { v: '40 competitors' }, ' as ', { v: 'a new UK subscriber' }, ', stay subscribed ', { v: 'for months' }, ', keep ', { v: 'every email, text and price' }, ', and post ', { v: 'a Monday summary' }, ' in ', { v: '#marketing' }, '.'],
        agent: { name: 'The subscriber personas', ids: '40 inboxes and numbers · one for each competitor' },
        thread: {
          app: 'Gmail',
          with: 'Competitor 12 · subscriber’s inbox',
          items: [
            { at: '3 Nov', who: 'them', text: 'Welcome. Here’s 10% off your first order.' },
            { at: '12 Nov', who: 'them', text: 'Members only: 15% off this weekend' },
            { at: '21 Nov', who: 'them', text: '25% off everything, ends Sunday' },
            { at: '21 Nov', who: 'note', text: 'Starter set price down from £24 to £19' },
            { at: '24 Nov', who: 'agent', text: 'Competitor 12 started 25% off everything, ending Sunday, and the Starter set is now £19. Emails and screenshots attached.' },
          ],
          stop: 'Subscribed for 3 weeks · every email kept',
        },
        queue: [
          { kind: 'email.received', who: 'Competitor 12 · 25% off everything' },
          { kind: 'page.visited', who: 'Competitor 12 · Starter set £19' },
          { kind: 'sms.received', who: 'Competitor 7 · welcome code 15%' },
          { kind: 'email.received', who: 'Competitor 21 · loyalty tier' },
          { kind: 'timer.fired', who: 'Monday summary · 08:00' },
        ],
        threads: [
          { name: 'Competitor 12', state: 'working' },
          { name: 'Competitor 7', state: 'done' },
          { name: 'Competitor 21', state: 'done' },
          { name: 'Competitor 3', state: 'working' },
          { name: 'Competitor 18', state: 'asleep' },
          { name: 'Competitor 26', state: 'asleep' },
          { name: 'Competitor 9', state: 'done' },
          { name: 'Competitor 33', state: 'asleep' },
          { name: 'Competitor 40', state: 'asleep' },
        ],
        open: '40 subscriber threads, open for months',
        result: {
          app: 'Slack',
          where: '#marketing',
          at: 'Mon 08:00',
          title: 'Monday summary · 40 competitors',
          stats: [
            { n: '312', label: 'emails this week' },
            { n: '41', label: 'texts' },
            { n: '18', label: 'price changes' },
          ],
          rows: [
            { a: 'Competitor 12', b: '25% off everything, ends Sunday', tone: 'info' },
            { a: 'Competitor 7', b: 'Welcome code up to 15%', tone: 'info' },
            { a: 'Competitor 3', b: 'Prices up 4% on 18 products', tone: 'warn' },
          ],
        },
        scale: '40 competitors · 1,400 emails and texts a month',
        point: 'Every competitor email kept, for months',
        kpis: ['Offers matched', 'Campaign revenue'],
      },
    ],
    includes: {
      heading: 'Included with every blueprint',
      items: [
        { icon: 'persona', name: 'Its own phone number, inbox and browser', line: 'One identity, so every reply, call and sign-in code comes back to the agent.' },
        { icon: 'record', name: 'The original behind every result', line: 'The original email, screenshot or call recording, timestamped.' },
        { icon: 'webhook', name: 'Delivered in any format', line: 'Slack, email, your CRM, Clay, Google Sheets, a PDF report or your AI assistant. For any other tool, we build the integration.' },
        { icon: 'stop', name: 'Clear operating rules', line: 'It identifies itself as an AI, uses only the logins you provide and works within a monthly spend limit you set on its key.' },
      ],
    },
    primary: { label: 'Browse blueprints', to: '/blueprints' },
    secondary: { label: 'Start free', to: '#join' },
    free: 'Free plan, no credit card.',
  },

  /* The problem and the answer (#act, 22 Nov 2026, components/persona/HomeProblem), right after the hero. Seun: agents can
     think, the problem is equipping them, the new-hire angle, what they're able to do, and blueprints too (never one API
     and one bill as the problem; that is the pieces section's line). Juno at Larkfield is the persona section's example,
     invented. */
  homeProblem: {
    /* 29 Nov 2026 (Seun): the hero says "We turn AI agents into super agents, equipped for any job"; this section shows how,
       in three frames of one example agent (components/persona/SuperAgent): on its own it can think but not act; equipped
       by Obsession it has its own inbox, number and browser; given blueprints it runs whole jobs, a super agent. */
    /* Seun, 29 Nov 2026, on the three-line version: "this too long". Two short sentences, one line each at 1280; the hero
       above already says "equipped for any job", so this one doesn't repeat it. */
    heading: 'AI agents can think. Obsession makes them reliable on every run.',
    /* Seun, 29 Nov 2026: "Its meant to shorting the subheaders": one short line, and the four frames say the rest. */
    /* "a super agent" links to the definition (29 Nov 2026, the super agents plan, PR 1): /super-agents owns "ai super agent(s)" in (Home did until 10 Dec 2026)
       search, /glossary/super-agent owns "what is a super agent in ai". [text](/path) is parsed by HomeProblem. */
    line: 'Its own inbox, number and browser, then blueprints that make it [a super agent](/glossary/super-agent).',
    agent: {
      label: 'Show the agent',
      controls: { pause: 'Pause the picture', play: 'Play the picture' },
      frames: [
        { id: 'alone', tab: 'On its own', note: 'It can think, but it can’t act' },
        { id: 'equipped', tab: 'Equipped by Obsession', note: 'Its own inbox, number and browser' },
        { id: 'super', tab: 'A super agent', note: 'Add blueprints, and it runs whole jobs' },
        { id: 'scale', tab: 'One or 100 million', note: 'Every agent equipped, at any scale' },
      ],
      name: 'Juno',
      role: 'AI agent · Larkfield',
      /* {n} is how many blueprints the reader has added; `one` is the status with one. */
      status: { alone: 'Can’t act on its own', equipped: 'Equipped · ready for work', super: 'Super agent · {n} jobs running', scale: 'Super agent · {n} jobs running', one: 'Super agent · 1 job running' },
      think: { label: 'Thinks', items: ['Plans', 'Writes', 'Decides'] },
      ids: [
        { label: 'Email', none: 'None', value: 'juno@larkfield.example' },
        { label: 'Phone', none: 'None', value: '+1 415 555 0142' },
        { label: 'Browser', none: 'None', value: 'Signed in to 3 portals' },
      ],
      fails: [
        'A sign-in code arrives: no inbox to get it',
        'A customer calls: no number to answer',
        'A portal asks it to sign in: no browser of its own',
      ],
      slots: { label: 'Jobs', empty: 'Add a blueprint' },
      piecesLabel: 'The pieces',
      pieces: [
        { piece: 'email', name: 'Email', what: 'Its own inbox', to: '/email' },
        { piece: 'phone', name: 'Phone', what: 'Its own number, for calls and texts', to: '/phone' },
        { piece: 'messaging', name: 'Messaging', what: 'WhatsApp, iMessage, Slack and Telegram', to: '/messaging' },
        { piece: 'browser', name: 'Browser', what: 'Stays signed in to portals', to: '/browser' },
        { piece: 'sandbox', name: 'Sandbox', what: 'Runs the code it writes', to: '/sandbox' },
        { piece: 'personas', name: 'Event log', what: 'Every action, with the original', to: '/personas' },
        { icon: 'retry', name: 'Experience', what: 'Learns from every job and improves itself', to: '/blog/long-running-ai-agents' },
      ],
      blueprintsLabel: 'Blueprints',
      add: 'Add all to Juno',
      added: 'All added to Juno',
      /* Each card is a switch: the reader picks one, two or all three. */
      toggle: 'Add to Juno',
      open: 'See the blueprint',
      /* Three types of blueprint, each in its type's colour (Talk, Watch, Test), so one agent visibly takes any job. */
      blueprints: [
        { slug: 'speed-to-lead-callback', result: 'Every new lead called within a minute', event: { at: '18:53:41', name: 'call.ended', text: 'New lead called in 41 seconds, meeting booked' } },
        { slug: 'competitor-tracking', result: '40 competitors’ emails and prices, read every morning', event: { at: '06:00:12', name: 'email.received', text: 'Kestrel Home: members-only 20% off, saved' } },
        { slug: 'mystery-shopper', result: 'Your store shopped as a new customer, every week', event: { at: '09:12:30', name: 'blueprint.result', text: 'Store check: no basket reminder after 48 hours' } },
      ],
      /* The ladder the doors section uses (1 to 100 million, Seun 26 Nov: never a lower top), shown as capacity, never as
         customers. */
      scale: {
        label: 'Super agents',
        /* Seun, 29 Nov 2026: "it's not one per user ... 1 person can whip up 100,000 super agents or a million or 10 million
           for a task ... used by a platform or enterprise internally". */
        steps: [
          { n: '1', who: 'One super agent for one job' },
          { n: '100', who: 'A hundred, started for one task' },
          { n: '100,000', who: 'One person, a hundred thousand at once' },
          { n: '10 million', who: 'One task, ten million agents, for as long as it runs' },
          { n: '100 million', who: 'Platforms and enterprises, across every team and customer' },
        ],
        line: 'Anyone can start one or millions for a task, each with its own inbox, phone number and browser, its blueprints and its event log, on one bill.',
        built: 'Built for millions of agents',
      },
      log: {
        label: 'Event log',
        none: 'No events of its own',
        equipped: [
          { at: '09:40:12', name: 'email.received', text: 'Sign-in code to juno@larkfield.example, used' },
          { at: '09:41:07', name: 'sms.sent', text: 'Priya moved to Friday at 10:00' },
        ],
        /* With blueprints added, the log shows each added blueprint's latest event (blueprints[].event). */
        pick: 'Pick a blueprint to give Juno a job',
      },
    },
    caption: 'One example AI agent: on its own, then equipped by Obsession, then given three blueprints. Larkfield and its people are invented.',
    links: [
      { label: 'See every piece', to: '#pieces' },
      { label: 'Browse blueprints', to: '/blueprints' },
    ],
  },

  /* 26 Nov 2026: the persona section ("A persona is one AI agent with its own inbox, number and browser.") left the home
     page, so each idea is told once: Juno's card and the Personas piece carry the persona (Vega, Drew, Miles). */

  /* A blueprint is a job that runs on Obsession beside the pieces and writes its results to the event log: one of ours,
     ready to run, or your own. Mystery shopping is the big tile and 4 sit beside it, so the 3 column grid closes
     (James, 22 Nov: 5 tiles, not 8); every tile links to its blueprint page (content/recipes), except the web behind the login, which links to its use
     case page. `status` says who it fits, and each tile's hue is
     that reader (styles/accents.css). The heading is James's (21 Nov), its comma included: it speaks to the reader. */



  /* The two ways in (#start, 23 Nov 2026), the last section before the sign-up. Seun: funnel developers and teams that
     don't develop to their own page, and make it clear Obsession works for both; premium, concise, clear to anyone, a
     picture they can see themselves in. Each card is one link: developers to /developers, teams to /no-code. */
  homeDoors: {
    /* 26 Nov 2026 (the copy plan): four ways in, Build, Run, Companies and Resell, on the same pieces and identity. */
    /* Seun, 26 Nov 2026: "I like it, it's not vague." */
    heading: 'Build with it, run it without code, roll it out across teams, or resell it.',
    scale: {
      heading: 'One agent or 100 million, each with its own number, inbox and browser.',
      line: 'Add agents as the work grows, and pay for what each one uses.',
      label: 'Agents',
      steps: [
        { n: 1, short: '1', case: 'A freelancer’s agent answers every new enquiry within a minute.' },
        { n: 10, short: '10', case: 'A founder runs an agent for each product line, each with its own number.' },
        { n: 1000, short: '1,000', case: 'A clinic group gives every front desk an agent that texts back each missed call.' },
        { n: 10000, short: '10,000', case: 'An agency shops 10,000 client and prospect stores every week.' },
        { n: 100000, short: '100,000', case: 'An enterprise runs an agent for each supplier account across 4,000 sites.' },
        { n: 100000000, short: '100M', case: 'A platform gives every user’s assistant its own number and inbox.' },
      ],
    },
    /* 26 Nov 2026: James's curtain band. Each line shows when its panel opens; nothing the rest of the page already says. */
    doors: [
      { id: 'dev', reader: 'developers', label: 'Developers', line: 'Give your agent an inbox, a phone number and a browser in one API call, so it can sign up, call and follow up on its own.', cta: { label: 'See the API and MCP', to: '/developers' } },
      { id: 'team', reader: 'marketing', label: 'Teams that don’t code', line: 'One job, or a whole role like a front desk, packaged with the agent that does it. Missed calls get texted back and files get chased every day, without your team doing it.', cta: { label: 'See how it works', to: '/no-code' } },
      { id: 'companies', reader: 'sales', label: 'Companies', line: 'Each agent works under its own address and number, signs in only with the logins you give it, and logs every step, so security can see who did what.', cta: { label: 'AI agents for enterprise', to: '/use-cases/ai-agents-for-enterprise' } },
      { id: 'resell', reader: 'agencies', label: 'Agencies and platforms', line: 'Run blueprints for every client under your brand, with an account per client, so every result reaches the client as your work.', cta: { label: 'White label for agencies', to: '/agencies' } },
    ],
  },

  /* 5 questions for a first-time reader (James, 21 and 22 Nov). The channels and voice agent questions moved to
     /developers; the browser one was already there, and checkout is the mystery shopping blueprint's "Does it place real
     orders?". What a persona is, the persona section says; that no code is needed, the blueprint tiles' heading says. */
  /* Home shows no questions since 23 Nov 2026 (Seun). The type needs the field; no items means no FAQPage data either
     (lib/jsonld.ts). */
  faq: { heading: '', items: [] },

  final: {
    heading: 'Start with the piece your agent needs first.',
    sub: 'Tell us what you need first, and we’ll set you up on the Free plan.',
    /* James's line (21 Nov), on this closing button only; the hero's main button still says what it does. */
    /* Seun, 23 Nov 2026: the closing button says the campaign line. */
    capture: { ...access, button: 'Kit up your agent', source: 'home-final' },
  },
}
