import { SUPER_AGENT } from '../glossary'
import { plans, prices } from '../prices'
import type { Cta, Faq, Final, Meta } from '../types'

const P = { inbox: prices.inbox.amount, number: prices.number.amount, sandbox: prices.sandbox.amount }
const paid = plans.filter((p) => p.monthly).map((p) => `$${p.monthly}`)
const planLine = `${paid.slice(0, -1).join(', ')} or ${paid[paid.length - 1]} a month`

/* /super-agents: the super agent thesis (pages/SuperAgents.tsx), 30 Nov 2026. The plan is
   _research/seo/super-agents-29nov/PLAN.md section 4a (page 2). Seun's asks, 29 and 30 Nov: "value driven thesis and white
   paper style, SEO optimised but premium ... the north star ... only Obsession super agents, also access control,
   accountable ... real companies as what if, not fake companies ... show the scale, up to 50 ... the economy, blueprints
   marketplace, able to build a business of blueprints, how AI agents can now be AI employees, a software dev company run
   by blueprint super agents, one owner, codified specialised agents ... not taking away from the human ... one freelancer
   running 1,000,000 agents ... apps being built on Obsession infrastructure, both pieces and blueprints, we don't know
   what they can type their own".

   Tenses (up-to-50 section 2): today is what the live site says; access rules are dated "from V2, May 2027"; the store
   opens with V3 in August 2027 (the founders' newest word on 30 Nov lifts the north star's rule that the store stays
   unpublished until then, so it is always dated); trust is 2028 on and said as where things are going. Real companies
   appear only as "what if", from their own pages read on 29 and 30 Nov 2026, credited first, with the foot line. Every
   person and smaller company in a picture is invented, at .example. Prices are read from content/prices.ts. */

export type Source = { label: string; href: string }

export const SRC = {
  idc: { label: 'IDC, 10 Dec 2025', href: 'https://www.idc.com/resource-center/blog/agent-adoption-the-it-industrys-next-great-inflection-point/' },
  census: { label: 'US Census Bureau, 2022 Service Annual Survey', href: 'https://www.census.gov/content/dam/Census/library/publications/2022/econ/2022-Snapshot-of-Service-Industries.pdf' },
  sequoia: { label: 'Sequoia, 5 Mar 2026', href: 'https://www.sequoiacap.com/article/services-the-new-software/' },
  walmart: { label: 'Walmart Global Tech, 24 Jul 2025', href: 'https://tech.walmart.com/content/walmart-global-tech/en_us/blog/post/all-in-on-agents.html' },
  shopify: { label: 'Shopify Global Economic Impact Report, 30 Oct 2019', href: 'https://www.shopify.com/partners/blog/Shopify-Global-Economic-Impact-Report' },
  microsoft: { label: 'Microsoft Learn, Agent 365 identity, Aug 2026', href: 'https://learn.microsoft.com/microsoft-agent-365/developer/identity' },
  aaf: { label: 'Center for AI Safety, the Accountable Agents Framework', href: 'https://www.accountableagents.ai/' },
  signal: { label: 'The Signal, 19 Mar 2026', href: 'https://www.thesignal.club/p/9-lessons-from-11-growth-stage-companies' },
} satisfies Record<string, Source>

export type Door = 'build' | 'run' | 'companies' | 'resell'
export type WhatIf = {
  id: 'ashby' | 'ramp' | 'toast' | 'lemonade' | 'duolingo' | 'andela' | 'waystar' | 'gorgias'
  door: Door
  company: string
  /* What they already do, from their own page, credited first. */
  credit: string
  source: Source
  /* The what if, in one line. */
  whatIf: string
  /* Owen's five answers, short. */
  five: { does: string; why: string; sees: string; costs: string; outcome: string }
  when: string
}

