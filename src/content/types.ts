import type { KitId } from './kitPaths'
import type { SceneDesk } from './stage'
/* The content contract. Every page's words live in src/content as data of these types; components never hold copy.
   Copy rules: docs/REBUILD.md, "Copy". Screens are names of src/screens/NAME.tsx (see components/AppScreen). */

export type ScreenName = string
/* Recipe slugs (/recipes/SLUG): competitor-tracking, prospect-intelligence, mystery-shopper, lead-leaks (id 'speed'; was
   speed-to-lead, which redirects), price-watch, ad-tracking, trial-teardown, email-sms-tracking, website-audit,
   delivery-monitoring, account-watch, business-case, get-paid, supplier-quotes, listings-ai-answers, ai-checkout-test
   ('checkout', retired 22 Oct 2026), inbound-quotes ('quotes'), renewal-negotiation ('renewal'), cancellation-saves ('saves'),
   account-handover ('handover'), software-renewals ('spend'), expansion-offers ('expansion'), client-upsells
   ('upsells'), review-requests ('reviews'), ad-landing-check ('adcheck'), partner-checks ('partners'). Mystery shopping
   is 1 page for brands and agencies since 22 Nov 2026 (founders): store-mystery-shopper ('store-mystery', split off on
   21 Nov) was merged back into mystery-shopper, whose pricing table switches between the 2 (Recipe.variants), and its
   address redirects there (public/_redirects).
   Check your AI agents (3 Oct, _research/verify/VERIFY.md): support-bot-check ('support-bot'), voice-agent-check
   ('voice-agent'), outbound-agent-check ('outbound-agent'), sales-agent-check ('sales-agent'), vendor-agent-check
   ('vendor-agent'), resolution-check ('resolution'), ai-disclosure-check ('disclosure'), drift-watch ('drift'). */
export type RecipeId =
  | 'competitor' | 'prospect' | 'mystery' | 'speed' | 'prices' | 'ads' | 'trial'
  | 'email-sms' | 'audit' | 'delivery' | 'account-watch' | 'listings'
  | 'adcheck' | 'partners'
  | 'support-bot' | 'voice-agent' | 'outbound-agent' | 'sales-agent' | 'vendor-agent' | 'resolution' | 'disclosure' | 'drift'
  /* Wave 2 (23 Nov 2026): the 11 blueprints from competitors' customer stories (_research/seo/blueprints-22nov/PLAN.md). */
  | 'missed-call' | 'reminders' | 'callback' | 'documents' | 'codes' | 'inbox-agent' | 'imessage' | 'prior-auth' | 'loads'
  | 'invoices' | 'eval'
  /* Buy, book and order (23 Nov 2026, _research/seo/agentic-commerce-23nov/PLAN.md). */
  | 'agent-checkout' | 'travel' | 'reorder' | 'ledger'
  /* The blueprints from the n8n read (29 Nov 2026, _research/blueprints-n8n-29nov/PLAN.md), first wave. */
  | 'lead-follow' | 'quote-follow' | 'pay-chase'
export type AudienceId = 'agencies' | 'founders' | 'sales' | 'marketing'
/* The 5 readers, each with its own hue (styles/accents.css: [data-reader] sets --s-accent and --s-accent-glow). */
export type ReaderId = AudienceId | 'developers'
export type RoleId = 'agency' | 'founder' | 'sales' | 'marketing' | 'developer' | 'other'

/* SEO and answer engines: 1 unique title (55 to 60 characters) and description (140 to 155) per page. `answer` is
   the 1 or 2 plain sentences an AI assistant should quote when asked what this page's subject is. It opens with the
   page's hero sub, word for word, so the answer is on the page where a reader and a crawler see it first, and the sub
   opens with its subject's name (_research/seo/AI-SEARCH-RUBRIC.md C7 and G1). */
export type Meta = {
  path: string
  title: string
  description: string
  answer: string
  /* The share image's line under the headline, where the page has its own (Home's). */
  ogLine?: string
  ogImage?: string
  breadcrumb?: { name: string; path: string }[]
}

/* Every capture goes to the waitlist (waitlist/Code.js). `mystery` asks for the store first, then the email:
   the free mystery shop of a store the reader owns or has the owner's OK to test. `verify` asks for the AI agent
   first (its chat page or phone number), then the email: the free check of an AI agent the reader runs, or a
   client's with their OK. After the email, the sign up card asks the rest (content/signup.ts). */
export type Capture = {
  /* Every form is the waitlist. `mystery` and `verify` also offer a free check (a store, or an AI agent), which the line
     under the form, the card's brands question and its thank you say (content/join.ts, lib/join offerOf). */
  kind: 'waitlist' | 'mystery' | 'verify'
  source: string
  /* The page's offer, in the reader's words: "Join the waitlist", "Check 5 stores free", "Check my AI agent free". */
  button: string
  /* The recipe the page is about (ticked to start with in the card), or 'any'. */
  interest?: RecipeId | 'any'
}

/* `bar`: the nav bar's shorter words for a call to action whose label is longer than "Join the waitlist" (content/nav). */
export type Cta = { label: string; to: string; bar?: string }

/* A run shown in the hero console: a recipe (or a typed task) running against real-looking targets. */
export type Demo = {
  tab: string
  recipe: RecipeId | 'task'
  task: string
  targets: string
  journey: string[]
  schedule: string
  report: string
  kit: string[]
  events: { time: string; text: string }[]
  finding: string
  fix: string
  ledger: string
}

/* A tab of Home's hero console: a kind of work, shown as its full app screen, which plays its story when its tab is
   chosen. `line` sits under the screen (1 short line); the tab links to the recipe it runs on, or to `link` when the
   tab is a whole way in rather than 1 recipe (the AI agent checks, /verify). A tab whose screen is not in
   src/screens yet is left out, so nothing renders broken. */
export type HeroScreen = { tab: string; screen: ScreenName; line: string } & ({ recipe: RecipeId; link?: never } | { recipe?: never; link: Cta })

/* The hero (docs/REBUILD.md 1c). `consoleHeading` is the typed heading over the console: it types the first line,
   holds, erases, types the second and rests there (content/console.ts). The console is either category tabs of app
   screens (`screens`, Home) or example runs (`demos`, the audience pages and Developers). */
export type Hero = {
  /* Optional: Home's hero has none, since its form's line says the same (23 Nov 2026). */
  pill?: string
  /* Where the pill goes. Without it, the pill links to the open source code (nav.github). */
  pillTo?: string
  headline: string
  sub: string
  capture: Capture
  secondary?: Cta
  /* One quiet line under the form (Home: what the AI customer will always do). */
  note?: string
  proof: { value: string; label: string }[]
  consoleHeading: string[]
  screens?: HeroScreen[]
  demos?: Demo[]
}

/* The story every page tells, in this order:
   hero (what Obsession is, for this reader) > how it works > gap (why it matters to them, today vs with Obsession) >
   use cases (each with its own screen) > outcomes > kinds (every kind of reader it fits) > recipes > proof >
   questions (trust and red lines) > final call to action. A page may skip a beat, never reorder it. */
export type How = { heading: string; sub?: string; steps: { title: string; line: string; screen: ScreenName; chips?: string[] }[] }
/* Home's how it works, compact (components/sections/HowRail): the same 4 steps on 1 rail, each over a small slice of the
   app doing its 1 thing, in place of How's full screens. A station's words are the app's own (the typed line's
   placeholder, chips, rows, a switch, a button), and the 4 follow 1 run. `pick` is the chip a station picks, by place;
   `more` counts the rows the list doesn't show. */
export type HowStation =
  | { kind: 'job'; field: string; chips: string[]; pick: number }
  | { kind: 'companies'; sources: string[]; rows: { site: string; tag: string }[]; more: string }
  | { kind: 'approve'; title: string; meta: string; toggle: string; button: string; done: string }
  | { kind: 'formats'; label: string; chips: string[]; pick: number; dest: { k: string; v: string } }
export type HowRail = { heading: string; steps: { title: string; line: string; station: HowStation }[] }
export type Gap = { heading: string; sub?: string; story?: GapStory; difference?: Difference; rows: { today: string; obsession: string }[] }

/* Home's difference block (components/sections/Difference, _research/illus/DIFFERENCE.md): 5 stories on 1 stage, each
   chosen by a reader chip. Left, "Today": that job's scattered stack, 6 scraps on 6 fixed slots, which the "You" cursor
   clicks 4 times (`tap`), the 4th on a "?" (`q`, the row or line that holds it). Right, "With Obsession": 1 declared
   agent, 1 thread of signed steps (they land 0.8s apart on the shared story clock, differenceCamera.ts), the finding
   and the next move, then the pull back: the same panel at other companies (`ghosts`) and the `count`. `label` tells
   the whole story to a screen reader and llms-full.txt.
   Words are drawn at real size (12px words, 13px titles, 11px mono), so every string here is short on purpose. */
export type DiffReader = AudienceId | 'agents'
export type DiffScrapKind =
  | 'alert'
  | 'company'
  | 'inbox'
  | 'phone'
  | 'folder'
  | 'grid'
  | 'chat'
  | 'status'
  | 'release'
  | 'reminder'
  | 'note'
  | 'tabs'
  | 'dash'
  | 'file'
  | 'doc'
