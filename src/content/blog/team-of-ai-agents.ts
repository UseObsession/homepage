import type { BlogPost } from './types'

/* Wave 1, post 5 of the authority plan of 6 Dec 2026 (_research/seo/gsc-trends-6dec/PLAN.md; WRITER_BRIEF.md, writer A).
   The north star in a reader's terms: how a business staffs a team of AI agents, job by job. Primary "team of ai agents";
   Google suggests "build team of ai agents", "create team of ai agents" and "manage a team of ai agents" (6 Dec 2026).
   Readers: founders and operations leads at companies of 10 to 500 people. Read on 7 December 2026, each on its own
   page: CrewAI's Crews docs ("a collaborative group of agents working together to achieve a set of tasks"; sequential
   and hierarchical processes, a manager agent); LangChain's Multi-agent docs (subagents, handoffs, router, custom
   LangGraph workflows; a single agent with suitable tools often does as well); AutoGen's Teams tutorial ("a group of
   agents that work together to achieve a common goal"; RoundRobinGroupChat, SelectorGroupChat, Swarm; start with a single
   agent); BLS, food and beverage serving workers (hosts and hostesses median $15.00 an hour, May 2025; page modified
   27 Aug 2026); BLS, secretaries and administrative assistants (median $48,310 a year, May 2025; page modified
   30 Nov 2026).
   Prices from src/lib/pricing/pricing.json (v2026-11-22.3) through the pricing engine: inbox $0.50 a month, emails $0.40
   per 1,000, US number $2 a month, texts $0.015, calls $0.012 a minute plus $0.0676 for a persona's own voice ($0.0796 a
   spoken minute), browser $0.10 an hour, sandbox $0.12 an active vCPU hour, US texting registration $25 once and $17 a
   month per campaign (counted toward a plan's covered usage), model tokens from $0.975 per million input tokens.
   The restaurant's month: bookings 0.50 + 2.00 + 0.20 + 6.00 + 19.90 = 28.60; supplies 0.50 + 0.08 + 1.00 = 1.58;
   reviews 0.50 + 0.04 + 2.00 = 2.54; staffing 2.00 + 4.50 = 6.50; forecast 0.50 + 0.012 + 0.60 = 1.11; one Mixed texting
   campaign 17.00 (per /blog/10dlc-registration, a Mixed campaign covers 2 to 5 uses); pieces 57.33. The firm's month:
   front desk 0.50 + 2.00 + 0.60 + 3.00 + 23.88 = 29.98; new enquiries 0.50 + 2.00 + 0.16 + 4.50 + 11.94 = 19.10;
   documents 0.50 + 0.48 + 1.50 = 2.48; payments 0.50 + 2.00 + 0.32 + 3.00 = 5.82; research 0.50 + 0.04 + 3.00 = 3.54;
   month-end 0.50 + 0.02 + 1.20 = 1.72; campaign 17.00; pieces 79.64.
   Model tokens (reality room, 7 Dec 2026: the headline left out its biggest line), priced as engine.js usagePieces does:
   Gemini 3.8 Flash at list plus 30% ($0.975 in, $0.0975 cached, $4.875 out per million), 55% of input cached
   (primitives.models.cacheShare), so input blends to $0.492375 per million. Per unit: a wake (primitives.wake, 20,000
   in, 1,000 out) $0.0147225; a call minute (phone.callTokensPerMinute, 15,000 in, 300 out) $0.008848; a browser minute
   (primitives.visits, the measured 0.184M in and 1.77k out) $0.099226, about $5.95 a browser hour. Wakes are taken as
   one for every two emails or texts (a message received and its reply). Restaurant: bookings 450 wakes 6.63 + 250 call
   min 2.21 = 8.84; supplies 100 wakes 1.47 + 600 browser min 59.54 = 61.01; reviews 50 wakes 0.74 + 1,200 browser min
   119.07 = 119.81; staffing 150 wakes 2.21; forecast 15 wakes 0.22; model use 192.09 (rows), 192.08 exact; all in
   249.41 to 249.42. Developer bills 249.41; Startup 99 + (249.41 - 111) = 237.41; own model key: 57.33 on Developer.
   Bookings alone 28.60 + 8.84 = 37.44, about 2.5 host hours at $15. Firm: front desk 850 wakes 12.51 + 300 call min
   2.65 = 15.17; enquiries 350 wakes 5.15 + 150 min 1.33 = 6.48; documents 600 wakes 8.83 + 900 browser min 89.30 =
   98.14; payments 500 wakes 7.36; research 50 wakes 0.74 + 1,800 browser min 178.61 = 179.34; month-end 25 wakes 0.37;
   model use 306.86; all in 386.50; Startup 99 + (386.50 - 111) = 374.50. 240 sites: pieces 13,759.68 + model use
   46,099.46 = 59,859.14 a month, about 718,300 a year.
   Larkfield Bistro and Hartwell Advisory are invented. The super agent sentence paraphrases SUPER_AGENT.definition in
   src/content/glossary.ts (the tracker post quotes it). British English, no dashes. */

