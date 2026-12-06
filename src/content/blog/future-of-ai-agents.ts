import type { BlogPost } from './types'

/* Super agents wave (_research/seo/super-agents-29nov/PLAN.md, sections 1b and 4a page 5; written 30 Nov 2026): the future
   of AI agents, as the founders' point of view. Primary "future of ai agents"; also "future of ai agents 2026", "the future
   of ai agents in professional services", "future of work ai agents", "ai agents 2030", "company run by ai agents"
   (Google suggestions, autocomplete_future_29nov.json).
   Real companies are "what if" only, built from their own published words, read on 30 Nov 2026: Walmart (Global Tech blog,
   24 Jul 2025), Ramp (7 Oct 2025), Ashby (Ashby One London keynote, 9 Sep 2026), Andela (andela.com), Toast (Q1 2026 call,
   7 May 2026). Macro: IDC (10 Dec 2025), US Census Service Annual Survey 2022 (the two sectors summed here, $2,611.0bn and
   $1,190.9bn employer firms), Sequoia (5 Mar 2026; the six to one ratio is stated there without a source). Microsoft's Agent
   365 docs, Shopify's 2019 impact report (Deloitte, page dated 30 Oct 2019, checked 30 Nov 2026) and the Accountable
   Agents Framework close the argument. Revised 30 Nov 2026 at Seun's ask ("up to 50 rule ... the economy, blueprints
   marketplace ... a software dev company run by blueprint super agents, one owner ... one freelancer running 1,000,000
   agents ... apps being built on Obsession infrastructure"): the firm step gains the one-owner software firm (invented;
   Northgate's figures marked as an example) and the freelancer with a million agents; the role step names real
   blueprints; the economy step dates the blueprint store to August 2027 (V3); a new belief covers apps on the pieces and
   jobs nobody has listed. Access rules (deploy approval, one-click removal, owners) are dated V2 (24 May 2027); trust
   and "accountable" sit in the closing section only and are cited to the framework. No dashes.
   Updated 7 Dec 2026 (_research/seo/gsc-trends-6dec/PLAN.md, item 14): a dated December 2026 section on personal agents,
   from each company's or regulator's own page, read on 6 Dec 2026 (OpenAI, 2 Dec; Meta's UK announcement, dated 23 Nov;
   the CMA's statement, 24 Nov; Claude's changelog, 21 Oct), and the north star's measure in its own words
   (obsession-north-star 3.0: a full team of AI agents for every business, counted as agents at work, meaning agents that
   took at least one real action in a week; 100,000 running at once by 24 Aug 2027, 1,000,000 at work every week by the
   end of 2029), stated as targets. The closing target drops "accountable" to match. */

const IDC = 'https://www.idc.com/resource-center/blog/agent-adoption-the-it-industrys-next-great-inflection-point/'
const CENSUS = 'https://www.census.gov/content/dam/Census/library/publications/2022/econ/2022-Snapshot-of-Service-Industries.pdf'
const SEQUOIA = 'https://www.sequoiacap.com/article/services-the-new-software/'
const WALMART = 'https://tech.walmart.com/content/walmart-global-tech/en_us/blog/post/all-in-on-agents.html'
const RAMP = 'https://ramp.com/blog/ramp-ap-agents-announcement'
const ASHBY = 'https://www.ashbyhq.com/ashby-one/2026/london/product-keynote'
const ANDELA = 'https://andela.com/why-andela'
const TOAST = 'https://www.fool.com/earnings/call-transcripts/2026/05/07/toast-tost-q1-2026-earnings-call-transcript/'
const MICROSOFT = 'https://learn.microsoft.com/microsoft-agent-365/developer/identity'
const SHOPIFY = 'https://www.shopify.com/partners/blog/Shopify-Global-Economic-Impact-Report'
const AAF = 'https://www.accountableagents.ai/'
const DOTS = 'https://openai.com/index/bringing-dots-to-more-people-in-chatgpt/'
const META_UK = 'https://about.fb.com/news/2026/11/introducing-muse-in-the-uk-a-personal-ai-agent-you-control/'
const CMA_MUSE = 'https://competitionandmarkets.blog.gov.uk/2026/11/24/cma-statement-on-uk-launch-of-meta-muse/'
const DUET = 'https://claude.com/changelog/claude-duet-research-preview'