export type DiffScrap = {
  /* Its place on the desk (Difference.css .s-df-l1 to .s-df-l6). */
  slot: 1 | 2 | 3 | 4 | 5 | 6
  kind: DiffScrapKind
  title: string
  /* A count, a time or a channel, set quiet beside the title. */
  meta?: string
  lines?: string[]
  /* A grid's column heads and rows; "?" draws as an open answer. */
  heads?: string[]
  rows?: string[][]
  tap?: 1 | 2 | 3 | 4
  q?: number
  /* The 1 short line a tapped scrap shows on a phone, in place of its others (the last tap's ends on its "?"). */
  phone?: string
}
export type DiffChannel = 'web' | 'email' | 'text' | 'chat' | 'phone' | 'policy'
export type DiffStep = {
  ch: DiffChannel
  when: string
  title: string
  /* What the agent saw, quoted: 1 or 2 short lines. A chat or a call has `ask` (the agent, which says it's AI) and
     `reply` instead; `who` names the other side. */
  lines?: string[]
  ask?: string
  reply?: string
  who?: string
  /* The 1 line a phone row shows (the first line by default). */
  short?: string
  /* A photograph of the company's own (content/hollin.ts): the welcome email or the shirt in the basket. */
  photo?: 'email' | 'shirt'
  /* Signed and flagged: the ring closes and the hollow square says it needs you. */
  needs?: boolean
  /* Nothing came: the words sit in a dashed outline. */
  empty?: boolean
  /* Quiet days, each a small dashed outline with its own ring (Sales). */
  quiet?: string[]
  /* The next run, still to come: a dashed outline with no ring until the next move is approved. */
  next?: boolean
}
/* The same panel at another company, peeking from behind the main one in the pull back: its name and how it ended. */
export type DiffGhost = { label: string; note: string; needs?: boolean }
export type DiffStory = {
  reader: DiffReader
  chip: string
  label: string
  scraps: DiffScrap[]
  crumb: string[]
  title: string
  meta: string
  agent: { name: string; inbox: string; phone: string; browser: string }
  /* An empty stretch of time on the thread (a day nothing came), drawn dashed after step `after` with its label. */
  gaps?: { after: number; label: string }[]
  tally: string
  steps: DiffStep[]
  finding: { text: string; meta: string }
  next: { text: string; button: string; done: string }
  /* 2 more companies behind the panel, the nearer first. */
  ghosts: [DiffGhost, DiffGhost]
  count: string
}
export type Difference = {
  labels: {
    today: string
    obsession: string
    you: string
    agent: string
    signed: string
    needs: string
    finding: string
    next: string
    example: string
  }
  chips: { label: string; pause: string; play: string }
  stories: DiffStory[]
  points: { today: string; obsession: string }[]
}
/* The gap's picture (components/sections/GapStory): 1 invented company over 3 days, 2 lanes on 1 clock. The company is
   hollin, the linen shop in content/hollin.ts, so the picture shows its real looking home page, email and chat. Above,
   what a tool that reads the outside sees: 1 look, at 1 moment (`outside`), and the `tag` that look produced. Below, a
   declared AI test customer living it: each step lands on its day, drops a signed receipt on the stack, and the last day
   holds the finding (`inside`). Days run 0 to 3. Every step happens at `time` on its `day`; the clock shows each in turn.
   `title` names a step and its receipt; a signup is 2 steps (the form, then `mailTitle`, the welcome email at `mailTime`
   with the subject `mail`). `customer` is how the agent signs its chat messages. `label` tells the whole story in 1 or 2
   sentences for a screen reader (and llms-full.txt), and it opens with "Example". */
export type GapStoryStep =
  | { kind: 'signup'; day: number; time: string; title: string; field: string; mailTitle: string; mail: string; mailTime: string }
  | { kind: 'chat'; day: number; time: string; title: string; ask: string; reply: string; promise: string }
  | { kind: 'basket'; day: number; time: string; title: string; item: string; price: string }
  | { kind: 'wait'; day: number; time: string; title: string; since: string }
export type GapStory = {
  label: string
  site: string
  outside: {
    name: string
    kind: 'page' | 'dashboard'
    day: number
    time: string
    /* page: the page's headline and the 1 line it publishes; dashboard: the row's name and what it counts. */
    title: string
    line: string
    tag?: string
    tally: string
  }
  inside: {
    name: string
    agent: string
    customer: string
    steps: GapStoryStep[]
    /* `short` is the finding's receipt. */
    finding: { day: number; time: string; title: string; short: string; meta: string }
    tally: string
    hash: string
  }
}
/* Every use case screen shows example data: the Uses render puts a quiet "Example" tag on each screen, matching the
   hero console's Example tag. No copy field needed. */
export type UseCase = { tab: string; moment: string; outcome: string; line: string; whyOnly: string; recipe: RecipeId | 'task'; screen: ScreenName }
export type Uses = { heading: string; items: UseCase[] }
export type Outcomes = { heading: string; sub?: string; items: { value: string; label: string; note?: string }[] }
export type Kinds = { heading: string; label: string; items: { name: string; line: string; recipes: RecipeId[] }[] }
/* The claim beside its object. Without `screen` the object is the real September report (story beat 8); with it, the
   object is that app screen, under its Example tag (Home's short section on the AI agent checks). */
export type Proof = { heading: string; line: string; cta: Cta; screen?: ScreenName }
export type Faq = { kicker?: string; heading: string; items: { q: string; a: string; link?: Cta }[] }
/* The rules every run follows (James's "Built to behave.", docs/REBUILD.md 1d): the trust beat before the questions. A
   claim heading, 1 line, each rule as a short claim with 1 line under it, and `link` to the page every company an
   agent meets can read (/agents). Never "it follows robots.txt". */
export type Rules = { heading: string; line?: string; items: { title: string; line: string }[]; link?: Cta }
/* `link` is the quiet second path under the form (the sample report, on a page whose offer is a free audit). Home's
   closing call has no `sub` and, since 4 Nov, no link: the claim and the form. */
export type Final = { heading: string; sub?: string; capture: Capture; link?: Cta }

/* Home's own beats, kept from James's Home and rebuilt. */
export type Jobs = { heading: string; items: { title: string; line: string; example?: string; screen?: ScreenName }[] }
/* Who it's for. Home shows it as the reader picker (components/sections/PersonaBand): each reader's name, 1 line
   (70 characters at most, so it sits on 3 lines in the band) and `picks`, the 2 recipes or ways in that reader starts
   with, different on every panel; the whole panel is a link to `to`. `screen` is only drawn by the tabbed Audiences
   section, which no page uses now. */
export type Audiences = {
  heading: string
  items: { audience: AudienceId | 'developers'; name: string; line: string; picks?: string[]; screen?: ScreenName; to: string }[]
}
/* `formats`: the page's own line under each format (none: the viewer's own, content/sample.ts). `behave` (Home): the 6
   rules every run follows, each in a few words, in 1 row under the viewer. */
export type Outputs = {
  heading: string
  line: string
  facts?: { value: string; label: string }[]
  formats?: { format: string; line: string }[]
  cta: Cta
  behave?: { heading: string; items: string[] }
}
/* Home's run section (components/v5/RunReports, 4 Nov): 1 Obsession run wired to every format it arrives in, the
   format's view beside them, and the study with its link at the foot. */
export type RunReports = {
  kicker?: string
  heading: string
  line?: string
  node: { title: string; line: string }
  label: string
  /* Home (4 Nov), where this section took in the ask section: a tile above the formats for asking in your own AI agent
     (1 chat thread, the line that connects it, and where else you can ask from, as pills), and a tile after Sheet or
     Clay for your own code. */
  agent?: {
    label: string
    line: string
    where: string
    connect: string
    thread: { q: string; a: string[]; receipts: string }[]
    from: { label: string; items: string[] }
  }
  code?: { label: string; line: string; file: string; code: string }
  /* Home's own examples on the format tiles (5 Nov): the PDF stays the real store run, the rest show other kinds of
     company. Left out, the tiles show /sample-output's real run (content/sample.ts). */
  formats?: ViewerFormat[]
  /* The study and its link at the foot. Home leaves both out since 4 Nov: the study is its own callout (Finding). */
  study?: { value: string; text: string }
  cta?: Cta
}
/* Home's finding (components/v5/Finding, 4 Nov): 1 result set as a research note, its number large beside the claim,
   the shares that back it under it, where the figures come from, and a link to 1 real run. No report image. */
export type Finding = {
  kicker?: string
  value: string
  heading: string
  also: { value: string; text: string }[]
  source: string
  cta: Cta
}

/* What does that look like (components/v5/Look, 5 Nov): a wall of invented companies of every kind, each card 1 company
   with its 4 AI customers shown only as status icons. 3 ways of using it take turns on the dots under it: 1 question
   across the wall, domains added from a Clay table, a PDF for each client every Monday. Each answer parts the wall like a
   pair of doors and shows itself on a light panel in the middle. Every company, time and price is invented. */
export type WallKind = 'shop' | 'bank' | 'air' | 'soft' | 'app' | 'energy' | 'hotel' | 'insure' | 'mobile' | 'gym' | 'box' | 'rail'
/* What a company's first AI customer is doing when the page opens: waiting on a deadline (p of it gone), running,
   talking to support, or just woken by something that came. The rest start asleep. */
