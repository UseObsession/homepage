/* The reader's desk (components/stage/StageScene), 29 Nov 2026. Seun: "improve all the illustrations ... motion and clear to
   understand premium up to 50 powerful use cases that show the power and scale ... real world common painful use case for
   all ... amazing motion and camera and timed properly ... this level of realism and premium".

   A scene's desk is the reader's own day on a desktop: the tool the work lands in (an inbox or help desk, a team chat or a
   text thread, a spreadsheet or CRM, a terminal, a web page, a phone call), Obsession's notification asking for the one
   decision a person makes, and the agent's event log beside it, over a dock that shows the same job running across the
   whole fleet. Invented people and companies only, at .example addresses; the scene's caption says so. Every word here
   passes the copy gates (clear-to-anyone, perception, no-meta-callouts, up-to-50). */

export type DeskTone = 'ok' | 'fail'

/* The app the work lands in. The real tools show their own icon, unaltered and in full colour, on a tile (public/apps/,
   from Brand/Partner logos and PilotX/branding/integration-logos; Seun, 29 Nov 2026: "use real logos ... for realism and real brands ... that's the premium
   bar"). Terminal, browser, phone and messages are drawn. The companies inside the tools stay invented. */
export type AppId =
  | 'gmail'
  | 'outlook'
  | 'sheets'
  | 'airtable'
  | 'slack'
  | 'teams'
  | 'hubspot'
  | 'salesforce'
  | 'zendesk'
  | 'intercom'
  | 'gorgias'
  | 'shopify'
  | 'klaviyo'
  | 'stripe'
  | 'asana'
  | 'clickup'
  | 'trello'
  | 'analytics'
  | 'appstore'
  | 'googleplay'
  | 'attentive'
  | 'recharge'
  | 'yotpo'
  | 'okendo'
  | 'tiktok'
  | 'terminal'
  | 'browser'
  | 'phone'
  | 'messages'

export const appNames: Record<AppId, string> = {
  gmail: 'Gmail',
  outlook: 'Outlook',
  sheets: 'Google Sheets',
  airtable: 'Airtable',
  slack: 'Slack',
  teams: 'Microsoft Teams',
  hubspot: 'HubSpot',
  salesforce: 'Salesforce',
  zendesk: 'Zendesk',
  intercom: 'Intercom',
  gorgias: 'Gorgias',
  shopify: 'Shopify',
  klaviyo: 'Klaviyo',
  stripe: 'Stripe',
  asana: 'Asana',
  clickup: 'ClickUp',
  trello: 'Trello',
  analytics: 'Google Analytics',
  appstore: 'App Store Connect',
  googleplay: 'Google Play Console',
  attentive: 'Attentive',
  recharge: 'Recharge',
  yotpo: 'Yotpo',
  okendo: 'Okendo',
  tiktok: 'TikTok',
  terminal: 'Terminal',
  browser: 'Browser',
  phone: 'Phone',
  messages: 'Messages',
}
/* The icon files in public/apps/; the rest are drawn. */
export const appIcons: Partial<Record<AppId, string>> = {
  gmail: '/apps/gmail.png',
  outlook: '/apps/outlook.svg',
  sheets: '/apps/sheets.svg',
  airtable: '/apps/airtable.png',
  slack: '/apps/slack.svg',
  teams: '/apps/teams.svg',
  hubspot: '/apps/hubspot.svg',
  salesforce: '/apps/salesforce.svg',
  zendesk: '/apps/zendesk.png',
  intercom: '/apps/intercom.png',
  gorgias: '/apps/gorgias.png',
  shopify: '/apps/shopify.png',
  klaviyo: '/apps/klaviyo.png',
  stripe: '/apps/stripe.png',
  asana: '/apps/asana.png',
  clickup: '/apps/clickup.png',
  trello: '/apps/trello.png',
  analytics: '/apps/analytics.png',
  appstore: '/apps/appstore.png',
  googleplay: '/apps/googleplay.png',
  attentive: '/apps/attentive.png',
  recharge: '/apps/recharge.png',
  yotpo: '/apps/yotpo.png',
  okendo: '/apps/okendo.png',
  tiktok: '/apps/tiktok.png',
}
/* Icons that are their own tile: drawn edge to edge. */
export const appFull: AppId[] = ['stripe', 'trello', 'appstore', 'recharge', 'attentive', 'yotpo']
/* A status before the agent acts, and after. */
export type DeskShift = { before: string; after: string; tone: DeskTone }

/* An inbox or a help desk: the list, the message the story is about, and what the agent sends back in the same thread. */
export type DeskMail = {
  kind: 'mail'
  brand: AppId
  /* The app's title bar ("Help desk · Larkpay support") and the folder over the list. */
  app: string
  folder: string
  /* The first row is the one the story is about. */
  list: { from: string; subject: string; when: string }[]
  open: { from: string; to: string; subject: string; body: string; when: string }
  reply: { from: string; body: string; when: string }
}

/* A team channel (Slack, Teams) or a text thread (SMS, WhatsApp, iMessage). The last message is the agent's, and lands
   once the person approves. */
export type DeskChat = {
  kind: 'chat'
  brand: AppId
  app: string
  /* "# pricing" for a channel; the other person's name for a thread. */
  channel: string
  style: 'channel' | 'bubbles'
  messages: { from: string; text: string; when: string; agent?: boolean }[]
}

/* A spreadsheet, CRM, back office or applicant tracker: the first row is the one that changes. */
export type DeskTable = {
  kind: 'table'
  brand: AppId
  app: string
  title: string
  cols: string[]
  /* In the other rows a status cell starts with + (done), ! (waiting), x (missed) or nothing (quiet). */
  rows: string[][]
  status: number
  shift: DeskShift
  /* Other cells of the first row that change with it, by column. */
  change?: { col: number; to: string }[]
}

/* A developer's terminal: lines with a tone of ok or fail land once the run finishes. */
export type DeskTerm = {
  kind: 'term'
  brand: AppId
  app: string
  lines: { text: string; tone?: 'cmd' | 'dim' | 'ok' | 'fail' }[]
}

/* A web page the agent works through (a checkout, a portal, a sign-up, a booking): what the page shows, and the result. */
export type DeskPage = {
  kind: 'page'
  brand: AppId
  url: string
  title: string
  lines: { label: string; value: string }[]
  shift: DeskShift
}

/* A phone call: who called, what was said, and what it became. */
export type DeskCall = {
  kind: 'call'
  brand: AppId
  app: string
  caller: string
  number: string
  /* The call's length as the picture ends ("2:14"). */
  length: string
  lines: { who: 'them' | 'agent'; text: string }[]
  shift: DeskShift
}

export type DeskTool = DeskMail | DeskChat | DeskTable | DeskTerm | DeskPage | DeskCall

export type SceneDesk = {
  tool: DeskTool
  /* Obsession's notification: the one decision a person makes, and the button the pointer presses. `from` is the
     agent's short name beside the app's ("Rowan", "Journey 14"). */
  toast: { from: string; title: string; body: string; ok: string; no: string; done: string }
  /* The time in the menu bar. */
  clock: string
  /* What the job is worth across the fleet, in the reader's own measure: a figure and its words ("41 s", "median call-back"). */
  value?: { n: string; label: string }
}
