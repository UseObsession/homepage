/* The navigation's words and structure (components/Nav). Since 21 Nov it says what Home says: inboxes, phone numbers,
   browsers and sandboxes for AI agents through one API, plus recipes, ours or your own, with sample data as
   the second button and "Start free" as the call to action. Structure: _research/nav/NAV.md. The nav is on every page, so it reads the slim index of the recipes and
   worked examples (content/catalog.ts), never their words. */
import { catalog, type CatalogRecipe } from './catalog'
import type { Cta, ReaderId, RecipeGroup, RecipeId } from './types'
import { kitsPath } from './kitPaths'
import { ways } from './ways'
import { blogLeadSlug } from './blogTopics'

export type NavPage = { label: string; to: string; line?: string }
export type NavReader = NavPage & { id: ReaderId; line: string }
export type NavRecipe = { id: RecipeId; label: string; to: string }
/* `more` is the group's own page, listed after its recipes (Check your AI agents: /verify). */
export type NavRecipeGroup = { name: RecipeGroup; items: NavRecipe[]; more?: NavPage }
/* A job in the Recipes menu: the name it shows (jobLabel), its promise in 1 line, where it leads, and 2 recipes that
   show it best. */
export type NavJob = { name: string; line: string; to: string; examples: NavRecipe[] }
/* A card in the Resources menu: who it is for (or what it is), its name, and what happened in 1 line. */
export type NavCard = NavPage & { line: string; kicker: string }

/* The six types of blueprints (22 Nov call: the kits became these), in the order the menu, the phone sheet, the footer,
   the hub and the form's chips list them: content/kitPaths' order. A blueprint's group is its type. */
export const JOBS: RecipeGroup[] = ['Win every lead', 'Chase until it’s done', 'Answer every customer', 'Work behind logins', 'Watch the market', 'Buy, book and order', 'Build agent products', 'Test sign-up and agents', 'Train and test agents']

/* Each job's anchor on /recipes (pages/Recipes gives each job's section this id). */
export const jobAnchor = (g: RecipeGroup) => g.toLowerCase().replace(/[^a-z]+/g, '-')

/* The name a type shows: its own name, as content/kitPaths gives it. */
export const jobLabel = (g: RecipeGroup) => g

/* A job with a page of its own links to it after its recipes. */
const MORE: Partial<Record<RecipeGroup, NavPage>> = {}

const recipeLink = (r: Pick<CatalogRecipe, 'id' | 'name' | 'slug'>): NavRecipe => ({ id: r.id, label: r.name, to: `/blueprints/${r.slug}` })
const recipeById = Object.fromEntries(catalog.recipes.map((r) => [r.id, r])) as Record<RecipeId, CatalogRecipe>

/* Every recipe, by the job it does. Each recipe's job, name and address come from its own file (content/recipes/SLUG.ts),
   in the registry's order, so the footer, the Recipes index and every page agree. */
export const recipeGroups: NavRecipeGroup[] = JOBS.map((name) => ({
  name,
  items: catalog.recipes.filter((r) => r.group === name).map(recipeLink),
  ...(MORE[name] ? { more: MORE[name] } : {}),
}))

/* The Recipes menu never lists every recipe: each job gets its promise and the 2 recipes with the most pull. The
   featured card is the sample data. Check your AI agents leads to its own page, /verify, which lists its recipes; the
   other jobs lead to their section of /recipes. */