export type WallStart = { s: 'wait'; p: number } | { s: 'run' } | { s: 'chat' } | { s: 'woke'; ch: string }
export type WallCompany = {
  name: string
  kind: WallKind
  /* How it let a new customer down: the first question's answer. */
  bad?: string
  /* Its Black Friday offer: the second question's answer. */
  ok?: { ch: 'Email' | 'Text'; text: string }
  /* A client who gets a PDF on Mondays. */
  client?: boolean
  start?: WallStart
}
/* What each kind of company is to its AI customers: the 4 jobs (the store checks ran 4: welcome, browse, basket and
   checkout), what running and done read as, what wakes them, and the latest thing kept. */
export type WallKindWords = { label: string; jobs: [string, string, string, string]; running: string; done: string; wakes: string[]; latest: string }
/* 1 thing an AI customer kept, drawn small on the light panel. */
export type WallThing =
  | { kind: 'email' | 'text'; meta: string; tag?: string; subject: string; line?: string; button?: string }
  | { kind: 'chat'; asked: string; answer: string; wrong: string }
  | { kind: 'page'; url: string; broken?: boolean; title: string; line?: string; mark?: string }
/* 1 company's proof for a question: what came, the page it led to, and how it was kept. company indexes companies. */
export type WallProof = { company: number; thing: WallThing; then: WallThing; kept: string }
export type WallQuestion = { q: string; key: 'bad' | 'ok'; sum: string; proofs: [WallProof, WallProof] }
export type WallAgent = 'sleep' | 'run' | 'wait' | 'chat'
export type Look = {
  kicker?: string
  heading: string
  /* The moving wall in words, for screen readers and llms-full.txt. */
  said: string
  companies: WallCompany[]
  kinds: Record<WallKind, WallKindWords>
  /* The companies the answers open on, kept beside the split so they stay in view (indexes into companies). */
  featured: number[]
  status: { asleep: string; talking: string; waiting: string; woke: string; kept: string }
  foot: { woke: string; from: number }
  card: { of: string; latest: string; kept: string; bad: string; ok: string; week: string; client: string; room: string }
  dots: { ask: string; sheet: string; pdf: string; label: string }
  ask: { placeholder: string; button: string; questions: WallQuestion[] }
  sheet: {
    name: string
    rows: string
    row: string
    placeholder: string
    button: string
    head: [string, string, string]
    listed: { company: number; agents: [WallAgent, WallAgent, WallAgent, WallAgent]; p?: number; finding: ['bad' | 'ok', string] }[]
    added: { name: string; kind: WallKind; domain: string; kept: string }[]
  }
  pdf: {
    when: string
    who: string
    clock: string[]
    sending: string
    sent: string
    sum: string
    client: number
    file: string
    pages: number
    brand: string
    week: string
    counts: { n: string; label: string; tone?: 'bad' | 'ok' }[]
    hit: string
    list: { text: string; tone: 'bad' | 'ok' }[]
    links: string
    finding: {
      label: string
      title: string
      email: { meta: string; subject: string; code: string; button: string }
      checkout: { meta: string; error: string }
      kept: string
    }
  }
}
export type Developers = { heading: string; line: string; code: string; screen: ScreenName; cta: Cta }

/* Home's hero explorer (components/v5/HeroExplorer, 9 Nov), matched to the index schema on 10 Nov
   (obsession-index/migrations/0001_core.sql in the workspace). Search shows 1 company's timeline as the index stores it,
   never an answer. Each row is an event: what our persona did (an act) or what the firm showed or sent (shown). Its
   facts are its reads: one reader's note about one event (a flow, a responder, prices, a form, signals, a transcript),
   which is what system.md calls facts. Evidence is the event's clean copy: the email or page as it arrived, with its
   signature check and both clocks. Record is the event row and its reads. The chips are the schema's own columns:
   persona, wall and kind. Anything that combines events (a gap, a change, nothing came) is an answer, worked out when
   asked, so it belongs to Insights. Insights: a question about a group of companies, the sources collected for it and
   the report. */
export type ExRow = { [key: string]: string | number | boolean | string[] | ExRow | ExRow[] }
/* A read (obsession.read): its kind, how it reads in words, its value as stored, and the program that wrote it. */
export type ExRead = { kind: string; text: string; value: ExRow; reader: string }
/* How a captured thing looked as it arrived (components/v5/Capture), drawn from its clean copy: a screen, an email, a
   text thread, an ad from a public library, a lock screen, a chat, a call, a document, a photo or a plain record. */
export type ExLook =
  | { t: 'screen'; url: string; brand: string; title: string; lines?: string[]; fields?: string[]; button?: string; popup?: { title: string; button: string }; img?: boolean }
  | { t: 'email'; from: string; subject: string; lines: string[]; button?: string }
  | { t: 'sms'; from: string; msgs: { ours?: boolean; text: string; at: string; day?: string }[] }
  | { t: 'ad'; brand: string; headline: string; since: string; where: string; tone?: 1 | 2 | 3 }
  | { t: 'push'; day: string; app: string; items: { time: string; title: string; body: string }[] }
  | { t: 'chat'; who: string; msgs: { ours?: boolean; text: string }[] }
  | { t: 'call'; length: string; lines: { who: string; text: string; quote?: string }[] }
  | { t: 'doc'; title: string; sub: string; rows: [string, string][]; foot?: string }
  | { t: 'photo'; caption: string; lines: string[]; dark?: boolean }
  | { t: 'job'; board: string; title: string; lines: string[] }
  | { t: 'record'; text: string }
  /* A clean copy kept as a page (the lookup's emails): fetched when it is first shown, drawn in a sandboxed frame. */
  | { t: 'html'; title: string; load: () => Promise<string | null> }
/* An event's clean copy: its header lines, its body as text, and the proof lines under it. `look` draws it as it
   arrived; the body stays as its words for readers that can't see the drawing. */
export type ExEvidence = { head: [string, string][]; body: string[]; proof: string[]; look?: ExLook }
/* An event (obsession.event). `kind` is the event's kind in words; `row` is the rest of its row. An act has no facts
   or evidence here: it is the moment the firm's messages follow. */
export type ExEvent = { at: string; dir: 'act' | 'shown'; kind: string; text: string; facts?: ExRead[]; evidence?: ExEvidence; row?: ExRow }
/* 1 persona behind 1 wall: its events in time order. Persona '*' is public data nobody asked for (an ad library, a job
   board, DNS, a register): it shows whichever persona is picked. */
export type ExView = { persona: string; wall: string; events: ExEvent[] }
export type ExCompany = {
  domain: string
  kind: string
  covered: boolean
  personas: string[]
  walls: string[]
  kinds: { label: string; kind: string }[]
  views: ExView[]
  /* Not in the index: what Watch it does, and the first events it collects. */
  index?: { heading: string; steps: string[]; first: ExEvent[]; done: string }
}
/* A tab over the console (/sample-output): it picks a company, who asks, a wall (null for every wall) and the kinds
   (event kinds in words, as ExEvent.kind), and opens Evidence. The reader can change any of them after. */
export type ExTab = { label: string; company: string; persona: string; wall: string | null; kinds: string[] }
/* A source without cells is not in the index yet: the report offers Watch for it, and `watched` is its row once watched. */
export type ExSource = { domain: string; cells?: [string, string]; evidence?: string }
export type ExInsight = {
  label: string
  kind: string
  question: string
  persona: string
  plan: [string, string, string]
  cols: [string, string, string]
  sources: ExSource[]
  noun: [string, string]
  watched: string
  answer: string
  stats: { v: string; l: string }[]
}
/* What the console (components/v5/HeroExplorer) needs: Search's words and its companies. Explorer adds the question
   run Home and /sample-output send to its Insights tab (components/v5/InsightRun); the lookup sends its own. */
export type ExConsole = {
  placeholder: { search: string }
  modes: { search: string; insights: string }
  buttons: { search: string }
  tryLabel: { search: string }
  groups: { persona: string; wall: string; kind: string }
  tabs: { facts: string; evidence: string; record: string }
  output: { search: string }
  hint: string
  none: string
  fromIndex: string
  newRun: string
  notCovered: string
  unindexed: { title: string; line: string; cta: string }
  said: string
  companies: ExCompany[]
  ready: (persona: string) => string
}
export type Explorer = {
  placeholder: { search: string; insights: string }
  modes: { search: string; insights: string }
  buttons: { search: string; insights: string }
  openRecord: string
  tryLabel: { search: string; insights: string }
  groups: { persona: string; wall: string; kind: string; asked: string; sources: string }
  tabs: { facts: string; evidence: string; record: string }
  output: { search: string; insights: string }
  hint: string
  none: string
  fromIndex: string
  newRun: string
  notCovered: string
  unindexed: { title: string; line: string; cta: string }
  said: string
  companies: ExCompany[]
  ready: (persona: string) => string
  insight: {
    waiting: string
    inIndex: string
    watch: string
    watching: string
    notIn: string
    missing: (n: number, noun: [string, string]) => string
    watchAll: (n: number) => string
    allWatched: (persona: string) => string
    collecting: (done: number, all: number) => string
    done: (all: number, covered: number) => string
  }
  insights: ExInsight[]
}

