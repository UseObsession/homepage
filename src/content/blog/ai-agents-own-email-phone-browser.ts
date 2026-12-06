import type { BlogPost } from './types'

/* Wave 1, post 1 of the authority plan of 6 Dec 2026 (_research/seo/gsc-trends-6dec/PLAN.md; WRITER_BRIEF.md, writer A).
   The tracker: a dated table of the 2026 launches that gave AI agents identities of their own, refreshed monthly,
   rows newest first. Primary "ai agent email address" (Google suggests "email address for ai agent", 6 Dec 2026).
   Readers: founders, product leads and developers deciding whether their agents keep borrowing a person's login.
   Every row was read on the company's own page on 6 and 7 December 2026:
   OpenAI, Introducing dots (29 Sep 2026): its own cloud computer and its own browser, Pro and Business Premium.
   OpenAI, ChatGPT release notes: 28 Oct (texting your dot in beta for Pro users in the United States; a dot
   texts its owner and no one else), 13 Nov (Wallet in dots for Pro users in the United States), 2 Dec (dots on Plus; eligible US Plus and Pro users can use ChatGPT Wallet).
   OpenAI help centre, Getting started with your dot: "At launch, you cannot give your dot its own standalone email
   address"; you can connect your personal email. (TechCrunch's report that dots will "soon" get addresses rests on an
   OpenAI employee's post, not an OpenAI page, so it is left out.)
   Kernel, Series B announcement (1 Dec 2026): $60M led by Lightspeed, $600M valuation, browsers that "stay logged in
   across tasks", money for "identity, login and payment layers".
   Meta newsroom, Introducing Muse in the UK (23 Nov, updated 24 Nov 2026): its own virtual computer in the cloud,
   checkout with Onelink built by Stripe and Shop Pay, connect your email and calendar, asks before sending or buying.
   Okta, Okta for AI Agents generally available (5 Nov 2026): agents registered in Universal Directory, short-lived
   scoped tokens in place of hardcoded credentials.
   Cloudflare blog, Trusted Agent Delegation (5 Nov 2026): four disclosure levels (nothing, session, account, unique).
   Claude blog, Introducing Claude Duet (21 Oct 2026): a virtual machine with its own browser, connected apps, waits for
   approval before sending a message or making a payment.
   Instinct: the founder's X post of Tue 8 Sep 2026 could not be opened (X returned 402), and Instinct's own blog has
   no posts, so the row cites TechCrunch's report of 9 Sep 2026, which quotes and links the post.
   Nylas blog, Introducing Nylas Agent Accounts (17 Jun 2026): an address on your domain and a calendar, one call.
   Y Combinator, AgentPhone (Spring 2026 batch): phone numbers for AI agents; iMessage, WhatsApp, RCS, SMS, calling.
   Stripe newsroom, Sessions 2026 (29 Apr 2026): agents pay with Link, a one-time-use card per task, each approved.
   Obsession's lines from src/content/pages/developers.ts and src/content/pieces/*.ts, prices from
   src/lib/pricing/pricing.json (v2026-11-22.3): inbox $0.50 a month, US or UK number $2 a month, browser $0.10 an hour.
   Larkfield is invented. The definition of a super agent is SUPER_AGENT.definition in src/content/glossary.ts, word for
   word. No blocks or checks are raised (Seun, 25 Nov). British English, no dashes. */

const OPENAI_DOTS = 'https://openai.com/index/introducing-dots/'
const OPENAI_NOTES = 'https://help.openai.com/en/articles/6825453-chatgpt-release-notes'
const OPENAI_HELP = 'https://help.openai.com/en/articles/20001530-getting-started-with-your-dot'
const KERNEL = 'https://www.kernel.sh/blog/series-b-announcement'
const META_MUSE = 'https://about.fb.com/news/2026/11/introducing-muse-in-the-uk/'
const OKTA = 'https://www.okta.com/blog/ai/okta-for-ai-agents-general-availability/'
const CLOUDFLARE = 'https://blog.cloudflare.com/trusted-agent-delegation/'
const CLAUDE_DUET = 'https://claude.com/blog/claude-duet'
const INSTINCT_TC = 'https://techcrunch.com/2026/09/09/viral-ai-assistant-instinct-now-has-its-own-email-address/'
const NYLAS = 'https://www.nylas.com/blog/introducing-nylas-agent-accounts/'
const AGENTPHONE = 'https://www.ycombinator.com/companies/agentphone'
const STRIPE = 'https://stripe.com/newsroom/news/sessions-2026'