const JOB_MENU: Record<RecipeGroup, { line: string; examples: RecipeId[]; to?: string }> = {
  'Win every lead': { line: 'Every new lead answered in a minute and followed up.', examples: ['lead-follow', 'callback'], to: '/blueprints/win-every-lead' },
  'Chase until it’s done': { line: 'Invoices, quotes and documents chased until they’re in.', examples: ['pay-chase', 'quote-follow'], to: '/blueprints/chase-until-done' },
  'Answer every customer': { line: 'Every email and message answered, reminders sent.', examples: ['inbox-agent', 'reminders'], to: '/blueprints/answer-every-customer' },
  'Test sign-up and agents': { line: 'Your own sign-up, emails and AI agent, as a customer meets them.', examples: ['mystery', 'codes'], to: '/blueprints/test-sign-up-and-agents' },
  'Build agent products': { line: 'Starters for agents with their own inbox and iMessage line.', examples: ['inbox-agent', 'imessage'], to: '/blueprints/build-agent-products' },
  'Work behind logins': { line: 'Portals checked every morning, documents collected.', examples: ['prior-auth', 'loads'], to: '/blueprints/work-behind-logins' },
  'Watch the market': { line: 'Competitors’ emails, prices, trials and ads, dated.', examples: ['competitor', 'prices'], to: '/blueprints/watch-the-market' },
  'Train and test agents': { line: 'Your agent scored on real tasks, every night.', examples: ['eval', 'drift'], to: '/blueprints/train-and-test-agents' },
  'Buy, book and order': { line: 'Supplies reordered, trips booked, every receipt kept.', examples: ['reorder', 'travel'], to: '/blueprints/buy-book-and-order' },
}


export const recipeJobs: NavJob[] = JOBS.map((name) => {
  const j = JOB_MENU[name]
  return {
    name: jobLabel(name),
    line: j.line,
    to: j.to ?? `/blueprints#${jobAnchor(name)}`,
    examples: j.examples.map((id) => recipeLink(recipeById[id])),
  }
})

/* The post the blog index leads with (content/blog: its featured post, else the newest). */
/* The menu's lead post: the guide the blog index leads with (content/blogTopics.ts, 23 Nov 2026), the AI agent
   infrastructure stack. Falls back to the featured post. */
const MENU_LEAD = blogLeadSlug
const blogLead = catalog.blogLive
  ? (catalog.posts.find((p) => p.slug === MENU_LEAD) ?? catalog.posts.find((p) => p.featured) ?? catalog.posts[0])
  : undefined

/* The bar's menus since 9 Nov (James, after Exa's): tool first. Products (the 3 ways to get the data, the API, the
   recipes) with the integrations under them; Solutions (use cases beside the teams and industries they serve);
   Resources (the proof and the reading, with the rest of the company in a side column); Developers and, since 21 Nov
   (James), Pricing as plain links after the menus.
   Each row is a name, 1 line and an icon (components/Nav draws the icons). */
export type NavIcon =
  | 'search'
  | 'insights'
  | 'watch'
  | 'api'
  | 'recipes'
  | 'table'
  | 'database'
  | 'webhook'
  | 'target'
  | 'mail'
  | 'tag'
  | 'clock'
  | 'chat'
  | 'megaphone'
  | 'briefcase'
  | 'users'
  | 'bank'
  | 'software'
  | 'cart'
  | 'shield'
  | 'chart'
  | 'phone'
  | 'browser'
  | 'sandbox'
  | 'check'
  | 'key'
  | 'flask'
  | 'card'
export type NavTool = NavPage & { line: string; icon: NavIcon }
export type NavColumn = { label: string; items: NavTool[] }

/* ---- The site shell's menus (W2a, 11 Dec 2026) ----
   Seun, 11 Dec: "premium well done put together tabs and bars at the top ... easy to navigate amazing breadcrumbs
   website wired properly for optimum ux and connecting well together", and "feels like one website not scattered".
   Five menus in the order a buyer thinks (what it does, who it's for, what it's made of, how to build, what to read),
   each drawn by one panel design (components/Nav): groups of rows on the left, one feature card on the right. Every link
   is a page that is live today; the flagships, businesses and /enterprise join their menu as each phase ships
   (_research/site-rebuild-10dec/BUILD_PLAN.md). The bar, the phone sheet, the footer and the reference links all read
   this one list, so they never disagree. */
export type MenuId = 'blueprints' | 'solutions' | 'developers' | 'resources'
export type MenuGroup = {
  label: string
  /* tools: rows with an icon tile and a line; links: rows with a name and, if given, a line. */
  kind: 'tools' | 'links'
  /* How many columns its rows take, and how wide the group is beside the others (2 = twice a 1). */
  cols?: 1 | 2
  span?: 1 | 2
  /* Sits under the group before it, in the same column. */
  stack?: boolean
  items: (NavPage | NavTool)[]
  all?: NavPage
}
export type MenuFeature = { kicker: string; title: string; line: string; to: string; icon: NavIcon; action: string }
export type SiteMenu = { id: MenuId; label: string; button: string; groups: MenuGroup[]; feature: MenuFeature; foot?: NavPage[] }

