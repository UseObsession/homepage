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
  line: 'An inbox, a number, messaging, a browser and a computer to run code, on one key, one webhook and one bill.',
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
    title: 'Obsession: inboxes, phone numbers and browsers for AI agents',
    description:
      'An inbox, a phone number and a browser for every AI agent, on one API and one bill. Build with the API, or pick a blueprint and Obsession runs the job.',
    /* The sentence AI assistants quote. Its first sentence opens the first answer below (scripts/prerender.mjs). */
    /* Its first sentence must be on the page (scripts/prerender.mjs): since Home's questions went (23 Nov 2026), it opens
       with the headline's first line. */
    answer:
      'The toolkit for AI agents. Obsession gives every agent an inbox, a phone number and a browser, through one API and one bill. Use one piece, like email, or all of them under one identity, with messaging and a sandbox when a job needs them. Every email, text, call and page lands in your event log.',
    ogLine: 'An inbox, a phone number and a browser for every agent.',
    ogImage: '/og/home.png',
  },

  hero: {
    /* No pill: the form's own line under the box says "Free plan, no credit card", so the hero says it once. */
    /* Locked by James, 21 Nov: "toolkit" leads, the sub names what is in the kit at once. */
    headline: 'The toolkit for AI agents. One API, one bill.',
    /* 23 Nov 2026 (Seun, version 1 of the hero copy): the whole toolkit in one sentence (every piece, under one identity),
       then both ways in, so a developer and a team that doesn't code each see their door on the first screen. */
    sub: 'Give every AI agent its own inbox, phone number and browser, plus messaging and a computer to run code, all under one identity. Developers build on them in code. Every other team picks a blueprint, and Obsession runs the job.',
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
    /* 26 Nov 2026: the problem section already says "Not building agents? Pick a blueprint.", so this one names the seven. */
    heading: 'Seven types of blueprints, one for each job AI agents do.',
    /* The one place Home defines a blueprint (26 Nov 2026, Seun: picture it as a package, the container idea). */
    line: 'Each blueprint packages one job with the agent that does it. Stack a few and one agent covers a whole role, from one location to 20,000.',
    unit: { one: 'blueprint', many: 'blueprints' },
    more: 'more',
    all: { label: 'Browse blueprints', to: '/blueprints' },
    /* The clean n8n read (Obsession Clean Room, 27 to 28 Nov 2026): the job that pays first is answering every lead or
       reply within a minute and following up in the same thread until the person books, sold to sales teams and through
       agencies; then chasing what's owed (invoices, documents, portal updates); then prospects and competitors watched.
       Talking to customers is also what n8n's builders build most (4,614 templates, 8.9 million views). */
    order: ['talk', 'portals', 'watch', 'test', 'build', 'train', 'buy'],
    lead: {
      talk: ['speed-to-lead-callback', 'missed-call-text-back', 'document-chaser'],
      portals: ['invoice-collector', 'load-tracking', 'prior-authorization-status'],
      watch: ['prospect-intelligence', 'competitor-tracking', 'ad-tracking'],
      test: ['lead-leaks', 'mystery-shopper', 'delivery-monitoring'],
      build: ['inbox-agent', 'imessage-assistant', 'outbound-agent-check'],
      buy: ['supplier-reorder-agent', 'travel-booking-agent', 'agent-checkout-test'],
    },
    lines: {
      talk: 'Every lead and reply answered in a minute, then followed up until they book',
      portals: 'Invoices filed, loads tracked and approvals checked in every portal, every day',
      watch: 'Prospects and competitors watched, and what changed each morning',
      test: 'Your own leads, sign-ups and emails tested the way customers meet them',
      build: 'An inbox, a number and an assistant for every user of your product',
    },
  },

  /* For teams that don't write code (#teams, 23 Nov 2026, components/persona/HomeTeams). Seun: will non-technical teams
     understand they can use blueprints to achieve amazing things; a clear-to-anyone section that gives them the full
     view. Five teams, each one blueprint that lives on the site today, its job as a sentence with blanks, what lands
     and the KPIs it moves. Every company, number and message is an example. */
  homeTeams: {
    heading: 'Your team defines the job. Obsession runs it, every day.',
    /* 26 Nov 2026: the blueprints section above defines a blueprint, so this line shows the team using one. */
    line: 'Choose your team’s blueprint, fill in its blanks in plain language, and each result arrives where you already work. Or describe a job of your own, and we package it as a blueprint for you.',
    own: { name: 'Your own job', sub: 'Described in your words', crumb: 'New blueprint' },
    teamsLabel: 'Your team',
    steps: { pick: 'Choose a blueprint', fill: 'Set it up in plain language', get: 'Receive results where you work' },
    open: 'See the blueprint',
    formats: { label: 'Also delivered to', items: ['Gmail', 'HubSpot', 'Salesforce', 'Clay', 'Google Sheets', 'A PDF report', 'Your AI assistant', 'Any tool you use'] },
    kpisLabel: 'Measured in',
    exampleTag: 'Example',
    /* 29 Nov 2026 (Seun: "the n8n use case relevant, powerful, only us can do this, the full power of Obsession that shows
       the value"): the teams follow the clean n8n read's money order (Obsession Clean Room, 27 to 28 Nov 2026). Every lead
       answered in a minute and followed up until it books; every missed call texted back; every client chased until the
       file is in; every support email answered; then agencies' client stores and competitors. Each job runs from the
       agent's own number and inbox, for weeks, at the volume a real team runs it. Every company and figure is an example. */
    run: 'Run it',
    built: 'Built for millions of agents',
    teams: [
      {
        id: 'sales',
        name: 'Sales and RevOps',
        reader: 'sales',
        slug: 'speed-to-lead-callback',
        sentence: ['Call ', { v: 'every new lead from our 3 forms' }, ' within ', { v: '60 seconds' }, ', text ', { v: 'the ones who miss the call' }, ', follow up ', { v: 'until they book' }, ', and log each call in ', { v: 'HubSpot' }, '.'],
        result: {
          where: 'New leads',
          app: 'HubSpot',
          at: 'Fri 17:30',
          title: 'This week · 2,400 new leads',
          lines: [
            { tone: 'ok', text: 'Every lead called back, median 44 seconds' },
            { tone: 'info', text: '612 meetings booked, each call in the lead’s record' },
            { tone: 'warn', text: '188 still being followed up by text' },
          ],
        },
        scale: '60 agents · 2,400 leads a week',
        feed: [
          { a: 'Priya Raman', b: 'Called in 41 s · booked Thursday', tone: 'ok' },
          { a: 'Marcus Bell', b: 'Called in 38 s · demo on Friday', tone: 'ok' },
          { a: 'Elena Soto', b: 'Missed the call · texted, replied', tone: 'info' },
          { a: 'Dev Patel', b: 'Day 3 follow-up sent', tone: 'warn' },
        ],
        kpis: ['Speed to lead', 'Meetings booked', 'Pipeline'],
      },
      {
        id: 'desks',
        name: 'Front desks',
        reader: 'founders',
        slug: 'missed-call-text-back',
        sentence: ['Text back ', { v: 'every missed call at our 30 clinics' }, ' within ', { v: '10 seconds' }, ', answer ', { v: 'prices and opening hours' }, ', and book ', { v: 'the visit' }, ' in ', { v: 'our calendar' }, '.'],
        result: {
          where: 'Missed calls',
          app: 'Google Sheets',
          at: 'Fri 18:00',
          title: 'This month · 30 clinics',
          lines: [
            { tone: 'ok', text: '4,800 missed calls texted back within 10 seconds' },
            { tone: 'info', text: '1,130 visits booked from those texts' },
            { tone: 'warn', text: '96 asked for a person and went to their clinic' },
          ],
        },
        scale: '30 numbers · 4,800 missed calls a month',
        feed: [
          { a: '+1 512 555 0148', b: 'Texted in 6 s · booked 15:30', tone: 'ok' },
          { a: '+1 512 555 0193', b: 'Texted in 8 s · prices sent', tone: 'info' },
          { a: '+1 512 555 0121', b: 'Texted in 5 s · booked tomorrow', tone: 'ok' },
          { a: '+1 512 555 0177', b: 'Asked for a person · sent to clinic 4', tone: 'warn' },
        ],
        kpis: ['Visits booked', 'Calls answered'],
      },
      {
        id: 'finance',
        name: 'Finance and accounting',
        reader: 'marketing',
        slug: 'document-chaser',
        sentence: ['Chase ', { v: 'each client' }, ' by ', { v: 'email and text' }, ' for ', { v: 'their year-end records' }, ' until ', { v: 'every file is in' }, ', and flag ', { v: 'anything wrong' }, ' in ', { v: '#finance' }, '.'],
        result: {
          where: '#finance',
          app: 'Slack',
          at: 'Mon 09:00',
          title: 'Year-end records · 1,460 clients',
          lines: [
            { tone: 'ok', text: '1,212 sent everything, each file checked as it arrived' },
            { tone: 'info', text: '248 still being chased, the next reminder on Wednesday' },
            { tone: 'warn', text: '3 sent last year’s statements and were asked again' },
          ],
        },
        scale: '1,460 clients · 9,000 reminders a month',
        feed: [
          { a: 'Hollis & Co', b: 'Bank statements in · checked', tone: 'ok' },
          { a: 'Marlow Bakery', b: 'Payroll file in · checked', tone: 'ok' },
          { a: 'Teague Studio', b: 'Second reminder sent', tone: 'warn' },
          { a: 'Fenwick Dental', b: 'Sent last year’s · asked again', tone: 'fail' },
        ],
        kpis: ['Files in on time', 'Hours back'],
      },
      {
        id: 'support',
        name: 'Support and CX',
        reader: 'developers',
        slug: 'inbox-agent',
        sentence: ['Answer ', { v: 'every email to support@' }, ' within ', { v: '2 minutes' }, ' from ', { v: 'our help centre' }, ', and hand ', { v: 'refunds and complaints' }, ' to ', { v: 'the support lead' }, '.'],
        result: {
          where: 'Support',
          app: 'Zendesk',
          at: 'Thu 17:00',
          title: 'This week · 5,000 emails',
          lines: [
            { tone: 'ok', text: '4,688 answered, median first reply 1 min 40 s' },
            { tone: 'info', text: '312 handed to the team, each with a summary' },
            { tone: 'info', text: 'Every reply kept beside the email it answered' },
          ],
        },
        scale: '30 agents · 5,000 emails a week',
        feed: [
          { a: '#48211 Where’s my order?', b: 'Answered in 1 min 12 s', tone: 'ok' },
          { a: '#48212 Change my address', b: 'Answered in 58 s', tone: 'ok' },
          { a: '#48213 Refund for a broken lamp', b: 'Sent to the support lead', tone: 'warn' },
          { a: '#48214 Swap for a larger size', b: 'Answered in 1 min 40 s', tone: 'ok' },
        ],
        kpis: ['First reply time', 'Tickets solved', 'Customer satisfaction'],
      },
      {
        id: 'agencies',
        name: 'Agencies',
        reader: 'agencies',
        slug: 'mystery-shopper',
        sentence: ['Shop ', { v: 'all 120 client stores' }, ' as ', { v: 'a first-time shopper' }, ' ', { v: 'every week' }, ', and send ', { v: 'each missing email, with its screenshot' }, ' to ', { v: 'a report per client' }, '.'],
        note: 'With each store owner’s OK.',
        result: {
          where: '#clients',
          app: 'Slack',
          at: 'Fri 16:00',
          title: 'Client stores · 120 shopped this week',
          lines: [
            { tone: 'ok', text: '114 sent their welcome email within 5 minutes' },
            { tone: 'fail', text: 'Client 12: no basket reminder in 48 hours' },
            { tone: 'warn', text: 'Client 30: the welcome code is refused at checkout' },
          ],
        },
        scale: '120 stores · 1,900 emails kept a week',
        feed: [
          { a: 'Client 12 · skincare', b: 'No basket reminder in 48 h', tone: 'fail' },
          { a: 'Client 30 · coffee', b: 'Welcome code refused', tone: 'warn' },
          { a: 'Client 41 · apparel', b: 'Every journey passed', tone: 'ok' },
          { a: 'Client 57 · pet food', b: 'Every journey passed', tone: 'ok' },
        ],
        kpis: ['Clients kept', 'Revenue per client'],
      },
      {
        id: 'marketing',
        name: 'Marketing and CRM',
        reader: 'marketing',
        slug: 'competitor-tracking',
        sentence: ['Sign up to ', { v: '40 competitors' }, ' as ', { v: 'a new UK subscriber' }, ', keep ', { v: 'every email, text and price' }, ', and post ', { v: 'a Monday summary' }, ' in ', { v: '#marketing' }, '.'],
        result: {
          where: '#marketing',
          app: 'Slack',
          at: 'Mon 08:00',
          title: 'Monday summary · 40 competitors',
          lines: [
            { tone: 'ok', text: '312 emails, 41 texts and 18 price changes since last Monday' },
            { tone: 'info', text: 'Competitor 12 started 25% off everything, ending Sunday' },
            { tone: 'info', text: 'Competitor 7 raised its welcome code to 15%' },
          ],
        },
        scale: '40 competitors · 1,400 emails and texts a month',
        feed: [
          { a: 'Competitor 12', b: '25% off everything, ends Sunday', tone: 'info' },
          { a: 'Competitor 7', b: 'Welcome code up to 15%', tone: 'info' },
          { a: 'Competitor 21', b: 'New loyalty tier email', tone: 'info' },
          { a: 'Competitor 3', b: 'Prices up 4% on 18 products', tone: 'warn' },
        ],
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
    /* 26 Nov 2026 (the copy plan, Seun's yes): the problem is the borrowed login. A new hire gets their own address,
       number and logins on day one; most agents borrow a person's, so nobody can tell who did what. */
    heading: 'Your AI agent can think. Obsession equips it to act as itself.',
    line: 'A new hire gets an email address, a phone number and logins of their own on day one. Most AI agents borrow a person’s, so every email and sign-in looks like theirs and nobody can tell who did what. Obsession gives each agent its own, under one identity, with every action in one event log.',
    states: { alone: 'On a borrowed login', equipped: 'Equipped by Obsession', label: 'Show the agent' },
    card: {
      name: 'Juno',
      role: 'AI agent, bookings at Larkfield',
      think: { label: 'Can think', items: ['Plan the steps', 'Write the reply', 'Decide what’s next'] },
      act: {
        label: 'Can act',
        locked: 'Not as itself',
        with: 'with',
        items: [
          { ability: 'Get a login code', piece: 'email', name: 'Email', to: '/email' },
          { ability: 'Take a customer’s call', piece: 'phone', name: 'Phone', to: '/phone' },
          { ability: 'Reply on WhatsApp or iMessage', piece: 'messaging', name: 'Messaging', to: '/messaging' },
          { ability: 'Stay signed in to a portal', piece: 'browser', name: 'Browser', to: '/browser' },
          { ability: 'Run the code it wrote', piece: 'sandbox', name: 'Sandbox', to: '/sandbox' },
          { ability: 'Show you what it did', piece: 'personas', name: 'Event log', to: '/personas' },
        ],
      },
      ids: [
        { label: 'Email', none: 'maya@larkfield.example', value: 'juno@larkfield.example', borrowed: true },
        { label: 'Phone', none: 'None', value: '+1 415 555 0142' },
        { label: 'Logins', none: 'Maya’s password', value: 'Only the ones you give it', borrowed: true },
      ],
      online: 'Ready for work',
      offline: 'On Maya’s login',
      event: {
        label: 'Latest event',
        none: 'No events yet',
        at: '09:41:07',
        name: 'booking.changed',
        text: 'By juno@larkfield.example, with the original',
        borrowed: { at: '09:41:07', name: 'booking.changed', text: 'By maya@larkfield.example. Maya, or the agent?' },
      },
    },
    blueprints: {
      title: 'Not building agents? Pick a blueprint.',
      line: 'A blueprint is a job, or a whole role, packaged with the agent that does it. Obsession runs it and sends you each result.',
      slugs: ['document-chaser', 'voice-agent-check', 'mystery-shopper'],
      runs: 'Runs on',
      out: 'Results land in Slack, a sheet, your CRM or our dashboard.',
      link: { label: 'Browse blueprints', to: '/blueprints' },
    },
    desk: {
      clock: 'Tue 09:41',
      user: { borrowed: 'Signed in as Maya Ortiz', equipped: 'Juno, AI agent' },
      mail: {
        app: 'Gmail',
        who: { borrowed: 'maya@larkfield.example', equipped: 'juno@larkfield.example' },
        rows: [
          { from: 'Bookings portal', subject: 'Your sign-in code is 482913', when: '09:40', tag: { borrowed: 'Meant for the agent', equipped: 'Used by Juno' }, hot: true },
          { from: 'Priya Shah', subject: 'Re: Moving my Thursday booking', when: '09:38' },
          { from: 'Sent', subject: 'You’re moved to Friday at 10:00', when: '09:41', tag: { borrowed: 'Sent as Maya', equipped: 'Sent by Juno' } },
        ],
      },
      phone: {
        who: { borrowed: 'The agent has no number', equipped: 'Juno · +1 415 555 0142' },
        them: { from: 'Priya Shah', text: 'Running late. Can Thursday move to Friday at 10?', when: '09:39' },
        reply: { text: 'Done, you’re in on Friday at 10:00. I’m Juno, Larkfield’s AI agent.', when: '09:41' },
        none: 'Sent to the front desk line. No reply yet.',
      },
      log: {
        app: 'Bookings · Larkfield',
        title: 'Activity',
        cols: ['Time', 'Change', 'By'],
        hot: { when: '09:41', change: 'Booking 2281 moved to Fri 10:00', by: { borrowed: 'Maya Ortiz', equipped: 'Juno, AI agent' }, pill: { borrowed: 'Maya, or the agent?', equipped: 'Original kept' } },
        rows: [
          ['09:12', 'Booking 2279 cancelled', 'Sam Lee'],
          ['08:55', 'Booking 2275 created', 'Maya Ortiz'],
        ],
      },
      notes: { borrowed: 'Nobody can tell who did what', equipped: 'Every action under its own name' },
      own: 'Its own',
    },
    caption: 'One example AI agent on a person’s login, then equipped by Obsession. Larkfield and Maya are invented.',
    link: { label: 'See every piece', to: '#pieces' },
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
      line: 'Add agents as the work grows. Each one gets its own identity, and you pay for what each one uses.',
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
    sub: 'Tell us which pieces, or which blueprint, and we’ll set you up on the Free plan.',
    /* James's line (21 Nov), on this closing button only; the hero's main button still says what it does. */
    /* Seun, 23 Nov 2026: the closing button says the campaign line. */
    capture: { ...access, button: 'Kit up your agent', source: 'home-final' },
  },
}