export const superAgentsPage = {
  meta: {
    path: '/super-agents',
    title: 'How to build an AI super agent: equip it, give it the job',
    description:
      'A super agent is an AI agent equipped to act: its own inbox, phone and browser, and a job to run. How to build one, with code or without, and the cost.',
    answer: `${SUPER_AGENT.definition} ${SUPER_AGENT.obsession}`,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Super agents', path: '/super-agents' },
    ],
  } satisfies Meta,

  hero: {
    pill: 'The super agent thesis',
    headline: 'An AI agent becomes a super agent when it can act as itself.',
    sub: 'Today’s AI agents can think, plan and write, then stop at the first email, text or sign-in they can’t take. Give one its own inbox, phone number and browser, under one identity, and a job to run, and it works for days until the job is done, and gets better at it each time. One agent or 100 million.',
    byline: 'Seun Akinniranye and James Akinniranye, cofounders · 30 November 2026',
    primary: { label: 'Start free', to: '#join' } as Cta,
    secondary: { label: 'Browse blueprints', to: '/blueprints' } as Cta,
  },

  shift: {
    heading: 'The work is leaving the chat.',
    line: 'Companies already run agents inside their own walls. The work that pays sits outside them, in inboxes, phone lines and portals that belong to someone else.',
    stats: [
      { value: '1 billion+', label: 'AI agents actively deployed by 2029, IDC forecasts', source: SRC.idc },
      { value: '$3.8 trillion', label: 'a year of US professional, technical and administrative services, our sum of two Census totals', source: SRC.census },
      { value: '$6 to $1', label: 'spent on services for every dollar on software, Sequoia estimates', source: SRC.sequoia },
    ],
    walmart:
      'Walmart has set out four super agents, each the way in for one group: shoppers, associates, suppliers and sellers, and developers. Sparky, the one for shoppers, is already live. That is the inside of one company. The next step is agents that deal with customers, suppliers and portals outside it, under their own names.',
  },

  problem: {
    heading: 'Today an agent borrows a person’s login.',
    line: 'Without an identity of its own, an agent uses someone’s email and password. The job stalls at the first code sent by text, and nobody can tell who did what.',
    before: {
      label: 'Borrowed',
      name: 'Dana Reyes',
      role: 'Finance lead · Larkfield',
      rows: [
        { k: 'Email', v: 'dana@larkfield.example', note: 'Used by an AI agent' },
        { k: 'Sign-in code', v: 'Sent to Dana’s phone', note: 'The agent waits for her' },
        { k: 'Who sent it?', v: 'Dana, or the agent', note: 'Nobody can tell' },
      ],
    },
    after: {
      label: 'Its own',
      name: 'Juno',
      role: 'AI agent · Larkfield',
      rows: [
        { k: 'Email', v: 'juno@larkfield.example', note: 'Replies come to the agent' },
        { k: 'Sign-in code', v: 'Its own number', note: 'Used in seconds' },
        { k: 'Who sent it?', v: 'Juno, in the event log', note: 'Dated, with the original' },
      ],
    },
  },

  definition: {
    heading: 'What a super agent is.',
    general: SUPER_AGENT.definition,
    ours: SUPER_AGENT.obsession,
    link: { label: 'Super agent, defined', to: SUPER_AGENT.path } as Cta,
    pillars: [
      { title: 'Equip it', line: 'Its own inbox, phone number, messaging, browser and sandbox, under one persona, and experience that learns from every job and improves itself. The persona costs nothing while it waits and wakes in about 50 ms when an email, text or call arrives.', to: '/personas' },
      { title: 'Give it the job', line: 'A blueprint packages one job with the agent that does it: when it runs, where it works, what it does and where the results go.', to: '/blueprints' },
      { title: 'Keep the record', line: 'Every email, text, call and page lands in one event log, dated, with the original.', to: '/developers' },
    ],
  },

  equip: {
    heading: 'Equip it once. It keeps everything it needs, and gets better with every job.',
    line: 'Developers create a persona in one call. Teams that don’t code never see the call: the blueprint does it for them. One API, one bill.',
    pricesNote: 'Prices from our pricing page.',
  },

  jobs: {
    heading: 'Then give it the job. Nine types, and yours.',
    line: 'Every blueprint belongs to one type of job. Pick one, and Obsession runs it. Or describe your own in a sentence, and we set it up as a blueprint for you.',
    own: { title: 'Your own job', line: 'Describe it in a sentence: when it runs, where it works, what it does, where the results go.', to: '/no-code' },
  },

  atWork: {
    heading: 'What if the companies already leading with agents had super agents?',
    line: 'Eight companies whose own work shows where agents go next, and the step each could take with super agents.',
    doors: [
      { id: 'build' as Door, name: 'Build', who: 'Developers and product teams' },
      { id: 'run' as Door, name: 'Run', who: 'Teams that don’t code' },
      { id: 'companies' as Door, name: 'Companies', who: 'Agents across a company' },
      { id: 'resell' as Door, name: 'Resell', who: 'Firms that serve clients' },
    ],
    fiveLabels: { does: 'What it does', why: 'Why it matters', sees: 'What they see', costs: 'What it costs', outcome: 'The outcome' },
  },

  whatIfs: [
    {
      id: 'ashby',
      door: 'build',
      company: 'Ashby',
      credit: 'Ashby has previewed scheduling agents that find interview times and confirm them, with a Copilot mode that waits for a person before each email goes out.',
      source: { label: 'Ashby One London keynote, 9 Sep 2026', href: 'https://www.ashbyhq.com/ashby-one/2026/london/product-keynote' },
      whatIf: 'What if every Ashby customer had a recruiting agent of its own, texting candidates from its own number and keeping each thread open for weeks?',
      five: {
        does: 'Texts and emails candidates as itself, books the interview, chases references',
        why: 'Candidates answer texts faster than email, and threads go cold between steps',
        sees: 'The thread in Messages, the invite in the recruiter’s calendar, every step in the log',
        costs: `A number at ${P.number} and an inbox at ${P.inbox} a month per recruiting agent, before texts`,
        outcome: 'Time to interview in minutes, and no candidate dropped between steps',
      },
      when: 'Email from V1, Feb 2027; texts from V2, May 2027',
    },
    {
      id: 'ramp',
      door: 'build',
      company: 'Ramp',
      credit: 'Ramp’s AP agents already code invoices line by line, recommend approvals and pay eligible bills by card in the vendor’s own payment portal.',
      source: { label: 'Ramp, 7 Oct 2025', href: 'https://ramp.com/blog/ramp-ap-agents-announcement' },
      whatIf: 'What if a super agent beside them chased every missing invoice: from its own inbox, through the vendor’s portal, with the code sent to its own number?',
      five: {
        does: 'Asks the vendor, signs in to the portal, downloads the invoice, hands it to AP',
        why: 'A missing invoice holds up the close, and someone chases it by hand',
        sees: 'The invoice in the AP queue, matched, with the email and portal page in the log',
        costs: 'Vendor invoice downloads, priced per vendor portal on its page',
        outcome: 'A close that doesn’t wait on the last 20 invoices',
      },
      when: 'Email and browser from V1, Feb 2027; the code by text and the approval hold from V2, May 2027',
    },
    {
      id: 'toast',
      door: 'run',
      company: 'Toast',
      credit: 'Toast serves about 189,000 restaurant locations, and Toast IQ already brings agents for reviews, offers and staff scheduling.',
      source: { label: 'Toast Q3 2026 results, 3 Nov 2026', href: 'https://www.sec.gov/Archives/edgar/data/0001650164/000165016426000214/tost-20260930xexhibit991.htm' },
      whatIf: 'What if every one of those restaurants could switch on a team of agents for Friday night: bookings, suppliers and reviews, with no code?',
      five: {
        does: 'Answers booking requests, reorders from suppliers, replies to reviews',
        why: 'Friday is the busiest night, and nobody is free to answer the phone or the inbox',
        sees: 'Bookings in the book, orders confirmed by email, every step in the log',
        costs: 'A blueprint per job, priced on its page; idle agents cost nothing',
        outcome: 'Every booking answered and every order placed, without a person on the phone',
      },
      when: 'Email from V1; phone, WhatsApp and order limits from V2; a team picked from the store from V3, Aug 2027',
    },
    {
      id: 'lemonade',
      door: 'companies',
      company: 'Lemonade',
      credit: 'About 55% of Lemonade’s claims are already automated, its chief claims officer said in March 2025.',
      source: { label: 'Claims Journal, 7 Mar 2025', href: 'https://www.claimsjournal.com/news/national/2025/03/07/327670.htm' },
      whatIf: 'What if the claims that still need people outside Lemonade, the repair shop, the claimant’s photos, the police report, had a super agent chasing each one until the file is complete?',
      five: {
        does: 'Chases photos, estimates and reports by email and text until the file is complete',
        why: 'An open claim waits on other people, and each day costs the claimant and the insurer',
        sees: 'A complete file, with every message and document dated in the log',
        costs: 'Document chaser, priced per file chased to complete, on its page',
        outcome: 'Fewer open days per claim, and a record an auditor can read',
      },
      when: 'Email from V1; texts and the payout hold from V2, May 2027',
    },
    {
      id: 'duolingo',
      door: 'companies',
      company: 'Duolingo',
      credit: 'At any given time, Duolingo runs hundreds of experiments on its features and messages.',
      source: { label: 'Duolingo blog, 4 Apr 2022', href: 'https://blog.duolingo.com/how-duolingo-works-with-learners/' },
      whatIf: 'What if a new learner in every market sat on every variant, with its own inbox and number, and reported what each one actually received?',
      five: {
        does: 'Signs up as a new learner per market and variant, keeps every email, push and text',
        why: 'A reminder that arrives late in one market moves retention, and dashboards don’t show it',
        sees: 'Every message by variant and market, dated, with the original',
        costs: `An inbox at ${P.inbox} and a number at ${P.number} a month per learner persona`,
        outcome: 'A late reminder caught on day one, not in the next quarterly review',
      },
      when: 'Email from V1; texts from V2, May 2027',
    },
    {
      id: 'andela',
      door: 'resell',
      company: 'Andela',
      credit: 'Andela has more than 17,000 AI-native engineers ready to work embedded in client teams.',
      source: { label: 'Andela, Nov 2026', href: 'https://andela.com/why-andela' },
      whatIf: 'What if Andela’s engineers worked beside agent engineers, each invited into the client’s Slack, Jira and GitHub under its own work email?',
      five: {
        does: 'Takes tickets, writes and tests code in its sandbox, opens pull requests for a person to review',
        why: 'Clients want more output without losing sight of who changed what',
        sees: 'Every commit, ticket and pull request on the agent’s record: the timesheet',
        costs: `An inbox, a number, and sandbox time at ${P.sandbox} an active vCPU hour`,
        outcome: 'More shipped per engineer, with a record the client can audit',
      },
      when: 'Email and browser from V1; numbers and sandboxes from V2, May 2027',
    },
    {
      id: 'waystar',
      door: 'resell',
      company: 'Waystar',
      credit: 'Waystar automates prior authorisations, and its agents already read payer responses and resubmit eligible claims on their own.',
      source: { label: 'Waystar, 26 Aug 2026', href: 'https://www.waystar.com/news/waystar-launches-new-agentic-solutions-transforming-ai-into-action-across-the-revenue-cycle/' },
      whatIf: 'What if one blueprint, learned once, checked every payer portal a practice signs in to, for every practice, each under its own login?',
      five: {
        does: 'Signs in to each payer’s portal with the practice’s login, submits and checks status',
        why: 'Some payers work through their own portals, one practice login at a time',
        sees: 'Each request’s status in the practice’s queue, with every page kept',
        costs: 'Prior authorization status, priced per payer portal on its page',
        outcome: 'Fewer hours in portals, and no request left without a status',
      },
      when: 'Browser and email from V1, Feb 2027',
    },
    {
      id: 'gorgias',
      door: 'resell',
      company: 'Gorgias',
      credit: 'Gorgias says its AI Agent automates up to 60% of customer conversations, at $0.90 to $1 for each one it resolves on its own.',
      source: { label: 'Gorgias, Nov 2026', href: 'https://www.gorgias.com/llm-info' },
      whatIf: 'What if every merchant’s AI Agent were checked each week by test shoppers with their own inboxes and numbers, asking what real customers ask?',
      five: {
        does: 'Asks the merchant’s AI Agent real questions by email and chat, and grades each answer against policy',
        why: 'A wrong answer on returns costs a sale and a review, and nobody sees it',
        sees: 'Every question and answer, graded, with the original',
        costs: 'Support bot check, priced per support bot on its page',
        outcome: 'Wrong answers caught before customers find them',
      },
      when: 'Email and chat from V1, Feb 2027',
    },
  ] satisfies WhatIf[],

  sellers: {
    heading: 'Fifteen companies built agents for their own sellers, or are hiring to. Now any company can.',
    line: 'Ramp, Vercel, LangChain and a dozen more each put their own engineers and data on it. This is what they built and what happened, and the same work on Obsession, from one seller to every seller.',
    built: [
      { company: 'Ramp', built: 'Switched off the AI SDR behind about 30% of its pipeline on 2 Dec 2025, and pointed the agents at its own sellers. Each morning a rep sees the accounts to work, why, and a draft to approve.', result: 'More than 90% of its go-to-market teams use it', source: { label: 'Unify; Ramp on X, 24 Jul 2026', href: 'https://www.unifygtm.com/the-jump/ramp-teardown' } },
      { company: 'Vercel', built: 'One part-time GTM engineer built an inbound agent that researches each lead and drafts the reply for review.', result: 'The inbound desk went from 10 SDRs to 1, and the rest moved to outbound. About $60,000 a year to run', source: SRC.signal },
      { company: 'LangChain', built: 'An agent researches every new lead with its Gong history and posts a sourced draft in Slack.', result: 'Reps got back about 40 hours a month each, and lead to qualified opportunity went up 250%', source: SRC.signal },
      { company: 'ClickUp', built: 'Two people run signal-led outreach beside about 30 XDRs.', result: '“2 people doing the work of 40 SDRs”', source: SRC.signal },
      { company: 'Deel', built: 'Seven uses, from first touches and call debriefs to deal alerts.', result: '90% of the team hit quota in Q4', source: SRC.signal },
      { company: 'Vanta', built: 'An SDR research extension and a call-transcript analyser, built in a day.', result: 'The research extension is used by 70+ new hires', source: SRC.signal },
      { company: 'Owner.com', built: 'The CRO trained the first agent himself, every morning for a month, and reviewed its first 1,000 outputs.', result: 'Agents across a 100+ seller team', source: SRC.signal },
      { company: 'SafetyCulture', built: 'Four agents, including an auto BDR and enrichment from five providers.', result: '2x opportunities created and 3x the meeting booking rate', source: SRC.signal },
      { company: 'Sendoso', built: 'A contract reader, a research engine and a proposal writer.', result: 'Four BDRs with agents produce 30%+ more pipeline than fifteen did', source: SRC.signal },
      { company: 'Docebo', built: 'Rebuilt its ideal customer profile over a weekend from win-loss calls and account briefs.', result: 'Two profiles with an activation guide', source: SRC.signal },
      { company: 'Zapier', built: '800+ agents across the company, including call prep, an outbound assistant and inbox replies.', result: 'Agents in every team', source: SRC.signal },
      { company: '9fin', built: 'Hiring now to build daily to-do lists with drafts for reps to approve.', result: 'Job post, Nov 2026', source: { label: '9fin job post', href: 'https://jobs.ashbyhq.com/9fin/11f9052e-3437-486d-93ef-52879dee871b' } },
      { company: 'Venn', built: 'Hiring now to turn account context into prioritised actions for every seller, with agents across the customer lifecycle.', result: '$165,000 to $180,000 a year', source: { label: 'Venn job post', href: 'https://jobgether.com/offer/6afd1c168acd9c1f9b232b07-gtm-engineer' } },
      { company: 'Workleap', built: 'Hiring now to build agents that warn account managers about renewal risk.', result: 'Job post, Nov 2026', source: { label: 'Workleap job post', href: 'https://job-boards.greenhouse.io/workleap/jobs/5266962007' } },
      { company: 'Formlabs', built: 'Hiring now to build agents across sales, services and resellers.', result: '$125,000 to $200,000 a year', source: { label: 'Formlabs job post', href: 'https://careers.formlabs.com/job/8401234/apply/?gh_jid=8401234' } },
    ],
    builtNote: 'Figures are what each company reports. Every one of them needed its own engineers and data team.',
    further: {
      heading: 'An agent beside every role in the sales org.',
      line: 'The same setup gives each person their own agent, doing the work that role is measured on.',
      roles: [
        { role: 'SDRs', does: 'Every lead answered within a minute, every reply to a sequence answered in the thread, and each account researched as its customer.', kpi: 'Meetings booked, speed to lead' },
        { role: 'Account executives', does: 'A recap and next step after every call, proposals followed up on day 3 and day 7, and security and finance brought into the thread.', kpi: 'Win rate, sales cycle' },
        { role: 'Sales engineers', does: 'Security questionnaires chased to sign-off, and competitors’ trials kept on file for the technical comparison.', kpi: 'Time to technical win' },
        { role: 'Account managers', does: 'Changes at each account noticed as they happen, and every expansion thread followed up.', kpi: 'Net revenue retention, expansion' },
        { role: 'Customer success', does: 'Onboarding documents chased until the customer is live, and quiet accounts flagged well before renewal.', kpi: 'Days to go-live, renewals' },
        { role: 'Sales managers', does: 'Each rep’s deal changes before the one-to-one, and the edits reps make to drafts, ready for coaching.', kpi: 'Forecast accuracy, rep ramp' },
        { role: 'The CRO', does: 'Every seller with the follow-through of the best rep, and the pipeline current before the forecast call.', kpi: 'Pipeline, win rate, quota' },
        { role: 'RevOps and GTM engineers', does: 'An inbox, browser and identity for each agent in one call, the CRM kept current, and the team’s own blueprints.', kpi: 'Data quality, adoption' },
      ],
      across: [
        { name: 'Use or build blueprints', line: 'Copy one of ours, such as Lead follow-up or Quote follow-up, or describe the team’s own job in a sentence, and run it for every seller.' },
        { name: 'Experience', line: 'Each agent keeps every edit its rep makes and every buyer’s reply, so its drafts sound more like the best reps each week.' },
        { name: 'Access control', line: 'Rules for what each agent may send without asking, who it may write to and which screens it may open, and one switch that pauses them all (from V2, May 2027).' },
        { name: 'One record', line: 'Every send, page, CRM change and approval lands in one event log RevOps can read.' },
      ],
      data: 'Ramp turned its AI SDR off because dozens of tools were writing to the same buyers from the same data. An agent that signs up as the prospect’s customer brings back what no shared database holds.',
      rules: 'The rep approves what goes to a buyer, and the agent says it’s an AI.',
    },
    scale: [
      { n: '1', who: 'A founder who sells' },
      { n: '50', who: 'One sales team' },
      { n: '500', who: 'Sellers at Ramp’s size' },
      { n: '10,000', who: 'Every seller at the largest companies' },
    ],
    north: 'From V3 in August 2027, 100,000 agents work at the same moment, and teams publish their own go-to-market blueprints when the store opens. Where it goes: a full team of agents beside every person who sells.',
    when: 'Email and browser from V1, Feb 2027; its own number from V2, May 2027',
    link: { label: 'AI agents for sales teams, role by role', to: '/use-cases/ai-agents-for-sales-teams' } as Cta,
  },

  ladder: {
    heading: 'From a task to an AI employee to a firm run on blueprints.',
    line: 'The same identity climbs without changing vendor. The person stays the judge: the blueprints carry their experience, and the agents run it at a scale no team could staff.',
    rungs: [
      {
        id: 'task',
        step: 'A task',
        title: 'One job, done end to end.',
        line: 'An agent with its own inbox, number and browser takes one job from the first email to the result, over days. Every step lands in the log.',
        when: 'Email and browser from V1, Feb 2027; texts from V2, May 2027',
      },
      {
        id: 'employee',
        step: 'An AI employee',
        title: 'Several blueprints on one agent.',
        line: 'Vendor invoice downloads, Payment chaser and Inbox agent on one agent make an accounts payable employee: one name suppliers know, one record the finance lead reads, and experience that makes each month’s close quicker than the last.',
        when: 'From V1; phone from V2, May 2027',
      },
      {
        id: 'firm',
        step: 'A firm',
        title: 'One owner, specialised agents, real contracts.',
        line: 'A software firm’s owner codifies how she scopes, builds, tests and releases into blueprints. Each specialist agent is invited into the client’s Slack, Jira and GitHub under its own work email, runs code in its sandbox, and its record is the timesheet. She takes more contracts and stays the reviewer. A production deploy waits for her.',
        when: 'From V2, May 2027 (sandboxes and access rules)',
      },
      {
        id: 'economy',
        step: 'An economy',
        title: 'Businesses built from blueprints.',
        line: 'A freelancer runs a service where a million leads a year each get an agent of their own, which follows up for weeks, then closes. She handles the exceptions. Agencies can run blueprints for clients under their own brand today. When the store opens, builders publish blueprints and set their price.',
        when: 'Agencies today; the store from V3, Aug 2027',
      },
    ],
    firm: {
      company: 'Northgate Labs · example',
      members: [
        { initials: 'MO', name: 'Maya Osei', role: 'Owner · reviews every change', agent: false },
        { initials: 'SC', name: 'scoping@northgate-labs.example', role: 'Scoping agent · writes the plan', agent: true },
        { initials: 'FE', name: 'frontend@northgate-labs.example', role: 'Front-end agent · opens pull requests', agent: true },
        { initials: 'QA', name: 'qa@northgate-labs.example', role: 'QA agent · staging only', agent: true },
        { initials: 'RE', name: 'release@northgate-labs.example', role: 'Release agent · deploys wait for Maya', agent: true },
      ],
      foot: 'Invited into each client’s tools under their own names, so the client can see, rule and remove each one.',
    },
    freelancer: {
      who: 'A freelancer’s lead service · example',
      count: '1,000,000',
      label: 'leads a year, one agent each',
      line: 'Each agent follows up its lead for weeks, from its own inbox and number, then closes. She handles the exceptions.',
    },
    store: {
      label: 'When the store opens · August 2027 · examples',
      listings: [
        { initials: 'CC', name: 'Claims document chaser', by: 'By a claims consultancy', line: 'Chases every claimant’s photos and forms until the file is complete', price: 'Its builder sets the price' },
        { initials: 'SL', name: 'Speed-to-lead callback', by: 'By a one-person agency', line: 'Calls every new lead within a minute and books the call', price: 'Its builder sets the price' },
        { initials: 'AP', name: 'Accounts payable employee', by: 'By a finance consultant', line: 'Invoices, payment chasing and supplier replies, on one agent', price: 'Its builder sets the price' },
      ],
      foot: 'Builders keep their price. Every run underneath bills Obsession, on one key.',
    },
    shopify: {
      text: 'Shopify let anyone open a store with no stock. In 2019, by its own report, its partners earned more than $6.9 billion while Shopify’s revenue passed $1.5 billion. Blueprints let anyone open a service business with no staff.',
      source: SRC.shopify,
    },
    apps: {
      title: 'Apps built on the pieces, and jobs nobody has listed yet.',
      line: 'Developers build whole products on the pieces: every user of an app gets an agent with its own inbox and number. Teams type a job in a sentence, such as “Every Monday, ask our 40 suppliers for new price lists and put the changes in our sheet”, and it becomes a blueprint. Most of the jobs people will run are ones nobody has listed yet.',
    },
  },

  beliefs: {
    heading: 'What we believe.',
    line: 'Ten beliefs we build on, from the pitch we gave investors and the use cases we mapped.',
    items: [
      { title: 'Every company will run AI agents beside its people.', line: 'IDC forecasts more than a billion agents actively deployed by 2029. Walmart has set out four super agents of its own.', source: SRC.idc },
      { title: 'Agents climb from a task to a role to a firm, on one identity.', line: 'A business climbs without changing vendor, from one job to an AI employee to a firm staffed by agents.' },
      { title: 'The bigger prize is services, not software.', line: 'About $3.8 trillion a year of US professional and administrative services, most of it done in inboxes, phone lines and portals.', source: SRC.census },
      { title: 'Better models make the equipment worth more.', line: 'A better model is a better worker, and every worker still needs an inbox, a number and logins of its own. Its experience stays with it when the model changes, so each job makes the next one better.' },
      { title: 'The labs own the inside. The outside has no owner.', line: 'Microsoft gives an agent an account inside the company. Customers, suppliers, portals and phone networks sit outside, where an agent works under its own name.', source: SRC.microsoft },
      { title: 'An agent needs credentials issued to it, never borrowed.', line: 'A borrowed login means nobody can tell who did what.' },
      { title: 'Anyone can open a service business with no staff.', line: 'Blueprints do for services what Shopify did for stores. The store opens with V3, August 2027.', source: SRC.shopify },
      { title: 'Work sticks when the agent becomes the staff, the gate or the record.', line: 'It holds the client’s invite, nothing ships until it passes, or its log is what the auditor reads.' },
      { title: 'Agents will be hired, ruled and stopped like staff.', line: 'An owner, rules on what each may open, contact and spend, and one switch that pauses a fleet: as designed, from V2, May 2027.' },
      { title: 'The destination is trust.', line: 'From 2028, an agent the people and websites it deals with can check, with its owner and record behind it, in line with the Accountable Agents Framework.', source: SRC.aaf },
    ],
  },

  scale: {
    heading: 'One agent or 100 million, on the same setup.',
    line: 'A persona costs nothing while it waits; you pay for the inbox and number it holds and the time it works. From V3, August 2027, 100,000 agents work at the same moment, and the rest sleep until an email, text or call wakes them.',
    steps: [
      { n: '1', who: 'A founder’s first agent, answering every enquiry' },
      { n: '100', who: 'A finance team’s vendor portals, each signed in for weeks' },
      { n: '10,000', who: 'A franchise network, one agent per location' },
      { n: '1 million', who: 'A freelancer’s leads in a year, one agent each' },
      { n: '100 million', who: 'A platform, one agent for every user of its app' },
    ],
  },

  rules: {
    heading: 'Accountable from the first action.',
    line: 'Today’s lines hold on every agent. The rules a company sets for its fleet arrive with V2.',
    today: {
      label: 'On every agent',
      items: [
        'It says it’s an AI when it talks to a person.',
        'It signs in only with the logins you give it.',
        'It works within the monthly spend limit you set on its key.',
        'Every step lands in the event log, dated, with the original.',
      ],
    },
    designed: {
      label: 'As designed, from V2 · May 2027',
      items: [
        'Every agent has an owner.',
        'Rules on what each team’s agents may open, contact and spend.',
        'Money above a line waits for a person.',
        'One switch pauses a whole fleet.',
      ],
    },
  },

  north: {
    heading: 'Where this goes: a full team of AI agents for every business.',
    line: 'From a 12-table kitchen to a company running 100,000 agents, each one trusted to act in the real world.',
    road: [
      { when: 'V1 · 24 Feb 2027', what: 'Email, the browser, the first blueprints and the event log' },
      { when: 'V2 · 24 May 2027', what: 'Phone, WhatsApp, sandboxes and access rules' },
      { when: 'V3 · 24 Aug 2027', what: '100,000 agents at once, and the blueprint store open to every builder' },
      { when: '2028 on', what: 'An identity anyone the agent deals with can check' },
    ],
  },

  start: {
    heading: 'Build one today, two ways.',
    dev: { title: 'With code', line: 'Create a persona with an inbox, a number and a browser in one call, through the API or MCP. Every event comes back to your webhook.', cta: { label: 'See the API and MCP', to: '/developers' } as Cta },
    team: { title: 'Without code', line: 'Pick a blueprint, or describe your job in a sentence. Obsession runs it, and the results land in the tools your team already uses.', cta: { label: 'Browse blueprints', to: '/blueprints' } as Cta },
    diy: 'You can build the same thing yourself: an email API, a phone provider, a browser vendor and a sandbox. That is four bills, four identities that don’t know each other, and no single record of what the agent did. Obsession is the same pieces under one persona, on one key and one bill.',
  },

  read: {
    heading: 'Every guide on super agents.',
    links: [
      { label: 'The future of AI agents: from tasks to roles to firms', to: '/blog/future-of-ai-agents' },
      { label: 'Service as software: what it means, the model and examples', to: '/blog/service-as-software' },
      { label: 'Types of AI agents for business: 10 jobs, with examples', to: '/blog/types-of-ai-agents-for-business' },
      { label: 'Best AI super agents in 2026, and how to build your own', to: '/blog/best-ai-super-agents' },
      { label: 'AI agents for sales teams: an agent beside every rep', to: '/use-cases/ai-agents-for-sales-teams' },
      { label: 'Obsession vs n8n', to: '/compare/obsession-vs-n8n' },
      { label: 'What is a super agent in AI?', to: SUPER_AGENT.path },
    ] as Cta[],
  },

  faq: {
    heading: 'Questions about super agents.',
    items: [
      {
        q: 'What is a super agent?',
        a: `${SUPER_AGENT.definition} In Obsession, an agent becomes a super agent when it can act as itself, with its own inbox, phone number and browser under one persona, and has a job to do.`,
        link: { label: 'Super agent, defined', to: SUPER_AGENT.path },
      },
      {
        q: 'How do I build an AI super agent?',
        a: 'Equip it, then give it the job. Developers create a persona with an inbox, a number and a browser in one call through the API or MCP. Teams that don’t code pick a blueprint, or describe their job in a sentence, and Obsession runs it. You can start on the Free plan with no credit card.',
        link: { label: 'Start building', to: '/developers' },
      },
      {
        q: 'What is the difference between an AI agent and a super agent?',
        a: 'Scope. An AI agent finishes a task in a chat. A super agent takes a whole job, plans the steps and keeps acting until it is done, often over days, with the people and websites outside the company.',
      },
      {
        q: 'Can several blueprints run on one agent?',
        a: 'Yes. Several blueprints on one agent make an AI employee, with one name the people it deals with know and one record its owner reads.',
        link: { label: 'Browse blueprints', to: '/blueprints' },
      },
      {
        q: 'How much does a super agent cost?',
        a: `An agent costs nothing while it waits. You pay for the pieces it uses: an inbox, a phone number, browser hours and sandbox time, on the Free plan, then ${planLine} with usage per piece.`,
        link: { label: 'See pricing', to: '/pricing' },
      },
    ],
  } satisfies Faq,

  final: {
    heading: 'Equip your first super agent, free.',
    capture: { kind: 'waitlist', source: 'super-agents', button: 'Start free', interest: 'any' },
  } satisfies Final,

  foot: 'Companies are named from their own published work, as of 30 November 2026. People and smaller companies in the pictures are examples.',
}
