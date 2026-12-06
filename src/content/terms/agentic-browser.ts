import type { ReferencePage } from '../reference'

/* /glossary/agentic-browser: for anyone who met the word in news about Comet or ChatGPT, and for teams choosing a browser
   for an agent. Wave 2, 7 Dec 2026 (_research/seo/gsc-trends-6dec/WRITER_BRIEF_WAVE2.md, writer B). Owns "what is an
   agentic browser", "agentic browser meaning" and "ai browser"; the bare "agentic browser" stays with
   /blog/agentic-browsers. Every product is described from its own pages, checked 7 Dec 2026: Perplexity's Comet page,
   Microsoft's Copilot in Edge page, Google's auto browse post (28 Jan 2026), OpenAI's cloud browser help page, and Brave's
   research on prompt injection (20 Aug 2025). Obsession's browser price from src/content/prices.ts ($0.10 a browser
   hour). No dashes. */
const DEFINITION =
  'An agentic browser is a web browser an AI agent operates to finish tasks, either inside a person’s own browser or in the cloud on its own.'

const COMET = 'https://www.perplexity.ai/comet'
const EDGE = 'https://explore.microsoft.com/en-us/edge/copilot-mode'
const CHROME = 'https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/'
const OPENAI_CLOUD = 'https://help.openai.com/en/articles/20001280-using-cloud-browser-in-chatgpt'
const BRAVE = 'https://brave.com/blog/comet-prompt-injection/'

export const ref: ReferencePage = {
  kind: 'term',
  name: 'Agentic browser',
  line: 'A web browser an AI agent operates to finish tasks, inside a person’s browser or alone in the cloud.',
  meta: {
    path: '/glossary/agentic-browser',
    title: 'What is an agentic browser? A browser an AI agent operates',
    description:
      'An agentic browser is a web browser an AI agent operates to finish tasks. How it works, examples of both kinds, and the risk teams should know about.',
    answer: `${DEFINITION} Comet, Copilot in Edge and Chrome’s auto browse put the agent in a browser you use. Browserbase, Browser Use and Kernel run cloud browsers for agents working alone.`,
    ogImage: '/og/glossary-agentic-browser.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Glossary', path: '/glossary' },
      { name: 'Agentic browser', path: '/glossary/agentic-browser' },
    ],
  },
  title: 'Agentic browser: a web browser that an AI agent operates',
  dek: 'An agentic browser reads a page, decides the next step and clicks or types until the task is done. Some sit inside the browser you use. Others run in the cloud for an agent working alone.',
  primaryKeyword: 'what is an agentic browser',
  keywords: ['what is an agentic browser', 'agentic browser meaning', 'ai browser'],
  checked: '2026-12-07',
  readingMinutes: 3,
  reader: 'developers',
  term: {
    name: 'agentic browser',
    alternateName: ['AI browser', 'agentic AI browser'],
    definition: DEFINITION,
  },
  blocks: [
    { kind: 'h2', id: 'how-it-works', text: 'How an agentic browser works' },
    {
      kind: 'p',
      text: 'An agentic browser runs the same three steps again and again until the task is done, such as booking a table or filling in a form.',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**Read.** The model receives the page as a screenshot, its code or its accessibility tree. That tree is a text outline of every button, link and field.',
        '**Decide.** It picks one action that moves the task forward, such as typing a date or clicking Search.',
        '**Act.** The browser carries out the action, and the model reads the new page before it decides again.',
      ],
    },
    { kind: 'h2', id: 'two-kinds', text: 'The two kinds of agentic browser, with examples' },
    {
      kind: 'p',
      text: 'In a browser a person uses, the agent works inside that person’s session, with their cookies and saved passwords. [Perplexity Comet](' +
        COMET +
        ') is free on Mac, Windows, iOS and Android. [Copilot in Edge](' +
        EDGE +
        ') can browse and take actions in Microsoft Edge, and Google’s [auto browse](' +
        CHROME +
        ') runs multi-step tasks in Chrome for Google AI Pro and Ultra subscribers.',
    },
    {
      kind: 'p',
      text: 'A cloud browser runs on a provider’s servers and belongs to the agent. Code starts it, it keeps its own logins, and it runs with nobody watching. Browserbase, Browser Use, Kernel and Steel sell this kind to developers, and [ChatGPT Work](' +
        OPENAI_CLOUD +
        ') hands tasks to a cloud browser on ChatGPT’s own computer.',
    },
    { kind: 'h2', id: 'risk', text: 'Prompt injection, the main risk' },
    {
      kind: 'p',
      text: 'An agent reads text a person can’t see, so a page can hide instructions for it. In August 2025, [Brave’s researchers showed](' +
        BRAVE +
        ') a hidden Reddit comment steering Comet’s assistant to fetch a sign-in code from the user’s Gmail. In Brave’s words, “the AI treats everything as user requests”. Giving the agent its own browser and only the logins its job needs limits what a fooled agent can reach.',
    },
    {
      kind: 'p',
      text: 'Obsession gives an AI agent its own [cloud browser](/browser) that keeps its logins, at $0.10 a browser hour. An inbox and a phone number sit beside it under one identity. [Agentic browsers](/blog/agentic-browsers) compares 14 options of both kinds.',
    },
    {
      kind: 'faq',
      items: [
        {
          q: 'Is an AI browser the same as an agentic browser?',
          a: 'An AI browser adds AI features, such as summaries and answers about the page. An agentic browser also carries out tasks for you, clicking and typing on sites. Many browsers now do both.',
        },
        {
          q: 'Is there a free agentic browser?',
          a: 'Perplexity Comet is free to download and use, and BrowserOS is free and open source. Cloud browsers for developers usually start with free credit.',
          link: { label: 'Agentic browsers compared', to: '/blog/agentic-browsers' },
        },
        {
          q: 'Are agentic browsers safe to use?',
          a: 'The main risk is prompt injection, where a page hides instructions the agent follows. Keep agent browsing apart from your everyday browser, give the agent only the logins it needs, and approve payments and messages yourself.',
        },
      ],
    },
  ],
  sources: [
    { title: 'Comet', publisher: 'Perplexity', url: COMET },
    { title: 'Browse smarter with Copilot', publisher: 'Microsoft Edge', url: EDGE },
    { title: 'The new era of browsing: Putting Gemini to work in Chrome', publisher: 'Google', url: CHROME, date: '2026-01-28' },
    { title: 'Using cloud browser in ChatGPT', publisher: 'OpenAI Help Center', url: OPENAI_CLOUD },
    { title: 'Agentic Browser Security: Indirect Prompt Injection in Perplexity Comet', publisher: 'Brave', url: BRAVE, date: '2025-08-20' },
  ],
  related: [
    '/browser',
    '/glossary/cloud-browser',
    '/glossary/headless-browser',
    '/glossary/computer-use-agent',
    '/glossary/ai-agent',
    'agentic-browsers',
    'best-browser-for-ai-agents',
    'best-ai-browser-agents',
    'can-ai-agents-log-in-to-websites',
  ],
}
