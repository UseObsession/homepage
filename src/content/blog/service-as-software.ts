import type { BlogPost } from './types'

/* Super agents wave (_research/seo/super-agents-29nov/PLAN.md, page 6, 30 Nov 2026): service as software.
   Owns "service as software", "services as software", "ai native services" and their neighbours (meaning, examples,
   companies, model, sequoia, playbook, market map). Reader: founders and operators weighing a services business run by
   agents. Every figure comes from the page it links, read 30 Nov 2026. The phrase's origin: Foundation Capital's
   "AI leads a service as software paradigm shift" (first published 2024, page dated by the site Nov 2026; the page names
   no author) and its "A System of Agents brings service as software to life"; Sequoia's "Services: The New Software"
   (Julien Bek, 5 Mar 2026) does not use the exact phrase and credits no one for it. Company lines come from each
   company's own page; Andela and Waystar are what-ifs built from their own words, never customers or partners.
   Access rules (revoke in one click, per-team rules, deploy approval) are said as designed, from V2, May 2027.
   Revised 30 Nov 2026 at Seun's ask ("up to 50 rule ... the economy, blueprints marketplace ... a software dev company run
   by blueprint super agents, one owner ... one freelancer running 1,000,000 agents ... apps being built on Obsession
   infrastructure"): a section of three firms (the one-owner software firm, Northgate Labs, invented, its figures marked as
   an example; an AI employee per client from real blueprints; a freelancer with a million agents, no cost put on it),
   describing your own job and apps on the pieces in the how-to, and the blueprint store dated to August 2027 (V3) with
   Shopify's partner figure (Deloitte report, page dated 30 Oct 2019, checked 30 Nov 2026). No dashes. */

const SHOPIFY = 'https://www.shopify.com/partners/blog/Shopify-Global-Economic-Impact-Report'

const SEQUOIA = 'https://sequoiacap.com/article/services-the-new-software'
const FOUNDATION = 'https://foundationcapital.com/ai-service-as-software/'
const FOUNDATION_SYSTEM = 'https://foundationcapital.com/system-of-agents'
const FOUNDATION_LESSONS = 'https://foundationcapital.com/ideas/the-4-6t-services-as-software-opportunity-lessons-from-the-first-year'
const GC = 'https://www.generalcatalyst.com/stories/the-future-of-services'
const CENSUS = 'https://fred.stlouisfed.org/series/REVEF54ALLEST'
const IBIS = 'https://www.ibisworld.com/united-states/market-size/payroll-bookkeeping-services/1397'
const SIA = 'https://www.staffingindustry.com/news/global-daily-news/staffing-headwinds-persist-industry-revenue-to-slip-3'
const GVR = 'https://grandviewresearch.com/industry-analysis/call-contact-center-outsourcing-market-report'
const A16Z = 'https://a16z.com/announcement/investing-in-happyrobot/'
const POLARIS = 'https://www.polarismarketresearch.com/industry-analysis/us-medical-billing-outsourcing-market'
const GARTNER = 'https://gartner.com/en/newsroom/press-releases/2026-04-22-gartner-forecasts-worldwide-it-spending-to-grow-13-point-5-percent-in-2026-totaling-6-point-31-trillion-dollars'
const BASIS = 'https://www.getbasis.ai'
const CROSBY = 'https://www.crosby.ai'
const ANTERIOR = 'https://www.anterior.com'
const CRESCENDO = 'https://www.crescendo.ai'
const ANDELA = 'https://www.andela.com'
const WAYSTAR = 'https://www.waystar.com'

