import type { ReferencePage } from '../reference'

/* /glossary/x402: for a developer or anyone who saw x402 in agent payments news. Facts from x402.org (last updated
   27 Oct 2026), the x402 Foundation launch release (14 Jul 2026), Coinbase's x402 docs and MDN's page on HTTP 402,
   all read 7 Dec 2026. /blog/agentic-commerce-protocols owns "x402 protocol", so this page never uses that phrase as
   its own. The live site doesn't say Obsession supports x402, so this page doesn't either. No view on any coin. */
const DEFINITION =
  'x402 is an open standard that lets a website or API ask for payment inside a normal web request, using the HTTP 402 Payment Required status code, so a program can pay and get what it asked for without a checkout page.'

export const ref: ReferencePage = {
  kind: 'term',
  name: 'x402',
  line: 'An open standard that lets a server ask for payment in a web request, so an agent can pay and retry.',
  meta: {
    path: '/glossary/x402',
    title: 'What is x402? The HTTP 402 way for agents to pay per request',
    description:
      'x402 lets a server answer a web request with HTTP 402 and a price, so an AI agent can pay and retry with no checkout page. How it works and who backs it.',
    answer: `${DEFINITION} The server replies 402 with the price and how to pay, the client sends a signed payment and repeats the request, and a facilitator verifies and settles it.`,
    ogImage: '/og/glossary-x402.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Glossary', path: '/glossary' },
      { name: 'x402', path: '/glossary/x402' },
    ],
  },
  title: 'x402: pay for a web request inside the request',
  dek: 'The web had a status code for “payment required” from the start and almost nobody used it. x402 gives it a working meaning, aimed at software that pays by the call.',
  primaryKeyword: 'what is x402',
  keywords: ['what is x402', 'x402 meaning', 'what is x402 used for', 'http 402 payment required', 'x402 payments'],
  checked: '2026-12-07',
  readingMinutes: 3,
  reader: 'developers',
  term: {
    name: 'x402',
    alternateName: ['x402 payments', 'HTTP 402 payments'],
    definition: DEFINITION,
  },
  blocks: [
    { kind: 'h2', id: 'the-402-status-code', text: 'The status code x402 builds on' },
    {
      kind: 'p',
      text: '[MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/402) describes 402 Payment Required as a code reserved for future use, created for digital cash and micropayment systems. It has no standard convention, and no browser supports it. x402 supplies the convention.',
    },
    { kind: 'h2', id: 'how-x402-works', text: 'How an x402 payment works' },
    {
      kind: 'p',
      text: '[Coinbase’s docs](https://docs.cdp.coinbase.com/x402/core-concepts/how-it-works) set out the handshake between a client, a server and a facilitator:',
    },
    {
      kind: 'list',
      items: [
        '**Ask:** the client requests a resource, such as an API call.',
        '**Quote:** the server replies that payment is needed, with the price, the recipient and the accepted ways to pay.',
        '**Pay and retry:** the client signs a payment and sends the request again with proof attached.',
        '**Settle:** a facilitator, a service the seller calls, verifies the payment and settles it, and the server returns the resource.',
      ],
    },
    { kind: 'h2', id: 'what-x402-is-used-for', text: 'What x402 is used for' },
    {
      kind: 'p',
      text: '[x402.org](https://www.x402.org/) lists API monetization, agentic commerce and paywalled content. The common case is an agent paying per call for data or a tool, with no API key and no card form. The site says it works on EVM-compatible chains and Solana, mainly with stablecoins, and can extend to other payment methods. It also says it adds no protocol fee beyond network fees.',
    },
    { kind: 'h2', id: 'who-backs-x402', text: 'Who backs x402' },
    {
      kind: 'p',
      text: 'Coinbase created it. On 14 July 2026 the [Linux Foundation announced the x402 Foundation](https://www.x402.org/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications/) with 40 member organisations, among them Adyen, AWS, American Express, Cloudflare, Coinbase, Google, Mastercard, Shopify, Stripe and Visa. [Agentic commerce protocols compared](/blog/agentic-commerce-protocols) sets it beside ACP, AP2, UCP and the card programmes.',
    },
    { kind: 'h2', id: 'where-obsession-fits', text: 'Where Obsession’s agents fit' },
    {
      kind: 'p',
      text: 'Obsession’s agents don’t pay over x402. An [Obsession](/personas) agent stops before payment unless its team gives it a card, and every step it takes is kept in the event log.',
    },
    {
      kind: 'faq',
      items: [
        {
          q: 'Is x402 only for cryptocurrency?',
          a: 'No. Stablecoins are its main use today, and its site says the standard can be extended to traditional payment methods.',
        },
        {
          q: 'Does a person have to approve each x402 payment?',
          a: 'The payment flow in Coinbase’s documentation has no approval step of its own. Any approval or limit is set by whoever holds the funds, before the agent starts.',
        },
        {
          q: 'How is x402 different from a card checkout?',
          a: 'A checkout page asks a person to enter details. x402 puts the price and the payment inside the request itself, so a program can do both without a page.',
          link: { label: 'Agentic commerce protocols compared', to: '/blog/agentic-commerce-protocols' },
        },
      ],
    },
  ],
  sources: [
    { title: 'x402: an open standard for internet-native payments', publisher: 'x402.org', url: 'https://www.x402.org/', date: '2026-10-27' },
    { title: 'How x402 works', publisher: 'Coinbase Developer Platform docs', url: 'https://docs.cdp.coinbase.com/x402/core-concepts/how-it-works' },
    { title: 'Linux Foundation announces operational launch of x402 Foundation', publisher: 'x402.org', url: 'https://www.x402.org/linux-foundation-announces-operational-launch-of-x402-foundation-to-standardize-internet-native-payments-for-ai-agents-and-applications/', date: '2026-07-14' },
    { title: '402 Payment Required', publisher: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/402' },
  ],
  related: [
    'agentic-commerce-protocols',
    'agentic-commerce',
    'agentic-commerce-companies',
    '/glossary/ai-agent',
    '/glossary/web-bot-auth',
    '/glossary/know-your-agent',
  ],
}
