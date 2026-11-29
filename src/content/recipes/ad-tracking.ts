import type { Recipe } from '../types'

/* Ad tracking (/blueprints/ad-tracking). Watch other companies. Screen: ads.
   The persona version (20 Nov 2026): a persona in the reader's country reads the ads competitors run in public each
   morning and follows each one to the page, price and code behind it, on phone and desktop. Where an ad offers a code
   for signing up, the persona signs up and keeps what arrives. Each page is opened directly, so no click is paid for.
   No platform names. Competitors only: the reader's own ads are Ad landing check. The run and the table match the `ads`
   screen (Friday 07:06: Competitor A's 9 new ads, a gift set at £56, £2 under your £58). Example. Never £40 for a gift
   set here. Sold as designed: no index, no "already covered", no caps. */

export const recipe: Recipe = {
  id: 'ads',
  slug: 'ad-tracking',
  name: 'Ad tracking',
  group: 'Watch the market',
  line: 'A persona follows each ad your competitors run in public to its page, price and code.',
  gets: 'Each new competitor ad and its offer, every morning, beside the page it lands on.',
  kit: [
    'A persona in your country, reading each competitor’s public ads daily',
    'Each landing page, on phone and desktop',
    'Its own inbox, for sign up codes',
    'A check every morning',
    'A screenshot of every ad and page',
    'Each page opened directly, so no click is paid for',
  ],

  meta: {
    path: '/blueprints/ad-tracking',
    title: 'Track competitor ads past the click: page, price and code',
    description:
      'A persona reads the ads your competitors run in public each morning and follows each one to its page, price and code. Every offer dated, with screenshots.',
    answer:
      'Ad tracking sends a persona in your country to read the ads your competitors run in public each morning and follow each to its page, price and code. Every new offer comes back dated.',
    ogImage: '/og/ad-tracking.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blueprints', path: '/blueprints' },
      { name: 'Ad tracking', path: '/blueprints/ad-tracking' },
    ],
  },

  hero: {
    headline: 'Your competitors’ ads, followed to the offer behind each one.',
    sub: 'Ad tracking sends a persona in your country to read the ads your competitors run in public each morning and follow each to its page, price and code. Every new offer comes back dated.',
    screen: 'ads',
    capture: {
      kind: 'waitlist',
      source: 'recipe-ad-tracking-hero',
      button: 'Start free',
      interest: 'ads',
    },
  },

  scene: {
    who: 'An ad persona in the UK, following Competitor A’s ads for Oakhurst Gifts',
    note: 'A competitor’s gift set is £2 under yours.',
    fleet: '40 competitors · 6,400 ads followed a week',
    rows: [
      { at: 'Fri 07:00', kind: 'page.visited', text: 'Read the ads 3 competitors run in public. Competitor A started 9 overnight.' },
      { at: 'Fri 07:04', kind: 'page.visited', text: 'Opened the page behind “Free gift over £40”, on phone and desktop' },
      { at: 'Fri 07:06', kind: 'blueprint.result', text: 'Code GIFT40 and a gift set at £56, £2 under yours', tone: 'ok' },
      { at: 'Fri 07:09', kind: 'email.received', text: 'Competitor B’s 15% sign up code arrived in 2 minutes' },
      { at: 'Fri 07:12', kind: 'webhook', text: 'Posted to #pricing in Slack' },
    ],
    caption: 'An ad followed to the price and code behind it, before the weekend sales. Oakhurst Gifts is an invented example.',
    desk: {
      clock: 'Fri 07:06',
      value: { n: '07:06', label: 'in #pricing before stand-up' },
      tool: {
        kind: 'chat',
        brand: 'slack',
        app: 'Slack · Oakhurst Gifts',
        channel: '# pricing',
        style: 'channel',
        messages: [
          { from: 'Priya Nair', text: 'Competitor A’s ads say a free gift over £40. Are we about to lose the weekend?', when: 'Thu 17:30' },
          { from: 'Tom Reyes', text: 'Their gift set looked about the same as ours last week.', when: 'Thu 17:44' },
          { from: 'Obsession', text: 'Competitor A started 9 ads overnight. The free gift ad lands on code GIFT40 and a gift set at £56, £2 under your £58. Ad and page screenshots attached.', when: '07:06', agent: true },
        ],
      },
      toast: {
        from: 'Ad persona',
        title: 'Competitor A’s gift set is £2 under yours',
        body: 'Found by following their new “Free gift over £40” ad to its page. Post it to #pricing with both screenshots?',
        no: 'Not now',
        ok: 'Post to #pricing',
        done: 'Posted to #pricing',
      },
    },
  },

  unit: 'ad check',
  per: 'competitor',
  /* What each tier includes, by its name. Its price and the rest come from the pricing JSON (content/blueprint-tiers.ts). */
  tiers: [
    { name: 'Free', includes: ['Their live ads: words, image or video, and start date', 'Their newest ad followed to its page', 'The offer behind it, with a screenshot'] },
    { name: 'Weekly', includes: ['New and stopped ads each week', 'Sign up codes kept in the persona’s own inbox', 'A weekly email of every new offer'] },
    { name: 'Daily', includes: ['Slack alerts with the ad and its page side by side', 'What each competitor starts, stops and keeps running'] },
    { name: 'Scale', includes: ['Every ad, page and offer as a row in Clay or a sheet', 'A report you can share'] },
  ],

  run: {
    tab: 'Friday’s new ads',
    recipe: 'ads',
    task: 'Every morning, read the ads our 3 competitors run in public. Follow each to its page and flag any offer that undercuts us.',
    targets: 'competitor-a.example, competitor-b.example, competitor-c.example',
    journey: ['Read the ads they run in public', 'Open each page on phone and desktop', 'Sign up where an ad offers a code', 'Compare the offer with yours'],
    schedule: 'Every morning at 07:00',
    report: 'Slack for new offers, a weekly PDF',
    kit: ['Persona · UK, phone and desktop', '3 inboxes, for sign up codes', 'Every morning', 'Screenshots of every ad and page'],
    events: [
      { time: 'Fri 07:00', text: 'Read the ads 3 competitors run in public. Competitor A started 9 overnight.' },
      { time: 'Fri 07:04', text: 'Opened the page behind Competitor A’s “Free gift over £40” ad, on phone and desktop.' },
      { time: 'Fri 07:06', text: 'That page shows code GIFT40 and a gift set at £56, £2 under yours.' },
      { time: 'Fri 07:09', text: 'Competitor B’s ad offers 15% off for signing up. The persona signs up, and the code arrives in 2 minutes.' },
      { time: 'Fri 07:12', text: 'Competitor C’s free UK delivery ad has run 41 days, unchanged.' },
    ],
    finding: 'Competitor A started 9 ads overnight, led by a free gift and a gift set £2 under yours.',
    fix: 'Posted to #pricing in Slack, with the ad and its page side by side.',
    ledger: 'Every ad and page screenshotted on phone and desktop. Each page opened directly, so no click was paid for.',
  },

  steps: [
    {
      title: 'Name the brands',
      line: 'Your competitors, or a client’s. Paste a list, upload a CSV, connect Clay or call the API.',
    },
    {
      title: 'A persona reads their ads',
      line: 'The ads they run in public, read each morning from your country.',
    },
    {
      title: 'It follows every ad',
      line: 'To its page on phone and desktop, signing up where an ad offers a code.',
    },
    {
      title: 'Every offer comes back, dated',
      line: 'The ad and its page side by side, in Slack, a table or from the API.',
    },
  ],

  checks: [
    {
      group: 'The ads they run in public',
      items: [
        { title: 'New and stopped ads', line: 'The words, image or video, and the day each starts and stops.' },
        { title: 'How long each runs', line: 'The ads a competitor keeps paying for, and the ones it drops in a week.' },
        { title: 'The offer it leads with', line: 'Every discount, gift, free delivery line and code.' },
      ],
    },
    {
      group: 'Where each ad lands',
      items: [
        { title: 'The page', line: 'Opened directly on phone and desktop, with the price, stock and offer it shows.' },
        { title: 'Sign up offers', line: 'The persona signs up where an ad offers a code, and keeps what arrives, dated.' },
      ],
    },
  ],

  outputs: {
    heading: 'Every new competitor offer, with its ad and its page.',
    items: [
      { format: 'Slack or email', line: 'A new offer the morning it appears, with the ad and page side by side.' },
      { format: 'Ad timeline', line: 'Every ad each competitor starts and stops, and how long it ran.' },
      { format: 'Weekly PDF', line: 'What every competitor is pushing, and the ads they keep running.' },
      { format: 'A table, webhook or API', line: 'Each ad, page and offer as a Clay row, JSON at your endpoint or an API event.' },
    ],
  },

  settings: [
    { k: 'Brands', v: 'Any competitor you name, or a client’s competitors' },
    { k: 'Persona', v: 'Who reads the ads, and the country it connects from' },
    { k: 'Devices', v: 'Phone, desktop or both' },
    { k: 'How often', v: 'Every morning, or more often in a sale week' },
    { k: 'Alerts', v: 'New offers only, or every new ad' },
  ],

  table: {
    heading: 'Competitor A started 9 ads overnight. Competitor C’s free delivery ad has run 41 days.',
    line: 'The ads 3 competitors were running in public on Friday at 07:00.',
    cols: ['Competitor', 'Running', 'Lands on', 'Offer on the page'],
    rows: [
      { label: 'Free gift over £40', values: ['Competitor A', '1 day', 'Offers page', 'GIFT40, gift set at £56'] },
      { label: 'Shop bestsellers', values: ['Competitor A', '1 day', 'Bestsellers', 'No offer'] },
      { label: 'New travel size', values: ['Competitor B', '7 days', 'Travel tin', '£12, sign up for 15% off'] },
      { label: '2 for £30', values: ['Competitor B', '15 days', 'Bundle page', '2 candles for £30'] },
      { label: 'Free UK delivery', values: ['Competitor C', '41 days', 'Home page', 'Free delivery, no minimum'] },
    ],
  },

  faq: {
    heading: 'Nobody pays for a click. Every offer is dated, with its screenshot.',
    items: [
      {
        q: 'How do I see the page and offer behind a competitor’s ad?',
        a: 'Ad tracking’s persona opens the page each public ad points to on phone and desktop, signs up where the ad offers a code, and keeps the offer behind every ad, dated.',
      },
      {
        q: 'Does Ad tracking click on paid ads?',
        a: 'No. It reads the ads in the public ad libraries and opens each landing page from its link, so nobody pays for a click.',
        link: { label: 'See the cloud browser', to: '/browser' },
      },
      {
        q: 'Does it sign up at competitors?',
        a: 'Where an ad offers a code for signing up, yes, so you see what a new subscriber gets. The persona has its own inbox, and who asked is never shown.',
        link: { label: 'See inboxes for AI agents', to: '/email' },
      },
      {
        q: 'Can it check our own ads?',
        a: 'That’s Ad landing check: every live ad of yours, opened from its link each morning.',
        link: { label: 'See the blueprint', to: '/blueprints/ad-landing-check' },
      },
      {
        q: 'How many brands can it follow?',
        a: 'As many as you name, every morning, for as long as you need. Run one, or a fleet of thousands.',
      },
      {
        q: 'What does Ad tracking cost?',
        a: 'It’s billed on the pieces it uses, at list rates: browser hours to read each ad and follow it to its page, and an inbox where an ad offers a code. The month grows with the competitors you name and the new ads they start.',
        link: { label: 'See how a persona works', to: '/personas' },
      },
    ],
  },

  final: {
    heading: 'See the offer behind your competitors’ ads.',
    sub: 'Try it on the Free plan. Name your competitors, and the first read runs the next morning.',
    capture: {
      kind: 'waitlist',
      source: 'recipe-ad-tracking-final',
      button: 'Start free',
      interest: 'ads',
    },
    link: { label: 'More blueprints to watch the market', to: '/blueprints/watch-the-market' },
  },
}
