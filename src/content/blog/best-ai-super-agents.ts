import type { BlogPost } from './types'

/* Super agents wave (_research/seo/super-agents-29nov/PLAN.md, wave 2, call 6; 30 Nov 2026): the best AI super agents.
   Primary "best ai super agents"; also "ai super agents free". "ai super agent builder" stays with /super-agents and the
   definition with /glossary/super-agent. Reader: someone choosing a super agent, or deciding whether to build one.
   Every other product is described only from its own pages, read on 30 Nov 2026. Prices in US dollars as listed.
   Pages that would not load for us (Genspark's pricing page, Manus's pricing page, ClickUp's help article) are not
   quoted: Genspark's plans come from its own membership page and Call for Me help page, ClickUp's from its pricing page
   and launch post, Manus's from its help article and docs (which give "from" prices and say to check the live page).
   Salesforce's English pricing page does not mention superagents; its definition is from its Korean superagents page.
   OpenAI's ChatGPT agent help page says the agent is no longer available and points to ChatGPT Work, so Work is the
   entry. Obsession is described only in the live site's words. Revised 30 Nov 2026 at Seun's word ("up to 50 rule ...
   show scale ... apps being built on Obsession ... a software dev company run by blueprint super agents ... one
   freelancer running 1,000,000 agents ... blueprints marketplace"): what only a built super agent does is said in its
   tense. Pieces, personas, blueprints started by API and white label for agencies (/agencies, Enterprise plan) are today;
   the access rule on production deploys is from V2 (24 May 2027); the blueprint store is dated to its opening in August
   2027 (V3), where builders set their price. The Shopify partner figure is Shopify's own report, as the pitch and
   /blog/future-of-ai-agents cite it. The software firm and every app, freelancer and agency are invented. The million
   is never priced; an idle persona costs nothing. No dashes, no blocks named. */

const SHOPIFY = 'https://www.shopify.com/partners/blog/Shopify-Global-Economic-Impact-Report'

const GENSPARK_PLANS = 'https://www.genspark.ai/helpcenter/membership-plans'
const GENSPARK_CALL = 'https://www.genspark.ai/helpcenter/call-for-me'
const CLICKUP_PRICING = 'https://clickup.com/pricing'
const CLICKUP_LAUNCH = 'https://clickup.com/blog/super-agents-launch/'
const SALESFORCE_PRICING = 'https://www.salesforce.com/agentforce/pricing/'
const SALESFORCE_SUPER = 'https://www.salesforce.com/kr/agentforce/ai-agents/superagents/'
const MANUS_HELP = 'https://help.manus.im/en/articles/11711111-what-is-the-current-membership-pricing-for-manus'
const MANUS_CLOUD = 'https://manus.im/features/cloud-computer'
const OPENAI_WORK = 'https://help.openai.com/en/articles/20001275-chatgpt-work-and-codex'

