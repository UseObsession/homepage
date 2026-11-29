import { prices } from '../prices'
import type { ReferencePage } from '../reference'
import { ENTITY } from '../site'

/* /compare/obsession-vs-n8n (new, 30 Nov 2026, the super agents wave: _research/seo/super-agents-29nov/PLAN.md page 3).
   The spine is James's technical comparison (28 Nov 2026 copy, local: Obsession Clean Room/n8n (27 Nov 2026)/inputs/):
   the two designs, the four-condition test, the meeting-slots example and what builders charge. n8n's facts are from its
   own pages: pricing, home page and n8n Agents read 30 Nov 2026; the rest as James's sources list them (read 27 and
   28 Nov). Obsession's runtime ships with V1 on 24 Feb 2027, phone and WhatsApp with V2 (May 2027), so those are said
   dated. Obsession's prices come from prices.ts. People and companies in the example are invented. No competitor gap is
   listed as a weakness: n8n's strengths come first, plainly. */

const N8N = 'https://n8n.io/'
const N8N_PRICING = 'https://n8n.io/pricing/'
const N8N_AGENTS = 'https://docs.n8n.io/build/build-and-manage-agents'
const N8N_AGENT_NODE = 'https://docs.n8n.io/integrations/builtin/cluster-nodes/root-nodes/n8n-nodes-langchain.agent/'
const N8N_QUEUE = 'https://docs.n8n.io/hosting/scaling/queue-mode/'
const N8N_WAIT = 'https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.wait/'
const N8N_MCP = 'https://docs.n8n.io/connect/connect-to-n8n-mcp-server'
const N8N_TEMPLATE_1953 = 'https://n8n.io/workflows/1953'
const N8N_TEMPLATES_API = 'https://api.n8n.io/api/templates/search?page=1&rows=250&sort=views:desc'
const N8N_FORUM_WAIT = 'https://community.n8n.io/t/207555'
const N8N_LICENSE = 'https://docs.n8n.io/n8n-community-license/community-license/license-faq'
const N8N_PARTNER = 'https://experts.n8n.io/partner/goodspeed'
const TWOV = 'https://www.2vautomation.ai/industries/insurance/'
const SPARQ = 'https://getsparq.ai/pricing.html'
const FLCONSOLE = 'https://flconsole.com/research/n8n-jobs-upwork'