export const post: BlogPost = {
  slug: 'ai-agents-own-email-phone-browser',
  title: 'AI agent email address, phone number and browser: the 2026 launches',
  dek: 'In 2026 the companies building AI agents started giving them identities of their own. Every launch, dated and sourced, newest first, and what an agent identity needs before customers, suppliers and websites trust it.',
  metaTitle: 'AI agent email address: which companies gave agents one',
  description:
    'Which companies gave AI agents an email address, phone number, browser or wallet in 2026, each launch dated and sourced, and what makes an agent trusted.',
  answer:
    'An AI agent email address is an inbox the agent owns, so replies, sign-in links and receipts reach the agent instead of a person’s mailbox. Obsession gives an agent an inbox, a phone number and a browser under one identity; Nylas pairs an address with a calendar, and AgentPhone sells numbers. Through 2026 Instinct, OpenAI and Meta each shipped parts of an agent identity, and Kernel raised $60M for browsers that stay logged in.',
  primaryKeyword: 'ai agent email address',
  keywords: ['email address for ai agent', 'ai agent with its own email'],
  category: 'Build agent products',
  published: '2026-12-07',
  updated: '2026-12-07',
  readingMinutes: 10,
  authors: [
    { name: 'Seun Akinniranye', role: 'Cofounder' },
    { name: 'James Akinniranye', role: 'Cofounder' },
  ],
  hero: {
    art: {
      kind: 'sides',
      title: 'Borrowed login or an identity of its own',
      rows: [
        {
          name: 'A borrowed login',
          who: 'Dana’s accounts at larkfield.example',
          nodes: ['The agent', 'Dana’s inbox and logins', 'The supplier'],
          links: ['signs in as Dana', 'replies go to Dana'],
        },
        {
          name: 'An identity of its own',
          who: 'One persona: inbox, number, browser',
          nodes: ['The agent', 'Its own inbox, number, browser', 'The supplier'],
          links: ['acts as itself', 'replies reach it'],
          lit: 1,
          ours: true,
        },
      ],
      foot: 'Example: with its own identity, the supplier’s reply and the sign-in code reach the agent that asked, and every step is logged. Larkfield is invented.',
    },
  },

  blocks: [
    {
      kind: 'p',
      text: 'An AI agent email address is an inbox that belongs to the agent itself, so a supplier’s reply, a sign-in link or an order receipt reaches the agent that asked for it. On 2 December 2026 OpenAI put its dots agent on ChatGPT Plus. Each dot has its own cloud computer and its own browser, and eligible US users can let it buy with ChatGPT Wallet, but its email is still its owner’s.',
    },
    {
      kind: 'p',
      text: 'Through 2026 the companies building agents shipped the parts a new employee gets on day one. They include an address, a number, a computer with a browser, a wallet and a name a website can check. Obsession, which we make, gives every agent an inbox, a phone number and a browser under one identity, on one bill. The table lists each launch with its date and a link to the company’s own page, newest first. It is refreshed every month, and every row was checked on 7 December 2026.',
    },

    { kind: 'h2', id: 'launches', text: 'The 2026 launches, newest first' },
    {
      kind: 'table',
      caption: 'Launches in 2026 that gave AI agents parts of an identity of their own, as each company’s own page described them on 7 December 2026',
      cols: ['Date', 'Company and launch', 'What the agent got', 'Source'],
      rows: [
        [
          '2 Dec 2026',
          'OpenAI: dots reach ChatGPT Plus',
          'A wallet: eligible US Plus and Pro users can let a dot buy with ChatGPT Wallet. Its email is still the owner’s, because at launch a dot can’t have a standalone address of its own',
          `[ChatGPT release notes](${OPENAI_NOTES})\n[OpenAI help centre](${OPENAI_HELP})`,
        ],
        [
          '1 Dec 2026',
          'Kernel: a $60M Series B led by Lightspeed',
          'Cloud browsers that stay logged in across tasks, with the money going to identity, login and payment layers that help websites trust agents',
          `[Kernel](${KERNEL})`,
        ],
        [
          '23 Nov 2026',
          'Meta: Muse launches in the UK',
          'Its own virtual computer in the cloud and checkout through Stripe’s Onelink or Shopify’s Shop Pay. It works through the email and calendar you connect, and asks before it sends an email or buys',
          `[Meta](${META_MUSE})`,
        ],
        [
          '5 Nov 2026',
          'Okta: Okta for AI Agents, generally available',
          'An identity inside the company: each agent registered in Okta’s directory, with short-lived, scoped tokens in place of hardcoded passwords',
          `[Okta](${OKTA})`,
        ],
        [
          '5 Nov 2026',
          'Cloudflare: the Trusted Agent Delegation coalition',
          'A shared way for a website to ask who an agent acts for, at four levels: nothing, the session, the account or one unique person',
          `[Cloudflare](${CLOUDFLARE})`,
        ],
        [
          '28 Oct 2026',
          'OpenAI: texting your dot, in beta',
          'Texting with its owner, for Pro users in the US. A dot texts its owner and no one else',
          `[ChatGPT release notes](${OPENAI_NOTES})`,
        ],
        [
          '21 Oct 2026',
          'Anthropic: Claude Duet, research preview',
          'A virtual machine with its own browser, so it works while your devices are off. It uses the apps you connect and waits for your approval before it sends a message or makes a payment',
          `[Claude](${CLAUDE_DUET})`,
        ],
        [
          '29 Sep 2026',
          'OpenAI: dots launch',
          'Its own cloud computer and its own browser, for Pro and Business Premium users',
          `[OpenAI](${OPENAI_DOTS})`,
        ],
        [
          '8 Sep 2026',
          'Instinct: an email address for the agent',
          'Its own address at mail.instinct.com, to sign up for services, contact businesses and follow up on pending items',
          `[TechCrunch, on the founder’s announcement](${INSTINCT_TC})`,
        ],
        [
          '17 Jun 2026',
          'Nylas: Agent Accounts',
          'An email address on your own domain and a calendar, as one account made in one call',
          `[Nylas](${NYLAS})`,
        ],
        [
          'Spring 2026',
          'AgentPhone, from Y Combinator’s Spring 2026 batch',
          'Phone numbers of its own, to call and message by SMS, iMessage, WhatsApp and RCS',
          `[Y Combinator](${AGENTPHONE})`,
        ],
        [
          '29 Apr 2026',
          'Stripe: Link for agents',
          'A wallet: a one-time-use card for each task, so the agent never sees the real card, and the person approves each payment',
          `[Stripe](${STRIPE})`,
        ],
      ],
    },

    { kind: 'h2', id: 'pattern', text: 'What the launches have in common' },
    {
      kind: 'p',
      text: 'Two groups appear when you read down the table. The personal agents from OpenAI, Anthropic and Meta each got a computer and a browser of their own in 2026. Each works through the email and accounts its owner connects, and asks its owner before it sends or buys. OpenAI’s help centre says plainly that at launch a dot can’t have a standalone email address.',
    },
    {
      kind: 'p',
      text: 'The second group sells the parts, one company at a time. Instinct and Nylas give the agent an address, AgentPhone a number, Kernel a browser that stays signed in and Stripe a one-time card for each task. Okta and Cloudflare work on the other side of the same problem: how a company and a website know which agent they are dealing with, and who answers for it.',
    },
    {
      kind: 'p',
      text: 'An agent that does real work for a business needs what a new hire gets, and the market shipped it piece by piece through 2026. For a team building agents, the decision is whether each agent keeps borrowing a person’s login or gets an identity of its own.',
    },

    { kind: 'h2', id: 'why', text: 'Why agents are getting identities of their own' },
    {
      kind: 'list',
      items: [
        '**Replies have to reach the agent.** A supplier who answers by email, a portal that sends a 6-digit sign-in code by text, a guest who calls back: each goes to the address or number the agent used. On a borrowed inbox it lands with a person, and the agent waits.',
        '**The work runs while nobody is signed in.** An agent that follows up for 3 weeks can’t depend on a person’s session staying open. A browser of its own keeps its own logins between runs, as [can AI agents log in to websites](/blog/can-ai-agents-log-in-to-websites) explains.',
        '**Someone has to see who did what.** When an agent writes from Dana’s address, the supplier, the auditor and Dana herself can’t tell which messages she sent. An identity of its own, with a log of every action, separates the two.',
        '**Websites and payment companies want to know who an agent acts for.** Cloudflare’s coalition, Okta’s directory and Kernel’s round all fund the same work: telling a known agent, with an owner behind it, from an unknown one.',
      ],
    },
    {
      kind: 'p',
      text: 'Give an agent an identity of its own and a whole job, and it becomes what we call a super agent. In the general sense, “A super agent is an AI agent that takes on a whole job, not a single task. It plans the steps, uses tools or other agents to do them, and keeps acting until the job is done.” [Super agent](/glossary/super-agent) gives the full definition, and [the super agents thesis](/super-agents) sets out where it leads.',
    },

    { kind: 'h2', id: 'needs', text: 'What an agent identity needs before people trust it' },
    {
      kind: 'p',
      text: 'An address and a number make an agent reachable. A supplier, a customer or an auditor trusts it when it also has an owner, rules it keeps and a log of what it did:',
    },
    {
      kind: 'list',
      items: [
        '**Its own inbox,** a real address with each thread kept, so replies and links reach it. [A comparison of email services for AI agents](/blog/best-email-api-for-ai-agents) sets out the providers.',
        '**Its own number,** for texts, calls and sign-in codes. In the US, business texting needs carrier registration before the first message, and [10DLC registration](/blog/10dlc-registration) walks through it.',
        '**A browser with logins made for it,** so you can switch the agent off without touching anyone’s own account.',
        '**One identity over all three,** so the code that arrives by text reaches the same agent whose browser is waiting at the login page.',
        '**An owner and rules,** a named person it hands over to. It keeps clear rules: it says it’s an AI, texts and calls only people who gave the business their number, and stops before payment unless given your card.',
        '**A log of every action:** each email, text, call and page with its time and the original behind it. A supplier who asks who wrote to them gets an answer.',
      ],
    },
    {
      kind: 'art',
      art: {
        kind: 'log',
        title: 'One agent, one identity, one portal',
        who: 'Ops agent at larkfield.example',
        rows: [
          { time: 'Mon 09:02', text: 'email.sent', detail: 'Asks a supplier for March’s invoice from ops@larkfield.example', tone: 'info' },
          { time: 'Tue 14:40', text: 'email.received', detail: 'The supplier replies: the invoice is in its portal', tone: 'info' },
          { time: 'Tue 14:41', text: 'page.visited', detail: 'The portal’s login page, in the agent’s own browser', tone: 'info' },
          { time: 'Tue 14:41', text: 'sms.received', detail: 'Sign-in code on the agent’s own number, used 4 seconds later', tone: 'ok' },
          { time: 'Tue 14:42', text: 'Invoice downloaded', detail: 'Sent to the finance team’s sheet, with a screenshot', tone: 'ok' },
        ],
        foot: 'Example: the reply, the code and the browser all belong to one agent, so nothing waits for a person. Larkfield is invented.',
      },
      caption: 'Example: one agent with its own inbox, number and browser fetches an invoice over two days, and every step is logged with its time.',
    },

    { kind: 'h2', id: 'how', text: 'How to give your own agent an identity' },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**Name the job and its owner.** Write what the agent does, what done looks like and who it hands over to. The parts follow the job: a bookings agent needs a number, a research agent a browser.',
        '**Give it an address of its own.** Use your own domain or a subdomain for agents, so its mail never mixes with staff mail and every reply lands in its thread.',
        '**Add a number if it texts or calls.** Register US business texting before the first message, and put calling hours in its rules.',
        '**Give it a browser and logins made for it.** Create an account for the agent wherever the site allows one, so you can switch it off without changing anyone’s password.',
        '**Tie the parts to one identity and keep a log.** Record which agent sent each email, text and call, and when. The step passes when you can answer a supplier who asks who wrote to them.',
      ],
    },

    { kind: 'h2', id: 'one-identity', text: 'One persona: the inbox, number and browser under one name' },
    {
      kind: 'p',
      text: 'Obsession gives every AI agent an inbox, a phone number and a browser, plus messaging and a computer to run code, on one API (the interface your code calls) and one bill. The pieces map onto the parts an identity needs:',
    },
    {
      kind: 'list',
      items: [
        '**[Email](/email):** a real address the agent owns. It sends and receives, keeps each thread, and calls your webhook, a message to your own system, on every new email. An inbox is $0.50 a month.',
        '**[Phone](/phone):** a US or UK number the agent owns, for texts, calls and sign-in codes, at $2 a month. Texts go out from the agent’s own number in your business’s name.',
        '**[Browser](/browser):** a cloud browser whose sessions keep their logins between runs, at $0.10 a browser hour, so the agent signs in once with the logins you give it and stays signed in.',
      ],
    },
    {
      kind: 'p',
      text: 'A [persona](/personas) puts those pieces under one identity: one name, one address, one number and one browser profile. That is what sends the sign-in code in the example to the agent whose browser is waiting. A persona costs nothing while it waits, apart from its number and inbox, and wakes about 50 ms after a new email, text or call lands.',
    },
    {
      kind: 'p',
      text: 'Every email, text, call and page lands in one event log, dated, with the email, screenshot or recording behind it. That answers the question the launches in the table are working towards: which agent did this, for whom, and when. Results also reach Slack, email, a CRM, a sheet, Clay, a PDF report or a Claude agent.',
    },
    {
      kind: 'p',
      text: 'Bought separately, the same agent needs four vendors: an email API, a phone and texting API, a cloud browser and a sandbox. Each has its own key, bill, webhook and log. Jobs break at the seams, such as a code arriving at one vendor while the browser waits at another. If your agent needs one piece, one specialist can be enough. [AgentMail, Twilio, Browserbase and E2B, or every piece on one API](/compare/agentmail-twilio-browserbase-e2b) sets the options side by side. [The guide to the AI agent stack](/blog/ai-agent-infrastructure-stack) shows how the layers fit together.',
    },
    {
      kind: 'p',
      text: 'Developers make one with a single call to [the API](/developers): **obsession.personas.create({ inbox: true, phone: "US", browser: true })**. When a reply lands, the persona wakes and their handler runs on Obsession’s runtime about 50 ms later, and the reply reaches their webhook as email.received. In Claude Code, run **claude mcp add --transport http obsession <your server address>** with the server address that comes with your API access. The agent then gets the same calls as tools through MCP, the standard way AI agents call tools. Teams without engineers pick a [blueprint](/blueprints) such as the [Inbox agent](/blueprints/inbox-agent), and Obsession runs it on an agent with an address of its own.',
    },
    {
      kind: 'p',
      text: 'Once an agent has its own address, number and browser, three more jobs open up. It can collect a supplier’s overdue invoice from their portal, text a customer whose delivery slipped to rebook it, or sign up to a competitor’s trial and keep every email it sends. Run one agent or ten thousand, each with its own identity.',
    },
    {
      kind: 'cta',
      text: 'Give your agent its own inbox, phone number and browser in one call, with every action in one event log. Free plan, no credit card.',
      to: '/developers#join',
      label: 'Start free',
    },

    { kind: 'h2', id: 'faq', text: 'Questions about AI agent email addresses' },
    {
      kind: 'faq',
      items: [
        {
          q: 'What is an AI agent email address?',
          a: 'An inbox that belongs to the agent instead of a person. The agent sends from it and receives at it, so replies, sign-in links and receipts reach the agent directly, and each thread stays with the agent that started it.',
        },
        {
          q: 'Which AI agents have their own email address?',
          a: 'Obsession, which we make, gives any AI agent its own inbox, with a phone number and a browser under one identity. Instinct gave its agent an address at mail.instinct.com in September 2026, and Nylas Agent Accounts give agents an address on your own domain. OpenAI’s help centre says a dot can’t have a standalone address at launch, so it uses the personal email its owner connects.',
          link: { label: 'Email for AI agents', to: '/email' },
        },
        {
          q: 'Can an AI agent have its own phone number?',
          a: 'Yes. AgentPhone, from Y Combinator’s Spring 2026 batch, sells numbers for agents, and Obsession gives an agent a US or UK number for $2 a month that sends and receives texts and calls. In the US, business texting needs carrier registration first.',
          link: { label: 'Phone numbers for AI agents', to: '/phone' },
        },
        {
          q: 'Why shouldn’t an AI agent use my own email and logins?',
          a: 'Replies and sign-in codes then reach you instead of the agent, the work stops when your session ends, and nobody can tell which messages you sent and which the agent sent. An identity of its own, with logins made for it, can be switched off without touching your account.',
        },
        {
          q: 'Is it safe to give an AI agent its own identity?',
          a: 'Its access is separate from any person’s, and every action is logged, so it is easier to check and to switch off than a shared login. Obsession’s agents say they are an AI to anyone they speak to, sign in with the logins you provide, and stop before payment unless given your card.',
          link: { label: 'What every agent keeps to', to: '/agents' },
        },
        {
          q: 'How often is the table of launches updated?',
          a: 'Every month. Each row links the company’s own announcement or documentation, and new launches are added at the top as they ship.',
        },
      ],
    },
    {
      kind: 'note',
      title: 'About the sources',
      text: 'Each row links the company’s own page, checked on 7 December 2026. Instinct’s announcement was a post by its founder on X, so its row links TechCrunch’s report of it. Products in this table change quickly, so follow each link for the current version. Larkfield and Dana in the illustrations are invented.',
    },
  ],

  sources: [
    { title: 'ChatGPT release notes', publisher: 'OpenAI Help Center', url: OPENAI_NOTES, date: '2026-12-02' },
    { title: 'Getting started with your dot', publisher: 'OpenAI Help Center', url: OPENAI_HELP },
    { title: 'We’ve raised $60M to give every AI agent a browser', publisher: 'Kernel', url: KERNEL, date: '2026-12-01' },
    { title: 'Introducing Muse in the UK', publisher: 'Meta', url: META_MUSE, date: '2026-11-23' },
    { title: 'Okta for AI Agents is generally available', publisher: 'Okta', url: OKTA, date: '2026-11-05' },
    { title: 'Trusted Agent Delegation', publisher: 'Cloudflare', url: CLOUDFLARE, date: '2026-11-05' },
    { title: 'Introducing Claude Duet', publisher: 'Anthropic', url: CLAUDE_DUET, date: '2026-10-21' },
    { title: 'Introducing dots', publisher: 'OpenAI', url: OPENAI_DOTS, date: '2026-09-29' },
    { title: 'Viral AI assistant Instinct now has its own email address', publisher: 'TechCrunch', url: INSTINCT_TC, date: '2026-09-09' },
    { title: 'Introducing Nylas Agent Accounts', publisher: 'Nylas', url: NYLAS, date: '2026-06-17' },
    { title: 'AgentPhone: phone numbers for AI agents', publisher: 'Y Combinator', url: AGENTPHONE },
    { title: 'Stripe builds out the economic infrastructure for AI with 288 launches', publisher: 'Stripe', url: STRIPE, date: '2026-04-29' },
  ],

  related: [
    '/super-agents',
    '/personas',
    '/email',
    'recipe:inbox-agent',
    'best-email-api-for-ai-agents',
    'ai-agent-infrastructure-stack',
    'can-ai-agents-log-in-to-websites',
    'future-of-ai-agents',
  ],
}
