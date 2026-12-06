import type { BlogPost } from './types'

/* Super agents wave, page 4 (_research/seo/super-agents-29nov/PLAN.md, 30 Nov 2026). Primary "types of ai agents for
   business"; also "types of ai agents with examples". Leaves the textbook head term "types of ai agents" alone beyond one
   short section. The nine ready-made types are the live types of blueprints (src/content/kitPaths.ts); each type's job,
   pieces and blueprints are from its file in src/content/kits/ and the blueprint files in src/content/recipes/. The tenth
   type is the live "Describe your own job" section on /blueprints (#your-own) and /no-code; its example sentence is the
   Finance example in src/content/describe.ts, and the promise stays the site's: we set the job up as a blueprint, never
   "instant". Revised 30 Nov 2026 at Seun's word ("up to 50 rule ... show scale ... AI employees ... a software dev company
   run by blueprint super agents, one owner ... one freelancer running 1,000,000 agents"): the two AI employee roles use
   live blueprints only (accounts assistant: Vendor invoice downloads, Payment chaser, Inbox agent; receptionist: Missed
   call text back, Speed-to-lead callback, Appointment reminders, Inbox agent). The software firm is invented, built from
   the pitch's software agency page (_research/owen-26nov/deck/page_text.md); its pieces are said as today, and the access
   rules (a production deploy waits for a person, one agent switched off at one client) are dated from V2 (24 May 2027).
   The blueprint store is dated to its opening in August 2027 (V3), where builders set their price. Scale: built for
   millions (the site's line); an idle persona costs nothing; the million is never priced. Textbook types: Russell and
   Norvig, Artificial Intelligence: A Modern Approach, 4th US ed. (aima.cs.berkeley.edu, read 30 Nov 2026). Real-company
   what if: Ramp's AP agents, from Ramp's announcement of 7 Oct 2025 (code, approve and pay invoices; card details entered
   in vendor portals); the what-if is ours, and nobody named is a customer or partner. Every other company and person is
   invented. Prices from src/content/prices.ts as read 30 Nov 2026 (inbox $0.50 a month, US or UK number $2 a month).
   Re-read Ramp's page the day this ships. No dashes. */

const AIMA = 'https://aima.cs.berkeley.edu/'
const RAMP = 'https://ramp.com/blog/ramp-ap-agents-announcement'