/* A plain grid of cards under a section head (components/v5/CardGrid, 9 Nov). */
export type CardGrid = {
  kicker?: string
  heading: string
  line?: string
  /* `id` makes a card a place to link to (the nav's integrations: /developers#supabase). */
  items: { id?: string; title: string; line: string; eg?: string; link?: Cta }[]
  more?: { text: string; label: string; to: string }
}

/* ---- Home's sections (21 Nov 2026, components/persona) ---------------------------------------------------------------
   One API for the pieces an AI agent needs (email, phone, messaging, browser, sandbox), the persona that puts them under
   one identity, and recipes: jobs that run beside the pieces, ours or your own, with every result in your event log. Every
   block is optional on a Page; only Home draws them. */

/* The hero's first path and its copyable line of code (components/persona/PersonaHero). The rest of the hero is the
   page's `hero`: its headline, sub, `note` (the small line under the buttons), `secondary` and `proof` (the 3 facts). */
export type PersonaStart = {
  primary: Cta
  chip: { code: string; copy: string; copied: string }
  /* The hero's two doors (23 Nov 2026): developers start from code (the chip and the primary button), teams that don't
     code start from a blueprint (a plain line and the secondary button), so both readers see their way in at once. */
  doors?: { dev: { label: string; cta?: Cta }; noCode: { label: string; line: string; cta?: Cta } }
  /* The hero's email form (23 Nov 2026, Seun: "cta should collect email and form in the hero", then "I still want that
     two paths for developers and teams"): when set, the hero draws hero.capture as its main action and, under it, the
     two doors as path cards, each a whole link to its `cta` (the API, the blueprints). */
  form?: boolean
}
/* The line drawings of Home's sections (components/persona/icons), on a 16px grid in the nav's style. */
export type PersonaIcon =
  | 'mail' | 'phone' | 'chat' | 'browser' | 'sandbox' | 'persona' | 'target'
  | 'sleep' | 'home' | 'person' | 'users' | 'cap' | 'stop' | 'webhook' | 'record' | 'clock' | 'code' | 'retry' | 'domain'
  | 'check' | 'key' | 'flask' | 'cart'
/* The pieces as 1 ruled sheet (HomePieces): each its icon, name, 1 line, the call that starts it, and `to`, its page
   (content/piecePaths.ts); the whole cell links there. `whole` draws the cell solid: the persona, every piece in one. */
export type HomePieces = {
  heading: string
  line?: string
  items: { icon: PersonaIcon; name: string; line: string; call: string; to: string; whole?: boolean }[]
}
/* The pieces under one identity, as a stacked slab diagram (PersonaAnatomy): each part a slab, its name, 1 line and a
   value in mono. The first part is drawn solid. */
export type PersonaAnatomy = {
  heading: string
  line?: string
  /* The page that tells more (22 Nov 2026: every Home section ends on a way to learn more). */
  link?: Cta
  parts: { name: string; line: string; eg: string }[]
}
/* Recipes as tiles (PersonaRecipes). `reader` gives a tile its hue (styles/accents.css); `live` makes the big tile;
   `status` says who the recipe fits. */
export type PersonaRecipes = {
  heading: string
  line?: string
  link?: Cta
  items: { name: string; line: string; status: string; live?: boolean; reader: ReaderId; link: Cta }[]
}
/* For developers (PersonaBuild): the claim, its line and link beside the code. Where events go is HomeHow. */
/* The two ways in (HomeDoors, 23 Nov 2026): developers pick how they build (`tabs`: the SDK call, the webhook, MCP) and
   watch their agent's events arrive (`events`, newest on top); teams that don't code see a job from one team at a time
   (`jobs`), written as a sentence with its blanks filled and the result that lands where that team works. `reader` is
   the card's reader colour (styles/accents.css). */
export type HomeDoorDemo =
  | { kind: 'code'; tabsLabel: string; tabs: { label: string; code: string }[]; events: { at: string; event: string; text: string }[]; ms: string }
  | { kind: 'job'; tabsLabel: string; jobs: { team: string; sentence: (string | { v: string })[]; where: string; at: string; result: string }[] }
  /* A near-real list in a small window (26 Nov 2026): a company's directory with its agents beside its people, or a partner's
     clients under the partner's brand. `lit` rows are the agents; rows rise in turn once the card is seen. */
  | { kind: 'roster'; head: string; sub: string; rows: { name: string; id: string; meta: string; lit?: boolean }[] }
/* The four ways in (26 Nov 2026): James's curtain band, a panel per door, each its name, one short line when it opens,
   and one link. No section line, card titles or body lines (James: the rest of the page already says them). */
export type HomeDoors = {
  heading: string
  line?: string
  /* The scale under the slide (23 Nov 2026): from 1 agent to 100 million, each step a bar and one line of who runs that
     many, so one person and a large company both see where they fit. */
  scale?: { heading: string; line: string; label: string; steps: { n: number; short: string; case: string }[] }
  /* Each door: its name, one short line that shows when its panel opens, and the link to its page. */
  doors: { id: string; reader: string; label: string; line: string; cta: Cta }[]
}
export type PersonaBuild = {
  heading: string
  line: string
  cta: Cta
  codeLabel: string
  code: string
}
/* How it works on Home (HomeHowItWorks, #how), redrawn 22 Nov 2026: set up once, then three stops (something happens, it's
   saved in your event log, it reaches your agent or a person) and the way back (what the agent does next is a new event),
   with one example per buyer played through them. */
export type HomeHow = {
  heading: string
  line: string
  loop: {
    /* The whole picture in words, for screen readers and llms-full.txt. */
    label: string
    setup: { name: string; line: string }
    /* The three stops, in order, and the verbs on the wires between them. */
    happens: { name: string; line: string }
    log: { name: string; line: string }
    reach: { name: string; line: string }
    saved: string
    sent: string
    /* Where an event reaches: the agent on our runtime, the agent on your servers, or a person. */
    places: { id: 'runtime' | 'servers' | 'person'; name: string; line: string }[]
    next: string
    audio: string
    /* One example per type of blueprint (23 Nov 2026: the six jobs, each at the volume a real team runs it), played
       through the loop: the team and its company, how much comes in, what comes in, the events just before it (the
       stream it sits in), the place it reaches, what happens there, the event it adds next (none when a person
       decides), and the week's total. Event names are delivery.ts's; every company and number is an example. */
    examplesLabel: string
    exampleTag: string
    pause: string
    play: string
    examples: {
      who: string
      kit: KitId
      reader: 'sales' | 'agencies' | 'developers' | 'founders' | 'marketing'
      org: string
      scale: string
      from: string
      before: { at: string; kind: string; text: string }[]
      in: { at: string; kind: string; text: string }
      place: 'runtime' | 'servers' | 'person'
      does: string
      out?: { at: string; kind: string; text: string }
      tally: string
    }[]
  }
  link: Cta
}
/* 1 wide card to a use case page (HomeUseCase): the claim, its line and link, beside what sits behind a sign up: the
   page anyone sees (`before`), the wall (`wall`), then what only people who signed up see (`after`). */
export type HomeUseCase = {
  heading: string
  line: string
  link: Cta
  before: string
  wall: string
  after: string[]
}

export type Page = {
  meta: Meta
  hero: Hero
  /* Home only, since 9 Nov: the hero's explorer in place of the film; what is behind the login; who uses it. */
  explorer?: Explorer
  dataKinds?: CardGrid
  users?: CardGrid
  /* /developers only, since 9 Nov: where the facts go and come from (the nav's Integrations link to each card). */
  integrations?: CardGrid
  /* Every story page but Home, which shows the 4 steps compact (`howRail`), with no full screens. */
  how?: How
  /* Home only: how it works in 4 short steps, between who it's for and the gap. */
  howRail?: HowRail
  gap?: Gap
  uses?: Uses
  outcomes?: Outcomes
  kinds?: Kinds
  recipes?: { heading: string; ids: RecipeId[] }
  /* Home only: the recipes as the 6 jobs they do (sections/RecipeJobs), after the gap. Only the claim, its line and the
     link to every recipe are the page's; the jobs come from content/nav.ts recipeJobs. {n} in the link's label is the
     number of recipes in the catalog. */
  recipeJobs?: { heading: string; line: string; all: Cta }
  proof?: Proof
  jobs?: Jobs
  audiences?: Audiences
  outputs?: Outputs
  runReports?: RunReports
  look?: Look
  finding?: Finding
  developers?: Developers
  /* Home only: the short section on the 4th way in, Check your AI agents (VERIFY.md 10), after the 4 jobs. */
  verify?: Proof
  rules?: Rules
  faq: Faq
  final: Final
  /* The October rewrite's blocks (COPY.md). */
  heroVideo?: HeroVideo
  /* Home only: the findings card its share image draws beside the headline. */
  shareFindings?: ShareFindings
  gapPair?: GapPair
  life?: Life
  targets?: Targets
  compare?: Compare
  stopTrack?: StopTrack
  /* The ask section (components/v5/Ask): the record as something to ask, on Home, Marketing, Sales and Agencies. */
  ask?: Ask
  ways?: Ways
  openSource?: OpenSource
  parity?: Parity
  scale?: Scale
  /* Home only, since 21 Nov: its sections (components/persona), in the order pages/Home.tsx draws them. */
  personaStart?: PersonaStart
  homePieces?: HomePieces
  personaAnatomy?: PersonaAnatomy
  personaRecipes?: PersonaRecipes
  personaBuild?: PersonaBuild
  /* Home's last section before the sign-up (components/persona/HomeDoors, 23 Nov 2026): the two ways in, each a card
     that links its page, with one small moment of it working. */
  homeDoors?: HomeDoors
  homeHow?: HomeHow
  homeProblem?: HomeProblem
  /* Home's blueprints (components/persona/HomeBlueprints, 22 Nov 2026): the six types of blueprints as cards; each card's
     words come from content/kitPaths and content/kits. */
  homeBlueprints?: HomeBlueprints
  homeTeams?: HomeTeams
  /* Home's hero film section (components/herofilm/HomeFilm), 30 Nov 2026. */
  homeFilm?: { heading: string; line?: string; caption: string }
  homeUseCase?: HomeUseCase
}