export const ref: ReferencePage = {
  kind: 'compare',
  name: 'Obsession vs n8n',
  company: 'n8n',
  line: 'n8n runs a workflow each time an event arrives. Obsession keeps an agent with its own inbox alive until the job is done.',
  meta: {
    path: '/compare/obsession-vs-n8n',
    title: 'Obsession vs n8n (2026): agents that wait for the reply',
    description:
      'n8n runs a fixed workflow each time an event arrives. Obsession keeps an agent with its own inbox alive until the job is done. When to use each, or both.',
    answer: `n8n runs a fixed workflow of steps each time an event arrives, and an AI agent is one step in it. Obsession keeps an agent with its own inbox, number and browser alive between events until the job is done. Use n8n for jobs that are one event and one response. Use Obsession for jobs that stay open for days, or use both.`,
    ogImage: '/og/compare-obsession-vs-n8n.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Compare', path: '/compare' },
      { name: 'Obsession vs n8n', path: '/compare/obsession-vs-n8n' },
    ],
  },
  title: 'n8n runs a workflow each time an event arrives. Obsession keeps an agent alive until the job is done.',
  dek: 'Both build AI agents that work. n8n draws the job as a workflow of steps, with the agent as one step. Obsession gives the agent its own inbox, number and browser, and keeps it alive between events, so it can wait days for a reply and act on it.',
  primaryKeyword: 'obsession vs n8n',
  keywords: ['n8n alternatives for ai agents', 'n8n alternative', 'n8n ai agent', 'n8n vs obsession', 'n8n free alternative for ai agents'],
  checked: '2026-11-30',
  readingMinutes: 8,
  reader: 'developers',
  art: {
    kind: 'report',
    title: 'One customer reply, two designs',
    period: 'From n8n’s docs and Obsession’s design, read 28 and 30 Nov 2026',
    cols: ['What happens', 'n8n', 'Obsession'],
    rows: [
      { name: 'A reply arrives', cells: ['A trigger starts a new run', 'It lands at the agent’s own address'], tone: 'info' },
      { name: 'Who knows the thread', cells: ['A table row, read each run', 'The agent, which kept its state'], tone: 'info' },
      { name: 'Two days of silence', cells: ['A second workflow scans the table', 'A timer on that agent'], tone: 'ok' },
      { name: 'Many replies at once', cells: ['A buffer and a lock, built per workflow', 'One agent per conversation'], tone: 'ok' },
      { name: 'A crash halfway', cells: ['Retry from the failed node', 'Saved steps, so no email repeats'], tone: 'ok' },
    ],
    notes: ['Obsession’s runtime ships with V1 on 24 Feb 2027. n8n is shipped today.'],
  },
  blocks: [
    { kind: 'h2', id: 'two-designs', text: 'The two designs' },
    {
      kind: 'p',
      text: `[n8n](${N8N}) runs a fixed graph of steps each time an event arrives, and an AI agent is one step in that graph. In Obsession, a blueprint is a TypeScript program that stays alive between events: its code starts long-lived agents, hands them work and takes their results back.`,
    },
    {
      kind: 'p',
      text: 'That one difference decides which tool fits. A run in n8n lasts one pass through the graph. Anything that must last, such as a conversation or a promise to call back, lives in a table and is reloaded each run. An Obsession agent keeps its state, its address and its logins between events, and sleeps at no cost while it waits.',
    },

    { kind: 'h2', id: 'where-n8n-leads', text: 'Where n8n leads' },
    {
      kind: 'p',
      text: `n8n is a shipped product with a large reach. [Its home page](${N8N}) lists 500+ native integrations and says you can deploy on your own servers with Docker. Its canvas is something a person who doesn’t code can read and change by dragging, and every node’s input and output stays open to inspect for past runs.`,
    },
    {
      kind: 'p',
      text: `Its AI side is moving fast. [The AI Agent node](${N8N_AGENT_NODE}) builds an agent from a chat model and tools, a person can approve an agent’s tool call before it runs, and [n8n Agents](${N8N_AGENTS}), in Preview, keep memory across sessions and answer in Slack, Telegram, Linear and Microsoft Teams. [Its MCP server](${N8N_MCP}), the standard way an agent calls tools, lets a coding agent search past runs and edit workflows.`,
    },
    {
      kind: 'p',
      text: `On [its pricing page](${N8N_PRICING}), as listed on 30 November 2026 with annual billing, Starter is €20 a month for 2.5K executions, Pro is €50 for 10K, and Business, which is self-hosted, is €667 for 40K. Enterprise is priced by sales. For a job that is one event and one answer, n8n is the better tool, and Obsession’s design doesn’t try to replace it.`,
    },

    { kind: 'h2', id: 'what-obsession-gives', text: 'What Obsession gives an agent' },
    { kind: 'p', text: ENTITY },
    {
      kind: 'p',
      text: 'An agent that talks to people and sites needs an address of its own. In Obsession it gets one: an inbox, a phone number, a browser that stays signed in, messaging and a sandbox, under one persona, with every email, text and page in one event log. n8n leaves those to its users and to partner nodes, one vendor and one bill at a time.',
    },
    {
      kind: 'p',
      text: 'The runtime that keeps the agent alive ships with V1 on 24 February 2027, with email and the browser. The phone number and WhatsApp arrive with V2 in May 2027. A blueprint is the job packaged with the agent that does it. The whole argument is on the page about [super agents](/super-agents).',
    },

    { kind: 'h2', id: 'four-conditions', text: 'The test: four questions about your job' },
    {
      kind: 'p',
      text: 'A job suits an agent that stays alive if it meets at least one of these. With none, it is one event and one response, and n8n is the better tool.',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**One conversation, customer or target gets many events over days, and their order matters.** A lead who replies on Monday, goes quiet and answers on Thursday.',
        '**A run waits hours or days for a person.** A supplier, a candidate, a carrier or a client who has to answer before the next step.',
        '**Many agents act at once, each with its own address or login.** A named agent for each customer, each store or each claim.',
        '**A crash halfway must never repeat an outside action.** An email, a booking or an order that goes out twice is a mistake your customer sees.',
      ],
    },
    {
      kind: 'p',
      text: 'The test is the page’s one tool. Count your own job against it before you pick, because the cost of the wrong tool shows up on the days the job waits, not on the day you build it.',
    },

    { kind: 'h2', id: 'is-it-real', text: 'Is the difference real? n8n can build all of it' },
    {
      kind: 'p',
      text: 'It can. An n8n workflow that its own results trigger again, with a Switch node choosing the next step, is already a loop between a log and a dispatcher. The claim is narrower than “n8n can’t”. Every part of an Obsession blueprint has an n8n equivalent. The difference is who keeps track of each conversation.',
    },
    {
      kind: 'table',
      caption: 'The builder’s job in n8n, and what the platform does once in Obsession. From n8n’s docs and Obsession’s design, read 28 Nov 2026.',
      cols: ['The job', 'In n8n, the builder adds', 'In Obsession, the platform gives'],
      rows: [
        ['Every event enters one place', 'A trigger per source: mail, WhatsApp, a webhook', 'One queue for every source'],
        ['Remember where each conversation is', 'A data table row per conversation, read and written each run', 'The agent’s own state, there when it wakes'],
        ['Act after two days of silence', 'A second workflow on a schedule that scans the table', 'A timer on that agent'],
        ['Keep one conversation’s events in order', 'A buffer and a lock per sender', 'One agent per conversation, one event at a time'],
        ['Survive a crash halfway', `A retry from the failed node, by hand (see [queue mode](${N8N_QUEUE}))`, 'Saved steps, so no outside action repeats'],
      ],
    },
    {
      kind: 'p',
      text: `In n8n each builder rebuilds the last four rows in each workflow, and gets them right or not. The forum shows what happens when they don’t: [runs parked at Wait nodes stayed “running” for over two weeks](${N8N_FORUM_WAIT}) on n8n Cloud in October 2025. [The Wait node](${N8N_WAIT}) parks a run until its resume link is called, and the builder has to match the reply to the run.`,
    },
    {
      kind: 'p',
      text: `The most-viewed templates are the jobs n8n makes easy. Of [the 40 most viewed](${N8N_TEMPLATES_API}), counted from their published nodes on 27 November 2026, none waits for a person and none stores a conversation’s state in a table. That shows what n8n makes easy, not what buyers need.`,
    },

    { kind: 'h2', id: 'worked-job', text: 'One job, finished: booking a meeting' },
    {
      kind: 'p',
      text: `The n8n team’s [“Suggest meeting slots using AI” template](${N8N_TEMPLATE_1953}) has 109,000 views. A Gmail Trigger checks for unread mail each minute, a classifier asks whether it is a meeting request, the AI Agent reads Google Calendar, and it replies with times. Then it stops. Nothing books the meeting or chases a silent reply.`,
    },
    {
      kind: 'p',
      text: 'Finish that job in n8n and you add six steps: a thread lookup, a table row per thread, a Switch, a booking step, a second scheduled workflow for the nudges and a lock. The lock stops two replies in the same minute racing. Each is ordinary n8n work, and a skilled builder gets there.',
    },
    {
      kind: 'p',
      text: 'In Obsession the same job is one agent per email thread. It proposes times from its own inbox and sets a timer for two days. When the person answers “Tuesday at 3 works”, the reply reaches the agent that proposed the times, which books it and confirms. If nobody answers, the timer fires and it asks again. The thread stays in one place, and every email lands in the event log with the original.',
    },
    {
      kind: 'p',
      text: 'Now run it as a fleet. Give every open conversation its own named agent, from a thousand to a million. Each sleeps at no cost until its reply lands, then wakes in about 50 ms. It is the same agent many times over, on one key and one bill.',
    },

    { kind: 'h2', id: 'what-builders-charge', text: 'What builders charge: the money follows jobs that stay open' },
    {
      kind: 'p',
      text: `On agency pages and Upwork budgets gathered on 27 November 2026, the n8n jobs that pay thousands are the ones that wait for people over days. Budgets run from a $100 median for one workflow to $10k to $100k+ for enterprise projects. These are list prices and posted budgets, not invoices.`,
    },
    {
      kind: 'table',
      caption: `From each seller’s own page, read 27 and 28 Nov 2026. Some agencies don’t say which tool they build on.`,
      cols: ['The job', 'What builders charge', 'Stays open for days?'],
      rows: [
        ['Enterprise IT, security and compliance', `$10k to $100k+ project budgets in [n8n’s partner directory](${N8N_PARTNER})`, 'Often: approvals and reviews take days'],
        ['Insurance submissions, quotes and renewals', `$6k to $24k a build, after a $2k to $4k discovery week ([2V](${TWOV}))`, 'Yes: carriers answer over days'],
        ['Outbound lead generation that handles replies', `$3k to $12k a month ([Sparq](${SPARQ}))`, 'Yes: leads reply when they reply'],
        ['A single workflow with no follow-through', `$100 median fixed-price budget across 379 n8n jobs on Upwork in 30 days ([flconsole](${FLCONSOLE}))`, 'No: one event, one response'],
      ],
    },
    {
      kind: 'p',
      text: 'Price barely follows size. In n8n’s own library, the dearest paid template is $1,999 for insurance brokers and has 29 steps. The largest paid template has 213 steps and costs $37. What sells for thousands is knowledge of a job that waits on people.',
    },

    { kind: 'h2', id: 'side-by-side', text: 'n8n and Obsession side by side', compare: true },
    {
      kind: 'table',
      compare: true,
      caption: `n8n’s row is from its own pages, read 30 November 2026, and [its pricing page](${N8N_PRICING}). Obsession’s row is from [pricing](/pricing).`,
      cols: ['Option', 'What it does well', 'Price', 'Where it stops', 'Best for'],
      rows: [
        [
          'n8n: workflows, AI Agent node, n8n Agents (Preview)',
          '500+ integrations, a canvas anyone can edit, every step of a run open to inspect, self-hosting',
          'Starter €20 a month\nPro €50 a month\nBusiness €667 a month, self-hosted\nEnterprise on request',
          'Each run is one pass. It has no inbox, number or browser of its own, so partner nodes supply them',
          'One event and one response, and jobs a team wants to see and edit as a diagram',
        ],
        [
          'Obsession (ours): Email, Phone, Messaging, Browser, Sandbox, Personas, blueprints',
          'An agent with its own inbox, number and browser under one persona, alive between events',
          'Free, then $20, $99 or $499 a month; usage per piece',
          'A blueprint is code, so nobody edits it by dragging boxes',
          'Jobs that stay open for days, with a named agent for each conversation',
        ],
      ],
    },
    {
      kind: 'p',
      text: `At list rates, an Obsession inbox is ${prices.inbox.amount} a month and a US or UK number is ${prices.number.amount} a month. A text is ${prices.sms.amount} and a call is ${prices.voice.amount} a minute. The browser is ${prices.browser.amount} an hour and the sandbox is ${prices.sandbox.amount} an active vCPU hour. An agent that waits costs nothing.`,
    },

    { kind: 'h2', id: 'when-to-use', text: 'When to use each, or both' },
    {
      kind: 'list',
      items: [
        '**Use n8n** for a job that is one event and one response, for a canvas your team edits by dragging, or when you want to run it on your own servers.',
        '**Use Obsession** when the job meets any of the four conditions: it stays open for days, waits for a person, needs an address for each conversation, or must never repeat an email.',
        '**Use both.** n8n calls Obsession’s pieces through its HTTP Request node and its MCP client (the standard way an agent calls tools), and receives Obsession’s events through a Webhook node. A blueprint takes the jobs that stay open for days and hands the plumbing back to n8n.',
      ],
    },
    {
      kind: 'p',
      text: `An example of both. A low survey score on a return reaches n8n by webhook. n8n starts a follow-up blueprint with the customer and the order. The agent emails the customer from its own inbox, sleeps until the reply arrives, hours or days later, then sends the return label. The result reaches n8n, which updates the ticket in the help desk and posts in Slack. For the n8n side, see [how to build an n8n email agent](/blog/n8n-email-agent).`,
    },
    {
      kind: 'note',
      title: 'What every Obsession agent keeps to',
      text: 'Each agent says it’s an AI when it talks to a person. It signs in only with the logins you give it and works within the monthly spend limit you set on its key. Every step lands in the event log. The full lines are on [the page for companies an agent visits](/agents). To see what a company may do with n8n itself, read [n8n’s license FAQ](' + N8N_LICENSE + ').',
    },

    {
      kind: 'faq',
      items: [
        {
          q: 'Is Obsession an n8n alternative?',
          a: 'For some jobs. If the job is one event and one response, n8n is the better tool. If it stays open for days, with replies from people arriving over time, Obsession keeps one agent with its own inbox alive until it is done. The two also work together.',
        },
        {
          q: 'Can n8n build AI agents that wait for a reply?',
          a: 'Yes, by building it. A Wait node parks a run, and a table row, a Switch node and a scheduled workflow carry the conversation between runs. In Obsession the agent itself keeps the conversation and wakes when the reply lands.',
        },
        {
          q: 'Does n8n give an AI agent its own email address and phone number?',
          a: 'Its own pages describe watching an existing mailbox and calling providers such as Twilio with your own account. A persona in Obsession holds an inbox, a number and a browser under one identity and one bill, with the phone number and WhatsApp arriving with V2 in May 2027.',
          link: { label: 'See the pieces', to: '/personas' },
        },
        {
          q: 'How much do n8n and Obsession cost?',
          a: `n8n lists Starter at €20 a month, Pro at €50 and the self-hosted Business plan at €667, on annual billing, as of 30 November 2026. Obsession is free to start, then $20, $99 or $499 a month, with usage per piece. An inbox is ${prices.inbox.amount} a month.`,
          link: { label: 'See pricing', to: '/pricing' },
        },
        {
          q: 'Can I use n8n and Obsession together?',
          a: 'Yes. n8n can call Obsession’s API and receive its events by webhook on day one, and a blueprint can post to an n8n workflow. Keep n8n for the plumbing across its 500+ apps, and give the jobs that wait days to a blueprint.',
        },
      ],
    },
  ],
  sources: [
    { title: 'n8n: workflow automation', publisher: 'n8n', url: N8N, date: '2026-11-30' },
    { title: 'n8n pricing', publisher: 'n8n', url: N8N_PRICING, date: '2026-11-30' },
    { title: 'Build and manage agents (n8n Agents, Preview)', publisher: 'n8n', url: N8N_AGENTS, date: '2026-11-30' },
    { title: 'AI Agent node', publisher: 'n8n docs', url: N8N_AGENT_NODE, date: '2026-11-28' },
    { title: 'Queue mode', publisher: 'n8n docs', url: N8N_QUEUE, date: '2026-11-28' },
    { title: 'Wait node', publisher: 'n8n docs', url: N8N_WAIT, date: '2026-11-28' },
    { title: 'n8n MCP server', publisher: 'n8n docs', url: N8N_MCP, date: '2026-11-28' },
    { title: 'Suggest meeting slots using AI (template 1953)', publisher: 'n8n', url: N8N_TEMPLATE_1953, date: '2026-11-27' },
    { title: 'n8n public template library, most viewed', publisher: 'n8n', url: N8N_TEMPLATES_API, date: '2026-11-27' },
    { title: 'Executions stuck at Wait nodes on n8n Cloud', publisher: 'n8n community forum', url: N8N_FORUM_WAIT, date: '2025-10-01' },
    { title: 'Sustainable Use License FAQ', publisher: 'n8n docs', url: N8N_LICENSE, date: '2026-11-28' },
    { title: 'n8n partner directory', publisher: 'n8n', url: N8N_PARTNER, date: '2026-11-27' },
    { title: 'Insurance automation pricing', publisher: '2V Automation', url: TWOV, date: '2026-11-27' },
    { title: 'Pricing', publisher: 'Sparq', url: SPARQ, date: '2026-11-27' },
    { title: 'n8n jobs on Upwork, 30 days to 25 November 2026', publisher: 'flconsole', url: FLCONSOLE, date: '2026-11-27' },
  ],
  related: [
    '/super-agents',
    '/glossary/super-agent',
    '/blueprints',
    'recipe:lead-follow-up',
    'recipe:document-chaser',
    'n8n-email-agent',
    'long-running-ai-agents',
    '/personas',
    '/developers',
    '/agents',
  ],
}