export const post: BlogPost = {
  slug: 'service-as-software',
  title: 'Service as software: what it means, the model and examples',
  dek: 'Service as software means a company sells finished work, done by AI agents, instead of a tool a person has to use. Here is where the phrase came from, how the model earns, the trades it reaches first, and how one owner or one freelancer can run a firm of agents.',
  metaTitle: 'Service as a software: what it means, the model, examples',
  description:
    'Service as software, often written service as a software, means selling work done by AI agents as a product, priced per outcome. The model and examples.',
  answer:
    'Service as software means a company sells finished work, such as closed books or a reviewed contract, done by AI agents under a few people’s review. It is paid from the services budget, which Sequoia puts at six dollars for every one spent on software. Every agent in the firm needs its own identity at each client, and Obsession gives it one: an inbox, a phone number and a browser under one persona.',
  primaryKeyword: 'service as software',
  keywords: [
    'service as software',
    'service as a software',
    'what is service as a software',
    'service as a software examples',
    'services as software',
    'service as software examples',
    'service as software companies',
    'service as software sequoia',
    'ai native services',
    'ai native services companies',
  ],
  category: 'Build agent products',
  order: 4,
  published: '2026-11-30',
  updated: '2026-12-07',
  readingMinutes: 15,
  authors: [
    { name: 'Seun Akinniranye', role: 'Cofounder' },
    { name: 'James Akinniranye', role: 'Cofounder' },
  ],
  hero: {
    art: {
      kind: 'sides',
      title: 'Who owns the result',
      rows: [
        {
          name: 'Software as a service',
          who: 'You rent a tool',
          nodes: ['Your team', 'The tool', 'The work'],
          links: ['operates', 'produces'],
        },
        {
          name: 'A services firm',
          who: 'You hire people',
          nodes: ['You', 'Staff by the hour', 'The work'],
          links: ['brief', 'deliver'],
        },
        {
          name: 'Service as software',
          who: 'You buy the finished work',
          nodes: ['You', 'Agents and a reviewer', 'The finished work'],
          links: ['ask for', 'deliver'],
          lit: 1,
          ours: true,
        },
      ],
      foot: 'In the third row the firm owns the result. Its agents work inside each client’s tools, each under its own name.',
    },
  },

  blocks: [
    {
      kind: 'p',
      text: 'Picture a firm that keeps the books for 140 businesses with two accountants. Six AI agents do the daily work: each is invited into a client’s accounting software, chases the documents it needs by email and text, and hands the finished month to a person to approve. Clients pay for closed books, not for a login. That is service as software: the product is the work, and software does most of it. Obsession gives each of those agents its own inbox, phone number and browser.',
    },
    {
      kind: 'p',
      text: 'Every figure here links to the page it comes from, opened on 30 November 2026.',
    },

    { kind: 'h2', id: 'meaning', text: 'What service as software means' },
    {
      kind: 'p',
      text: 'Software as a service sells access to a tool, and the customer stays responsible for using it to get a result. Service as software turns that round. In Foundation Capital’s words, the responsibility for the outcome sits with the company selling the service ([Foundation Capital](' + FOUNDATION + ')). A tax return prepared by an AI accountant is the page’s own example, set against selling accounting software. Many people write it as “service as a software”, by analogy with software as a service; both name the same model.',
    },
    {
      kind: 'list',
      items: [
        '**It sells the work.** The buyer gets a closed month, a reviewed contract or a booked load.',
        '**Agents do the steps.** People set the rules, review what matters and take the calls only a person can take.',
        '**It is paid from the services budget,** which is far larger than the software budget.',
      ],
    },
    {
      kind: 'p',
      text: 'The phrase belongs to venture investors, and the two essays people cite most differ in a useful way. Foundation Capital wrote about service as software in 2024 and followed it with [“A System of Agents brings service as software to life”](' + FOUNDATION_SYSTEM + '), which describes agents that collaborate the way a human team does. Sequoia’s Julien Bek published [“Services: The New Software”](' + SEQUOIA + ') on 5 March 2026. It never uses the exact phrase, and credits no one for it, but makes the same argument with a sharper test: a copilot sells the tool to a professional, who stays responsible for the output, and an autopilot sells the completed work to the buyer.',
    },
    {
      kind: 'p',
      text: 'General Catalyst reached the same place from the deal side. Its [“The Future of Services”](' + GC + ') (28 August 2025) argues for buying services firms and rebuilding them around AI. It names Eudia in legal, Titan MSP in IT services, Crescendo in customer service, Long Lake in HOA management and Dwelly in UK property management. That is a roll-up route. The other route needs no acquisition: start a firm whose staff are agents.',
    },

    { kind: 'h2', id: 'why-now', text: 'Why the services budget is the prize' },
    {
      kind: 'stat',
      value: '6 to 1',
      label: 'Dollars spent on services for every dollar spent on software, as Sequoia puts it',
      source: 'Sequoia, Services: The New Software, 5 March 2026',
      href: SEQUOIA,
    },
    {
      kind: 'p',
      text: 'The same essay gives the everyday version: a company might pay $10,000 a year for QuickBooks and $120,000 for an accountant to close its books. The tool is the smaller bill. US employer firms in professional, technical and administrative services earned about $3.8 trillion in 2022, the latest national year on the Census Bureau’s series ([FRED, series REVEF54ALLEST](' + CENSUS + ')).',
    },
    {
      kind: 'p',
      text: 'Foundation Capital sizes the whole prize at about $4.6 trillion, made of roughly $2.3 trillion of global salaries in sales and marketing, software engineering, security and HR plus roughly $2.3 trillion of outsourced IT and business process services. That is a venture firm’s estimate, not an audited figure, and it is global. What the two firms agree on is the direction: the money sits where people do the work, and an agent that does the work can be bought from that budget.',
    },
    {
      kind: 'p',
      text: 'Sequoia’s second point explains why it wins as models improve. Software that sells a tool competes with the model. Software that sells the finished work gets better when the model does, because a stronger model makes the same agent a better worker.',
    },

    { kind: 'h2', id: 'model', text: 'How the model earns' },
    {
      kind: 'p',
      text: 'Three features set it apart from both a software company and a services firm.',
    },
    {
      kind: 'list',
      items: [
        '**Price per outcome.** Foundation Capital’s later piece sets out four pricing models: by access (seats), by usage, by job done and by result. It says the trend is toward results, and warns that result pricing breaks when outcomes vary too much from client to client ([Foundation Capital](' + FOUNDATION_LESSONS + ')). Its example is Intercom’s Fin at $0.99 for each successful resolution.',
        '**A few people review many agents.** The staff are the ones who set the standard, check the work that carries risk and answer the client. The number of agents grows without the payroll growing at the same rate.',
        '**Margins closer to software.** General Catalyst’s target for the firms it rebuilds is profit margins of 30 to 40 percent, and its Crescendo example aims at 60 to 65 percent gross margin while automating more than 80 percent of interactions. Both are targets the investor states, not results anyone has audited.',
      ],
    },
    {
      kind: 'p',
      text: 'At Obsession’s list rates one agent identity costs $2.50 a month: its own inbox at $0.50 and its own US or UK number at $2, before texts, browser hours and model use. Here is how that scales with one identity per client.',
    },
    {
      kind: 'art',
      art: {
        kind: 'price',
        title: 'A month of agent identities at list rates',
        rows: [
          { label: '140 clients, a two-accountant firm', value: '$350', note: '$2.50 each' },
          { label: '1,000 clients, a regional firm', value: '$2,500', note: '$2.50 each' },
          { label: '1 million clients, a platform', value: '$2,500,000', note: '$2.50 each' },
        ],
        total: { label: 'Texts, browser hours and model use are billed on top, per use', value: 'One bill', note: 'The persona itself costs nothing while it waits' },
      },
      caption: 'An example. Rates are Obsession’s list prices from the pricing page, before texts, browser hours and model use.',
    },

    { kind: 'h2', id: 'examples', text: 'Examples by trade, and how big each is' },
    {
      kind: 'p',
      text: 'Sequoia’s advice is to start where work is already outsourced, because that proves the buyer accepts paying for an outcome and already has a budget. These trades all work inside their clients’ systems: inboxes, portals and phone lines. Sizes are as each source states them, and each counts a different slice of the market, so do not add them.',
    },
    {
      kind: 'table',
      caption: 'Seven trades that run inside their clients’ systems, with the size each source gives',
      cols: ['Trade', 'What agents do in it', 'Size, as its source states it'],
      rows: [
        [
          'Bookkeeping',
          'Keep each client’s books and chase the documents the close needs',
          '324,124 US payroll and bookkeeping businesses and $76.5B of revenue in 2025 ([IBISWorld](' + IBIS + ')); Sequoia counts accounting and audit as $50B to $80B outsourced in the US',
        ],
        [
          'Staffing',
          'Place an equipped agent with one client for a month, then revoke it',
          'About $180B US revenue in 2025 ([Staffing Industry Analysts](' + SIA + ')); Sequoia puts recruitment and staffing at $200B or more',
        ],
        [
          'Support outsourcing',
          'Answer each brand’s customers by email and chat as that brand’s named agent',
          'Contact centre outsourcing about $103B worldwide ([Grand View Research](' + GVR + ')); wider customer service estimates reach $150B',
        ],
        [
          'Freight brokerage',
          'Call carriers, read carrier portals and update every load several times a day',
          'Logistics business process outsourcing about $26B ([a16z](' + A16Z + '))',
        ],
        [
          'Medical billing',
          'Move prior authorisations across payer portals for each practice',
          '$5.5B to $7.4B of US medical billing outsourcing in 2025 ([Polaris Market Research](' + POLARIS + ')); Sequoia counts healthcare revenue cycle at $50B to $80B outsourced',
        ],
        [
          'Insurance agencies',
          'Chase renewals and certificates across each carrier’s quoting portal',
          'Brokerage labour of $140B to $200B (Sequoia)',
        ],
        [
          'Software agencies',
          'Build and test beside engineers, each invited into the client’s tools',
          'IT services spending of $1.87 trillion worldwide in 2026 ([Gartner](' + GARTNER + '))',
        ],
      ],
    },
    {
      kind: 'p',
      text: 'Every row has the same shape. The work happens in someone else’s inbox, phone line or portal, so an agent can do it only if the client lets it in. That is what makes the idea hard to copy with a chatbot, and it is the subject of the next section.',
    },

    { kind: 'h2', id: 'map', text: 'The AI-native services companies, from their own pages' },
    {
      kind: 'p',
      text: 'Sequoia lists the companies it sees in each trade, among them WithCoverage and Harper in insurance brokerage, Rillet and Basis in accounting, Anterior in healthcare billing, and Crosby in legal. Here is what four of them say on their own pages today. Each is described as it describes itself, and the figures are theirs.',
    },
    {
      kind: 'table',
      caption: 'Four AI-native services companies, as their own pages describe them on 30 November 2026',
      cols: ['Company', 'Trade', 'What its page says', 'Where the work sits'],
      rows: [
        [
          'Basis',
          'Accounting',
          'Agents for accounting firms that run each client’s month-end close and prepare complete returns for review. Its page lists accounting firms as customers and carries their testimonials ([Basis](' + BASIS + ')).',
          'Inside the firm’s own accounting software and client files',
        ],
        [
          'Crosby',
          'Legal',
          'A law firm, not an AI tool, with 50+ licensed attorneys; you ask it in Slack and your legal team gets to work ([Crosby](' + CROSBY + ')).',
          'In the client’s Slack, with its deal history',
        ],
        [
          'Anterior',
          'Health plans',
          'Clinical AI for health plans, with a programme to automate prior authorisation end to end ([Anterior](' + ANTERIOR + ')).',
          'Inside the health plan’s own review workflows',
        ],
        [
          'Crescendo',
          'Customer support',
          'One AI-native system for a brand’s whole customer support operation, with people governing the results ([Crescendo](' + CRESCENDO + ')).',
          'In the brand’s help desk and channels',
        ],
      ],
    },
    {
      kind: 'p',
      text: 'The four sell in different ways, and that is the point of the map. Basis sells agents to accounting firms. Crosby is a law firm whose attorneys work through its software. Anterior and Crescendo sell to the company that owns the work. All four put the finished result, not a login, at the centre of what they sell.',
    },

    { kind: 'h2', id: 'needs', text: 'What every agent in such a firm needs' },
    {
      kind: 'p',
      text: 'A services firm hires people, and each new hire gets an email address, a phone number and logins on day one. An agent that does the same job needs four items at every client: an address, a number, logins and a record, not once for the firm.',
    },
    {
      kind: 'list',
      items: [
        '**Its own identity at each client.** A client’s tools expect a named user with an address and a number that the tool can reach. If the agent borrows a staff member’s login, nobody can tell who did what.',
        '**An invitation from the client.** The client adds the agent to its accounting software, help desk or shared drive as a user, the way it would a new contractor.',
        '**Rules the client sets.** Which systems it may open, who it may contact and what it may spend, with money over a limit waiting for a person.',
        '**A record the client can read.** Every email, text, call and page, dated, with the original.',
        '**Removal in one click.** When the assignment ends, the client takes the agent out and nothing it held stays behind.',
      ],
    },
    {
      kind: 'p',
      text: 'On Obsession, the first and fourth are live today. An agent gets its own inbox, phone number and browser under one [persona](/personas), and every step lands in one event log; developers set it up on the [API](/developers). It signs in only with the logins you give it, and works within the monthly spend limit you set on its key. Per-client rules, approvals above a spending line and removal in one click are designed for V2, in May 2027. Until then, the client’s own tools do the removing: delete the user.',
    },

    { kind: 'desk', desk: 'signature', caption: 'An illustration. One super agent with its own inbox, number, browser and sandbox, under one persona, doing one job over two days. Larkfield and Northwind are examples.' },

    { kind: 'h2', id: 'firms', text: 'Three firms you can run on super agents' },
    {
      kind: 'p',
      text: 'Those needs are what let a very small firm serve a very large book. Here is how it looks at three sizes. The firms and people are invented examples.',
    },
    { kind: 'h3', id: 'one-owner', text: 'One owner, a software firm of specialised agents' },
    {
      kind: 'p',
      text: 'Take Northgate Labs, a software development firm with one owner. Over the years she has learned how a project is scoped, built, tested and shipped. She writes each one as a blueprint, from how she works. Each blueprint runs on its own specialised agent: scoping, front-end, QA and release. Every agent is invited into each client’s Slack, Jira and GitHub under its own work email. It signs in with codes sent to its own number and runs code in its own sandbox.',
    },
    {
      kind: 'p',
      text: 'Every commit, ticket and deploy lands on the agent’s record, and the record is the timesheet the client pays against. As designed from V2 (24 May 2027), a production deploy waits for a person, and a client removes an agent in one click without touching the rest. The owner takes on more contracts and stays the judge and the reviewer, because what she knows about the work is what the blueprints carry. In this example, three people led by her run 30 agent developers across 10 client companies.',
    },
    { kind: 'h3', id: 'ai-employee', text: 'An AI employee at every client' },
    {
      kind: 'p',
      text: 'Several blueprints on one agent make an AI employee. A bookkeeping firm can give each client an operations assistant on its own persona. With [vendor invoice downloads](/blueprints/invoice-collector) it collects every bill from the client’s vendor portals. With [payment chaser](/blueprints/payment-chaser) it chases every overdue invoice the client sent, and with [document chaser](/blueprints/document-chaser) it chases the client for the papers the close needs. The client sees one name doing three jobs, and the firm sells the result as a closed month.',
    },
    { kind: 'h3', id: 'freelancer', text: 'One freelancer, a million agents' },
    {
      kind: 'p',
      text: 'The same design works all the way down to one person. A freelancer who chases documents for mortgage and insurance applications can give every applicant its own agent, with its own inbox and number, answering to the same blueprints. Across every lender and agency she serves, that is a million agents. Each one sleeps for free until a reply wakes it in about 50 milliseconds, and keeps its thread open for the weeks an application takes. She handles the exceptions and the agents do the work.',
    },
    { kind: 'h2', id: 'start', text: 'How to start one on blueprints' },
    {
      kind: 'p',
      text: 'You do not need to build the agent to open the firm. A blueprint packages one job with the agent that does it: when it runs, where it works, what it does and where the results go. Obsession runs it, and you run it for your clients under your own brand ([agencies](/agencies)).',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**Pick one trade where work is already outsourced** and where you know how a good job looks.',
        '**Pick the blueprint that does that job, or describe your own.** Chasing documents and invoices, following up quotes and tracking loads each have one ([document chaser](/blueprints/document-chaser), [vendor invoice downloads](/blueprints/invoice-collector)). If none fits, describe the job in a sentence on [the blueprints page](/blueprints) and Obsession sets it up as a blueprint.',
        '**Give each client its own agent identity,** so each client’s records stay apart.',
        '**Write down how you do the job, and set the standard for review.** Your experience becomes the blueprint’s rules. You, or one hire, check what carries risk and send it on.',
        '**Price per outcome,** such as a closed month or a placed candidate, and let the bill underneath grow with use.',
      ],
    },
    {
      kind: 'p',
      text: 'Developers can build the whole business as an app on the pieces instead. Every user of the app, or every client of the firm, gets its own agent with an inbox and number, and the app hears every reply as an event. The jobs people will run this way are mostly ones nobody has listed yet. Until now, no agent could hold a phone number, an inbox and a signed-in browser under one name for the weeks a job takes.',
    },
    {
      kind: 'p',
      text: 'To go on, read [how to start an AI automation agency](/blog/start-an-ai-automation-agency) for the first client and [AI agent business ideas](/blog/ai-agent-business-ideas) for thirty services with their costs. [Selling AI agents to local businesses](/blog/sell-ai-agents-to-local-businesses) covers the first conversation.',
    },

    { kind: 'h2', id: 'store', text: 'From August 2027, the blueprint itself becomes a product' },
    {
      kind: 'p',
      text: `Shopify let anyone open a store with no stock. Its own report, produced by Deloitte and published on 30 October 2019, says [Shopify’s partner ecosystem generated more than $6.9 billion](${SHOPIFY}) that year, while Shopify’s revenue passed $1.5 billion. The people who built on Shopify earned more than four times what Shopify did, by the company’s own estimate.`,
    },
    {
      kind: 'p',
      text: 'Blueprints let anyone open a service business with no staff. Today that business runs Obsession’s blueprints for clients under its own brand ([agencies](/agencies)). When the blueprint store opens in August 2027, a builder can also publish a blueprint and set its own price, and every run underneath bills Obsession. The report each business receives names the builder, one click from installing it, so every blueprint sells the next. A bookkeeper’s month-end or a claims consultant’s document chase becomes a product sold to every firm with the same job, and the person who wrote it keeps the price.',
    },
    { kind: 'h2', id: 'what-if', text: 'Two what-ifs: Andela and Waystar' },
    {
      kind: 'note',
      title: 'About these examples',
      text: 'These companies are named to illustrate the model from their public work. None is a customer or partner of Obsession, and none has reviewed what we wrote. Their figures are theirs, opened on 30 November 2026.',
    },
    {
      kind: 'p',
      text: '**What if Andela’s client assignments paired its engineers with agent engineers?** Andela says it has 17,000 certified AI-native engineers and 650-plus enterprise clients, and its Deploy offer covers managed AI delivery ([Andela](' + ANDELA + ')). The next step would be an agent engineer inside each client assignment: invited into the client’s code host and chat under its own name, running tests in its own sandbox, with deploys waiting for an Andela engineer and the client able to remove it. It is the Northgate design at the size of 17,000 engineers, and it sits at V2 and V3 of our roadmap, May to August 2027.',
    },
    {
      kind: 'p',
      text: '**What if Waystar’s prior authorisation work reached every payer portal?** Waystar says its platform serves 60 percent of the US patient population and over a million providers, and that its AltitudeAI is built to automate work ([Waystar](' + WAYSTAR + ')). The next step would be one blueprint, learned once on a payer’s portal and then signed in under each practice’s own login, with each practice’s records kept apart and the code the portal sends by text reaching the agent’s own number.',
    },
    {
      kind: 'p',
      text: 'Both share the shape of the firm in the first paragraph: a job done in other people’s systems, by agents with names of their own, under rules someone else sets. Both also run at the scale Obsession is built for, from one agent in one assignment to one in every client, and on to millions of agents asleep for free until the world wakes them in about 50 milliseconds.',
    },

    { kind: 'desk', desk: 'waystar', caption: 'What if · illustration. Waystar is named from its public work; every person, company and number inside is invented. Nothing here is a Waystar screen, and Waystar is not a customer or partner.' },

    { kind: 'h2', id: 'where', text: 'Where Obsession fits' },
    {
      kind: 'p',
      text: 'The agents in a service business need something to work with, and that is Obsession. We turn AI agents into super agents, equipped for any job ([the whole argument](/super-agents)): an inbox, a phone number, messaging, a browser and a sandbox under one persona, through [one API](/developers) and one bill, with each job as a [blueprint](/blueprints) and every step in one record. An agent becomes a [super agent](/glossary/super-agent) when it can act as itself and has a job to do. In a service business, that is every agent at every client.',
    },
    {
      kind: 'cta',
      text: 'Give the agents in your service business inboxes, numbers and browsers of their own. Free plan, no credit card.',
      to: '/developers#join',
      label: 'Start free',
    },

    { kind: 'h2', id: 'questions', text: 'Questions about service as software' },
    {
      kind: 'faq',
      items: [
        {
          q: 'What is service as a software?',
          a: 'Service as a software, usually written service as software, is a model where a company sells finished work, done by AI agents with a few people reviewing, instead of a tool a person must operate. The company owns the result, and is paid per result, per job or per month.',
          link: { label: 'AI agent business ideas', to: '/blog/ai-agent-business-ideas' },
        },
        {
          q: 'Who coined service as software?',
          a: 'Venture investors spread it. Foundation Capital wrote about service as software in 2024, and Sequoia’s Julien Bek published Services: The New Software on 5 March 2026. Neither page credits anyone with the phrase.',
        },
        {
          q: 'What is the difference between SaaS and service as software?',
          a: 'SaaS sells access to a tool and the customer stays responsible for the result. Service as software sells the result, so the seller carries the responsibility and is paid from the services budget instead of the software budget.',
        },
        {
          q: 'What are examples of AI-native services companies?',
          a: 'Sequoia names WithCoverage and Harper in insurance brokerage, Rillet and Basis in accounting, Anterior in healthcare billing and Crosby in legal. Crescendo does customer support, and General Catalyst names Eudia, Titan MSP and Dwelly.',
          link: { label: 'Tools for AI agents', to: '/blog/best-tools-for-ai-agents' },
        },
        {
          q: 'Is service as software priced per outcome?',
          a: 'Often, but not always. Foundation Capital describes four models: by seat, by usage, by job and by result, and says result pricing fails when outcomes vary too much between clients. Intercom’s Fin at $0.99 a resolution is its example.',
        },
        {
          q: 'Can one person run a service as software business?',
          a: 'Yes. One person can run blueprints for clients under their own brand today and give every lead, client or case its own agent, each asleep for free until a reply wakes it. When the blueprint store opens in August 2027, builders can also publish blueprints, set their own price and sell them to every firm with the same job.',
          link: { label: 'The one-person company', to: '/blog/one-person-company-ai-agents' },
        },
        {
          q: 'How do I start a service as software business?',
          a: 'Pick one trade where work is already outsourced, run a blueprint that does the job, give each client its own agent identity, review what carries risk, and price per outcome. Obsession blueprints can run under your own brand.',
          link: { label: 'Agencies', to: '/agencies' },
        },
      ],
    },
    {
      kind: 'note',
      title: 'How we checked this',
      text: 'Every figure comes from the page linked beside it, opened on 30 November 2026, and is stated as that source states it. Foundation Capital’s pages show a site date of November 2026 and name no author, so we say the essays date from 2024, as the firm’s own listing gives. Sequoia’s essay and General Catalyst’s carry their own dates. Each market size counts a different slice and none is added to another. We did not run any of the companies named. Northgate Labs, the bookkeeping firm, the freelancer and the people in them are invented examples.',
    },
  ],

  sources: [
    { title: 'Services: The New Software', publisher: 'Sequoia Capital (Julien Bek)', url: SEQUOIA, date: '2026-03-05' },
    { title: 'AI leads a service as software paradigm shift', publisher: 'Foundation Capital', url: FOUNDATION },
    { title: 'A System of Agents brings service as software to life', publisher: 'Foundation Capital', url: FOUNDATION_SYSTEM },
    { title: 'The $4.6T Services-as-Software opportunity: lessons from the first year', publisher: 'Foundation Capital', url: FOUNDATION_LESSONS },
    { title: 'The Future of Services', publisher: 'General Catalyst', url: GC, date: '2025-08-28' },
    { title: 'Revenue of employer firms, professional, scientific and technical services', publisher: 'US Census Bureau via FRED', url: CENSUS },
    { title: 'Payroll and bookkeeping services in the US', publisher: 'IBISWorld', url: IBIS },
    { title: 'Staffing industry revenue', publisher: 'Staffing Industry Analysts', url: SIA },
    { title: 'Call and contact center outsourcing market', publisher: 'Grand View Research', url: GVR },
    { title: 'Investing in HappyRobot', publisher: 'a16z', url: A16Z },
    { title: 'US medical billing outsourcing market', publisher: 'Polaris Market Research', url: POLARIS },
    { title: 'Gartner forecasts worldwide IT spending', publisher: 'Gartner', url: GARTNER, date: '2026-04-22' },
    { title: 'Basis', publisher: 'Basis', url: BASIS },
    { title: 'Crosby', publisher: 'Crosby', url: CROSBY },
    { title: 'Anterior', publisher: 'Anterior', url: ANTERIOR },
    { title: 'Crescendo', publisher: 'Crescendo', url: CRESCENDO },
    { title: 'Andela', publisher: 'Andela', url: ANDELA },
    { title: 'Waystar', publisher: 'Waystar', url: WAYSTAR },
    { title: 'Shopify’s Global Economic Impact Report: how Shopify partners are changing commerce', publisher: 'Shopify', url: SHOPIFY, date: '2019-10-30' },
  ],

  related: [
    '/super-agents',
    '/glossary/super-agent',
    '/blueprints',
    'recipe:document-chaser',
    'recipe:invoice-collector',
    'start-an-ai-automation-agency',
    'ai-agent-business-ideas',
    'sell-ai-agents-to-local-businesses',
  ],
}