const CREWAI = 'https://docs.crewai.com/en/concepts/crews'
const LANGCHAIN = 'https://docs.langchain.com/oss/python/multi-agent'
const AUTOGEN = 'https://microsoft.github.io/autogen/stable/user-guide/agentchat-user-guide/tutorial/teams.html'
const BLS_HOSTS = 'https://www.bls.gov/ooh/food-preparation-and-serving/food-and-beverage-serving-and-related-workers.htm'
const BLS_ADMIN = 'https://www.bls.gov/ooh/office-and-administrative-support/secretaries-and-administrative-assistants.htm'

export const post: BlogPost = {
  slug: 'team-of-ai-agents',
  title: 'Team of AI agents: how to build one, job by job, and what it costs',
  dek: 'Start from the jobs your business repeats every week, then give each one an agent with its own email address or phone number. Two teams worked through, a 12-table restaurant and a 50-person firm, with the month priced at list rates.',
  metaTitle: 'Team of AI agents: how a business builds one, with costs',
  description:
    'How a business builds a team of AI agents: one agent per job, roles for a restaurant and a 50-person firm, handoffs, and the monthly cost at list rates.',
  answer:
    'A team of AI agents is several agents that each own one job in a business, such as bookings or chasing invoices, and hand work to each other and to people. Obsession gives each agent its own inbox, number and browser so replies reach the agent that owns the job; CrewAI, LangGraph and AutoGen coordinate agents inside one program. At list rates, five agents for a 12-table restaurant come to about $249 a month: $57 for the pieces plus about $192 of model use.',
  primaryKeyword: 'team of ai agents',
  keywords: ['build a team of ai agents', 'create a team of ai agents', 'ai workforce'],
  category: 'Answer every customer',
  published: '2026-12-07',
  updated: '2026-12-07',
  readingMinutes: 12,
  authors: [
    { name: 'Seun Akinniranye', role: 'Cofounder' },
    { name: 'James Akinniranye', role: 'Cofounder' },
  ],
  hero: {
    art: {
      kind: 'log',
      title: 'Friday 5pm at a 12-table restaurant',
      who: 'Five agents at larkfield-bistro.example',
      rows: [
        { time: '16:58', text: 'Bookings agent', detail: 'A guest emails for 8 at 19:30; 19:45 offered, signed as an AI assistant', tone: 'info' },
        { time: '17:00', text: 'Forecast agent', detail: 'Covers now 96, up from 78; forecast emailed to supplies and staffing', tone: 'info' },
        { time: '17:02', text: 'Staffing agent', detail: 'Texts two servers on the rota about an extra shift', tone: 'info' },
        { time: '17:09', text: 'Staffing agent', detail: 'Maya confirms 18:00 to close; rota updated', tone: 'ok' },
        { time: '17:15', text: 'Supplies agent', detail: 'Adds 4 kg of salmon to Saturday’s supplier order, inside its card limit', tone: 'ok' },
        { time: '17:30', text: 'Reviews agent', detail: 'Reply to a 3-star review drafted; waits for the owner', tone: 'late' },
      ],
      foot: 'Example: five agents hand work to each other and to the owner, and every step lands in one event log. Larkfield Bistro is invented.',
    },
  },

  blocks: [
    {
      kind: 'p',
      text: 'A team of AI agents is a set of agents that each own one job in your business and hand work to each other and to people. You staff it the way you would staff a new site. List the jobs that repeat every week and give each job one agent. Each agent gets its own email address or phone number, so a reply or a call reaches the agent that owns the job.',
    },
    {
      kind: 'p',
      text: 'The two teams worked through here are a 12-table restaurant with five agents and a 50-person accounting and advisory firm with six. Obsession, which we make, gives each of those agents its own inbox, number and browser under one identity. Every action lands in one event log. At list rates, model use included, the restaurant’s five agents cost about $249 a month and the firm’s six about $386.',
    },

    { kind: 'h2', id: 'picks', text: 'Teams of AI agents, by job' },
    {
      kind: 'list',
      items: [
        '**Best for a team that deals with guests, clients and suppliers:** Obsession, because each agent gets its own inbox, number or browser and every action lands in one event log.',
        '**Best for a team without engineers:** Obsession’s blueprints, because each job runs ready-made, with results in Slack, a sheet or your CRM.',
        '**Best for agents that work together inside your own code:** CrewAI, because a crew gives each agent a role and a goal and runs tasks in order or under a manager agent.',
        '**Best for custom control flow between agents:** LangGraph, because LangChain’s documentation gives subagents, handoffs and routers you wire into your own graph.',
        '**Best for agents that work a problem in conversation:** AutoGen, because its teams take turns in a group chat or let a model pick the next speaker.',
      ],
    },

    { kind: 'h2', id: 'what', text: 'What a team of AI agents is' },
    {
      kind: 'p',
      text: `The phrase comes from the frameworks developers use to build agents. [CrewAI’s documentation](${CREWAI}) defines a crew as “a collaborative group of agents working together to achieve a set of tasks”. A crew runs its tasks in sequence or under a manager agent that delegates and checks the work. [AutoGen’s documentation](${AUTOGEN}) calls a team “a group of agents that work together to achieve a common goal”. [LangChain’s documentation](${LANGCHAIN}) describes subagents, handoffs and routers built with LangGraph.`,
    },
    {
      kind: 'p',
      text: 'In those frameworks the agents talk to each other inside one program, on one developer’s machine or server. A team that runs a business also talks to people outside it: guests who book, suppliers who reply, staff who swap shifts, clients who send documents. Each of those people needs an address or a number to reach, and each reply has to arrive at the agent that asked.',
    },
    {
      kind: 'p',
      text: 'An agent that holds a whole job and acts as itself is what we call a super agent. It works out the steps the job needs, carries them out with tools or other agents, and keeps going until the job is finished. A team of AI agents is several of them, one per job, as [the definition](/glossary/super-agent) and [the super agents thesis](/super-agents) set out.',
    },

    { kind: 'h2', id: 'jobs', text: 'Start from the jobs, then add the agents' },
    {
      kind: 'p',
      text: 'A job makes a good agent when it repeats every week, has a clear start and a clear finish, and touches someone outside the business. Write each one the way you would brief a new starter:',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**What starts it:** a guest’s email, a supplier’s invoice, a new client, 08:00 every Monday.',
        '**What done looks like:** a table booked and confirmed, an order placed, every document in.',
        '**What it never does:** refunds, price changes, legal or tax answers, anything with a new supplier.',
        '**Who it hands over to:** one named person, such as the manager, the chef or the partner on the account.',
        '**What it needs to reach people:** an address if it emails, a number if it texts or calls, a browser if it signs in to a portal.',
      ],
    },
    {
      kind: 'p',
      text: 'Give each job its own agent. AutoGen’s documentation advises starting with a single agent and moving to a team when one proves inadequate, and LangChain’s notes that one agent with the right tools often does as well. A business team follows the same rule: one agent per job keeps each agent’s rules short and its log easy to read.',
    },

    { kind: 'h2', id: 'restaurant', text: 'A team for a 12-table restaurant' },
    {
      kind: 'p',
      text: 'An independent restaurant runs on five jobs that fill an owner’s week: bookings, the forecast, supplier orders, the rota and reviews. Each becomes an agent, and each agent works through the pieces its job needs. [AI agents for restaurants](/blog/ai-agent-for-restaurants) goes deeper on the bookings and phone side.',
    },
    {
      kind: 'table',
      caption: 'Example team for an invented 12-table restaurant, Larkfield Bistro: five agents, one owner',
      cols: ['Agent', 'Its job', 'What starts it', 'Pieces it uses', 'Hands to'],
      rows: [
        ['Bookings', 'Answers booking emails, calls and texts, confirms tables and sends reminders', 'A guest emails, calls or texts', 'Inbox\nNumber', 'The manager, for parties over 10'],
        ['Forecast', 'Predicts covers for the next 7 days from the point-of-sale export', 'The daily sales email', 'Inbox\nSandbox', 'The supplies and staffing agents'],
        ['Supplies', 'Orders from each supplier’s portal against the forecast', 'The forecast, or stock under its level', 'Inbox\nBrowser', 'The chef, for a new item or a supplier'],
        ['Staffing', 'Fills gaps on the rota by text', 'The forecast, or a sick call', 'Number', 'The manager, when nobody accepts'],
        ['Reviews', 'Reads new reviews and checks the listing’s hours and menu', '08:00 every morning', 'Browser\nInbox', 'The owner, who approves every reply'],
      ],
    },
    {
      kind: 'p',
      text: 'Ready-made versions exist for most of these jobs. The [Inbox agent](/blueprints/inbox-agent) answers booking emails, and [Appointment reminders](/blueprints/appointment-reminders) texts everyone booked the day before. The [Supplier reorder agent](/blueprints/supplier-reorder-agent) orders when stock falls under its level and pays with the card you give it.',
    },

    { kind: 'h2', id: 'firm', text: 'A team for a 50-person services firm' },
    {
      kind: 'p',
      text: 'An accounting and advisory firm with 50 people has different jobs and the same pattern. Most of its outside work is chasing: new enquiries, documents, fees and meetings. Six agents cover it, each with its own address, and the partners keep every judgement call.',
    },
    {
      kind: 'table',
      caption: 'Example team for an invented 50-person accounting and advisory firm, Hartwell Advisory: six agents, each with a partner as owner',
      cols: ['Agent', 'Its job', 'What starts it', 'Pieces it uses', 'Hands to'],
      rows: [
        ['Front desk', 'Answers the main inbox and phone line and books meetings', 'A client emails or calls', 'Inbox\nNumber', 'The partner on the account'],
        ['New enquiries', 'Replies to each new enquiry within a minute and books a first call', 'A web form or an email', 'Inbox\nNumber', 'A partner, once the call is booked'],
        ['Documents', 'Chases each client for the records a job needs and checks each file', 'A new engagement', 'Inbox\nBrowser', 'The accountant on the job'],
        ['Payments', 'Chases overdue invoices, firmer each week, and stops when paid', 'An invoice 7 days late', 'Inbox\nNumber', 'The finance lead, after the third reminder'],
        ['Research', 'Reads a prospect’s website and filings before a first call', 'A call booked', 'Browser\nInbox', 'The partner taking the call'],
        ['Month-end', 'Runs the time and billing reports and emails the summary', 'The first working day', 'Sandbox\nInbox', 'The managing partner'],
      ],
    },
    {
      kind: 'p',
      text: 'The [Lead follow-up](/blueprints/lead-follow-up), [Document chaser](/blueprints/document-chaser) and [Payment chaser](/blueprints/payment-chaser) blueprints run three of these jobs as they come. The numbers to watch are the ones the firm already reports: response time to a new enquiry, days to a complete file, cash collected and days sales outstanding.',
    },

    { kind: 'h2', id: 'handoffs', text: 'How the agents hand off to each other and to people' },
    {
      kind: 'p',
      text: 'Agents hand work on in the same ways staff do:',
    },
    {
      kind: 'list',
      items: [
        '**By message.** The forecast agent emails its numbers to the supplies and staffing agents’ own addresses, so every hand-off is a dated email in the log.',
        '**Through a shared tool.** A sheet, a CRM or the booking system holds the state, and each agent reads it and writes its own updates.',
        '**To a person.** Anything outside an agent’s rules goes to its named owner by Slack, email or text, with a draft attached. That might be the manager for a party of 12 or the partner for a fee question.',
      ],
    },
    {
      kind: 'p',
      text: 'Write each agent’s limits before it starts: what it does alone, what it hands over and to whom. Inside a framework a hand-off is a function call in your code. In a business team it is an email, a text or a row that a person can read the next morning.',
    },

    { kind: 'h2', id: 'cost', text: 'What a team of AI agents costs a month' },
    {
      kind: 'p',
      text: 'Each agent costs what it uses. At Obsession’s list rates an inbox is $0.50 a month and a US number $2. Emails are $0.40 per 1,000 and texts $0.015 each. Calls are $0.012 a minute, plus $0.0676 when the agent speaks in its own voice, about $0.08 a spoken minute. A browser is $0.10 an hour and a sandbox, a computer started only to run code, $0.12 an active vCPU hour.',
    },
    {
      kind: 'p',
      text: 'The model behind each agent bills as tokens, at the model’s own price plus 30%. On the default model that is $0.975 per million input tokens, $0.0975 per million read from the model’s cache and $4.875 per million output tokens. Obsession’s prices assume 55% of input comes from the cache. Reading and answering one message takes about 20,000 input tokens. A minute on a call takes about 15,000, and a minute reading pages in a browser about 184,000. Browser work is the large line: about $6 of model use for each browser hour, beside $0.10 for the browser itself.',
    },
    {
      kind: 'table',
      caption: 'Example inputs for the 12-table restaurant, at Obsession list rates as read on 7 December 2026, in US dollars. Model use counts one message read and answered for every two emails or texts',
      cols: ['Agent', 'Use in a month', 'Pieces', 'Model use'],
      rows: [
        ['Bookings', 'Inbox, US number, 500 emails, 400 texts, 250 spoken call minutes', '$28.60', '$8.84'],
        ['Supplies', 'Inbox, 200 emails, 10 browser hours', '$1.58', '$61.01'],
        ['Reviews', 'Inbox, 100 emails, 20 browser hours', '$2.54', '$119.81'],
        ['Staffing', 'US number, 300 texts', '$6.50', '$2.21'],
        ['Forecast', 'Inbox, 30 emails, 5 active vCPU hours', '$1.11', '$0.22'],
        ['US texting registration', 'One campaign for guest and staff texts', '$17.00, plus $25 once', 'None'],
        ['Total', 'Five agents, $249.42 a month all in', '$57.33', '$192.09'],
      ],
    },
    {
      kind: 'p',
      text: 'US business texting needs carrier registration, and one campaign of the Mixed type covers 2 to 5 uses, as [10DLC registration](/blog/10dlc-registration) explains. Every line counts toward a plan’s covered usage. On the Startup plan, whose $99 fee covers $111 of usage, the restaurant’s month comes to about $237; on the Developer plan it bills at its usage, about $249. With your own model key there is no token charge, and the same month bills $57.33 on the Developer plan. A persona costs nothing while it waits, apart from its number and inbox.',
    },
    {
      kind: 'p',
      text: `For scale, the US median wage for restaurant hosts was $15.00 an hour in May 2025, according to the [Bureau of Labor Statistics](${BLS_HOSTS}). The bookings agent’s month comes to about $37 with its model use. That is two and a half hours of host time, and the host keeps the room.`,
    },
    {
      kind: 'p',
      text: `The firm’s six agents come to about $386 a month at the same rates: $79.64 for the pieces, including one texting campaign, and about $307 of model use. Research and documents carry about $277 of that model use between them, because both read pages in a browser. On the Startup plan, $99 covers the first $111 of usage and the rest bills at list rates, about $374 a month. Startup also keeps the event log for 90 days and adds seats for the partners. The US median pay for an administrative assistant was [$48,310 a year in May 2025](${BLS_ADMIN}).`,
    },
    {
      kind: 'p',
      text: 'These are example inputs for the sum, so replace them with your own volumes, starting with the browser hours. [AI employees for business](/blog/ai-employees) works the same sum for a single agent, and [AI agent cost per month](/blog/ai-customers-at-scale) works it from one agent to a fleet.',
    },

    { kind: 'h2', id: 'log', text: 'How you see what each agent did' },
    {
      kind: 'p',
      text: 'Every email, text, call and page an agent touches should land in a log with its time, the agent’s name and the original behind it. Read every thread for the first two weeks, then a daily sample, then the week’s exceptions. A morning summary in Slack or by email tells the owner what each agent did overnight and what is waiting for them.',
    },
    {
      kind: 'p',
      text: 'The log is also how a team earns more work. Widen an agent’s rules when a week passes with no corrections, and add the next agent only when the first one runs clean. Track the numbers you already run the business on: time to answer a booking, covers forecast against covers served, cash collected and hours your people get back.',
    },

    { kind: 'h2', id: 'scale', text: 'From one agent to a fleet' },
    {
      kind: 'p',
      text: 'Start with the job that costs the most hours and has the clearest rules, usually bookings or chasing invoices, and run it for two weeks with a person reading every thread. When the team works at one site, copy it to the next. Each site gets its own five agents with their own numbers, addresses and texting campaign, so a guest who calls the uptown site never reaches the downtown agent.',
    },
    {
      kind: 'list',
      items: [
        '**A group with 240 restaurants:** 1,200 agents, five per site, for about $59,860 a month at list rates. That is $13,760 for the pieces plus about $46,100 of model use, about $718,000 a year.',
        '**A 50-person firm:** six agents for about $386 a month, model use included.',
        '**A 12-table restaurant:** five agents for about $249 a month, model use included.',
        '**An owner starting with one agent:** the bookings agent alone for about $37 with its model use, plus texting registration.',
      ],
    },

    { kind: 'h2', id: 'one-identity', text: 'Why each agent in the team needs its own identity' },
    {
      kind: 'p',
      text: 'Obsession gives every AI agent the pieces a job needs on one API (the interface your code calls) and one bill:',
    },
    {
      kind: 'list',
      items: [
        '**[Inbox](/email):** a real email address the agent owns. It sends and receives, keeps each thread, and calls your webhook, a message to your own system, on every new email.',
        '**[Phone number](/phone):** a US or UK number for texts and calls, with texts sent from the agent’s own number in your business’s name.',
        '**[Browser](/browser):** a cloud browser that keeps its logins between runs, so the supplies agent signs in to each portal once with the logins you give it.',
        '**[Sandbox](/sandbox):** a computer started only when a task runs code, such as the forecast agent reading the sales export.',
      ],
    },
    {
      kind: 'p',
      text: 'A [persona](/personas) puts an agent’s pieces under one identity: one name, one address, one number, one browser profile. In a team that is what keeps the jobs apart. A supplier who replies to the supplies agent reaches the supplies agent, and a guest who texts back reaches bookings, with the whole history. A persona costs nothing while it waits, apart from its number and inbox, and when a new message lands it wakes and your handler runs about 50 ms later.',
    },
    {
      kind: 'p',
      text: 'Every agent’s emails, texts, calls and pages land in one event log, dated, with the original behind it. Each agent’s events can also be listed on their own. Results also reach Slack, email, a CRM, a sheet, Clay, a PDF report or a Claude agent. The owner’s morning summary needs no extra work.',
    },
    {
      kind: 'p',
      text: 'Built from separate vendors, the same team needs an email API, a phone and texting API, a cloud browser and a sandbox. Each comes with its own key, bill, webhook and log, multiplied by every agent. Jobs break at the seams, such as a portal’s sign-in code arriving at one vendor while the browser waits at another. If a team needs one piece, one specialist can be enough. [AgentMail, Twilio, Browserbase and E2B, or every piece on one API](/compare/agentmail-twilio-browserbase-e2b) sets them side by side. [The guide to the AI agent stack](/blog/ai-agent-infrastructure-stack) shows how the layers fit.',
    },
    {
      kind: 'p',
      text: 'Teams without engineers pick a [blueprint](/blueprints) for each job, or [describe the job in their own words](/no-code) and Obsession sets it up and runs it. Developers create one persona per agent with **obsession.personas.create({ inbox: true, phone: "US", browser: true })**, and each reply reaches their webhook as email.received. Run one agent or ten thousand, each with its own identity.',
    },
    {
      kind: 'p',
      text: 'With a team in place, the next agents are easy to picture. A catering agent can answer event enquiries from its own address. A deliveries agent can text guests when an order is late, and a hiring agent can book interviews for summer staff. [Types of AI agents for business](/blog/types-of-ai-agents-for-business) lists more by job.',
    },
    {
      kind: 'cta',
      text: 'Ready-made jobs for bookings, reminders, supplier orders and chasing, each running on an agent with its own inbox, number and browser.',
      to: '/blueprints',
      label: 'Browse blueprints',
    },

    { kind: 'h2', id: 'faq', text: 'Questions about teams of AI agents' },
    {
      kind: 'faq',
      items: [
        {
          q: 'What is a team of AI agents?',
          a: 'A set of AI agents that each own one job in a business, such as bookings, supplier orders or chasing invoices. They hand work to each other and to named people, and each has its own email address or phone number so replies reach the agent that owns the job.',
        },
        {
          q: 'How do I build a team of AI agents?',
          a: 'List the jobs that repeat every week, then write each one as a brief: what starts it, what done looks like, what it never does and who it hands over to. Give each job one agent with the address, number or browser it needs. Start with the job that costs the most hours, and add the next agent after a week with no corrections.',
          link: { label: 'Browse blueprints', to: '/blueprints' },
        },
        {
          q: 'How much does a team of AI agents cost?',
          a: 'It depends on use. At Obsession list rates, five agents for a 12-table restaurant come to about $249 a month: $57.33 for the pieces plus about $192 of model use. Six agents for a 50-person firm come to about $386: $79.64 plus about $307 of model use. Both include one US texting campaign, and most of the model use is agents reading pages in a browser.',
          link: { label: 'See pricing', to: '/pricing' },
        },
        {
          q: 'Is a team of AI agents the same as a multi-agent framework?',
          a: 'Frameworks such as CrewAI, LangGraph and AutoGen coordinate several agents inside one program. A team that runs part of a business also needs each agent to reach people outside the program, so each agent gets its own address, number or browser and its own log.',
        },
        {
          q: 'How do AI agents hand off work to each other?',
          a: 'By message, through a shared tool or to a person. One agent emails another’s address, writes to a shared sheet or CRM, or sends anything outside its rules to a named owner with a draft attached.',
        },
        {
          q: 'What is an AI workforce?',
          a: 'The phrase is used both for AI agents doing work across a business and for training people to work with AI. In the first sense it is a team of AI agents at company scale: one agent per job, at every site or department, each with its own identity and a named owner.',
          link: { label: 'The super agents thesis', to: '/super-agents' },
        },
      ],
    },
    {
      kind: 'note',
      title: 'About the sources',
      text: 'Quotes from CrewAI, LangChain and AutoGen are from their own documentation, and the wages from the US Bureau of Labor Statistics, as of 7 December 2026. Prices are Obsession’s list rates on that date, and the volumes are example inputs. Larkfield Bistro and Hartwell Advisory are invented.',
    },
  ],

  sources: [
    { title: 'Crews', publisher: 'CrewAI documentation', url: CREWAI },
    { title: 'Teams', publisher: 'AutoGen documentation', url: AUTOGEN },
    { title: 'Multi-agent', publisher: 'LangChain documentation', url: LANGCHAIN },
    { title: 'Food and Beverage Serving and Related Workers', publisher: 'US Bureau of Labor Statistics, Occupational Outlook Handbook', url: BLS_HOSTS, date: '2026-08-27' },
    { title: 'Secretaries and Administrative Assistants', publisher: 'US Bureau of Labor Statistics, Occupational Outlook Handbook', url: BLS_ADMIN, date: '2026-11-30' },
  ],

  related: [
    '/blueprints',
    '/super-agents',
    'recipe:inbox-agent',
    'recipe:supplier-reorder-agent',
    'recipe:payment-chaser',
    'ai-employees',
    'ai-agent-for-restaurants',
    'types-of-ai-agents-for-business',
  ],
}
