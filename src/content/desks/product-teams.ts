import { deskPlan } from '../prices'
import { deskPrice } from './ui'
import type { DeskPage } from './types'

/* P4. Product teams that give each of their customers an agent, 10 to 200 staff (/for/product-teams, 29 Nov 2026).
   The founder or CEO decides, the CTO or head of engineering champions it, the backend engineer owns it after
   (plan_20k/brief.json P4; COUNCIL/plan_20k/sterling_penny.md). The emails it matches: emails/P4_*.txt (email 4: two
   weeks on the next 50 customer accounts at no cost). These readers are developers, so Start free stays as a quiet
   second link here. Peer proof: Flow AI's own published result, never ours. The pages give the start date we agree in writing; the build dates stay in the agreement (prices.ts deskPlan).
   Quillhouse is invented, at a .example address. 
   Proof source (kept here, never linked on the page, Seun 29 Nov 2026): https://n8n.io/case-studies/flow-ai/ */

const path = '/for/product-teams'
const m = deskPrice.usd(deskPrice.monthly)

const sub =
  'Each of your customers gets its own AI agent, inbox and event log, created in one call when they sign up. No setup by hand, and a clean log for every customer’s security review.'

export const desk: DeskPage = {
  id: 'product-teams',
  play: 'P4',
  name: 'Product teams',
  meta: {
    path,
    title: 'An AI agent and inbox for every customer account, one API',
    description:
      'Give every customer account its own AI agent, inbox and event log in one call, kept apart by design. Two weeks on your next 50 accounts at no cost.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Product teams', path },
    ],
  },

  hero: { pill: 'For product teams', headline: 'An AI agent for every customer account: kept apart by design, created in one call.', sub, second: { label: 'Start free', to: '/developers' } },

  unit: { one: 'customer accounts', button: 'Start two weeks on 50 customer accounts', question: 'How many customers would you want on it first?', placeholder: 'Our next 50 sign-ups' },
  start: 'Your desk starts on the date we agree in writing, with a one-day API test in your first week.',
  kpi: 'setup hours per new customer',
  baseline: 'your last five customer onboardings',

  scene: {
    steps: [
      { icon: 'person', label: 'A new customer signs up in your product' },
      { icon: 'persona', label: 'One call gives them an agent and an inbox' },
      { icon: 'mail', label: 'Their first email lands at their own address' },
      { icon: 'record', label: 'Their log holds their events, and no one else’s' },
    ],
    who: 'Quillhouse · customer acme-dental',
    note: 'One call per customer, kept apart by design',
    fleet: '12,000 customer accounts · 1,400,000 emails a month',
    rows: [
      { at: '10:14:02', kind: 'personas.create', text: 'Customer acme-dental · an agent and an inbox, ready in 1.1 s', tone: 'ok' },
      { at: '10:14:03', kind: 'webhook', text: 'Your app saves the persona ID against the account' },
      { at: '10:31:40', kind: 'email.received', text: 'front-desk@acme-dental.quillhouse.example · “Can we move Friday’s patient?”' },
      { at: '10:31:41', kind: 'email.sent', text: 'Reply from the same address · the agent sees only acme-dental' },
      { at: '10:31:41', kind: 'blueprint.result', text: 'Log for acme-dental · 4 events, none from any other customer' },
    ],
    desk: {
      tool: {
        kind: "term",
        brand: "terminal",
        app: "Terminal · quillhouse-api",
        lines: [
          {
            text: "// a customer signs up in your product",
            tone: "dim"
          },
          {
            text: "const agent = await obsession.personas.create({",
            tone: "cmd"
          },
          {
            text: "  inbox: true,",
            tone: "cmd"
          },
          {
            text: "})",
            tone: "cmd"
          },
          {
            text: "await db.accounts.update(\"acme-dental\", { agent: agent.id })",
            tone: "cmd"
          },
          {
            text: "",
            tone: "dim"
          },
          {
            text: "→ agent per_8f2c ready in 1.1 s",
            tone: "ok"
          },
          {
            text: "→ front-desk@acme-dental.quillhouse.example",
            tone: "ok"
          },
          {
            text: "→ 0 events from any other customer",
            tone: "ok"
          },
          {
            text: "",
            tone: "dim"
          },
          {
            text: "// 17 minutes later, its first email",
            tone: "dim"
          },
          {
            text: "← email.received  front-desk@acme-dental  “Can we move Friday’s patient?”",
            tone: "dim"
          },
          {
            text: "→ email.sent      reply from the same address, in 1 s",
            tone: "ok"
          }
        ]
      },
      toast: {
        from: "quillhouse-api",
        title: "acme-dental is live",
        body: "Its own agent and inbox are ready, with a log only acme-dental appears in.",
        ok: "Open its log",
        no: "Dismiss",
        done: "Log open"
      },
      clock: "Thu 10:14",
      value: {
        n: "1.1 s",
        label: "to give a customer its agent"
      }
    },
    caption: 'A new customer gets its own agent and inbox in about a second, and its first email is answered from its own address with a log only it appears in. Quillhouse is an invented example.',
  },

  waits: {
    heading: 'Every new customer adds setup by hand, and tenancy you’d rather not build.',
    line: 'A project and credentials per customer, inboxes wired one by one, and a security review asking how you keep customers apart.',
    items: [
      { title: 'Hours of setup per customer', line: 'Each sign-up waits on an engineer to create its project, inbox and keys.' },
      { title: 'Isolation built by hand', line: 'Keeping one customer’s messages away from another’s takes engineering months.' },
      { title: 'Security reviews by promise', line: 'Enterprise customers want a log per tenant, not an assurance.' },
    ],
  },

  seats: {
    heading: 'Three people decide, and each sees a different number move.',
    line: 'The founder, the CTO and the engineer who integrates it.',
    items: [
      {
        id: 'decides',
        tab: 'I run the company',
        role: 'Founder or CEO',
        outcome: 'New customers onboard with no setup by hand, and every security review gets a log per customer, for less than those engineering months cost.',
        watch: ['Customers onboarded without manual setup', 'Engineering months on tenancy', 'Security reviews passed'],
        fear: {
          q: 'What if a customer’s messages reach the wrong account?',
          a: 'Each customer’s agent, inbox and log are separate by design. Every send is logged once, against that customer only.',
        },
        forward: {
          to: 'your board or co-founder',
          line: `Every customer gets its own inbox and agent in one call, kept apart and logged. That saves a quarter of engineering on tenancy, for ${m} a month.`,
        },
        ask: 'How many customers would you want on it first?',
      },
      {
        id: 'champions',
        tab: 'I run engineering',
        role: 'CTO or head of engineering',
        outcome: 'You answer tenant questions with a log per customer instead of a promise, and your engineers stay on the product.',
        watch: ['Engineering hours on per-customer plumbing', 'Cross-customer incidents', 'Time to answer a security questionnaire'],
        fear: {
          q: 'Our customers’ security reviews will ask about another sub-processor.',
          a: 'You get a written security pack and a data processing agreement before go-live, and each customer’s log can be shown to that customer.',
        },
        forward: {
          to: 'your CEO',
          line: 'Every customer gets its own agent and inbox in one call, with a log per customer we can show any security review, for less than the engineering it would take to build.',
        },
        ask: 'Which customer review would you want this for first?',
      },
      {
        id: 'owns',
        tab: 'I build the backend',
        role: 'Backend engineer',
        outcome: 'You go from hours of setup per customer to a single call, with one log per customer to debug from.',
        watch: ['Setup hours per customer', 'Webhooks per customer', 'Time to debug a customer issue'],
        fear: {
          q: 'Another vendor’s webhooks to wire and retry.',
          a: 'One webhook carries every event for every customer, each with the customer it belongs to, signed and safe to retry.',
        },
        forward: {
          to: 'your CTO',
          line: 'One call creates an agent and inbox per customer and one webhook carries every event, so onboarding stops waiting on us.',
        },
        ask: 'Which part of customer setup would you hand over first?',
      },
    ],
  },

  weeks: {
    heading: 'Two weeks on your next 50 customer accounts, then you decide whether to hand it back.',
    line: 'The price and the plan are agreed before it starts. On day 14 you see setup hours against your last five onboardings.',
    days: [
      {
        day: 'Day 0',
        title: 'Agreed in writing',
        line: 'How many accounts, the price of the plan and the date of your review.',
        rows: [
          { k: 'Accounts', v: 'Next 50 sign-ups' },
          { k: 'Baseline', v: 'Last 5 onboardings, in hours' },
          { k: 'Plan after day 14', v: `${m} a month, agreed now` },
          { k: 'Review', v: 'Booked for day 14' },
        ],
      },
      {
        day: 'Day 1',
        title: 'One call per customer',
        line: 'A one-day API test: your sign-up flow creates the agent and inbox, and events reach your webhook.',
        rows: [
          { k: 'Accounts created', v: '12' },
          { k: 'Time per account', v: '1.1 seconds', tone: 'ok' },
          { k: 'Setup by hand', v: 'None' },
        ],
      },
      {
        day: 'Day 7',
        title: 'Customers in their own lanes',
        line: 'Each customer’s mail lands at its own address and in its own log.',
        rows: [
          { k: 'Accounts live', v: '50' },
          { k: 'Emails handled', v: '3,840' },
          { k: 'Cross-customer events', v: 'None', tone: 'ok' },
        ],
      },
      {
        day: 'Day 14',
        title: 'Your review',
        line: 'Setup hours and engineering time against your last five onboardings. Keep it on the plan, or hand it back.',
        rows: [
          { k: 'Setup per customer', v: 'One call, down from 3.5 hours', tone: 'ok' },
          { k: 'Logs for security reviews', v: 'One per customer' },
          { k: 'Every event', v: 'Signed, with its customer' },
        ],
      },
    ],
    keep: 'Keep it on the plan',
    back: 'Hand it back',
    kept: 'It stays on the plan agreed on day 0, and every customer who signs up after gets its agent the same way.',
  },

  proof: {
    heading: 'A real estate software startup published what tenancy is worth.',
    stat: { from: 'a week', to: 'about a minute', label: '500 emails and 500 texts sent' },
    who: 'Flow AI moved to a separate project for every customer, so no customer’s messages can cross into another’s. It now sends 500 emails and 500 texts in about a minute instead of a week.',
    holds: [
      { title: 'Each customer keeps its own agent', line: 'Its inbox, its threads and its state stay with it for as long as the customer does.' },
      { title: 'It never sends twice', line: 'Each send is saved before it runs and logged once, against that customer.' },
      { title: 'A log per customer', line: 'Every email and event lands in that customer’s event log, ready for their security review.' },
    ],
  },

  price: {
    per: `year, up to ${deskPlan.productAccounts} active customer accounts`,
    beside: { label: 'one software developer’s median pay', dollars: 134040, source: 'US Bureau of Labor Statistics, software developers, May 2025' },
    grows: `Each active account beyond ${deskPlan.productAccounts} is ${deskPrice.usd(deskPlan.productExtraMonthly)} a month.`,
    payback: {
      heading: 'From about 1,550 engineering hours a year, it pays for itself five times over.',
      line: 'Set your own numbers.',
      inputs: [
        { id: 'accounts', label: 'New customer accounts a month', min: 5, max: 5000, step: 5, value: 40 },
        { id: 'hours', label: 'Engineer hours of setup and upkeep each', min: 0.5, max: 12, step: 0.5, value: 3.5, suffix: ' h' },
      ],
      model: 'accounts',
      rate: { dollars: 64.44, source: 'BLS median for software developers, May 2025, over 2,080 hours' },
      unit: 'engineering hours back a year',
      note: 'Counts setup and upkeep per new account at the BLS median for software developers. The months of building isolation yourself come on top. Your day-14 review uses your own onboardings.',
    },
  },

  faq: {
    heading: 'The questions your engineers and your customers’ security teams will ask.',
    items: [
      {
        q: 'We could build tenancy ourselves.',
        a: 'You could, and it costs more with every customer. Each needs a project, credentials, an inbox and a log, kept apart and kept running. Here it is one call per customer.',
      },
      {
        q: 'How do you keep one customer’s data away from another’s?',
        a: 'Each customer has its own agent, inbox and event log. Every event carries the customer it belongs to, and each log can be shown to that customer alone.',
      },
      {
        q: 'Our customers need texts too.',
        a: 'Email and texts run on the same agents from the start date we agree, with no change to your code.',
      },
      {
        q: 'What happens past 500 customers?',
        a: `Each active account beyond ${deskPlan.productAccounts} is ${deskPrice.usd(deskPlan.productExtraMonthly)} a month. Idle accounts cost nothing while they wait.`,
      },
      {
        q: 'Can we try the API on our own first?',
        a: 'Yes. Start free with no credit card and create your first inbox in one call. The two weeks are for running it on your real customers with our engineers beside you.',
      },
      {
        q: 'What do the two weeks cost, and what happens after?',
        a: 'Nothing. Before they start we agree in writing how many accounts, the price of the plan and the date of your review. On day 14 you keep it on that plan or hand it back.',
      },
    ],
  },

  close: {
    heading: 'Your next 50 customers first. Then every customer you sign.',
    line: 'The same call gives every new customer its agent, from 500 accounts to 500,000.',
    scale: ['50 accounts', 'Every new sign-up', 'Every customer, kept apart'],
  },
  runs: [{ label: 'Personas', to: '/personas' }, { label: 'Email', to: '/email' }, { label: 'API and MCP', to: '/developers' }, { label: 'Browse blueprints', to: '/blueprints' }],
  more: { label: 'Inboxes and numbers for every user of your AI product', to: '/use-cases/ai-agent-platforms' },
}