/* A recipe's own page (/recipes/SLUG). James's recipe pages are the base: their structure stays.
   A recipe comes with all its infrastructure already set up; `kit` is what choosing it spins up. */
/* Since the 22 Nov call a blueprint's group is its type: the six jobs AI agents do (content/kitPaths), so the hub, the
   form's chips, the footer and every grid sort by the same six names. */
export type RecipeGroup =
  | 'Win every lead'
  | 'Chase until it’s done'
  | 'Answer every customer'
  | 'Test sign-up and agents'
  | 'Build agent products'
  | 'Work behind logins'
  | 'Watch the market'
  | 'Train and test agents'
  | 'Buy, book and order'
/* A blueprint's desk: who the run is for, the point in a few words, the fleet behind it, the agent's event log and the
   desk itself. `rows` is 4 to 6 events; the one the scene is about carries a tone. */
export type BlueprintScene = {
  who: string
  note: string
  fleet: string
  rows: { at: string; kind: string; text: string; tone?: 'ok' | 'fail' }[]
  caption: string
  real?: boolean
  desk: SceneDesk
}

export type Recipe = {
  id: RecipeId
  slug: string
  name: string
  group: RecipeGroup
  /* 1 line for cards and menus. */
  line: string
  /* What you get, in 1 line. */
  gets: string
  /* What choosing it sets up, a few words each (agent ID, inboxes, numbers, browsers, schedule, screenshots of every step). */
  kit: string[]
  /* The developer door (23 Nov 2026): what a developer gets in one line, the call that starts the blueprint or hooks into
     it (8 lines at most), and the events it writes to the event log, each with a real event name from content/delivery. */
  build?: { line: string; code: string; events: { kind: string; text: string }[] }
  meta: Meta
  hero: { headline: string; sub: string; screen: ScreenName; capture: Capture }
  /* The job drawn as the reader's own day (29 Nov 2026, Seun: "the blueprints need to use similar illustration feel to the
     use cases ... all the blueprint pages"): their real tool with the work arriving, the one decision a person makes, the
     result landing and the fleet behind it (components/stage/StageScene), in a band under the hero's console. The same
     company, person and times as the console's run, never a contradiction. */
  scene?: BlueprintScene
  /* The recipe's 1 buyer (21 Nov 2026: the buyer study sold each recipe to its 1 buyer, and James approved each), named
     in their own words under the hero's headline. A recipe without one renders as before. */
  buyer?: string
  /* What 1 run of the job is, as its buyer names it, singular ("mystery shop", "round of test calls"), and what 1 tier
     counts, singular ("store", "voice agent"), made plural with an "s" in the line under its pricing table. */
  unit?: string
  per?: string
  /* What comes with each of the blueprint's 4 tiers, keyed by the tier's name. Each tier's name, who it's for, its price,
     what it covers and the recommended tier come from the pricing JSON (src/lib/pricing/pricing.json) through the
     pricing engine (content/blueprint-tiers.ts), so no price is typed in a blueprint's file. The names must match the
     JSON's tiers in order, or the build fails. */
  tiers: BlueprintTierWords[]
  /* A blueprint whose pricing table switches between buyers (founders, 22 Nov 2026: mystery shopping, for agencies and
     for ecommerce brands): what each other set of scenarios includes, under its id in the pricing JSON (a blueprint
     there with `variantOf` naming this one). `tiers` above are the first set's. The build fails if the file and the
     JSON name different variants or tiers. */
  variants?: BlueprintVariantWords[]
  /* The example run played on the page (labelled Example unless it is the real September store check). */
  run: Demo
  steps: { title: string; line: string }[]
  checks: { group: string; items: { title: string; line: string }[] }[]
  outputs: { heading: string; items: { format: string; line: string }[] }
  settings?: { k: string; v: string }[]
  /* Optional depth for the templates that need it: a comparison, a timeline, what is allowed where. */
  table?: { heading: string; line?: string; cols: string[]; rows: { label: string; values: string[] }[] }
  faq: Faq
  final: Final
}

/* A blueprint's pricing table (components/BlueprintPricing), on every blueprint page and in each tab of the audience
   pages' pricing (/agencies, /marketing, /sales). content/recipe-page.ts `blueprintPricing` works it out from the
   blueprint's typical months (content/catalog.ts, from content/blueprint-tiers.ts), so no figure is typed twice: 1 card
   per typical month, the free run first, then the line to the rates. A card is the month and its price (founders,
   22 Nov 2026: less text); the section's line says once how every price is worked out and paid. */
export type BlueprintPlanCard = {
  id: string
  /* The month it describes ("150 client stores, each shopped every month"), or "Your first run". */
  name: string
  /* The big words and the line beside them: "$214" and "a month", or "Free". */
  price: string
  per: string
  includes: string[]
  cta: Cta
  /* The tier the table lifts: the raised card, its tag and the row's 1 primary button. */
  featured?: boolean
}
export type BlueprintPricing = {
  /* The cards' names for a screen reader: the list's, the featured card's tag and each card's list. */
  label: string
  tag: string
  includes: string
  plans: BlueprintPlanCard[]
  /* Under the cards: more of them, white label or a blueprint of your own, on /pricing. */
  more: { line: string; link: Cta }
  /* The journeys the buyer ticks above the cards, and their legend; only where the months add up from journeys. */
  journeys?: BlueprintJourneys & { legend: string }
}
/* A blueprint's pricing as its section shows it (components/BlueprintPricing BlueprintPrices): 1 table, or for a
   blueprint with variants 1 per variant behind the switch, each named by its label ("Agencies", "Ecommerce brands")
   and keyed by its id in the pricing JSON. */
export type BlueprintPricingOption = { id: string; label: string; pricing: BlueprintPricing }
/* An audience page's pricing (components/BlueprintPricingTabs: /agencies, /marketing, /sales): 1 tab per blueprint the
   page sells, in this order, each opening that blueprint's own pricing table. `label` names the tab list. `variant` is
   the variant a tab with a switch opens on, by its id in the pricing JSON (mystery shopping: "mystery-shopper" for
   agencies, "mystery-shopper-brands" for ecommerce brands); else its first. */
export type PricingTabs = { heading: string; line?: string; label: string; recipes: RecipeId[]; variant?: string }

/* ---- Site pages: Sample output and the output viewer (content/sample.ts); Recipes index, Privacy, Agents, 404 and
   llms.txt (content/site.ts). Appended 2 Oct; nothing above changes. ---- */

/* A verdict on 1 journey, as the report states it. Only 'Silent' is a gap; colour is never the status. */
export type SampleVerdict = 'Delivered' | 'Silent' | 'No verdict' | 'Couldn’t test'

/* The output viewer: the 1 real run shown in every format it can arrive in. Each format carries the data its mock
   renders, so Home (and any page) can reuse it and open on its own format. */
export type ViewerFormatId = 'pdf' | 'email' | 'slack' | 'clay' | 'webhook' | 'workflow'
/* `small`: a lighter copy of the same image for a viewer that only ever shows it small (the Outputs viewer's PDF pages,
   about 260px wide at most); `src` stays the full image for a page that opens it at full size (SampleOutput). */
export type ViewerImage = { src: string; alt: string; width: number; height: number; small?: string }
export type ViewerView =
  | { kind: 'pdf'; to: string; pages: ViewerImage[] }
  | { kind: 'email'; from: string; to: string; subject: string; tag: string; timeline: { time: string; text: string }[]; button: string }
  | { kind: 'slack'; channel: string; app: string; time: string; title: string; line: string; buttons: string[] }
  /* `added` names the columns Obsession adds to the reader's own table; rows marked `example` are illustrative. */
  | { kind: 'clay'; cols: string[]; added: string[]; rows: { cells: string[]; gap: boolean; example: boolean }[]; note: string }
  | { kind: 'webhook'; request: string; body: string }
  | { kind: 'workflow'; steps: { k: string; v: string; branch?: boolean; custom?: boolean }[]; note: string }
export type ViewerFormat = { id: ViewerFormatId; label: string; line: string; view: ViewerView }

export type SampleJourney = { n: number; name: string; verdict: SampleVerdict; line: string }
export type SampleGap = {
  n: number
  journey: string
  heading: string
  finding: string
  consent: string
  nothing: { heading: string; line: string }
  why: string
  basket: { label: string; item: string; price: string; note: string }
  /* The follow up drafted from the evidence, never sent. `text` is the email in words, under the image. */
  draft: { show: string; hide: string; band: string; subject: string; image: ViewerImage; text: string; note: string }
}
/* /sample-output's kinds section (components/sections/EveryKind): Home's console with tabs on top, each preselecting
   a company and a kind, opening on Evidence; the same data as Home. */