/* The pieces, in one short line each (one line a row, so a panel reads as a list, never a wall). */
const pieceTools: NavTool[] = [
  { label: 'Email', line: 'Inboxes that send and receive', to: '/email', icon: 'mail' },
  { label: 'Phone', line: 'Numbers for texts and calls', to: '/phone', icon: 'phone' },
  { label: 'Messaging', line: 'iMessage, WhatsApp, Slack', to: '/messaging', icon: 'chat' },
  { label: 'Browser', line: 'Stays signed in for weeks', to: '/browser', icon: 'browser' },
  { label: 'Sandbox', line: 'Runs code for a task', to: '/sandbox', icon: 'sandbox' },
  /* The card (Seun, 11 Dec 2026: "card should be among pieces"): until its own piece page ships with James's prices
     (BUILD_PLAN W11), it opens the page that already says how an agent pays with the card you give it. */
  { label: 'Card', line: 'Your card, inside a limit', to: '/use-cases/agentic-commerce', icon: 'card' },
  { label: 'Personas', line: 'Every piece, one identity', to: '/personas', icon: 'users' },
]

/* Four menus, one per question a visitor brings (Seun, 11 Dec 2026: "I dont want nav bar and experience to feel cluttered
   ... intentional amazing navigation ... different personas can find their page"; POSITIONING_WHY_11dec.md, section 4):
   Blueprints, what job do you need done; Solutions, who are you; Developers, what do I build on; Resources, what do I
   read. No code and Enterprise sit as plain links beside Developers, the three ways in. Every row is a name and one
   short line, every panel ends on one card. */
