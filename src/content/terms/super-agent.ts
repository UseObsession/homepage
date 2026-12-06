import { SUPER_AGENT } from '../glossary'
import type { ReferencePage } from '../reference'

/* /glossary/super-agent (29 Nov 2026, PR 1 of the super agents plan, _research/seo/super-agents-29nov/PLAN.md). Page one
   for "what is a super agent in ai" was vendors defining a planner of other agents (ClickUp, Salesforce, Yellow.ai,
   Codegen); none said what a super agent needs to act outside the chat. This page gives the general meaning first, names
   who uses the word from their own pages (read 29 Nov 2026), then Obsession's meaning, the one on Home ("We turn AI
   agents into super agents, equipped for any job."). Home keeps "ai super agent(s)" in search; this page owns the
   definition. Access rules and approvals stay out until both founders put controls on public pages (plan call 12): only
   today's lines appear (says it's an AI, only the logins you give it, the spend limit on its key). The picture names no
   company: one job, one agent, every step dated. */
export const ref: ReferencePage = {
  kind: 'term',
  name: 'Super agent',
  line: 'An AI agent that takes a whole job, plans the steps and keeps acting until it is done.',
  meta: {
    path: SUPER_AGENT.path,
    title: 'What is a super agent in AI? Meaning, examples and needs',
    description:
      'A super agent is an AI agent that takes a whole job, plans the steps and acts until done. Who uses the word, and the inbox, phone and browser it needs.',
    answer: `${SUPER_AGENT.definition} ${SUPER_AGENT.obsession}`,
    ogImage: '/og/glossary-super-agent.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Glossary', path: '/glossary' },
      { name: 'Super agent', path: SUPER_AGENT.path },
    ],
  },
  title: 'Super agent: the AI agent that takes a whole job to the end',
  dek: 'An AI agent answers a question or finishes one task. A super agent takes on the whole job and keeps acting until it is done, which means it needs its own way to reach people, sign in and keep a record.',
  primaryKeyword: 'what is a super agent in ai',
  keywords: [
    'what is a super agent in ai',
    'super agent',
    'what is a super agent',
    'super agents ai',
    'super agent ai',
    'super agent meaning',
    'what are super agents in ai',
    'ai agent vs super agent',
  ],
  checked: '2026-12-07',
  readingMinutes: 4,
  reader: 'founders',
  term: {
    name: 'super agent',
    alternateName: ['superagent', 'AI super agent'],
    definition: SUPER_AGENT.definition,
  },
  art: {
    kind: 'log',
    title: 'One super agent · one missing invoice',
    who: 'Its own inbox, number and browser, under one identity',
    rows: [
      { time: 'Mon 09:02', text: 'Plans the job: find the invoice, fetch it, hand it over', detail: 'The finance lead is its owner', tone: 'info' },
      { time: 'Mon 09:03', text: 'Emails the vendor from its own inbox', detail: 'Asks for March’s invoice', tone: 'info' },
      { time: 'Tue 14:40', text: 'Vendor replies: it is in the portal', detail: 'The reply comes back to the agent', tone: 'info' },
      { time: 'Tue 14:41', text: 'Sign-in code arrives by text on its own number', detail: 'Used in its own browser 4 seconds later', tone: 'ok' },
      { time: 'Tue 14:42', text: 'Invoice downloaded and sent to the finance team’s tool', detail: 'Within the spend limit on its key', tone: 'ok' },
    ],
    foot: 'An illustration. One agent, one job over two days, and every step dated with the original email, text and page.',
  },
  blocks: [
    { kind: 'h2', id: 'what-a-super-agent-is', text: 'What a super agent is' },
    {
      kind: 'p',
      text: 'An [AI agent](/glossary/ai-agent) is a language model that decides its own steps and uses tools to finish a task. A super agent is the same idea at the size of a job: not the next reply, but the invoice paid, the candidate booked, the claim complete.',
    },
    {
      kind: 'p',
      text: 'The difference shows when the job leaves the chat. A job that runs for days meets people and websites outside the company: a vendor who replies by email, a portal that sends a sign-in code by text, a contractor who calls back. An agent that can only think stops there. A super agent keeps going.',
    },
    { kind: 'h2', id: 'who-uses-the-word', text: 'Who uses the word, and what they mean' },
    {
      kind: 'p',
      text: 'Several companies run or sell agents they call super agents. Each means something close, but not the same:',
    },
    {
      kind: 'list',
      items: [
        '**Walmart** runs four company-wide super agents, each a way in for one group: shoppers (Sparky), associates, suppliers, sellers and advertisers (Marty), and developers ([Walmart Global Tech, 24 Jul 2025](https://tech.walmart.com/content/walmart-global-tech/en_us/blog/post/all-in-on-agents.html)).',
        '**Salesforce** describes superagents as “autonomous AI agents that orchestrate specialized sub-agents”, with one point of contact for the person asking ([Salesforce](https://www.salesforce.com/agentforce/ai-agents/superagents/)).',
        '**ClickUp** calls its Super Agents AI teammates that plan and carry out goals across connected tools and “take responsibility for outcomes” ([ClickUp, 11 Jan 2026](https://clickup.com/blog/super-agents/)).',
        '**Genspark** built its Super Agent on Claude, which coordinates more than 150 specialised tools to turn one prompt into slides, documents and websites ([Anthropic](https://claude.com/customers/genspark)).',
        '**Yellow.ai** uses the term for “the central controller” that routes each customer’s question to the right agent ([Yellow.ai](https://docs.yellow.ai/docs/platform_concepts/AIAgent/super-agent)).',
      ],
    },
    {
      kind: 'p',
      text: 'What they share: one agent takes the whole job, and the person deals with one point of contact. What differs is how far the job reaches. Inside a company’s own systems, planning and handing work out is enough. Outside them, the agent has to be reachable, and recognisable as itself.',
    },
    { kind: 'h2', id: 'ai-agent-or-super-agent', text: 'AI agent or super agent' },
    {
      kind: 'table',
      caption: 'How an AI agent and a super agent differ',
      cols: ['', 'An AI agent', 'A super agent'],
      rows: [
        ['What it takes on', 'One task or question', 'A whole job, start to finish'],
        ['Steps', 'One, or a short chain', 'Many, planned again as answers arrive'],
        ['Help', 'A few tools', 'Many tools, other agents and blueprints'],
        ['How long it runs', 'Seconds to minutes', 'Hours, days or weeks, waiting for replies'],
        ['Who it deals with', 'The person who asked', 'Customers, suppliers, candidates and websites, under its own name'],
      ],
    },
    { kind: 'h2', id: 'what-it-needs', text: 'What a super agent needs to act in the real world' },
    {
      kind: 'p',
      text: 'A job that runs for days needs what a new employee gets on day one. Without it, an agent borrows a person’s email and password, and nobody can tell who did what. The job stalls at the first code sent by text, the first call back or the first portal that signs it out.',
    },
    {
      kind: 'list',
      items: [
        '**An inbox of its own,** so replies come back to the agent, not to someone’s personal mail.',
        '**A phone number of its own,** for texts, calls and the sign-in codes websites send.',
        '**A browser that stays signed in** to the portals and websites the job runs through.',
        '**One identity across all of them,** so a code that arrives by text is used in the browser by the same agent.',
        '**A record of every step,** dated, with the original email, text, call or page, so a person can see what it did.',
        '**Limits set by its owner:** a monthly spend limit on its key, and only the logins it is given.',
      ],
    },
    { kind: 'h2', id: 'kinds', text: 'The kinds of super agent a business runs' },
    {
      kind: 'list',
      items: [
        '**By its job:** the nine types of [blueprints](/blueprints), from winning every lead and answering every customer to chasing what’s owed and watching the market, plus a job a team describes in its own words.',
        '**By what it works through:** an inbox agent that [answers email](/blog/ai-that-answers-emails), a phone agent such as an [AI receptionist](/use-cases/ai-receptionist), a [browser agent](/blog/best-browser-for-ai-agents) that stays signed in to portals, and a coding agent with a [sandbox](/sandbox). Most real jobs use two or three.',
        '**By its scale:** one super agent; an [AI employee](/blog/ai-employees), several blueprints on one agent; then a [team of agents](/blog/team-of-ai-agents) for every desk in a business, and a fleet running the same job for thousands of customers.',
      ],
    },
    {
      kind: 'p',
      text: 'Every type, with examples, is in [types of AI agents for business](/blog/types-of-ai-agents-for-business).',
    },
    { kind: 'h2', id: 'how-obsession-makes-one', text: 'How Obsession turns an AI agent into a super agent' },
    {
      kind: 'p',
      text: 'Obsession is the toolkit for AI agents, through one API and one bill. It works with any agent, built on Claude, ChatGPT, Gemini, an open model or your own. Each one gets its own [email](/email) inbox, [phone](/phone) number and [messaging](/messaging) channels, a [browser](/browser) that stays signed in and a [sandbox](/sandbox) to run code, all under one [persona](/personas). A persona is free while it waits and wakes in about 50 ms when an email, text or call arrives.',
    },
    {
      kind: 'p',
      text: 'Then it gets the job. A [blueprint](/blueprints) packages one job with the agent that does it: when it runs, where it works, what it does and where the results go. Several blueprints on one agent make an AI employee. Developers build their own jobs on the [API](/developers), or through MCP, the standard way AI assistants call outside tools. Teams that don’t code pick a blueprint, and Obsession runs it.',
    },
    {
      kind: 'p',
      text: 'Every email, text, call and page lands in one event log, dated, with the original. The same setup runs one super agent or 100 million of them, each asleep for free until an email, text or call wakes it. Every Obsession agent says it is an AI when it talks to a person. It signs in only with the logins you give it and works within the monthly spend limit you set on its key.',
    },
    {
      kind: 'faq',
      items: [
        {
          q: 'Is a super agent the same as a multi-agent system?',
          a: 'Often it sits on top of one. A multi-agent system is several agents working together; a super agent is the one that takes the job and coordinates them. Salesforce and Yellow.ai use the word this way. Either way, an agent that deals with people outside the company needs its own inbox, number and browser.',
        },
        {
          q: 'What is the difference between an AI agent and a super agent?',
          a: 'Scope. An AI agent finishes a task. A super agent takes a whole job, plans the steps and keeps acting until it is done, often over days, with the people and websites the job involves.',
          link: { label: 'What is an AI agent?', to: '/glossary/ai-agent' },
        },
        {
          q: 'Does a super agent need its own email address and phone number?',
          a: 'When the job reaches people or websites outside your company, yes. Replies, sign-in codes and call-backs have to come to the agent, not to a person’s own accounts, and every step has to show which agent did it.',
          link: { label: 'See personas', to: '/personas' },
        },
        {
          q: 'How do I turn my AI agent into a super agent?',
          a: 'Give it the means to act, then the job. With Obsession, developers give an agent an inbox, a phone number and a browser under one persona, through the API or MCP. Teams that don’t code pick a blueprint, and Obsession runs it. You can start on the Free plan with no credit card.',
          link: { label: 'Browse blueprints', to: '/blueprints' },
        },
      ],
    },
  ],
  sources: [
    { title: 'All in on agents', publisher: 'Walmart Global Tech', url: 'https://tech.walmart.com/content/walmart-global-tech/en_us/blog/post/all-in-on-agents.html', date: '2025-07-24' },
    { title: 'AI superagents', publisher: 'Salesforce', url: 'https://www.salesforce.com/agentforce/ai-agents/superagents/' },
    { title: 'Meet your next teammate: AI Super Agents', publisher: 'ClickUp', url: 'https://clickup.com/blog/super-agents/', date: '2026-01-11' },
    { title: 'Genspark customer story', publisher: 'Anthropic', url: 'https://claude.com/customers/genspark' },
    { title: 'Super agent', publisher: 'Yellow.ai docs', url: 'https://docs.yellow.ai/docs/platform_concepts/AIAgent/super-agent', date: '2026-11-26' },
  ],
  related: [
    '/super-agents',
    '/',
    '/personas',
    '/blueprints',
    '/developers',
    '/glossary/ai-agent',
    '/glossary/ai-agent-persona',
    '/glossary/ai-agent-harness',
    'ai-employees',
  ],
}