export type SampleKinds = { heading: string; line: string; tabsLabel: string; tabs: ExTab[]; arrivesLabel: string; arrives: string[] }
export type SamplePage = {
  meta: Meta
  /* `cta.to` points at the final capture's anchor (#get-one). */
  hero: { pill: string; headline: string; sub: string; figures: { value: string; label: string }[]; cta: Cta }
  kinds: SampleKinds
  report: {
    heading: string
    line: string
    journeys: SampleJourney[]
    shot: ViewerImage & { caption: string }
    setup: { heading: string; tag: string; rows: { k: string; v: string; mono?: boolean }[] }
    observation: { heading: string; tag: string; rows: { k: string; v: string }[]; line: string }
  }
  gaps: SampleGap[]
  faq: Faq
  final: Final
}

/* /recipes: the groups render the recipes whose `group` matches, in the order given. */
export type RecipesIndexPage = {
  meta: Meta
  hero: { headline: string; sub: string }
  groups: { group: RecipeGroup; line: string }[]
  /* The six types of blueprints the hub groups by (22 Nov call); each type's name, blueprints and pieces come from
     content/kitPaths and content/kits. These are the words around them. */
  types: { label: string; more: string; runsOn: string }
  hub: { heading: string; line: string; inputs: string[]; outputs: string[]; guide: { label: string; to: string } }
  /* What an AI employee needs (23 Nov 2026): common roles, each with the pieces it runs on and the blueprints that
     already cover it. Infrastructure, never the AI employee itself: the roles borrow blueprints, they own none. */
  roles: {
    id: string
    heading: string
    line: string
    needs: string
    covered: string
    own: { label: string; to: string; line: string }
    build: { label: string; to: string; line: string }
    items: { name: string; line: string; to?: string; pieces: PieceIdLite[]; blueprints: string[] }[]
  }
  faq: Faq
  final: Final
}

/* A plain page of short sections (privacy, agents): a claim heading, a few lines, an optional list. */
export type NoticeSection = { id: string; heading: string; lines: string[]; list?: string[] }
export type PrivacyPage = { meta: Meta; headline: string; sub: string; updated: string; sections: NoticeSection[] }
export type AgentsPage = {
  meta: Meta
  pill: string
  headline: string
  sub: string
  sections: NoticeSection[]
  /* The questions a company asks after an agent signs up, shown before the contact (and as FAQPage JSON-LD). */
  faq?: Faq
  contact: { heading: string; line: string; email: string; cta: Cta; secondary: Cta }
}
/* /security: the privacy notice's shape, closed by the agents page's contact (content/security.ts). */
export type SecurityPage = PrivacyPage & { contact: AgentsPage['contact'] }
export type NotFoundPage = { meta: Meta; headline: string; sub: string; links: Cta[]; capture: Capture }
/* `companies` (26 Nov 2026): the questions companies ask before a rollout, each answered in a line, for llms.txt. */
export type Llms = { summary: string; intro: string; superAgents: string[]; companies: { q: string; a: string }[] }

/* ---- Use case studies (/use-cases/SLUG, content/usecases): James's worked examples, 1 job from start to finish for
   1 kind of customer, with invented names and numbers. Appended 2 Oct; nothing above changes.
   The story, in order: hero > how (his set up and run phases) > problem (the gap) > split (who does what) > outputs
   (what the reader does with it) > recipe > proof (his last phase: what lands, on its screen) > questions > final.
   An example about the real report itself (appended 3 Oct, mystery shopping for ecommerce agencies) adds, after its
   proof: `real` (the September check, as the report it is), `outcomes` (hours back, each with its model) and `recipes`
   (the other recipes that fit the reader's year); with those it leaves out `more`, the 2 link rows they replace.
   Cut to 6 beats (Seun, 7 Oct, _research/pages/agencies.md): an example may leave out `how`, `problem` and `proof`, and
   show instead `fix` (the 1 product moment, on its screen, after the hero) and `found` (what real audits found, after
   its uses). The 2 other use cases keep every beat they had.
   Every name and figure is an example; `hero.example.note` or `fine` says so on the page. ---- */

/* 1 of James's numbered steps. `example` is what the customer in the example chose or got. */
export type StudyStep = { title: string; line: string; example?: string }
/* 1 stop on the way from the reader's list to their own tools (his hero diagram). */
export type StudyNode = { label: string; title: string; items: string[]; foot: string }
/* The hero's report stack (components/study/ReportStack): the client report the reader hands over, 1 per store, in
   the reader's brand. The front page is 1 store's report in full: its journeys, each with its verdict, and its gap
   with the receipt and the fix drafted. Behind it, the other stores' reports fan out, each showing its store and its
   verdict. `rows[].state`: 'ok' came back, 'gap' did not, 'none' the store doesn't offer it. */
export type StudyReport = {
  label: string
  brand: string
  kind: string
  store: string
  about: string
  score: { value: string; line: string }
  rows: { k: string; state: 'ok' | 'gap' | 'none'; verdict: string; v: string }[]
  gap: { heading: string; fact: string; receipt: string; fix: string }
  stamp: string
  behind: { store: string; verdict: string }[]
  caption: string
}
export type StudyLink = { label: string; title: string; line: string; cta: Cta }

/* 1 finding from a real audit, retold at an invented shop: `label` names the kind of store and the journey, `verdict`
   is the report's word for it beside the ring, `finding` the 1 line under the picture, and `shop` the shop it is drawn
   at (content/shops.ts). Only email was watched, so an absence is "no email". */
export type ShopId = 'pellam' | 'celandre' | 'quinnet' | 'ferula'
export type StudyFinding = { label: string; verdict: string; finding: string; shop: ShopId }
export type StudyFound = { heading: string; line: string; items: StudyFinding[]; cta: Cta }

/* A recipe's name and address come from the recipe itself (content/catalog), so only the line is written here. */
export type StudyRecipes = {
  heading: string
  sub?: string
  groups: { id: string; name: string; line: string; items: { recipe: RecipeId; line: string }[] }[]
}

export type UseCaseStudy = {
  meta: Meta
  /* The study's short name and 1 line, for the Resources menu, the phone sheet, the footer and the Use cases index. */
  name: string
  line: string
  hero: {
    pill?: string
    headline: string
    sub: string
    /* Who the example is about, as chips, and the line that says it is made up (or none: `fine` says it). */
    example: { chips: string[]; note?: string }
    flow?: StudyNode[]
    /* In place of the flow: the reader's report, 1 per store, in their brand (StudyReport). */
    report?: StudyReport
    capture: Capture
    /* The second path under the form (the real report, for an example whose offer is a free audit). */
    secondary?: Cta
    /* The page's film, behind a small play button under the sub that opens it in a dialog (components/v5/HeroVideo). */
    video?: HeroVideo
  }
  /* His phases in order. A phase plays its screen beside its numbered steps; a phase without a screen shows its chips. */
  how?: { heading: string; sub?: string; steps: { title: string; line: string; screen?: ScreenName; chips?: string[]; steps: StudyStep[] }[] }
  /* The 1 moment of the product that matters, on its screen (the Proof section with `screen`): a gap found, its fix
     drafted, the reader's OK. It follows the hero, in place of the phases. */
  fix?: Proof
  /* `answer` is the 1 line that turns the problem into what Obsession hands back. */
  problem?: { heading: string; sub?: string; items: { title: string; line: string }[]; answer?: string }
  /* How it fits the reader's own tools: in and out of the place they already work. */
  fit?: { heading: string; line: string; items: { title: string; line: string }[] }
  /* What the reader keeps, and what Obsession runs. */
  split?: { yours: { label: string; heading: string; items: string[] }; ours: { label: string; heading: string; items: string[] } }
  /* `link` on an item: the guide for that role or job, under its example (the revenue teams hub links each role's guide). */
  outputs?: { heading: string; sub?: string; groups: { label?: string; line?: string; items: { label?: string; title: string; line?: string; example: string; link?: Cta }[] }[] }
  /* What lands, on its screen. `opener` is the first email the reader writes from it, with their own mockup. */
  proof?: {
    heading: string
    line: string
    screen: ScreenName
    steps?: StudyStep[]
    opener?: {
      heading: string
      line: string
      mail: { from: string; to: string; subject: string; body: string[]; attachments: string[]; note: string }
      mockup: { label: string; sender: string; channel: string; messages: { day: string; text: string }[] }
    }
  }
  /* What real audits found (components/study/Found): the claim, its line, then each finding drawn as the email or inbox
     moment it was, at an invented shop (content/shops.ts), with `cta` to a full report. */
  found?: StudyFound
  /* The 1 real run, as the report it is (the Proof section), for an example that points at the sample output itself. */
  real?: Proof
  /* What the reader can expect, in hours, speed or coverage, each with its model (the Outcomes section). Never money. */
  outcomes?: Outcomes
  /* The other recipes that fit the reader's year, grouped by the moment in it, each in 1 line and linked to its page. */
  recipes?: StudyRecipes
  /* The recipe it runs and the 1 real run, as 2 link rows. An example that carries `real` and `recipes` leaves it out. */
  /* `second` is a second recipe, for a page that runs 2 (leak checks: 1 before the pitch, 1 after the win). */
  /* `third`, for a page that runs 3 (ecommerce stores: every week, every morning, after every change; CRO agencies:
     before the pitch, every test, every ad). */
  more?: { recipe: StudyLink; second?: StudyLink; third?: StudyLink; sample: StudyLink }
  fine: string
  faq: Faq
  final: Final
}