export const post: BlogPost = {
  slug: 'best-ai-super-agents',
  title: 'Best AI super agents in 2026, and how to build your own',
  dek: 'Genspark, ClickUp, Salesforce, Manus and ChatGPT Work compared on the jobs they finish, where they act, how long a job runs and what it costs. Then how to build a super agent that acts under its own name, from one agent to a million.',
  metaTitle: 'Best AI super agents in 2026, and how to build your own',
  description:
    'Best AI super agents compared: Genspark, ClickUp, Salesforce, Manus and ChatGPT Work, with free plans, prices and limits, plus how to build your own.',
  answer:
    'The best AI super agent depends on where the work lives. Obsession equips any super agent with an inbox, a phone number and a browser under one persona, with blueprints for ready jobs, so it can deal with customers and suppliers under its own name. Genspark and Manus suit one person who wants finished documents and research, ClickUp Super Agents suit a team in ClickUp, Salesforce suits companies on Salesforce, and ChatGPT Work suits people already in ChatGPT.',
  primaryKeyword: 'best ai super agents',
  keywords: ['best ai super agents', 'ai super agents free'],
  category: 'Build agent products',
  published: '2026-11-30',
  updated: '2026-12-07',
  readingMinutes: 13,
  authors: [
    { name: 'Seun Akinniranye', role: 'Cofounder' },
    { name: 'James Akinniranye', role: 'Cofounder' },
  ],
  hero: {
    art: {
      kind: 'flow',
      title: 'A job a super agent finishes',
            steps: [
        { label: 'Asks the surveyor by email', detail: 'From its own address at Larkfield Lettings', tone: 'ok' },
        { label: 'Takes the portal’s code by text', detail: 'On its own number', tone: 'ok' },
        { label: 'Books the slot in a browser', detail: 'Signed in with the login it was given', tone: 'ok' },
        { label: 'Waits two days for the reply', detail: 'Asleep and free until it arrives', tone: 'late' },
        { label: 'Every step on one record', detail: 'Dated, with the email and screenshot', tone: 'info' },
      ],
      foot: 'An example: Larkfield Lettings and its surveyor are invented.',
    },
  },

  blocks: [
    {
      kind: 'p',
      text: 'Genspark, ClickUp, Salesforce, Manus and ChatGPT all sell what they call a super agent: an agent that plans a whole job and uses tools or other agents to finish it. All five are real products you can use today. A planner still needs equipment to act outside its own app: an inbox that gets replies, a phone number, a browser that stays signed in, and a record. Obsession supplies that equipment: an inbox, a number and a browser under one persona.',
    },
    {
      kind: 'p',
      text: 'The definition we use is the general one: ' +
        'a [super agent](/glossary/super-agent) is an AI agent that takes on a whole job, not a single task. It plans the steps, uses tools or other agents to do them, and keeps acting until the job is done. Here are the products people call super agents, compared, and then what it takes to build one of your own. [The whole argument is on one page](/super-agents).',
    },

    { kind: 'h2', id: 'picks', text: 'The best AI super agent, by job' },
    {
      kind: 'list',
      items: [
        '**Best for an agent that deals with customers and suppliers under its own name:** [Obsession](/blueprints), because it gives any agent an inbox, a number and a browser under one persona, with blueprints for ready jobs.',
        '**Best for one person who wants finished documents and research:** Genspark or Manus, because each produces finished outputs from one prompt.',
        '**Best for teams already in ClickUp:** ClickUp Super Agents, because they know your tasks and Docs.',
        '**Best for Salesforce customers:** Salesforce Agentforce, because one coordinating agent fronts specialist agents.',
        '**Best for people already in ChatGPT:** ChatGPT Work, because it makes documents with triggers from Gmail and Slack.',
      ],
    },

    { kind: 'h2', id: 'criteria', text: 'What separates one super agent from another' },
    {
      kind: 'list',
      items: [
        '**What jobs does it finish?** Some produce a finished deliverable: a slide deck, a spreadsheet, a report. Others own a recurring job inside one product, such as a project update or a support queue.',
        '**Where does it act?** Inside its own app and the tools connected to it, or out in email, on the phone and on the web under a name of its own.',
        '**How long can a job run?** A task that finishes in minutes, one that runs on a schedule, or one that stays open for days and wakes when someone replies.',
        '**What does it cost, and is there a free plan?** Plans count credits, messages or conversations, so the same job can cost very different amounts.',
      ],
    },
    {
      kind: 'p',
      text: 'Each product is described from its own pages, as listed on 30 November 2026. Prices are in US dollars as listed, and plans change often, so check the page before you buy.',
    },

    { kind: 'h2', id: 'products', text: 'The super agents people use today' },

    { kind: 'h3', id: 'genspark', text: 'Genspark Super Agent' },
    {
      kind: 'p',
      text: '[Genspark’s membership page](' +
        GENSPARK_PLANS +
        ') lists a Free plan with 100 credits a day, up to a lifetime limit, then Plus from $24.99 a month ($19.99 billed annually) with from 10,000 credits, Pro from $249.99 ($199.99 annually) with from 125,000, and Team at $40 a seat. Its [Call for Me](' +
        GENSPARK_CALL +
        ') feature has the agent phone a business for you, hold the conversation and return a transcript and summary. Each connected call costs a flat 500 credits, calls need a paid plan beyond one test call to your own number, and marketing and sales calls are not allowed.',
    },
    {
      kind: 'list',
      items: [
        '**What it does well:** a wide set of finished outputs from one prompt, and phone calls made on your behalf.',
        '**Where it stops:** a call is one task you start. The pages we read do not describe an agent with its own number that people call back.',
        '**Best for:** one person who wants research, documents and the occasional errand done.',
      ],
    },

    { kind: 'h3', id: 'clickup', text: 'ClickUp Super Agents' },
    {
      kind: 'p',
      text: '[ClickUp announced Super Agents](' +
        CLICKUP_LAUNCH +
        ') on 28 December 2025 as AI coworkers built into the workspace. You message them, mention them in a task, Doc or Chat, or assign them tasks, and they run on schedules and triggers. They ask a person before high-impact actions such as sending an email. [ClickUp’s pricing page](' +
        CLICKUP_PRICING +
        ') lists a Free Forever plan at $0, Core at $9 a user a month billed yearly and Business at $17; Super Agents draw on AI credits at $0.001 each, with top-ups at $10 for 10,000.',
    },
    {
      kind: 'list',
      items: [
        '**What it does well:** it knows your tasks, Docs and project history, so a status report or a triage takes no setup.',
        '**Where it stops:** it works inside your workspace and the apps connected to it, as part of ClickUp.',
        '**Best for:** a team that already runs its work in ClickUp.',
      ],
    },

    { kind: 'h3', id: 'salesforce', text: 'Salesforce Agentforce superagents' },
    {
      kind: 'p',
      text: '[Salesforce’s superagents page](' +
        SALESFORCE_SUPER +
        ') describes a superagent as one point of contact that gathers inquiries from every channel and hands subtasks to specialist agents, keeping the context across the handoffs. [Agentforce pricing](' +
        SALESFORCE_PRICING +
        ') lists Flex Credits at $500 per 100,000, with 20 credits for an agent action, or $2 per conversation for customer-facing agents. A $5-a-user licence needs Flex Credits, and Salesforce Foundations is listed at $0 as a free start.',
    },
    {
      kind: 'list',
      items: [
        '**What it does well:** a coordinated team of agents on your CRM data, with sales, service and marketing examples.',
        '**Where it stops:** it works on Salesforce’s platform and its channels, and is built for companies already on it.',
        '**Best for:** a business that runs sales and service on Salesforce.',
      ],
    },

    { kind: 'h3', id: 'manus', text: 'Manus' },
    {
      kind: 'p',
      text: '[Manus’s help article](' +
        MANUS_HELP +
        ') lists a Free plan at $0 with 300 refresh credits a day and one task at a time, Pro from $20 a month with from 4,000 credits and 20 tasks at once, and Team from $20 a seat. It says to confirm figures on the live pricing page. Each task runs in its own cloud virtual machine, and a separate [Cloud Computer](' +
        MANUS_CLOUD +
        ') subscription keeps a machine running around the clock for bots and scripts.',
    },
    {
      kind: 'list',
      items: [
        '**What it does well:** many tasks at once, in the background, and a machine that stays on.',
        '**Where it stops:** the pages we read describe work done on its own virtual computer, not an identity of its own with an inbox and number others reply to.',
        '**Best for:** one person or a small team running research and build tasks in parallel.',
      ],
    },

    { kind: 'h3', id: 'chatgpt', text: 'ChatGPT Work' },
    {
      kind: 'p',
      text: 'OpenAI’s earlier browsing agent has been replaced. [ChatGPT Work](' +
        OPENAI_WORK +
        ') is an agent for longer, multi-step work and finished deliverables. It uses connected apps and a browser, runs cloud tasks you can schedule or set to monitor for changes, and starts from new Gmail messages, Slack channel messages or GitHub activity. It is included with Plus, Pro and Business plans; the page gives no price for Work itself, and usage is counted against a five-hour and a weekly allowance.',
    },
    {
      kind: 'list',
      items: [
        '**What it does well:** documents, spreadsheets and reports, with triggers from your own mail and chat.',
        '**Where it stops:** it acts through your connected apps and its browser, on your behalf.',
        '**Best for:** people who already work in ChatGPT.',
      ],
    },

    { kind: 'h2', id: 'compare', text: 'The options side by side', compare: true },
    {
      kind: 'p',
      text: 'We make Obsession, so every other option is described from its provider’s own pages as of 30 November 2026.',
    },
    {
      kind: 'table',
      compare: true,
      caption: 'AI super agents compared, with the free plan and entry price each page lists.',
      cols: ['Option', 'What it does well', 'Price', 'Where it stops', 'Best for'],
      rows: [
        [
          'Obsession (ours): [Email](/email), [Phone](/phone), [Browser](/browser), [Blueprints](/blueprints)',
          'Equips any agent to act under its own inbox, number and browser, with jobs as blueprints and every step on one record',
          'Free, then $20, $99 or $499 a month; usage per piece',
          'Not an agent itself: it equips yours, or runs a blueprint',
          'An agent that deals with customers and suppliers under its own name',
        ],
        ['Genspark Super Agent: documents, research, phone calls', 'Finished outputs from one prompt; calls on your behalf', 'Free 100 credits a day; Plus from $24.99 a month', 'Each call is a task you start; no sales calls', 'One person'],
        ['ClickUp Super Agents: work inside ClickUp', 'Knows your tasks and Docs; runs on schedules', 'Free Forever; Core $9 a user annual; credits $0.001', 'Lives in your workspace', 'Teams on ClickUp'],
        ['Salesforce Agentforce: a coordinating superagent', 'One front door over specialist agents', '$2 a conversation or $500 per 100,000 Flex Credits', 'Built on Salesforce', 'Salesforce customers'],
        ['Manus: background tasks and a Cloud Computer', 'Parallel tasks; a machine that stays on', 'Free 300 credits a day; Pro from $20 a month', 'Works on its own virtual computer', 'Research and build tasks'],
        ['ChatGPT Work: deliverables and triggered tasks', 'Documents, with triggers from Gmail and Slack', 'Included with Plus, Pro and Business; no price listed for Work', 'Acts through your connected apps', 'People in ChatGPT'],
      ],
    },

    { kind: 'h2', id: 'free', text: 'Which have a free plan' },
    {
      kind: 'list',
      items: [
        '**Genspark:** Free, 100 credits a day up to a lifetime limit, with one test call.',
        '**ClickUp:** Free Forever at $0; Super Agents use AI credits on every plan.',
        '**Salesforce:** Salesforce Foundations at $0 as a way to start with Agentforce.',
        '**Manus:** Free, 300 credits a day for simple questions, one task at a time.',
        '**ChatGPT Work:** no Free plan; it needs a paid plan.',
        '**Obsession:** Free, with 3 inboxes, a number and 10 browser hours; Developer is $20 a month.',
      ],
    },

    { kind: 'h2', id: 'gap', text: 'Each one acts for its user, from inside its own product' },
    {
      kind: 'p',
      text: 'Read the five pages side by side and a pattern shows, as it does for the [agent builders](/blog/best-ai-agent-builders). Genspark, Manus and ChatGPT Work act for the one person who asked, from a chat: a call placed for you, a task on a cloud computer, a report from your connected apps. ClickUp’s Super Agents act for a team inside its workspace. Salesforce’s superagent answers a company’s customers through that company’s own channels on Salesforce.',
    },
    {
      kind: 'p',
      text: 'Each is the right design for the work it was built for. None of the five pages we read describes an agent with an address and a phone number of its own. That is what people and websites outside your company deal with, for weeks at a time.',
    },
    {
      kind: 'p',
      text: 'A supplier replies to an address. A portal sends its sign-in code to a number. A candidate texts back two days later. For any of those to reach the agent, the agent needs an identity of its own and a record of who did what. That is the part a planner leaves out, and it is what lets a super agent finish a job out in the world.',
    },

    { kind: 'h2', id: 'build', text: 'How to build your own super agent' },
    {
      kind: 'p',
      text: 'Building one takes three steps, in this order. You can start with the agent you already have, whether it runs on Claude, ChatGPT, Gemini, an open model or your own code.',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**Equip it.** An inbox, a US or UK number, messaging and a browser, under one persona so they act as one. A sign-in code that arrives by text reaches the same agent whose browser is waiting at the login page.',
        '**Give it the job.** Pick a blueprint, or describe the job in your own words. A blueprint packages one job with the agent that does it: when it runs, where it works, what it does and where results go.',
        '**Keep the record.** Every email, text, call and page lands in one event log, dated, with the original behind it, and results reach Slack, a CRM, a sheet or a PDF.',
      ],
    },
    {
      kind: 'p',
      text: 'Two ways to start. With code, one call creates a persona and sends each event to your webhook ([developers](/developers)). Without code, pick a blueprint or describe your own job ([no code](/no-code)).',
    },

    { kind: 'h2', id: 'obsession', text: 'One agent, one identity, every piece the job needs' },
    {
      kind: 'p',
      text: 'Obsession is the toolkit that makes an agent a super agent. It equips the agent you choose, whichever model runs it. An agent’s [persona](/personas) gives it a name, an inbox, a US or UK number, messaging (iMessage, WhatsApp, Slack and Telegram) and a cloud browser whose sessions keep their logins between runs. The agent signs in only with the logins you give it, says it is an AI when it talks to a person, and works within the monthly spend limit you set on its key.',
    },
    {
      kind: 'p',
      text: 'Most teams assemble this from four vendors: an email API, a phone API, a cloud browser and a sandbox, each with its own key, bill and log. The seams are where a job breaks, because the code arrives at one vendor while the browser waits at another. On one persona it is one key, one bill and one event log, and a persona costs nothing while it waits and wakes in about 50 ms. If a job needs only one piece, a single specialist can be enough ([the side-by-side](/compare/agentmail-twilio-browserbase-e2b)).',
    },
    {
      kind: 'p',
      text: 'At list rates an inbox is $0.50 a month and a US or UK number $2. A business running 1,000 agents pays about $2,500 a month for both, and the same key runs a million agents, each persona free while it waits. Texts are $0.015, calls $0.012 a minute and a browser hour $0.10 ([every rate](/pricing/rates)).',
    },

    { kind: 'desk', desk: 'signature', caption: 'An illustration. One super agent with its own inbox, number, browser and sandbox, under one persona, doing one job over two days. Larkfield and Northwind are examples.' },

    { kind: 'h2', id: 'only', text: 'What people build with a super agent of their own' },
    {
      kind: 'p',
      text: 'An agent with an identity of its own can hold a job open for weeks, carry several jobs under one name and run at the size of a business. So what people build with it is a business: an app, a firm, a fleet or an agency.',
    },

    { kind: 'h3', id: 'app', text: 'An app where every user gets an agent of their own' },
    {
      kind: 'p',
      text: 'Build an app on the pieces and every user gets an agent of their own, with its own inbox and number, created in one call. A home services app, for example, could give each of its tradespeople an agent that answers their leads, follows up their quotes and chases their invoices. That is three blueprints on one name, each started with one call.',
    },
    {
      kind: 'p',
      text: 'The app pays one bill for every agent, and each persona costs nothing while it waits for a customer to reply. Whether the app has a hundred users or ten million, every user’s conversations stay on that user’s own record.',
    },

    { kind: 'h3', id: 'firm', text: 'A firm run on blueprints, with one owner as the judge' },
    {
      kind: 'p',
      text: 'A software development firm with one owner can write each of the owner’s skills as a blueprint (scoping, front-end work, QA, releases) and run each on a specialist agent. Every agent is invited into the client’s Slack, Jira and GitHub under its own work email. It signs in with codes sent to its own number, runs code in its own sandbox, and its record is the timesheet the client reads.',
    },
    {
      kind: 'p',
      text: 'The agents carry the owner’s experience to more clients than one person could serve, and the owner keeps the hard calls. From V2 (May 2027), an access rule holds every production deploy until a person approves it. The full example is in [types of AI agents for business](/blog/types-of-ai-agents-for-business).',
    },

    { kind: 'h3', id: 'million', text: 'One freelancer, a million agents' },
    {
      kind: 'p',
      text: 'Obsession is built for millions of agents, and each persona is free while it waits and awake about 50 ms after a message lands. A freelancer who sells candidate follow-up to recruiters can give every candidate their own agent, with its own address and number and a thread that stays open for weeks.',
    },
    {
      kind: 'p',
      text: 'At a million candidates that is a million agents, each asleep until a candidate replies, all run by one person from one key and one bill. The freelancer runs the service, and the agents send every follow-up.',
    },

    { kind: 'h3', id: 'brand', text: 'Blueprints for your clients, under your own brand' },
    {
      kind: 'p',
      text: 'An agency can run Obsession’s blueprints for its clients under its own brand today. Each client gets an account, a dashboard and reports with the agency’s name and logo, sent from the agency’s own address. The agency pays for what each blueprint’s runs use, at list rates, and sets its own price to clients. White label comes with the Enterprise plan ([for agencies](/agencies)).',
    },

    { kind: 'h3', id: 'store', text: 'Your own blueprints, sold to other businesses' },
    {
      kind: 'p',
      text: 'When the blueprint store opens in August 2027, builders publish the blueprints they write and set their own price, and every run underneath bills on Obsession. The software firm can sell the way it ships a release. A consultant can sell the way they run a claims file or a hiring round.',
    },
    {
      kind: 'p',
      text: 'Shopify showed what that does to an economy. By Shopify’s own report, [its partners earned more than $6.9 billion in 2019](' +
        SHOPIFY +
        '), against Shopify’s own revenue of just over $1.5 billion. The people who built on Shopify earned several times what Shopify did, and blueprints open the same chance to anyone who knows a job well.',
    },

    { kind: 'p', text: 'The one sales teams ask about most is an agent beside every seller. Ramp, Vercel, LangChain, Deel and Zapier each built one for their own reps, with their own engineers ([Unify’s Ramp teardown](https://www.unifygtm.com/the-jump/ramp-teardown); [a study of 11 growth-stage companies](https://www.thesignal.club/p/9-lessons-from-11-growth-stage-companies)). Built on Obsession, each seller’s agent has its own inbox and browser, catches every reply, brings the rest of the buying group into the thread and keeps the CRM current, and the rep approves each send. One founder who sells or 10,000 sellers, on the same setup.' },

    {
      kind: 'cta',
      text: 'Give the agent you have its own inbox, phone number and browser under one identity. Free plan, no credit card.',
      to: '/developers#join',
      label: 'Start free',
    },

    { kind: 'h2', id: 'choose', text: 'Which to choose' },
    {
      kind: 'list',
      items: [
        '**You want documents and research from one prompt:** Genspark or Manus.',
        '**Your team already runs in ClickUp or Salesforce:** its own super agents, which know your data.',
        '**You already work in ChatGPT:** ChatGPT Work.',
        '**The job involves suppliers, customers or portals outside your company:** an agent with an identity of its own, built on Obsession.',
        '**You would rather not build:** pick a [blueprint](/blueprints) and the agent and its pieces are set up for you.',
        '**You want several jobs on one agent:** that is [an AI employee](/blog/ai-employees), built from several blueprints.',
        '**You want to sell a service run by agents:** run blueprints for your clients under your own brand ([for agencies](/agencies)).',
      ],
    },

    {
      kind: 'faq',
      items: [
        {
          q: 'What is the best AI super agent?',
          a: 'It depends on where the work lives. Genspark and Manus suit one person who wants finished research and documents, ClickUp suits teams in ClickUp, Salesforce suits Salesforce customers, and ChatGPT Work suits people in ChatGPT. For jobs that involve people outside your company, build an agent with its own inbox, number and browser.',
        },
        {
          q: 'Is there a free AI super agent?',
          a: 'Genspark lists a Free plan with 100 credits a day. Manus lists a Free plan with 300 credits a day. ClickUp lists Free Forever, where Super Agents draw on AI credits. Salesforce lists Foundations at $0. Obsession’s Free plan gives an agent 3 inboxes, a number and 10 browser hours.',
          link: { label: 'Obsession pricing', to: '/pricing' },
        },
        {
          q: 'What is the difference between an AI agent and a super agent?',
          a: 'An AI agent handles a task. A super agent takes on a whole job, plans the steps, uses tools or other agents, and keeps acting until the job is done.',
          link: { label: 'Super agent, defined', to: '/glossary/super-agent' },
        },
        {
          q: 'Can I build my own super agent?',
          a: 'Yes. Take any agent, equip it with its own inbox, phone number and browser under one persona, and give it a job as a blueprint. It then does the job under its own name, and every step lands on one record.',
          link: { label: 'How to build one', to: '/super-agents' },
        },
        {
          q: 'Is Obsession a super agent?',
          a: 'Obsession is what turns an agent into a super agent. It gives any agent, whichever model runs it, its own inbox, phone number and browser under one persona, gives it a job as a blueprint, and keeps every step on one record. Any team can pick a blueprint instead, and Obsession runs the job for it.',
        },
        {
          q: 'Can I sell a service run by super agents?',
          a: 'Yes. Agencies run Obsession’s blueprints for their clients under their own brand today, with an account, a dashboard and branded reports for each client, at a price they set. When the blueprint store opens in August 2027, builders can also publish their own blueprints for any business to install.',
          link: { label: 'For agencies', to: '/agencies' },
        },
        {
          q: 'How many agents can one person run on Obsession?',
          a: 'Obsession is built for millions of agents. Each persona is free while it waits and wakes in about 50 ms when a message lands. One person can run a service where every client or lead has an agent of its own.',
        },
      ],
    },
    {
      kind: 'note',
      title: 'How we checked this',
      text: 'Every line about another company comes from that company’s own pricing, help or product pages, as listed on 30 November 2026, with prices in US dollars as listed. Where a page did not load or lists no price, we say so or leave it out. We did not run the products. Salesforce’s English pricing page does not mention superagents, so its definition comes from its Korean superagents page.',
    },
  ],

  sources: [
    { title: 'Ramp teardown', publisher: 'Unify', url: 'https://www.unifygtm.com/the-jump/ramp-teardown' },
    { title: '9 lessons from 11 growth-stage companies', publisher: 'The Signal', url: 'https://www.thesignal.club/p/9-lessons-from-11-growth-stage-companies', date: '2026-03-19' },
    { title: 'Membership plans', publisher: 'Genspark', url: GENSPARK_PLANS, date: '2026-11-30' },
    { title: 'Call For Me', publisher: 'Genspark', url: GENSPARK_CALL, date: '2026-11-30' },
    { title: 'Pricing', publisher: 'ClickUp', url: CLICKUP_PRICING, date: '2026-11-30' },
    { title: 'Introducing ClickUp Super Agents', publisher: 'ClickUp', url: CLICKUP_LAUNCH, date: '2025-12-28' },
    { title: 'Agentforce pricing', publisher: 'Salesforce', url: SALESFORCE_PRICING, date: '2026-11-30' },
    { title: 'AI superagents', publisher: 'Salesforce', url: SALESFORCE_SUPER, date: '2026-11-30' },
    { title: 'What is the current membership pricing for Manus', publisher: 'Manus', url: MANUS_HELP, date: '2026-11-30' },
    { title: 'Cloud Computer', publisher: 'Manus', url: MANUS_CLOUD, date: '2026-11-30' },
    { title: 'ChatGPT Work and Codex', publisher: 'OpenAI', url: OPENAI_WORK, date: '2026-11-30' },
    { title: 'Shopify Global Economic Impact Report', publisher: 'Shopify', url: SHOPIFY },
  ],

  related: [
    '/super-agents',
    '/glossary/super-agent',
    '/blueprints',
    'recipe:inbox-agent',
    'recipe:document-chaser',
    'ai-employees',
    'types-of-ai-agents-for-business',
  ],
}