export const post: BlogPost = {
  slug: 'future-of-ai-agents',
  title: 'AI agents will climb from a task to a role to a firm, and every step needs an identity of its own.',
  dek: 'The founders of Obsession on the future of AI agents: from one task to an AI employee to whole firms, then to service businesses anyone can open on blueprints. Why services are a bigger prize than software, and what we would bet against.',
  metaTitle: 'The future of AI agents: from tasks to roles to firms (2026)',
  description:
    'Where AI agents go next, in our view: from one task to an AI employee to firms staffed by agents, and why services, not software, are the bigger prize.',
  answer:
    'The future of AI agents is a climb from one task to a whole role to whole firms, and then to an economy of service businesses run by agents. Obsession is built for that climb: it gives any agent its own inbox, phone number and browser and a record of what it did, so it becomes a super agent that takes a job to the end. Every step needs the agent to act as itself.',
  primaryKeyword: 'future of ai agents',
  keywords: [
    'future of ai agents 2026',
    'the future of ai agents in professional services',
    'future of work ai agents',
    'ai agents 2030',
    'company run by ai agents',
  ],
  category: 'Build agent products',
  published: '2026-11-30',
  updated: '2026-12-07',
  readingMinutes: 18,
  authors: [
    { name: 'Seun Akinniranye', role: 'Cofounder' },
    { name: 'James Akinniranye', role: 'Cofounder' },
  ],
  hero: {
    art: {
      kind: 'flow',
      title: 'One identity, five steps up',
      steps: [
        { label: 'A task', detail: 'One agent chases one missing invoice by email and text.', tone: 'ok' },
        { label: 'A role', detail: 'One agent runs a whole hire for weeks, as an AI employee.', tone: 'ok' },
        { label: 'A firm', detail: 'One owner writes how she works into specialised agents for every client.', tone: 'ok' },
        { label: 'A fleet', detail: 'A team of agents at every location, asleep until needed.', tone: 'ok' },
        { label: 'An economy', detail: 'Anyone opens a service business on blueprints, with no staff.', tone: 'info' },
      ],
      foot: 'The same inbox, number, browser and record at every step, so a business climbs without changing vendor.',
    },
  },
  blocks: [
    {
      kind: 'p',
      text: 'The future of AI agents is a climb. An agent that does one task becomes an agent that holds a role, and agents that hold roles become the staff of whole firms. Every step needs the agent to act as itself. That takes an inbox that receives replies, a phone number that takes calls, a browser that stays signed in and a record of everything it did.',
    },
    {
      kind: 'p',
      text: 'We call an agent that goes all the way a [super agent](/glossary/super-agent): an AI agent that takes on a whole job, not a single task. It plans the steps, uses tools or other agents to do them, and keeps acting until the job is done. Obsession makes one by equipping any agent, from any model, with its own inbox, phone number and browser, plus messaging and a sandbox, under one persona. Its jobs come as blueprints. The full argument is on [the super agents page](/super-agents). Eleven beliefs follow, each with its evidence and an example.',
    },
    {
      kind: 'stat',
      value: 'More than 1 billion',
      label: 'AI agents actively deployed worldwide by 2029, about 40 times the 2025 level, in IDC’s forecast.',
      source: 'IDC, 10 December 2025',
      href: IDC,
    },
    { kind: 'h2', id: 'beside-people', text: 'Every company will run AI agents beside its people' },
    {
      kind: 'p',
      text: `IDC projects that actively deployed AI agents will [exceed 1 billion worldwide by 2029](${IDC}), about 40 times the number in 2025. Walmart shows the shape inside one company. On 24 July 2025 its chief technology officer [named four super agents](${WALMART}): Sparky for shoppers, Marty for suppliers, sellers and advertisers, one for associates and one for developers, each supported by more specialised agents.`,
    },
    {
      kind: 'p',
      text: 'That is one company giving every audience an agent of its own, inside its own systems. The next step is agents that work outside those walls: in a supplier’s inbox, on a customer’s phone, in the portal nobody ever integrated. Today a person does that work, under their own name. Customers have started sending agents of their own too, which we cover in [machine customers](/blog/future-of-ai-customers), so the other side of every conversation is increasingly an agent as well.',
    },
    { kind: 'h2', id: 'december-2026', text: 'December 2026: personal agents reach consumers' },
    {
      kind: 'p',
      text: `Between late October and early December 2026, personal agents reached ordinary customers. On 2 December [OpenAI brought dots](${DOTS}), its always-on personal agents, to ChatGPT Plus worldwide. Each dot works on its own cloud computer, and OpenAI says it will soon have its own email address. [Meta opened Muse to adults in the UK](${META_UK}) in an announcement dated 23 November. The next day, the UK’s Competition and Markets Authority [said](${CMA_MUSE}) that UK consumer protection law applies to AI products. Anthropic’s [Claude Duet](${DUET}), in research preview since 21 October, works for its user on a virtual machine with its own browser.`,
    },
    {
      kind: 'p',
      text: 'Each of the three works for one person. Dots and Claude Duet already run on a computer and browser of their own, and dots have an inbox on the way. A business agent needs all of that plus a phone number that customers and suppliers can reach, an owner and a record the company can audit. It works for a company and deals with many outside parties.',
    },
    {
      kind: 'p',
      text: 'Our north star is a full team of AI agents for every business, from a 12-table kitchen to a company running 100,000, each one trusted to act in the real world. We measure it as agents at work, meaning agents that took at least one real action in a week, such as sending an email, answering a call or filing a form. We aim for 100,000 agents running at once by 24 August 2027 and 1,000,000 agents at work every week by the end of 2029.',
    },
    { kind: 'h2', id: 'task-role-firm', text: 'Agents climb from a task to a role to a firm, on the same identity' },
    {
      kind: 'p',
      text: 'An agent that already holds an inbox, a number, a browser and a record can take a bigger job without a new vendor or a new login. The climb has four steps inside a business and a fifth across the whole economy. For each step we take a real company’s public work, credit what it already does, and ask what if it had a super agent. These are our extensions of their ideas, never their plans.',
    },
    { kind: 'h3', id: 'a-task', text: 'A task: what if an agent chased the invoices that never arrive' },
    {
      kind: 'p',
      text: `Ramp’s accounts payable agents, [announced on 7 October 2025](${RAMP}), code invoices line by line, flag suspicious ones, recommend approvals and enter card details in the vendor’s payment portal. What if a super agent beside them asked each vendor for a missing invoice from its own inbox, took the portal’s sign-in code by text on its own number, downloaded the invoice in its own browser and handed it to Ramp’s agent to code and pay? Anything over the finance team’s limit would wait for the controller, as designed from V2 (24 May 2027).`,
    },
    {
      kind: 'p',
      text: 'The code arrives on the number and is used in the browser by the same agent, and one record joins the email, the text and the download. At one finance team that is a handful of missing invoices a week. At every customer’s vendors, the same agent runs a million invoices a month, each asleep for free until a due date wakes it.',
    },
    { kind: 'h3', id: 'a-role', text: 'A role: what if every recruiter had one agent for the whole hire' },
    {
      kind: 'p',
      text: `At Ashby One in London on 9 September 2026, [Ashby previewed agentic scheduling](${ASHBY}), whose Copilot mode “pauses for human confirmation before each email goes out.” What if each Ashby customer had a recruiting coordinator agent with its own address and number? It would call back every applicant, chase each reference and document, and book and confirm every interview. It would hold each candidate thread for the weeks a hire takes, and Ashby’s confirm step would stay as the rule.`,
    },
    {
      kind: 'p',
      text: 'That is an AI employee: several blueprints on one agent, under one name, with one history per candidate. On Obsession the coordinator runs [Document chaser](/blueprints/document-chaser) and [Appointment reminders](/blueprints/appointment-reminders) on the same persona. Add [Missed call text back](/blueprints/missed-call-text-back) and the same build is a receptionist that answers every call and text and books the time. Our guide to [AI employees](/blog/ai-employees) covers how a role is built from blueprints. At full size it is every open role at every Ashby customer, each with a coordinator that never forgets a candidate.',
    },
    { kind: 'h3', id: 'a-firm', text: 'A firm: one owner and a team of specialised agents at every client' },
    {
      kind: 'p',
      text: 'Take Northgate Labs, an invented software development firm with one owner. Over the years she has learned how a project is scoped, built, tested and shipped. She writes each one as a blueprint, from how she works. Each blueprint runs on its own specialised agent: scoping, front-end, QA and release. Every agent is invited into each client’s Slack, Jira and GitHub under its own work email. It signs in with codes sent to its own number and runs code in its own sandbox.',
    },
    {
      kind: 'p',
      text: 'Every commit, ticket and deploy lands on the agent’s record, and the record is the timesheet the client reads. As designed from V2 (24 May 2027), a production deploy waits for a person, and a client removes an agent in one click without touching the rest. The owner takes on more contracts and stays the judge and the reviewer. What she knows about scoping, building, testing and shipping is what the blueprints carry, so each agent takes her judgement to another client. In our example, three people led by her run 30 agent developers across 10 client companies.',
    },
    {
      kind: 'p',
      text: 'The same design lets one freelancer run a firm a million agents wide. Say she runs lead follow-up for mortgage brokers, and every lead she takes on gets its own agent, with its own inbox and number, answering to the same blueprints. Across every broker she serves, that is a million agents, each asleep for free until a reply wakes it in about 50 milliseconds. She handles the exceptions, such as the lead who asks for a person or the broker who changes a rule, and the agents do the work.',
    },
    {
      kind: 'p',
      text: `At the largest size sits Andela, which calls itself [the Human Compute Layer for AI](${ANDELA}) and lists 17,000 AI-native engineers. What if its engineers, who embed in client teams, were joined by agent engineers built the same way, each under its own name at every client? People would lead and agents would extend the team, never the other way round. Each client sees its own agents and no one else’s, and the record shows who did what.`,
    },
    { kind: 'h3', id: 'a-fleet', text: 'A fleet: what if every restaurant could switch on a team of agents' },
    {
      kind: 'p',
      text: `Toast ended the first quarter of 2026 with [about 171,000 locations](${TOAST}), and said on its earnings call of 7 May 2026 that about 40,000 of them use Toast IQ weekly. It expects agents for scheduling, inventory and bookkeeping. What if an owner could switch on a team that confirms tonight’s bookings by text from the restaurant’s own number, reorders supplies in the distributor’s portal inside a limit the owner sets, and fills an open shift by text? One owner, no code, one bill, through the point-of-sale system the restaurant already pays for.`,
    },
    {
      kind: 'p',
      text: 'At a million locations the same design is a million small teams, each costing nothing while it sleeps. We think this is where the ladder ends: every business, from one kitchen to a company running millions of agents, with a team of its own.',
    },
    { kind: 'desk', desk: 'ramp', caption: 'What if · illustration. Ramp is named from its public work; every person, company and number inside is invented. Nothing here is a Ramp screen, and Ramp is not a customer or partner.' },
    { kind: 'p', text: 'Ramp went the other way first. It ran an AI SDR that brought in about 30% of its pipeline for years, then [switched it off on 2 December 2025](https://www.unifygtm.com/the-jump/ramp-teardown), because dozens of tools were writing to the same buyers from the same data. It kept the agents and pointed them at its own sellers. Over 90% of its go-to-market teams now use them, [they report](https://x.com/ParthGujare_/status/2080716441041465427). Vercel, LangChain, ClickUp, Deel, Vanta, Owner.com, SafetyCulture, Sendoso, Docebo and Zapier built the same thing for their own teams ([a study of 11 growth-stage companies](https://www.thesignal.club/p/9-lessons-from-11-growth-stage-companies)). Vercel’s inbound desk went from 10 SDRs to 1, and LangChain’s reps got back about 40 hours a month each. The task became a role: one agent working beside each person who sells.' },
    { kind: 'p', text: 'Every one of them needed its own engineers and data. With [Obsession](/super-agents), any company gives every seller an agent with its own inbox and browser, and its own number from V2 in May 2027. It catches every reply, brings the CFO into the thread, writes the recap after the call, keeps the CRM current and learns from every edit the rep makes. The rep approves what goes to a buyer. The same setup runs beside one founder who sells or 10,000 sellers.' },
    { kind: 'desk', desk: 'seller', caption: 'An agent beside every seller.' },
    { kind: 'h2', id: 'services', text: 'The bigger prize is services, not software' },
    {
      kind: 'p',
      text: `The US Census Bureau’s [2022 Service Annual Survey](${CENSUS}) puts employer-firm revenue at $2.61 trillion for professional, scientific and technical services and $1.19 trillion for administrative and support services. Together that is about $3.8 trillion a year, our sum of the two. Sequoia’s Julien Bek [wrote on 5 March 2026](${SEQUOIA}) that six dollars are spent on services for every dollar on software, a ratio the article gives without a source, so treat it as an estimate.`,
    },
    {
      kind: 'p',
      text: 'Even as an estimate, the direction is clear. Software has always sold the tool, and services are the work. Almost every hour of that work happens in an inbox, on a phone line or in a portal, which is exactly where an agent with an identity of its own can take it over.',
    },
    { kind: 'h2', id: 'models', text: 'Better models make the equipment worth more' },
    {
      kind: 'p',
      text: 'A better model makes a better worker, and every worker still needs an address, a number and logins of its own. A new hire gets all three on day one however brilliant they are. An agent that is ten times smarter still cannot take a call without a number or receive a code without a phone.',
    },
    {
      kind: 'p',
      text: 'It follows that the equipment has to outlive the brain. Businesses swap models as better ones arrive, and the agent’s history, its address and its logins should not move when they do. That is why Obsession equips agents from any model, so the agent’s identity stays when the model changes.',
    },
    { kind: 'h2', id: 'outside', text: 'The labs and clouds own the inside. The outside has no owner.' },
    {
      kind: 'p',
      text: `Inside a company sit the model and the company’s own systems, and the big platforms are moving in. Microsoft’s [Agent 365 documentation](${MICROSOFT}) describes agent users that appear in the organisation’s directory and can be given mailboxes and storage. Inside the walls, an agent can hold an account.`,
    },
    {
      kind: 'p',
      text: 'Outside are customers, suppliers, regulators’ portals and phone networks, none of which sits in anyone’s directory. An agent working there needs an identity those parties can reach and reply to. No lab or cloud offers that identity as one product. Obsession gives an agent its own inbox, number and browser for exactly this outside work.',
    },
    { kind: 'h2', id: 'credentials', text: 'An agent needs credentials of its own, issued to it and never borrowed' },
    {
      kind: 'p',
      text: 'Today most agents borrow. They send email from a person’s address, sign in with a person’s password and receive codes on a person’s phone. When a supplier replies to a message an agent wrote, the thread shows one name, and nobody can tell who did what, or separate the agent’s mistake from the person’s.',
    },
    {
      kind: 'p',
      text: 'Hiring a person works the other way: a directory entry, an address, a number, access to the right systems and a manager. An agent equipped the same way keeps its own inbox, number and logins, free while it waits. Today it says it is an AI when it talks to a person. It signs in only with the logins you give it, and it works within the monthly spend limit you set on its key.',
    },
    { kind: 'desk', desk: 'signature', caption: 'An illustration. One super agent with its own inbox, number, browser and sandbox, under one persona, doing one job over two days. Larkfield and Northwind are examples.' },
    { kind: 'h2', id: 'no-staff', text: 'Anyone can open a service business with no staff' },
    {
      kind: 'p',
      text: `Shopify let anyone open a store without stock or a warehouse. Its own report, produced by Deloitte and published on 30 October 2019, says [Shopify’s partner ecosystem generated more than $6.9 billion](${SHOPIFY}) that year, while Shopify’s revenue passed $1.5 billion. The people who built on Shopify earned more than four times what Shopify did. That is a company’s own estimate, and it shows who gets rich when the barrier to a business drops.`,
    },
    {
      kind: 'p',
      text: 'Blueprints do the same for services. Today anyone can run Obsession’s blueprints for clients under their own brand, with each client’s results landing in that client’s own tools ([agencies](/agencies)). Northgate Labs and the mortgage freelancer are two such businesses, and our guide to the [one-person company](/blog/one-person-company-ai-agents) shows the jobs.',
    },
    {
      kind: 'p',
      text: 'When the blueprint store opens in August 2027, the rest of the economy opens with it. A builder publishes a blueprint and sets its own price, and every run underneath bills Obsession. The report each business receives names the builder, one click from installing it, so every blueprint sells the next. A broker’s best follow-up, a claims consultant’s document chase and a bookkeeper’s month-end each become a product. Each sells to every business with the same job, and the person who wrote it keeps the price.',
    },
    { kind: 'h2', id: 'unlisted', text: 'The biggest jobs are the ones nobody has listed yet' },
    {
      kind: 'p',
      text: 'Developers already build whole apps on the pieces. Every user of the app gets their own agent, with its own inbox and number, and the app’s code hears every reply as an event. Teams describe their own job in a sentence on [the blueprints page](/blueprints), and Obsession sets it up as a blueprint that runs every day.',
    },
    {
      kind: 'p',
      text: 'So every list of blueprints, ours included, is a starting point. Most of the jobs people will run on super agents have never been written down. Until now, no agent could hold a phone number, an inbox and a signed-in browser under one name for the weeks a job takes. The largest businesses on Obsession will run jobs their founders invent.',
    },
    { kind: 'h2', id: 'sticks', text: 'Work sticks when the agent becomes the staff, the gate or the record' },
    {
      kind: 'p',
      text: 'An agent that does a job once is a trial. An agent that a team depends on is one of three roles. It is the staff: it holds the client’s invitation and the number on the rota, so nobody can run the job without it. It is the gate: nothing ships until its check passes. Or it is the record: the working papers and records an auditor reads.',
    },
    {
      kind: 'p',
      text: 'Each of the three needs a durable identity, because a gate nobody can name and a record nobody can attribute are worth nothing. A job that stays open for days, with many replies on one conversation, is where an agent in this position is hard to replace.',
    },
    { kind: 'h2', id: 'rules', text: 'Agents will be hired, ruled and stopped like staff' },
    {
      kind: 'p',
      text: 'As designed from V2 (24 May 2027), every agent has an owner and rules on what it may open, whom it may contact and what it may spend. Any payment over a set amount waits for a person. One switch pauses a whole fleet, and the record shows every step to the people who must read it: IT, security, an auditor or an insurer.',
    },
    {
      kind: 'p',
      text: 'This is how a company already manages a new hire, and it is the reason a security team can say yes to a fleet. Microsoft’s documentation shows the same direction inside the walls, with agent sign-ins logged in the directory. The outside needs the same discipline, owned by the company that sends the agent.',
    },
    { kind: 'h2', id: 'bets', text: 'What we would bet against' },
    {
      kind: 'p',
      text: 'The brain becomes the moat. If one model maker supplied every agent with an inbox, a number and a browser, and every business used only that maker’s agents, equipment would become a feature. We bet against it because businesses mix models, the outside is many parties, and the agent’s identity must survive a change of model. We would change our mind if the largest businesses stop switching models.',
    },
    {
      kind: 'p',
      text: 'Agents borrow people’s logins for good. If suppliers, banks and customers keep accepting an agent that writes as a named person, borrowing wins. We bet against it because each party that is deceived once starts asking who it is dealing with, and the platforms are already giving agents identities of their own. We would change our mind if no one ever asks.',
    },
    {
      kind: 'p',
      text: 'Services stay hourly. If the work behind that $3.8 trillion keeps being sold by the hour and the buyer pays for hours and never for a finished job, agents make firms cheaper and nothing more. We bet against it because buyers want finished jobs, and agents bring the cost of one job low enough to price. We would change our mind if firms with agents price no differently in two years.',
    },
    { kind: 'h2', id: 'trust', text: 'Where it goes: agents the world can check' },
    {
      kind: 'p',
      text: `The destination is trust. We believe the agents that matter will be ones the people and websites they deal with can check, with an owner and a record behind them. The Accountable Agents Framework, written by researchers at the Center for AI Safety and others, proposes [directories that verify who is responsible for an agent](${AAF}) and issue it an ID that links the agent to that party. We use the word accountable in that sense, and we did not coin it.`,
    },
    {
      kind: 'p',
      text: 'We are building toward a world where every business has a team of agents, from a twelve-table kitchen to a company running millions, and where each one can be checked. Our target is 1,000,000 agents at work every week by the end of 2029, each one an agent the people it deals with can check. We wrote this on 30 November 2026, updated it on 7 December 2026, and we will read each belief against what has shipped on 31 May 2027.',
    },
    {
      kind: 'cta',
      text: 'Give an agent its own inbox, phone number and browser, free to start, with no credit card.',
      to: '/developers',
      label: 'Start free',
    },
    {
      kind: 'cta',
      text: 'Pick a job for a super agent to do every day, with results in the tools you already use.',
      to: '/blueprints',
      label: 'Browse blueprints',
    },
    {
      kind: 'faq',
      items: [
        {
          q: 'What is the future of AI agents?',
          a: 'In our view, agents climb from a single task to a whole role to firms staffed by agents. Each step needs the agent to act as itself, with an inbox, a phone number, a browser and a record of its own. IDC forecasts more than 1 billion actively deployed agents worldwide by 2029.',
          link: { label: 'The super agents page', to: '/super-agents' },
        },
        {
          q: 'Will companies be run by AI agents by 2030?',
          a: 'We expect companies to run agents beside their people, with people leading and agents extending the team, rather than companies with no people. Whether a firm is mostly agents by 2030 depends on rules, trust and what customers accept, none of which is settled yet.',
          link: { label: 'AI employees', to: '/blog/ai-employees' },
        },
        {
          q: 'Can one person run a business on AI agents?',
          a: 'Yes. Today one person can run Obsession blueprints for clients under their own brand and give every lead, client or case its own agent, each asleep for free until a reply wakes it. When the blueprint store opens in August 2027, builders can also publish blueprints, set their own price and sell them to every business with the same job.',
          link: { label: 'The one-person company', to: '/blog/one-person-company-ai-agents' },
        },
        {
          q: 'What does the future of work look like with AI agents?',
          a: 'Work moves from doing tasks to supervising agents that hold whole roles. Each agent has an owner, rules on what it may open, contact and spend, and a record of every step. People handle the decisions that carry money or risk.',
        },
        {
          q: 'How will AI agents change professional services?',
          a: 'The US Census Bureau counts about $3.8 trillion a year of professional, technical and administrative services, much of it done in inboxes, phone calls and portals. Agents that act as themselves can take over that work, and the firms that sell it can price an outcome instead of an hour.',
        },
        {
          q: 'What does an AI agent need to work like an employee?',
          a: 'An inbox that receives replies, a phone number, a browser that stays signed in, a messaging account and a sandbox to run code, all under one identity, plus an owner and a record. Obsession supplies these pieces through one programming interface and one bill.',
          link: { label: 'What is a super agent?', to: '/glossary/super-agent' },
        },
      ],
    },
    {
      kind: 'note',
      title: 'How we checked this',
      text: 'We read every company page, report and filing named here on 30 November 2026, and their figures are their own claims. Walmart, Ramp, Ashby, Andela, Toast, Microsoft and Shopify are named to illustrate our thesis from their public work. None is a customer or partner of Obsession, and none reviewed what we wrote. Every what if is our own extension of what they have published, never their plan. OpenAI, Meta, Anthropic and the Competition and Markets Authority are named from their own announcements, read on 6 December 2026. Northgate Labs, the freelancer and the people in them are invented examples. The $3.8 trillion is our sum of two Census sector totals.',
    },
  ],
  sources: [
    { title: 'Ramp teardown', publisher: 'Unify', url: 'https://www.unifygtm.com/the-jump/ramp-teardown' },
    { title: 'Ramp Revenue', publisher: 'Parth Gujare on X', url: 'https://x.com/ParthGujare_/status/2080716441041465427', date: '2026-07-24' },
    { title: '9 lessons from 11 growth-stage companies', publisher: 'The Signal', url: 'https://www.thesignal.club/p/9-lessons-from-11-growth-stage-companies', date: '2026-03-19' },
    { title: 'Agent adoption: the IT industry’s next great inflection point', publisher: 'IDC', url: IDC, date: '2025-12-10' },
    { title: 'All in on Agents', publisher: 'Walmart Global Tech', url: WALMART, date: '2025-07-24' },
    { title: 'Ramp launches AP agents', publisher: 'Ramp', url: RAMP, date: '2025-10-07' },
    { title: 'Ashby One London product keynote', publisher: 'Ashby', url: ASHBY, date: '2026-09-09' },
    { title: 'Why Andela', publisher: 'Andela', url: ANDELA },
    { title: 'Toast Q1 2026 earnings call transcript', publisher: 'The Motley Fool', url: TOAST, date: '2026-05-07' },
    { title: '2022 Snapshot of Service Industries', publisher: 'US Census Bureau', url: CENSUS },
    { title: 'Services: The New Software', publisher: 'Sequoia Capital', url: SEQUOIA, date: '2026-03-05' },
    { title: 'Agent 365 identity', publisher: 'Microsoft Learn', url: MICROSOFT },
    { title: 'Shopify’s Global Economic Impact Report: how Shopify partners are changing commerce', publisher: 'Shopify', url: SHOPIFY, date: '2019-10-30' },
    { title: 'The Accountable Agents Framework', publisher: 'accountableagents.ai', url: AAF },
    { title: 'Bringing dots to more people in ChatGPT', publisher: 'OpenAI', url: DOTS, date: '2026-12-02' },
    { title: 'Introducing Muse in the UK: a personal AI agent you control', publisher: 'Meta', url: META_UK, date: '2026-11-23' },
    { title: 'CMA statement on UK launch of Meta Muse', publisher: 'UK Competition and Markets Authority', url: CMA_MUSE, date: '2026-11-24' },
    { title: 'Claude Duet research preview', publisher: 'Claude changelog (Anthropic)', url: DUET, date: '2026-10-21' },
  ],
  related: [
    'ai-agents-own-email-phone-browser',
    '/super-agents',
    '/glossary/super-agent',
    '/blueprints',
    'recipe:document-chaser',
    'recipe:lead-follow-up',
    'future-of-ai-customers',
    'ai-employees',
    'one-person-company-ai-agents',
  ],
}