/* ---- Resources (appended 3 Oct): the Resources hub (/resources), the Use cases index (/use-cases) and the Blog
   index (/blog), in content/resources.ts. Each is a centred hero, rows of links, and the waitlist. The blog's posts
   follow their own contract (content/blog/types.ts). ---- */
export type IndexHero = { headline: string; sub: string }
/* 1 group of link rows: its name and line on the left, the rows on the right. */
export type LinkGroup = { id: string; name: string; line: string }
export type ResourcesPage = {
  meta: Meta
  hero: IndexHero
  groups: {
    useCases: LinkGroup & { all: Cta }
    sample: LinkGroup & { link: Cta & { line: string } }
    blog: LinkGroup & { all: Cta; empty: { label: string; line: string } }
  }
  final: Final
}
export type UseCasesIndexPage = {
  meta: Meta
  hero: IndexHero
  /* Since 22 Nov: every use case and team page under the kit whose job it does (pages/UseCases.tsx), in kitLinks' order. */
  byKit: { kit: KitId; paths: string[] }[]
  /* Since 23 Nov: the range pages above the types, by industry and by size, from one person to an enterprise. */
  byWho: { id: string; heading: string; line: string; groups: { label: string; paths: string[] }[] }
  orbit: { label: string; caption: string }
  group: LinkGroup
  /* The two guides that set out every job an AI customer does, each row linking the guide. */
  guides: LinkGroup & { rows: { label: string; to: string; line: string }[] }
  final: Final
}
export type BlogIndexPage = {
  meta: Meta
  hero: IndexHero
  /* With no posts yet, the page points at the work itself instead (the use cases and the real run). */
  empty: { heading: string; line: string }
  final: Final
}

/* ---------------------------------------------------------------------------------------------------------------------
   The October rewrite (COPY.md). Blocks for Home, the reader pages, Developers and Compare, drawn by src/components/v5.
   Every block is optional on a Page; a page draws the ones it has, in the order its page component sets.
   --------------------------------------------------------------------------------------------------------------------- */

/* Home's share image (scripts/og.mjs): the card drawn beside the headline. Since 21 Nov, 1 persona's events in the event log: each
   row the piece it came through (`company`), what came (`finding`) and when. Invented people and companies only. */
export type ShareFindings = {
  title: string
  aside: string
  rows: { company: string; finding: string; when: string }[]
  foot: string
}

/* A hero's film (components/v5/HeroVideo), on Home and the use case pages: a YouTube video id, the line beside the
   play button, and the title the dialog and its player are named by. With `file` (Home), the film is our own copy in
   public/film/ and plays in the page (components/v5/HeroFilm) instead of behind the button. */
export type HeroVideo = {
  youtube: string
  label: string
  title: string
  file?: { src: string; poster: string; width: number; height: number }
}

/* The gap, as a pair (components/v5/GapPair): what a tool that reads the outside shows, beside what a customer of that
   company actually gets. */
export type GapPair = {
  heading: string
  line?: string
  tools: { label: string; items: string[] }
  customer: { label: string; items: string[] }
}

/* How it works, as 1 customer agent's life (components/v5/AgentLife): the steps in order, and the timeline drawn above
   them: when it signed up, how long it slept, and each time the world woke it. */
/* A step's `lead` opens its line in bold (step 1's "Any input:"). */
/* How it works (components/v5/AgentLife): a list fans out to many companies at once, then each lane wakes when its
   company acts. `day` places a wake on the 90 day axis (0.006 is minutes after the start; the axis is logarithmic, so
   the first days have room). `more` is the faded lane for the rest of the list: its dots, unlabelled. `phases` are the
   4 steps under the axis, in order; a phase's `lead` opens its line in bold. */
export type LifeLane = { name: string; wakes: { day: number; label: string }[] }
export type Life = {
  kicker?: string
  heading: string
  line?: string
  list: string
  axis: { start: string; ticks: { day: number; label: string }[]; end: string }
  lanes: LifeLane[]
  more: { name: string; days: number[] }
  phases: { title: string; line: string; lead?: string }[]
}

/* The 3 kinds of company a customer agent can be a customer of (components/v5/Targets): each with its app screen, 1
   line and the recipes that start there. */
export type Targets = {
  heading: string
  line?: string
  items: { name: string; line: string; screen: ScreenName; to: string; recipes: RecipeId[] }[]
  all: Cta
}

/* The comparison (components/v5/Compare). `cells` follow `cols` in order; the first column is Obsession. */
export type CompareMark = 'yes' | 'part' | 'no'
/* Home's comparison as 1 journey (components/v5/StopTrack, 4 Nov): the same customer's steps across the top, and each
   kind of tool a line that stops where its view stops. `stop` counts the steps a line reaches; `fade` draws a line that
   reaches every step but thins out (by hand: every step, for a few companies, until someone stops checking). `catches`
   (Home, 4 Nov): what only a customer catches, under the track, from the gap section it took the place of. */
export type StopTrack = {
  kicker?: string
  heading: string
  line?: string
  steps: string[]
  rows: { name: string; who: string; note: string; stop?: number; fade?: boolean; ours?: boolean }[]
  catches?: { label: string; items: string[] }
  foot?: string
  more?: Cta
}

export type Compare = {
  heading: string
  line?: string
  cols: { name: string; who: string }[]
  rows: { label: string; cells: CompareMark[] }[]
  legend: Record<CompareMark, string>
  foot?: string
  more?: Cta
}

/* The 4 ways in (components/v5/Ways): the same customer agents and record from our website, your own agent in a chat,
   a workflow file, or code. Each way shows 1 real object: the platform's ask box, a chat, a file or a script. */
export type Way =
  | { tab: string; title: string; line: string; who: string; kind: 'platform'; ask: string; recipes: string[]; plan: { k: string; v: string }[] }
  | { tab: string; title: string; line: string; who: string; kind: 'chat'; setup: string; you: string; calls: string[]; reply: string[]; proof: string }
  | { tab: string; title: string; line: string; who: string; kind: 'code'; file: string; code: string }
export type Ways = { heading: string; line?: string; ways: Way[]; verbs: { heading: string; items: { name: string; line: string }[] } }

/* The ask section (components/v5/Ask, docs/positioning/ask-section.md): what the record holds, as questions a reader
   asks from the AI they already use, each answered with its receipts. `where` names the AI or the place each example
   was asked in; an example asked from code ('Code') shows only its `code`, in a window titled `file`, with no answer under it. The shared parts (`from`, `connect`, `keeps`, `notYet`, `more`) come from shared5's `askShared`. */
export type AskExample = { where: string; q: string; a?: string[]; receipts?: string; file?: string; code?: string }
export type Ask = {
  heading: string
  /* The areas it covers on this page, shown in a small label above the heading. */
  areas: string[]
  line: string
  examples: AskExample[]
  from: { label: string; items: string[] }
  /* The 1 line that connects Obsession to each tool an example is asked in, keyed by `where`. */
  connect: Record<string, string>
  keeps?: { heading: string; items: string[] }
  notYet?: string
  more?: Cta
}

/* Open source (components/v5/OpenSource): what is in the code, what is the cloud. */
/* `core.items` are the engine's capabilities, each a name and 1 technical line; `cloud.items` are short lines. */
export type OpenSource = {
  kicker?: string
  heading: string
  line?: string
  core: { title: string; items: { name: string; line?: string }[] }
  cloud: { title: string; items: string[] }
  cta: Cta
  secondary?: Cta
}

/* Data parity (Compare page): for each tool, what its users do, and the data in the record that does it. */
export type Parity = { heading: string; line?: string; items: { tool: string; job: string; data: string }[] }

/* Home's scale section (COPY.md, "Scale"): 1 customer, then 1,000, then 100,000. `heading` is the full sentence (the
   h2's label, read by screen readers and llms-full.txt); `counts` are what the headline shows at each step, after
   `lead`. The 3 steps play on 1 stage: the first sign up learned, turned into a program, then run at scale. */
export type ScaleKind = 'code' | 'question' | 'agent' | 'escalate'
export type Scale = {
  heading: string
  lead: string
  counts: [string, string, string]
  line: string
  steps: [{ title: string; line: string; label: string }, { title: string; line: string; label: string }, { title: string; line: string; label: string }]
  learn: { url: string; field: string; trace: string[]; saved: string }
  program: { kinds: Record<ScaleKind, string>; steps: { kind: ScaleKind; label: string }[]; routes: { heading: string; items: { label: string; share: number; line: string }[] } }
  run: { total: number; unit: string; call: string; covered: string; square: string; toast: string }
  principles: { title: string; line: string }[]
}

/* What a blueprint's file writes for 1 of its tiers (Recipe.tiers): the tier's name, as the pricing JSON names it
   (src/lib/pricing/pricing.json), and what comes with it, at most 3 short lines (founders, 22 Nov 2026: less text),
   each a thing the buyer gets. Everything else about the tier comes from the pricing engine (content/blueprint-tiers.ts). */
