import type { ReferencePage } from '../reference'

/* /glossary/know-your-agent: education about trust, for anyone and teams building agents that act for a business.
   Facts from the Ant International, Mastercard and Visa announcement of 9 to 10 Sep 2026 (read through its syndicated
   copy, since Business Wire refused the fetch), Cloudflare's signed agents post (28 Aug 2025) and Web Bot Auth docs
   (modified 8 Oct 2026), and Skyfire's KYA page and KYAPay profile, read 7 Dec 2026. Visa's own pages refused the
   fetch, so nothing here rests on them. The live site doesn't say Obsession signs agents or sells a KYA product, so
   this page doesn't either. */
const DEFINITION =
  'Know your agent (KYA) is the practice of checking which AI agent a business is dealing with, and which person or company answers for it, much as know your customer checks who a customer is.'

export const ref: ReferencePage = {
  kind: 'term',
  name: 'Know your agent',
  line: 'Checking which AI agent a business is dealing with, and who answers for it.',
  meta: {
    path: '/glossary/know-your-agent',
    title: 'What is know your agent (KYA)? Who stands behind an AI agent',
    description:
      'Know your agent (KYA) is how a business learns which AI agent it is dealing with and who answers for it. How card networks and Cloudflare approach it.',
    answer: `${DEFINITION} It is early: card networks, security firms and start-ups are each building ways to do it, and no single standard is settled.`,
    ogImage: '/og/glossary-know-your-agent.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Glossary', path: '/glossary' },
      { name: 'Know your agent', path: '/glossary/know-your-agent' },
    ],
  },
  title: 'Know your agent (KYA): who stands behind an AI agent',
  dek: 'A bank checks who a customer is before it opens an account. As agents start to shop, sign up and call on people’s behalf, businesses want the same answer about the agent.',
  primaryKeyword: 'know your agent',
  keywords: ['what is know your agent', 'know your agent', 'kya', 'know your agent kya', 'ai agent verification'],
  checked: '2026-12-07',
  readingMinutes: 3,
  reader: 'developers',
  term: {
    name: 'know your agent',
    alternateName: ['KYA', 'Know-Your-Agent'],
    definition: DEFINITION,
  },
  blocks: [
    { kind: 'h2', id: 'the-idea', text: 'The idea, by analogy to know your customer' },
    {
      kind: 'p',
      text: 'Know your customer checks that a person is who they say they are before a business serves them. Know your agent asks the matching questions about software. Which agent is this, who runs it, and who is answerable if it does harm? The answers let a business decide what to let the agent do, and give it someone to contact.',
    },
    { kind: 'h2', id: 'how-it-is-being-built', text: 'How different groups are building it' },
    {
      kind: 'list',
      items: [
        '**Card networks:** in September 2026 Ant International, Mastercard and Visa said they had begun work on a Know-Your-Agent framework. [Reports of the announcement](https://itdigest.com/fintech/ant-international-mastercard-and-visa-unveil-know-your-agent-interoperability-framework-to-secure-agentic-commerce/) describe a shared way to verify agents across card networks, wallets and marketplaces, so each network does not repeat the same check.',
        '**Web infrastructure:** [Cloudflare’s signed agents](https://blog.cloudflare.com/signed-agents/), introduced on 28 August 2025, let an agent’s platform sign its HTTP requests so a site can identify it. The [Web Bot Auth](/glossary/web-bot-auth) signature behind it is described in [Cloudflare’s docs](https://developers.cloudflare.com/bots/concepts/bot/verified-bots/web-bot-auth/).',
        '**Identity start-ups:** Skyfire’s [KYAPay profile](https://www.ietf.org/archive/id/draft-skyfire-kyapayprofile-01.html), an individual draft and not an IETF standard, defines a token that shares an agent’s and its buyer’s identity with websites and APIs, with fields for the agent platform, the verifier and the buyer’s details.',
      ],
    },
    { kind: 'h2', id: 'what-it-does-not-do', text: 'What it does and doesn’t do' },
    {
      kind: 'p',
      text: 'These checks tell a business who is asking. They do not decide what the agent may see or do. That stays the business’s rule, and a [declared agent](/glossary/declared-agent) that says what it is and who it works for gives the business what it needs to apply one. How the card programmes fit with payment standards is covered in [agentic commerce protocols compared](/blog/agentic-commerce-protocols).',
    },
    { kind: 'h2', id: 'where-obsession-fits', text: 'Where Obsession’s agents fit' },
    {
      kind: 'p',
      text: 'Each Obsession agent works under one [persona](/personas) with its own inbox, number and browser. It says it is an AI agent when it talks to a person, and every action lands in the event log, dated.',
    },
    {
      kind: 'faq',
      items: [
        {
          q: 'Is know your agent a law?',
          a: 'Not on the pages read for this entry. It is a working name for industry frameworks and company products. Rules on AI disclosure differ by place, so check where you operate.',
          link: { label: 'Chatbot disclosure laws', to: '/blog/chatbot-disclosure-laws' },
        },
        {
          q: 'Is KYA the same as Web Bot Auth?',
          a: 'No. Web Bot Auth signs an agent’s requests so a site can see whose agent it is. KYA is the wider question of who stands behind the agent, and a signature can be one part of the answer.',
        },
        {
          q: 'Who needs to care about KYA?',
          a: 'Businesses that sell or serve online, such as stores and payment companies, and the teams that build agents which act for a company.',
        },
      ],
    },
  ],
  sources: [
    { title: 'Ant International, Mastercard and Visa unveil Know-Your-Agent interoperability framework', publisher: 'ITDigest', url: 'https://itdigest.com/fintech/ant-international-mastercard-and-visa-unveil-know-your-agent-interoperability-framework-to-secure-agentic-commerce/', date: '2026-09-10' },
    { title: 'Securing agents in the age of AI: signed agents', publisher: 'Cloudflare blog', url: 'https://blog.cloudflare.com/signed-agents/', date: '2025-08-28' },
    { title: 'Web Bot Auth', publisher: 'Cloudflare docs', url: 'https://developers.cloudflare.com/bots/concepts/bot/verified-bots/web-bot-auth/', date: '2026-10-08' },
    { title: 'KYAPay Profile', publisher: 'Individual Internet-Draft by Skyfire (not an IETF standard)', url: 'https://www.ietf.org/archive/id/draft-skyfire-kyapayprofile-01.html' },
  ],
  related: [
    '/glossary/web-bot-auth',
    '/glossary/declared-agent',
    '/glossary/ai-agent',
    '/glossary/x402',
    '/agents',
    'agentic-commerce-protocols',
    'agentic-commerce-companies',
  ],
}
