import type { ReferencePage } from '../reference'

/* /glossary/cloud-browser: for anyone who met "cloud browser" in ChatGPT, and for developers giving an agent a browser.
   Wave 2, 7 Dec 2026 (_research/seo/gsc-trends-6dec/WRITER_BRIEF_WAVE2.md, writer B). Owns "cloud browser", "what is a
   cloud browser" and "cloud browser meaning"; "browser for ai agents" stays with /browser. OpenAI's use is from its help
   page "Using cloud browser in ChatGPT", read 7 Dec 2026; browser isolation's older meaning from Zscaler's glossary and
   Cloudflare's Browser Isolation docs, read the same day; Browserbase's figures from its home page. Obsession's price from
   src/content/prices.ts ($0.10 a browser hour, home connection included). No dashes. */
const DEFINITION =
  'A cloud browser is a web browser that runs on a provider’s server instead of your own device, driven by a person who sees it streamed or by code and AI agents.'

const OPENAI_CLOUD = 'https://help.openai.com/en/articles/20001280-using-cloud-browser-in-chatgpt'
const ZSCALER = 'https://www.zscaler.com/resources/security-terms-glossary/what-is-remote-browser-isolation'
const CLOUDFLARE = 'https://developers.cloudflare.com/cloudflare-one/remote-browser-isolation/'
const BB = 'https://www.browserbase.com/'

export const ref: ReferencePage = {
  kind: 'term',
  name: 'Cloud browser',
  line: 'A web browser that runs on a provider’s server, used by a person through a stream or by code and AI agents.',
  meta: {
    path: '/glossary/cloud-browser',
    title: 'What is a cloud browser? A browser on someone else’s server',
    description:
      'A cloud browser runs on a provider’s server instead of your device. What it means in ChatGPT, in security’s browser isolation, and for AI agents.',
    answer: `${DEFINITION} ChatGPT uses one to carry out tasks on its own computer, security teams use one to keep risky pages off staff laptops, and developers give one to each AI agent.`,
    ogImage: '/og/glossary-cloud-browser.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Glossary', path: '/glossary' },
      { name: 'Cloud browser', path: '/glossary/cloud-browser' },
    ],
  },
  title: 'Cloud browser: a web browser that runs on a provider’s server',
  dek: 'A cloud browser loads pages, runs their scripts and keeps cookies on a server you never see. What changes is who drives it: you through a stream, or an AI agent through code.',
  primaryKeyword: 'cloud browser',
  keywords: ['cloud browser', 'what is a cloud browser', 'cloud browser meaning'],
  checked: '2026-12-07',
  readingMinutes: 3,
  reader: 'developers',
  term: {
    name: 'cloud browser',
    alternateName: ['remote browser', 'browser in the cloud'],
    definition: DEFINITION,
  },
  blocks: [
    { kind: 'h2', id: 'in-chatgpt', text: 'Cloud browser in ChatGPT' },
    {
      kind: 'p',
      text: 'Many people first meet the term in ChatGPT. [OpenAI’s help page](' +
        OPENAI_CLOUD +
        ') says cloud browser gives ChatGPT Work “its own browser on a separate computer in the cloud”, so a task keeps running after you close your computer. It is on paid plans except Free and Go. It keeps its own cookies and sign-ins, apart from your personal browser, and you can take over from your phone or computer when it gets stuck.',
    },
    { kind: 'h2', id: 'browser-isolation', text: 'The older meaning: browser isolation' },
    {
      kind: 'p',
      text: 'In security, a cloud browser means browser isolation, which keeps risky web pages off staff devices. [Zscaler’s glossary](' +
        ZSCALER +
        ') describes remote browser isolation as hosting users’ browsing sessions on a remote server, with the page “streamed to the end user’s native browser as pixels”. [Cloudflare’s docs](' +
        CLOUDFLARE +
        ') describe the same idea as running a page’s code in a secure isolated browser. The person still clicks and types; the page’s code never reaches their device.',
    },
    { kind: 'h2', id: 'for-agents', text: 'Cloud browsers for AI agents' },
    {
      kind: 'p',
      text: 'Developers rent cloud browsers so an AI agent can use websites that have no API. Code starts the browser, the agent drives it through a library such as Playwright, and nobody needs to watch. [Browserbase](' +
        BB +
        ') says it runs “35m+ browser sessions a month across 10,000 customers”. These browsers usually run headless, with no visible window, and many keep an agent’s logins between sessions.',
    },
    {
      kind: 'list',
      items: [
        '**Where it runs:** on the provider’s server, so your device stays free and the browser keeps going when you log off.',
        '**Who drives it:** a person through a stream, or an AI agent through code.',
        '**What it keeps:** its own cookies and sign-ins, separate from the browser on your computer.',
      ],
    },
    {
      kind: 'p',
      text: 'Obsession’s [cloud browser](/browser) keeps its logins for months, at $0.10 a browser hour with its home connection included. It sits beside the agent’s own inbox and phone number under one identity. [Agentic browsers](/blog/agentic-browsers) compares the cloud browsers AI agents run with the ones people use.',
    },
    {
      kind: 'faq',
      items: [
        {
          q: 'What is cloud browser in ChatGPT?',
          a: 'It is the browser ChatGPT Work uses to carry out tasks, running on a separate computer in the cloud. It keeps its own sign-ins, apart from your personal browser, and asks before consequential actions such as a payment.',
        },
        {
          q: 'Is a cloud browser the same as a headless browser?',
          a: 'Not quite. A headless browser is a browser with no visible window, driven by code. A cloud browser is any browser that runs on a provider’s server. Most cloud browsers for AI agents are headless browsers running in the cloud.',
          link: { label: 'Headless browser, defined', to: '/glossary/headless-browser' },
        },
        {
          q: 'Does a cloud browser stay signed in?',
          a: 'It depends on the service. ChatGPT’s keeps sign-ins for later tasks until they expire, and cloud browsers for agents usually save a session’s cookies so the next run starts signed in.',
          link: { label: 'A browser for AI agents that stays signed in', to: '/browser' },
        },
      ],
    },
  ],
  sources: [
    { title: 'Using cloud browser in ChatGPT', publisher: 'OpenAI Help Center', url: OPENAI_CLOUD },
    { title: 'What Is Remote Browser Isolation (RBI)? How It Works', publisher: 'Zscaler', url: ZSCALER },
    { title: 'Remote browser isolation', publisher: 'Cloudflare One docs', url: CLOUDFLARE },
    { title: 'Browserbase', publisher: 'Browserbase', url: BB },
  ],
  related: [
    '/browser',
    '/glossary/headless-browser',
    '/glossary/agentic-browser',
    '/glossary/web-scraping',
    '/compare/obsession-vs-browserbase',
    'agentic-browsers',
    'best-browser-for-ai-agents',
    'long-running-ai-agents',
  ],
}