export type BlueprintTierWords = { name: string; includes: string[] }
/* What a blueprint's file writes for 1 of its variants (Recipe.variants): the variant's id in the pricing JSON and its
   tiers' words. */
export type BlueprintVariantWords = { id: string; tiers: BlueprintTierWords[] }

/* A typical month of a blueprint as the pricing engine works it out (content/blueprint-tiers.ts): its name (matched to
   the file's), whether it's the free run, what it costs at the list piece rates (dollars, rounded), what it covers,
   what a month like it brings and whether it's the featured month. */
export type BlueprintTier = {
  name: string
  free: boolean
  estimate: number
  covers: string
  includes: string[]
  featured: boolean
}
/* 1 set of a blueprint's scenarios behind its pricing switch (content/blueprint-tiers.ts pricedVariants): its id in the
   pricing JSON, the switch's label for it, what it counts ("client store", "store") and its typical months. */
export type BlueprintVariant = { id: string; label: string; per: string; tiers: BlueprintTier[]; journeys?: BlueprintJourneys }
/* A blueprint whose months add up from journeys the buyer ticks (founders, 22 Nov 2026: mystery shopping's sign-up,
   browse, basket and checkout abandonment). From the engine's journeyMonths: per scenario, what it costs with no journey
   (`base`) and what each journey adds (`each`), unrounded, in the cards' order; the page sums the ticked ones and rounds
   them the engine's way (`round`), so no price is typed and the JSON never ships. */
export type BlueprintJourneys = {
  items: { id: string; name: string; line: string }[]
  defaults: string[]
  tiers: { base: number; each: Record<string, number> }[]
  round: { step: number; smallStep: number; wholeFrom: number }
}

/* Home's problem and answer (22 Nov 2026, components/persona/HomeProblem), right after the hero: an AI agent can think but
   not act until it's equipped, as a new hire is on day one. One example agent's ID card, on its own (what it can think,
   what it can't do yet) and equipped by Obsession (each ability unlocked by the piece that gives it, each linking that
   piece), beside the blueprints for teams who'd rather have the job done. */
export type HomeProblem = {
  heading: string
  /* Optional since 29 Nov 2026 (Seun: "cut subhero"): the heading and the picture carry the section. */
  line?: string
  /* 29 Nov 2026 (Seun: "illustration of agents without obsession and with obsession, the pieces what they are, the blueprints,
     embodying super agents ... frame by frame"): one example agent in three frames (components/persona/SuperAgent). */
  agent: SuperAgent
  caption: string
  links: Cta[]
}
export type SuperAgentFrame = 'alone' | 'equipped' | 'super' | 'scale'
export type SuperAgentEvent = { at: string; name: string; text: string }
export type SuperAgent = {
  /* The three frames: the tab the reader can press, and the hairline note when the frame lands (8 words or fewer). */
  frames: { id: SuperAgentFrame; tab: string; note: string }[]
  label: string
  name: string
  role: string
  status: Record<SuperAgentFrame, string> & { one: string }
  think: { label: string; items: string[] }
  /* Its own identity: "None" on its own, its own address and number once equipped. */
  ids: { label: string; none: string; value: string }[]
  /* On its own: what goes wrong when the work needs it to act. */
  fails: string[]
  /* The job slots on its card: empty once equipped, filled by blueprints. */
  slots: { label: string; empty: string }
  piecesLabel: string
  /* `icon` draws a part that isn't one of the six pieces (Experience, named Memory until 30 Nov 2026; 29 Nov 2026, Seun: "the ability for the agent to improve
     itself and learn"). */
  pieces: { piece?: PieceIdLite; icon?: PersonaIcon; name: string; what: string; to: string }[]
  blueprintsLabel: string
  add: string
  added: string
  toggle: string
  open: string
  /* Each blueprint by slug (its name comes from its own file), what it does for this agent's company, and its latest event. */
  blueprints: { slug: string; result: string; event: SuperAgentEvent }[]
  log: { label: string; none: string; pick: string; equipped: SuperAgentEvent[] }
  /* The last frame (29 Nov 2026, Seun: "showing scale and power and up to 50"): the same super agent as a fleet, the ladder
     from one to 100 million, and what every one of them has. */
  scale: { label: string; steps: { n: string; who: string }[]; line: string; built: string }
  /* The play control beside the frames. */
  controls: { pause: string; play: string }
}
export type PieceIdLite = 'email' | 'phone' | 'messaging' | 'browser' | 'sandbox' | 'personas'

/* Home's blueprints (components/persona/HomeBlueprints): the heading, line, the unit after each type's count, the word
   after how many more a type holds, and the link to every blueprint. */
/* Home's section for teams that don't write code (HomeTeams, #teams, 23 Nov 2026): a team picks its job and sees one
   blueprint's window teach the three steps (pick it, fill in the blanks, results where you work), with the KPIs it
   moves; then what every blueprint comes with. The blueprint's name and line come from its own file, by slug. */
export type HomeTeamsTone = 'ok' | 'warn' | 'fail' | 'info'
export type HomeTeams = {
  heading: string
  line: string
  teamsLabel: string
  /* The four steps of every team's window (29 Nov 2026): pick the blueprint, set it up in plain words, watch it work one
     person's thread for days, and see the week land where the team works. */
  steps: { pick: string; fill: string; run: string; close: string; get: string }
  /* The wizard over the window (29 Nov 2026): its four screens' names, the rail's label, and Back and Next. */
  wizard: { label: string; steps: string[]; back: string; next: string }
  open: string
  /* The same results in the team's own tools: the format never matters (Seun, 23 Nov 2026). */
  formats: { label: string; items: string[] }
  kpisLabel: string
  exampleTag: string
  /* The setup window's button the pointer presses, the identity row's label, and the dock's scale line. */
  run: string
  runsFrom: string
  built: string
  /* The blueprint window's title, and the line under its threads. */
  runs: string
  sleep: string
  /* The setup window's row of the events the blueprint wakes on (James's design: email, call, text, new row, timer). */
  wakes: string
  teams: HomeTeam[]
  /* The last tab (29 Nov 2026, Seun: "the type your own should be a use case that Obsession only can do but complex
     powerful and scale"): a job typed in the reader's words, which we set up as a blueprint, then the same window. */
  own?: HomeTeam & { sub: string; crumb: string; typed: string; make: string; describe: string; made: string; fields: { label: string; value: string }[] }
  includes: { heading: string; items: { icon: PersonaIcon; name: string; line: string }[] }
  primary: Cta
  secondary: Cta
  free: string
}
/* One team's job. Every company, person and figure is an example. */
export type HomeTeam = {
  id: string
  name: string
  reader: 'sales' | 'agencies' | 'developers' | 'founders' | 'marketing'
  slug: string
  /* The job in one sentence: plain words, and the blanks the team fills in ({ v }). */
  sentence: (string | { v: string })[]
  note?: string
  /* The agent that runs it, under its own identity: its name and its own numbers and inboxes. */
  agent: { name: string; ids: string }
  /* One person's thread over days, in the channel it happens in: `them` writes, the `agent` answers, a `note` is what the
     event log records between messages. `stop` is how the thread ended. */
  thread: { app: string; with: string; items: { at: string; who: 'them' | 'agent' | 'note'; text: string }[]; stop: string }
  /* The blueprint at work (James's design, "Obsession vs n8n", 27 Nov 2026): every email, call, new row and timer enters
     one queue, the main agent routes each to the thread it's for, and each thread is a long-lived agent for one person,
     asleep until a reply or a timer wakes it. `queue` is the latest events; `threads` a sample of the open threads, the
     first being the one the window follows; `open` how many are open. */
  queue: { kind: string; who: string }[]
  threads: { name: string; state: 'asleep' | 'working' | 'done' }[]
  open: string
  /* The week, where the team works: three figures and the latest records. */
  result: { app: string; where: string; at: string; title: string; stats: { n: string; label: string }[]; rows: { a: string; b: string; tone: HomeTeamsTone }[] }
  /* The same job across the fleet ("60 agents · 2,400 leads a week"): the last part counts up. */
  scale: string
  /* The hairline note when the story lands: its point in 8 words or fewer. */
  point: string
  kpis: string[]
}
export type HomeBlueprints = {
  heading: string
  line: string
  unit: { one: string; many: string }
  more: string
  all: { label: string; to: string }
  /* Home's own order of the types and the blueprints each card leads with, from the clean n8n read (29 Nov 2026): what
     builders build most and what buyers pay for first. Each type's card line in the buyer's words. Blueprints left out
     of `lead` follow in their type's own order. */
  order: KitId[]
  lead: Partial<Record<KitId, string[]>>
  lines: Partial<Record<KitId, string>>
  /* 30 Nov 2026 (Seun: "simplify ... the title is abstract ... make it interactive but smaller ... progressive
     disclosure"): the section is one job picker. Each type is a job in plain words: its label in the list, then in its
     panel the sentence, how far it scales, its first blueprints and the link to all of them (`allOf`, {n} is the count).
     The last item is the reader's own job. */
  jobs?: Partial<Record<KitId, { label: string; title: string; scale: string }>>
  allOf?: string
  own?: { label: string; title: string; line: string; cta: { label: string; to: string } }
}