export const siteMenus: SiteMenu[] = [
  {
    id: 'blueprints',
    label: 'Blueprints',
    button: 'Blueprints menu',
    groups: [
      /* Named like the hire (POSITIONING_WHY steps 8 and 9); each opens the live page that does that job today. The 40
         task blueprints are the steps inside these jobs and stay on the hub. */
      {
        label: 'Hire for a role',
        kind: 'tools',
        cols: 2,
        span: 2,
        items: [
          { label: 'AI receptionist', line: 'Every call answered', to: '/use-cases/ai-receptionist', icon: 'phone' },
          { label: 'AI SDR', line: 'Outreach from its own inbox', to: '/use-cases/ai-sdr', icon: 'target' },
          { label: 'AI appointment setter', line: 'Leads called within a minute', to: '/blueprints/speed-to-lead-callback', icon: 'clock' },
          { label: 'AI support agent', line: 'Phone, WhatsApp and email', to: '/use-cases/ai-agent-for-customer-support', icon: 'mail' },
          { label: 'AI recruiter', line: 'Every applicant screened', to: '/use-cases/ai-recruiter', icon: 'users' },
          { label: 'AI competitor analyst', line: "Competitors' offers, kept", to: '/blueprints/competitor-tracking', icon: 'watch' },
          { label: 'AI QA tester', line: 'Every release tested', to: '/blueprints/website-audit', icon: 'check' },
          { label: 'AI collections agent', line: 'Overdue invoices chased', to: '/blueprints/payment-chaser', icon: 'card' },
          { label: 'AI buyer', line: 'Stock reordered and paid', to: '/blueprints/supplier-reorder-agent', icon: 'cart' },
          { label: 'iMessage assistant', line: 'A line of its own', to: '/use-cases/imessage-ai-assistant', icon: 'chat' },
        ],
        all: { label: 'Every blueprint', to: kitsPath },
      },
      /* Flagships run a whole department. More join as their pages ship (BUILD_PLAN W3: SEO and retention; W5; W8). */
      {
        label: 'Run a whole department',
        kind: 'tools',
        items: [
          { label: 'AI mystery shopping team', line: 'Every store, every journey', to: '/blueprints/mystery-shopper', icon: 'search' },
          { label: 'AI revenue team', line: 'An agent beside every rep', to: '/use-cases/ai-agents-for-sales-teams', icon: 'chart' },
        ],
      },
    ],
    /* Blueprints are jobs (the 10 Dec call): the card says it once and opens the hub. */
    feature: {
      kicker: 'Blueprints are jobs',
      title: 'Pick a blueprint, and it runs as your job',
      line: 'Each blueprint holds the agents, steps and rules a job needs. Switch it on as it is, or change it in a sentence.',
      to: kitsPath,
      icon: 'recipes',
      action: 'Browse every blueprint',
    },
    foot: [
      { label: 'Run it without code', to: '/no-code' },
      { label: 'Build one in code', to: '/developers' },
    ],
  },
  {
    id: 'solutions',
    label: 'Solutions',
    button: 'Solutions menu',
    groups: [
      {
        label: 'By industry',
        kind: 'links',
        cols: 2,
        span: 2,
        items: [
          { label: 'Online stores', to: '/use-cases/leak-checks-for-ecommerce-stores' },
          { label: 'SaaS and software', to: '/use-cases/ai-agents-for-saas' },
          { label: 'Financial services', to: '/use-cases/ai-agents-for-financial-services' },
          { label: 'Banks and fintechs', to: '/use-cases/journey-checks-for-banks-and-fintechs' },
          { label: 'Insurance', to: '/use-cases/ai-agent-for-insurance' },
          { label: 'Healthcare', to: '/use-cases/healthcare-ai-agents' },
          { label: 'Property management', to: '/use-cases/ai-agent-for-property-management' },
          { label: 'Freight brokers', to: '/use-cases/ai-agent-for-freight-brokers' },
          { label: 'Home services', to: '/use-cases/ai-agent-for-home-services' },
          { label: 'Hotels', to: '/use-cases/ai-agent-for-hotels' },
          { label: 'Professional services', to: '/use-cases/ai-agents-for-professional-services' },
          { label: 'Compliance teams', to: '/use-cases/opt-out-and-cancel-checks-for-compliance-teams' },
        ],
        all: { label: 'Every use case', to: '/use-cases' },
      },
      {
        label: 'By team',
        kind: 'links',
        items: [
          { label: 'Sales and RevOps', to: '/sales' },
          { label: 'Marketing', to: '/marketing' },
          { label: 'Support and AI operations', to: '/verify' },
          { label: 'Founders', to: '/founders' },
        ],
      },
      {
        label: 'By business',
        kind: 'links',
        stack: true,
        items: [
          { label: 'Agencies', to: '/agencies' },
          { label: 'Freelancers', to: '/use-cases/ai-agents-for-freelancers' },
          { label: 'Startups', to: '/use-cases/ai-agents-for-startups' },
          { label: 'Agent platforms', to: '/use-cases/ai-agent-platforms' },
        ],
      },
    ],
    /* Built for meetings (BUILD_PLAN section 3): the visitor who hasn't found their page talks to a founder. */
    feature: {
      kicker: 'Talk to a founder',
      title: 'Not sure which blueprint fits?',
      line: 'Tell us the job on a 20-minute call, and we will show you the blueprint that runs it.',
      to: '/contact',
      icon: 'chat',
      action: 'Book a call',
    },
  },
  {
    id: 'developers',
    label: 'Developers',
    button: 'Developers menu',
    groups: [
      { label: 'Pieces', kind: 'tools', cols: 2, span: 2, items: pieceTools },
      {
        label: 'Build',
        kind: 'tools',
        items: [
          { label: 'API and MCP', line: 'One key for every piece', to: '/developers', icon: 'api' },
          { label: 'Integrations', line: 'Clay, Supabase, webhooks', to: '/developers#integrations', icon: 'webhook' },
          { label: 'Agent platforms', line: 'An inbox for every user', to: '/use-cases/ai-agent-platforms', icon: 'users' },
          { label: 'Agent evaluation', line: 'Scored on real tasks', to: '/use-cases/ai-agent-evaluation', icon: 'flask' },
        ],
      },
    ],
    feature: {
      kicker: 'One API, one bill',
      title: 'Every piece on one key',
      line: 'An inbox, a number, a browser and a sandbox for your agent in one call, with every event sent to your webhook.',
      to: '/developers',
      icon: 'api',
      action: 'Read the docs',
    },
    foot: [{ label: 'Every rate', to: '/pricing/rates' }],
  },
  {
    id: 'resources',
    label: 'Resources',
    button: 'Resources menu',
    groups: [
      {
        label: 'Learn',
        kind: 'links',
        span: 2,
        cols: 2,
        items: [
          ...(catalog.blogLive ? [{ label: 'Guides', line: 'Research on agents at work', to: '/blog' }] : []),
          { label: 'Glossary', line: 'The words we use, defined', to: '/glossary' },
          { label: 'Compare', line: 'Obsession beside each tool', to: '/compare' },
          { label: 'Super agents', line: 'Our thesis', to: '/super-agents' },
          { label: 'Sample data', line: 'One real store run, end to end', to: '/sample-output' },
          { label: 'Store lookup', line: 'What a store sends new customers', to: '/lookup' },
        ],
      },
      {
        label: 'Company',
        kind: 'links',
        items: [
          { label: 'Contact', to: '/contact' },
          { label: 'Security', to: '/security' },
          { label: 'How agents behave', to: '/agents' },
          { label: 'Every resource', to: '/resources' },
        ],
      },
    ],
    feature: blogLead
      ? {
          kicker: `${blogLead.topic} · ${blogLead.readingMinutes} min read`,
          title: blogLead.title,
          line: blogLead.dek,
          to: `/blog/${blogLead.slug}`,
          icon: 'insights',
          action: 'Read the guide',
        }
      : { kicker: 'Our thesis', title: 'Super agents', line: 'Equip an agent, then give it the job.', to: '/super-agents', icon: 'insights', action: 'Read it' },
  },
]
/* After the menus: Pricing as a plain link; then the two actions. */
/* Plain links in the bar. No code and Enterprise sit beside Developers (since 23 and 26 Nov 2026; kept at Seun's word,
   11 Dec 2026: "wheres is the no code", "also enteprise aswell"), so the three ways in read side by side on every page. */