export const post: BlogPost = {
  slug: 'types-of-ai-agents-for-business',
  title: 'Types of AI agents for business: 10 jobs, with examples',
  dek: 'A business pays an AI agent for a whole job, such as winning a lead or chasing an invoice. Here are the nine ready-made types and a tenth you write yourself, the number each one moves, and how they combine into AI employees and whole firms.',
  metaTitle: 'Types of AI agents for business: 10 jobs, with examples 2026',
  description:
    'The types of AI agents a business runs, sorted by job: win leads, chase invoices, answer customers, your own job and more, and how they combine into roles.',
  answer:
    'The AI agents a business runs fall into 10 types, sorted by the job they do. Nine are ready-made types of Obsession blueprints, and the tenth is a job a team describes in its own words. Each moves a number a team already tracks, using an inbox, a phone number and a browser of its own, which Obsession gives any agent as one persona.',
  primaryKeyword: 'types of ai agents for business',
  keywords: ['types of ai agents for business', 'types of ai agents', 'types of ai agents with examples', 'business ai agents examples', 'ai agents by job'],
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
      title: 'A quote, chased to a yes',
      steps: [
        { label: 'Day 0, quote sent', detail: 'The agent starts a thread from the address of the person who sent it', tone: 'info' },
        { label: 'Day 2, no reply', detail: 'It checks in by email, in the same thread', tone: 'late' },
        { label: 'Day 4, text sent', detail: 'It texts the client from its own number', tone: 'late' },
        { label: 'Day 6, a yes', detail: 'It stops, tells the rep and writes the result to the CRM', tone: 'ok' },
      ],
      foot: 'Example: Northgate Joinery and its client are invented, at northgate.example.',
    },
  },

  blocks: [
    {
      kind: 'p',
      text: 'The AI agents a business runs are best sorted by the job they do, because a job is what a team pays for and measures. There are nine ready-made jobs, and a tenth that a team writes in its own words. Obsession runs the nine as [blueprints](/blueprints).',
    },
    {
      kind: 'p',
      text: 'Textbooks sort agents by how they decide, which tells an engineer how one is built. Sorting by job tells a manager what to ask for. Each job names the number it moves, the pieces the agent needs to act, and a blueprint that does it. Then the types combine: several on one agent make an AI employee, and several AI employees can make a firm.',
    },

    { kind: 'h2', id: 'textbook', text: 'The textbook types, in short' },
    {
      kind: 'p',
      text: 'If you searched for the classic list, it comes from Stuart Russell and Peter Norvig’s [Artificial Intelligence: A Modern Approach](' +
        AIMA +
        ') (4th US edition). It sorts agents into 5 kinds by how they choose what to do:',
    },
    {
      kind: 'list',
      items: [
        '**Simple reflex:** acts on what it sees now, with a fixed rule. A thermostat is the usual example.',
        '**Model-based reflex:** keeps a picture of the world, so it can act on what it cannot see right now.',
        '**Goal-based:** picks actions that lead to a stated goal.',
        '**Utility-based:** weighs several ways to reach the goal and picks the one it values most.',
        '**Learning:** improves its own choices from past results.',
      ],
    },
    {
      kind: 'p',
      text: 'Every agent a business buys today is built on these ideas, usually goal-based with a language model deciding the steps. The list says how the brain works. It does not say what the agent can reach, and that is where business agents succeed or stall.',
    },

    { kind: 'h2', id: 'nine-jobs', text: 'The nine ready-made types a business pays for' },
    {
      kind: 'p',
      text: 'These are the types of blueprints on Obsession. A blueprint packages one job with the agent that does it: when it runs, where it works, what it does and where the results go. Each type groups the jobs that deliver one outcome, and each job stays open until it is done, whether that takes a minute or a month.',
    },

    { kind: 'h3', id: 'win', text: '1. Win every lead' },
    {
      kind: 'p',
      text: '**The job:** answer every new lead and missed call within a minute, then follow up until they book. **The number it moves:** speed to lead, contact rate and meetings booked. **What it needs:** a phone number for the first text and call, an inbox for follow-ups, and WhatsApp or iMessage where leads already are, all under one name.',
    },
    {
      kind: 'p',
      text: 'Start with [Lead follow-up](/blueprints/lead-follow-up), which answers from its own address within a minute and follows up in the same thread for as long as the lead takes to book. Or start with [Speed-to-lead callback](/blueprints/speed-to-lead-callback): it calls each form lead within a minute, texts the ones who miss the call and puts every call in your CRM. See the whole type at [Win every lead](/blueprints/win-every-lead).',
    },

    { kind: 'h3', id: 'chase', text: '2. Chase until it’s done' },
    {
      kind: 'p',
      text: '**The job:** chase the invoices, quotes and documents most businesses chase by hand, on a schedule, until each is settled. **The number it moves:** days sales outstanding, quote-to-close rate and files completed. **What it needs:** an inbox on your own domain, a number for a text reminder, and a browser where a document has to be uploaded to a client portal. It waits for free between reminders, so one agent can hold thousands of open items.',
    },
    {
      kind: 'p',
      text: 'Start with [Payment chaser](/blueprints/payment-chaser), firmer each week and stopped the minute payment lands, or [Quote follow-up](/blueprints/quote-follow-up). The type page is [Chase until it’s done](/blueprints/chase-until-done).',
    },
    {
      kind: 'p',
      text: '**What if this ran beside a finance tool?** Ramp says its [AP agents](' +
        RAMP +
        ') code invoices, recommend approvals and pay eligible bills by entering card details in the vendor’s payment portal (announced 7 October 2025). A chasing agent would be the next step for invoices that never arrive. It asks the vendor from its own inbox and takes the portal’s sign-in code by text on its own number. Then it downloads the invoice in its own browser and hands it to the AP agent to code and pay. This is our illustration of the idea. Ramp is named for its public work only; it is not a customer or partner and has not seen this example.',
    },

    { kind: 'h3', id: 'answer', text: '3. Answer every customer' },
    {
      kind: 'p',
      text: '**The job:** answer every email, call and message, and hand the unsure ones to a person. **The number it moves:** first response time, first-contact resolution and no-show rate. **What it needs:** one inbox, one number and messaging apps under one name, so a customer meets the same agent however they get in touch.',
    },
    {
      kind: 'p',
      text: 'Start with the [Inbox agent](/blueprints/inbox-agent), which answers every email from its own address and hands the rest to a person in Slack. Or start with [Appointment reminders](/blueprints/appointment-reminders): it texts everyone booked the day before, calls anyone who hasn’t confirmed and offers every no-show a new time. Each confirmation and move goes back to your calendar. The type page is [Answer every customer](/blueprints/answer-every-customer).',
    },

    { kind: 'h3', id: 'portals', text: '4. Work behind logins' },
    {
      kind: 'p',
      text: '**The job:** sign in to the portals your team works in each morning and bring back what is waiting there: approvals, loads, invoices. **The number it moves:** hours spent on portal checks, items missed and time to act. **What it needs:** a browser that keeps its session for weeks, an inbox and a number for each portal’s login codes, and one identity across all three, so a code that arrives by text is used in the same agent’s browser.',
    },
    {
      kind: 'p',
      text: 'Start with [Prior authorization status](/blueprints/prior-authorization-status) for payer portals or [Load tracking](/blueprints/load-tracking) for carrier portals. The type page is [Work behind logins](/blueprints/work-behind-logins).',
    },

    { kind: 'h3', id: 'watch', text: '5. Watch the market' },
    {
      kind: 'p',
      text: '**The job:** sign up at each competitor as a new customer and keep every email, text, price and offer, dated. **The number it moves:** share of voice, price position, win rate against a named competitor. **What it needs:** a persona per competitor that keeps its inbox, number and browser for months, free while it waits.',
    },
    {
      kind: 'p',
      text: 'Start with [Competitor tracking](/blueprints/competitor-tracking) or [Price watch](/blueprints/price-watch), which reads member prices and subscriber codes each morning. The type page is [Watch the market](/blueprints/watch-the-market).',
    },

    { kind: 'h3', id: 'buy', text: '6. Buy, book and order' },
    {
      kind: 'p',
      text: '**The job:** place orders and make bookings inside limits you set, and file every confirmation. **The number it moves:** stock-outs, time spent on reordering and receipts matched to orders. **What it needs:** one identity a store can email, text and sign in to, so every confirmation and code returns to the agent that placed the order.',
    },
    {
      kind: 'p',
      text: 'Start with the [Supplier reorder agent](/blueprints/supplier-reorder-agent) or the [Agent checkout test](/blueprints/agent-checkout-test), which shops your store the way shoppers’ agents do and shows where each got stuck. The type page is [Buy, book and order](/blueprints/buy-book-and-order).',
    },

    { kind: 'h3', id: 'build', text: '7. Build agent products' },
    {
      kind: 'p',
      text: '**The job:** give every user of your app an agent with its own address and number. **The number it moves:** activation and the cost of running each user’s agent. **What it needs:** every piece through one key (inbox, number, messaging, browser and sandbox), with one invoice in place of three to five vendors.',
    },
    {
      kind: 'p',
      text: 'Start with the [iMessage assistant](/blueprints/imessage-assistant) or the [Outbound agent check](/blueprints/outbound-agent-check), which joins your AI SDR’s lists as a prospect and keeps every message it sends. The type page is [Build agent products](/blueprints/build-agent-products).',
    },

    { kind: 'h3', id: 'test', text: '8. Test sign-up and agents' },
    {
      kind: 'p',
      text: '**The job:** go through your sign-up, checkout and forms as a new customer would, and call and chat with your own AI agent, after every release. **The number it moves:** escaped defects, activation and resolution rate. **What it needs:** one persona per journey with its own inbox, number and browser, awake about 50 ms after a message lands and free while it waits.',
    },
    {
      kind: 'p',
      text: 'Start with the [Sign-in code check](/blueprints/sign-in-code-check) or the [Voice agent check](/blueprints/voice-agent-check), which calls your voice agent and then waits days for the text, email and callback it promised. The type page is [Test sign-up and agents](/blueprints/test-sign-up-and-agents).',
    },

    { kind: 'h3', id: 'train', text: '9. Train and test agents' },
    {
      kind: 'p',
      text: '**The job:** give every run of an agent a real place to practise, with its own identity, browser and computer. **The number it moves:** task success rate and regressions caught before release. **What it needs:** a sandbox, browser, inbox and number per run, started by the thousand and costing nothing while a run waits.',
    },
    {
      kind: 'p',
      text: 'Start with [Nightly agent evaluation](/blueprints/nightly-agent-evaluation) or the [Vendor agent check](/blueprints/vendor-agent-check), which runs your hardest cases on each shortlisted vendor’s agent before you sign. The type page is [Train and test agents](/blueprints/train-and-test-agents).',
    },

    { kind: 'desk', desk: 'lemonade', caption: 'What if · illustration. Lemonade is named from its public work; every person, company and number inside is invented. Nothing here is a Lemonade screen, and Lemonade is not a customer or partner.' },

    { kind: 'h2', id: 'own', text: 'The tenth type: your own job, in a sentence' },
    {
      kind: 'p',
      text: 'Most lists stop at the jobs someone has already packaged. The tenth type is the job only your team knows, because nobody else has ever had to do it your way. You write it in a sentence and Obsession sets it up as a blueprint.',
    },
    {
      kind: 'p',
      text: '**The job:** whatever the nine leave out, for example “every Friday, download new invoices from our 120 supplier portals and add them to the finance sheet”. **The number it moves:** the one your team already reports for that work. **What it needs:** whichever pieces the job calls for. Every agent already has its own phone number, inbox and browser, so the job runs at one location or thousands, with no code to write.',
    },
    {
      kind: 'p',
      text: 'Each phrase becomes part of the blueprint: when it runs, where it works, what it does and where the results go. Write yours under [Describe your own job](/blueprints#your-own) on the blueprints page or on [no code](/no-code).',
    },

    {
      kind: 'table',
      caption: 'Ten jobs, the number each moves and the pieces it uses',
      cols: ['Type', 'The job', 'The number it moves', 'Pieces it leans on'],
      rows: [
        ['Win every lead', 'Answer in a minute, follow up until they book', 'Speed to lead, meetings booked', 'Number, inbox, messaging'],
        ['Chase until it’s done', 'Settle invoices, quotes and documents', 'Days sales outstanding, quote-to-close', 'Inbox, number, browser'],
        ['Answer every customer', 'Reply on every channel, hand over the unsure', 'First response time, no-shows', 'Inbox, number, messaging'],
        ['Work behind logins', 'Check portals every morning', 'Hours on portal checks', 'Browser, inbox, number'],
        ['Watch the market', 'Follow every competitor as a customer', 'Win rate, price position', 'Inbox, number, browser'],
        ['Buy, book and order', 'Order and book inside your limits', 'Stock-outs, receipts matched', 'Browser, inbox, number'],
        ['Build agent products', 'An agent for every user of your app', 'Activation, cost per agent', 'All five pieces'],
        ['Test sign-up and agents', 'Check sign-ups and bots after each release', 'Escaped defects', 'Inbox, number, browser'],
        ['Train and test agents', 'A real place for every run', 'Task success, regressions', 'Sandbox, browser, inbox, number'],
        ['Your own job', 'Any job you write in a sentence', 'The number you already report', 'Whichever pieces it needs'],
      ],
    },

    { kind: 'h2', id: 'why-pieces', text: 'Why the pieces decide whether an agent can do the job' },
    {
      kind: 'p',
      text: 'Look down the last column of that table. The same four pieces keep appearing: an inbox, a phone number, a browser and, for builders, a sandbox. An agent that can think but has none of them can plan a chase, and then has nowhere to send it from.',
    },
    {
      kind: 'p',
      text: 'The usual workaround is to borrow a person’s email and login. Then nobody can tell who did what, a code sent by text has nowhere to land, and the first portal that signs the agent out ends the job. A new hire gets an address, a number and logins on day one. An agent needs the same, under its own name.',
    },
    {
      kind: 'p',
      text: 'Obsession gives any agent those pieces as one persona, through one API and one bill. An inbox costs $0.50 a month and a US or UK number $2 a month. A persona that is waiting costs nothing, so an agent that waits a week for a client’s reply is not a bill. Every email, text, call and page lands in one event log, dated, with the original.',
    },

    { kind: 'h2', id: 'super-agent', text: 'Where the super agent fits' },
    {
      kind: 'p',
      text: 'None of these ten needs a different brain. Each is an agent given a job and the means to do it. [A super agent](/glossary/super-agent) is an AI agent that takes on a whole job, not a single task. It plans the steps, uses tools or other agents to do them, and keeps acting until the job is done. In Obsession, an agent becomes one when it can act as itself and has a job to do.',
    },
    {
      kind: 'p',
      text: 'Because every blueprint runs on the agent’s own inbox, number and browser, one agent can carry several types at once. The second blueprint picks up the identity the first one already uses. That is where the types stop being a list and start being a team. The full argument is on the [super agents page](/super-agents).',
    },

    { kind: 'h2', id: 'combine', text: 'Several types on one agent make an AI employee' },
    {
      kind: 'p',
      text: 'A blueprint is one job. A role is several jobs done by the same person under the same name, and an AI employee is the same thing for an agent. Two roles show how the types stack.',
    },

    { kind: 'h3', id: 'accounts', text: 'An accounts assistant: three blueprints from three types' },
    {
      kind: 'p',
      text: 'One agent, one address on your domain. On Monday, [Vendor invoice downloads](/blueprints/invoice-collector) signs in to every vendor portal, takes each portal’s code by text on its own number and files every new invoice. Through the week, [Payment chaser](/blueprints/payment-chaser) chases every invoice your clients owe, firmer each week, and stops the minute a payment lands.',
    },
    {
      kind: 'p',
      text: 'In between, the [Inbox agent](/blueprints/inbox-agent) answers the finance inbox: a copy of an invoice, how to pay, a due date. A dispute goes to the person you name, with the whole thread. A vendor who answers Monday’s question on Thursday reaches the same agent, in the same thread, on the same record. With three separate tools, that reply would land in a system that never asked the question.',
    },

    { kind: 'h3', id: 'receptionist', text: 'A receptionist: four blueprints from two types' },
    {
      kind: 'p',
      text: 'One agent, a number for each location and one inbox. [Missed call text back](/blueprints/missed-call-text-back) texts every caller the team misses within seconds and books a time. [Speed-to-lead callback](/blueprints/speed-to-lead-callback) calls every web form lead within a minute. [Appointment reminders](/blueprints/appointment-reminders) confirms tomorrow’s bookings and rebooks every no-show, and the [Inbox agent](/blueprints/inbox-agent) answers the email.',
    },
    {
      kind: 'p',
      text: 'A patient who missed a call on Monday, booked by text and moved the slot by email on Wednesday has dealt with one receptionist. The owner reads one record of all of it. The people-shaped version of this idea, with what a month costs against a hire, is in [AI employees for business](/blog/ai-employees).',
    },

    { kind: 'desk', desk: 'signature', caption: 'An illustration. One super agent with its own inbox, number, browser and sandbox, under one persona, doing one job over two days. Larkfield and Northwind are examples.' },

    { kind: 'p', text: 'The role growing fastest is the agent beside each seller. Ramp switched off its AI SDR in December 2025 and gave its own reps agents instead ([Unify’s Ramp teardown](https://www.unifygtm.com/the-jump/ramp-teardown)), and Vercel, LangChain, Deel, SafetyCulture and Zapier built their own ([a study of 11 growth-stage companies](https://www.thesignal.club/p/9-lessons-from-11-growth-stage-companies)). On one agent, Win every lead answers each new lead, Answer every customer catches every reply to the rep’s campaigns, and Chase until it’s done keeps each thread going until the buyer books or says no. It writes the recap after the call and keeps the CRM current, and the rep approves what goes to a buyer.' },

    { kind: 'h2', id: 'firm', text: 'A whole firm on blueprints: one owner, many specialist agents' },
    {
      kind: 'p',
      text: 'Take the idea one step further, to a software development firm with one owner and no other staff (the firm is invented). The owner has spent years scoping projects, building front ends, testing releases and shipping them. Each of those skills is written down once as a blueprint of the owner’s own. Each runs on a specialist agent: one for scoping, one for front-end work, one for QA and one for releases.',
    },
    {
      kind: 'p',
      text: 'When the firm signs a client, each agent is invited into the client’s Slack, Jira and GitHub under its own work email, the way a contractor would be. It signs in with codes sent to its own number and runs code in its own sandbox. It uses only the logins the client gives it. Every email, message and page it touches lands on its record, dated, with the original, and that record is the timesheet the client reads.',
    },
    {
      kind: 'p',
      text: 'The owner stays the judge. The agents carry the owner’s way of working to more clients than one person could serve. The owner spends the day on what still needs a senior engineer: the architecture, the hard review, the client call. From V2 (May 2027), access rules hold every production deploy until a person approves it, and let the firm switch off one agent at one client without touching the rest.',
    },
    {
      kind: 'p',
      text: 'The same shape fits any trade that works inside its clients’ systems, from bookkeeping to recruiting to support. When the blueprint store opens in August 2027, the owner can publish those blueprints for other firms to install, at a price the owner sets. Why a service sold this way earns like software is in [service as software](/blog/service-as-software).',
    },

    { kind: 'h2', id: 'scale', text: 'From one agent to a million' },
    {
      kind: 'p',
      text: 'Every one of these types works the same way at any size. A plumber starts with one agent on the Free plan. A clinic group runs one per location. A recruiting app gives one to every recruiter who signs up.',
    },
    {
      kind: 'p',
      text: 'The fleet is where the economics change. Obsession is built for millions of agents, and a persona that is waiting costs nothing, awake about 50 ms after a message lands. So one freelancer who sells lead follow-up to estate agents can give every lead its own agent, with its own address and a thread that stays open for weeks. At a million leads that is a million agents, each asleep for free until a reply wakes it, run by one person from one key and one bill.',
    },

    { kind: 'h2', id: 'start', text: 'How to pick your first type' },
    {
      kind: 'list',
      items: [
        '**Pick the number you already track.** If your sales team reports speed to lead, start with Win every lead. If finance reports days sales outstanding, start with Chase until it’s done.',
        '**Pick a job that waits.** The gain is largest where today a person remembers to follow up, because an agent does not forget and costs nothing while it waits.',
        '**Start with one blueprint, on the Free plan.** Each is billed on the pieces it uses, at list rates. Add a second type to the same agent once the first holds, and it becomes an AI employee.',
        '**Nothing on the list fits?** Describe your own job in a sentence and Obsession sets it up as a blueprint.',
        '**Building it yourself?** Code libraries such as the OpenAI Agents SDK or LangGraph decide what the agent does. You would still add and run the inbox, number, browser and record. [Best AI agent builders](/blog/best-ai-agent-builders) compares them, and [how to build an AI agent from scratch](/blog/how-to-build-an-ai-agent-from-scratch) walks through it.',
      ],
    },
    {
      kind: 'cta',
      text: 'Pick one of the ten jobs, or describe your own, and put a super agent on it.',
      to: '/blueprints',
      label: 'Browse blueprints',
    },

    {
      kind: 'faq',
      items: [
        {
          q: 'What are the types of AI agents?',
          a: 'In textbooks there are 5: simple reflex, model-based reflex, goal-based, utility-based and learning agents, which describe how an agent decides. For business, the more useful sort is by job. There are nine ready-made types (win leads, chase invoices, answer customers, work behind logins, watch the market, buy and book, build agent products, test sign-ups and agents, and train agents) and a tenth, the job a team describes in its own words.',
        },
        {
          q: 'What are examples of AI agents in business?',
          a: 'An accounts assistant that downloads every vendor invoice from its portals, chases every overdue client invoice until it is paid and answers the finance inbox, all from one address. A receptionist that texts back every missed call, calls every web lead within a minute and rebooks every no-show. A software firm whose specialist agents work inside each client’s Slack, Jira and GitHub under their own work emails.',
        },
        {
          q: 'Which type of AI agent should a company start with?',
          a: 'Start with the job that waits on a person to remember: following up a quote, chasing an invoice or answering the inbox. Pick the one tied to a number you already track and run a single blueprint on the Free plan first.',
          link: { label: 'Browse blueprints', to: '/blueprints' },
        },
        {
          q: 'Can one AI agent do several jobs?',
          a: 'Yes. Several blueprints on one agent make an AI employee. An accounts assistant can download vendor invoices, chase overdue ones and answer the finance inbox from the same address, with every step on one record.',
          link: { label: 'AI employees for business', to: '/blog/ai-employees' },
        },
        {
          q: 'What if the job I need is not on the list?',
          a: 'Describe it in a sentence: when it runs, where it works, what it does and where the results go. Obsession sets it up as a blueprint, on an agent that already has its own phone number, inbox and browser.',
          link: { label: 'Describe your job', to: '/blueprints#your-own' },
        },
        {
          q: 'What does an AI agent need to work in a business?',
          a: 'Beyond a model, it needs ways to act as itself: an inbox that gets replies, a phone number that takes calls and texts, a browser that stays signed in, and a record of every step. Without them it borrows a person’s logins and stalls at the first code sent by text.',
        },
        {
          q: 'Is a super agent a different type of AI agent?',
          a: 'No. A super agent is an AI agent that takes on a whole job, not a single task. Any of the ten types can be one when the agent has the means to act as itself and a job to do.',
          link: { label: 'What is a super agent?', to: '/glossary/super-agent' },
        },
      ],
    },
  ],

  sources: [
    { title: 'Ramp teardown', publisher: 'Unify', url: 'https://www.unifygtm.com/the-jump/ramp-teardown' },
    { title: '9 lessons from 11 growth-stage companies', publisher: 'The Signal', url: 'https://www.thesignal.club/p/9-lessons-from-11-growth-stage-companies', date: '2026-03-19' },
    {
      title: 'Artificial Intelligence: A Modern Approach, 4th US edition',
      publisher: 'Stuart Russell and Peter Norvig',
      url: AIMA,
      date: '2020',
    },
    {
      title: 'Ramp launches AP agents',
      publisher: 'Ramp',
      url: RAMP,
      date: '2025-10-07',
    },
  ],

  related: [
    'team-of-ai-agents','/super-agents', '/glossary/super-agent', '/blueprints', 'recipe:lead-follow-up', 'recipe:payment-chaser', 'ai-employees', 'service-as-software', 'best-ai-agent-builders'],
}