export type BarLink = NavPage & { after?: MenuId }
export const barLinks: BarLink[] = [
  { label: 'No code', to: '/no-code', after: 'developers' },
  /* Enterprise beside them (26 Nov 2026, Seun: "Enterprise in the top bar"; kept 11 Dec 2026: "also enteprise aswell"):
     build, run without code, or roll out across a company. */
  { label: 'Enterprise', to: '/use-cases/ai-agents-for-enterprise', after: 'developers' },
  { label: 'Pricing', to: '/pricing' },
]

export const nav = {
  home: 'Obsession home',
  skip: 'Skip to content',
  label: 'Main',
  /* The readers, as plain links: who it is for comes first (COPY.md, "One taxonomy": 4 readers, by role). */
  readers: [
    { id: 'marketing', label: 'Marketing', to: '/marketing', line: 'A persona on every competitor’s list, keeping what they send.' },
    { id: 'sales', label: 'Sales', to: '/sales', line: 'What each account sends a new sign up.' },
    { id: 'agencies', label: 'Agencies', to: '/agencies', line: 'Sell our checks to your clients under your own brand.' },
    { id: 'developers', label: 'Developers', to: '/developers', line: 'Inboxes, numbers, browsers and sandboxes through one API.' },
  ] satisfies NavReader[],
  /* Where the readers fold into 1 menu, when the bar is too narrow for all 5 (Nav.css), and the phone sheet's question.
     `name` is the folded button's name for screen readers; it holds the word it shows. */
  readersMenu: { label: 'For', name: 'Who it’s for', ask: 'Who are you?' },
  recipes: {
    label: 'Blueprints',
    to: '/blueprints',
    button: 'Blueprints menu',
    all: { label: 'Browse blueprints', to: '/blueprints' } satisfies NavPage,
    /* The featured card: the 1 real run, the sample data. */
    feature: {
      label: 'See one real run',
      line: 'A real store’s 4 sign-ups and baskets, and what it sent in the 48 hours after.',
      action: 'See sample data',
      to: '/sample-output',
    },
    run: { label: 'See a real run', to: '/sample-output' } satisfies NavPage,
    /* Check your AI agents' own page: the bar marks Recipes as current there too. */
    verify: ways.verify.to,
  },
  /* Resources: the proof. The 1 real run first, then the worked examples, then the blog's lead post, then the hub. */
  resources: {
    label: 'Resources',
    to: '/resources',
    button: 'Resources menu',
    run: {
      kicker: 'Sample data',
      label: 'One real store run',
      to: '/sample-output',
      line: 'We joined a real store 4 times. 1 left a basket, 1 left at checkout, and in 48 hours nobody wrote to either.',
      /* The real report's top band (public/report/page-1.jpg: the logo row, the headline, the first numbers), cut at 2x
         above its status tags, so it reads at a glance and brings no status colour into the nav. */
      image: {
        src: '/nav/report-peek.jpg',
        width: 168,
        height: 102,
        alt: 'The top of the September 2026 report on Brand G: 4 journeys, 2 gaps found',
      },
    },
    /* The worked examples by name only: each name already says who it is for, and 5 cards made the menu too tall
       (James, 23 Oct). `line` stays for the links that quote it (BlogPost). James sends these addresses to prospects:
       they always stay. */
    useCases: {
      label: 'Use cases',
      to: '/use-cases',
      items: catalog.studies.map(({ name, line, path }) => ({ label: name, to: path, line })) satisfies (NavPage & { line: string })[],
    },
    /* The blog while it has posts: the post the blog leads with (its hub and length, its title, the start of its dek),
       then every article. */
    blog: blogLead
      ? {
          label: 'Blog',
          lead: {
            kicker: `${blogLead.topic} · ${blogLead.readingMinutes} min read`,
            label: blogLead.title,
            to: `/blog/${blogLead.slug}`,
            line: blogLead.dek,
          } satisfies NavCard,
          all: { label: 'Every article', to: '/blog' } satisfies NavPage,
        }
      : null,
    all: { label: 'Every resource', to: '/resources' } satisfies NavPage,
  },
  /* The header's call to action on every page. Since 23 Nov it is "Start free", to Home's sign-up
     form; each page's own form stays where it is. `bar` is what the bar itself shows: past 16 characters the button
     covers the logo on a 375 to 390px phone; "Start free" is 10. */
  cta: { label: 'Start free', to: '/#join', bar: 'Start free' } satisfies Cta,
  /* The second button, before the call to action: in the bar where it fits (Nav.css), in the sheet otherwise. Since 9 Nov
     the sample data, not Star on GitHub (the key keeps its old name; components/Nav reads it). */
  github: { label: 'Blueprints', to: '/blueprints' } satisfies Cta,
  /* The bar's second action since W2a (11 Dec 2026): a person, on /contact. */
  talk: { label: 'Talk to us', to: '/contact' } satisfies Cta,
  menu: { open: 'Open menu', close: 'Close menu', sheet: 'Menu' },
  theme: { row: 'Theme', toLight: 'Switch to light theme', toDark: 'Switch to dark theme' },
}

/* The few pages whose header button differs from nav.cta ("Start free", to Home's form, on every other page). */
export const pageCtas: Record<string, Cta> = {
  /* On /lookup, the header's "Look up your site" goes to the page's own box. */
  '/lookup': { label: 'Look up your site', to: '#lookup', bar: 'Lookup your site' },
  /* A company asking about an agent that visited it writes to us: the page's own call to action, not early access. */
  '/agents': catalog.agentsCta,
  /* Home (21 Nov): the bar's button matches the hero's, to the page's own early access form. */
  '/': { label: 'Start free', to: '#join', bar: 'Start free' },
  /* The resellers page (21 Nov): the bar's button matches its forms' (early access), to its own form. */
  '/agencies': { label: 'Start free', to: '#join', bar: 'Start free' },
  /* The company door (26 Nov 2026): Talk to us reaches a person, by email, not the Free-plan form. */
  '/use-cases/ai-agents-for-enterprise': { label: 'Talk to us', to: '/contact', bar: 'Talk to us' },
}

export function ctaFor(path: string): Cta {
  const clean = path.length > 1 ? path.replace(/\/+$/, '') : path
  return pageCtas[clean] ?? nav.cta
}
