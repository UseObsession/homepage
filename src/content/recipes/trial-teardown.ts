import type { Recipe } from '../types'

/* Trial teardown (/blueprints/trial-teardown). Watch other companies. Screen: battlecard. Home's tile calls it
   "Competitor trials".
   The persona version (20 Nov 2026): a persona you define starts each competitor's free trial as a new user, signs in
   like one, and brings every event of the trial back to the event log, day by day: what sign up asks, the free plan's limits, and
   every onboarding email, prompt and offer, each dated with screenshots. Its events land in a CRM, Slack, a table or
   the API. Sold as designed: no index, no "already covered", no caps.
   The run and the comparison are examples and match the screen (Competitor A 20% off on day 13, Competitor B closed on
   day 6 when a rep wrote, Competitor C 30% off). Every FAQ answer names the blueprint, for AI search. */

export const recipe: Recipe = {
  id: 'trial',
  slug: 'trial-teardown',
  name: 'Trial teardown',
  group: 'Work behind logins',
  line: 'A persona starts a competitor’s trial as a new user and keeps every email, prompt and offer.',
  gets: 'The whole trial on 1 page, from what sign up asks to the offer on the last day.',
  kit: [
    'A persona at each competitor, as a new user',
    'Its own inbox, keeping every email as it arrived',
    'Signs in daily, like a new user',
    'Plan limits and upgrade prompts, screenshotted',
    'Kept to the last trial day',
    'Every event in your CRM, Slack or the API',
  ],

  meta: {
    path: '/blueprints/trial-teardown',
    title: 'Tear down a competitor’s free trial: every email, day by day',
    description:
      'Trial teardown starts a competitor’s free trial as a persona you define and keeps every email, prompt, plan limit and offer, by trial day, to the end.',
    answer:
      'Trial teardown starts a competitor’s free trial as a persona, a new user you define. What sign up asks, the plan’s limits and every email, prompt and offer land in your event log by trial day.',
    ogImage: '/og/trial-teardown.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blueprints', path: '/blueprints' },
      { name: 'Trial teardown', path: '/blueprints/trial-teardown' },
    ],
  },

  hero: {
    headline: 'Every email, prompt and offer in a competitor’s free trial.',
    sub: 'Trial teardown starts a competitor’s free trial as a persona, a new user you define. What sign up asks, the plan’s limits and every email, prompt and offer land in your event log by trial day.',
    screen: 'battlecard',
    capture: {
      kind: 'waitlist',
      source: 'recipe-trial-hero',
      button: 'Start free',
      interest: 'trial',
    },
  },
  scene: {
    who: 'A new-user persona on Competitor A’s 14 day trial, for Brightline Analytics',
    note: 'Competitor A holds its discount until day 13.',
    fleet: '200 personas · 3,600 trial emails kept a month',
    rows: [
      { at: 'Day 0, 10:00', kind: 'page.visited', text: 'Trial started with no card' },
      { at: 'Day 0, 10:01', kind: 'email.received', text: 'Welcome email with a 6 step setup checklist' },
      { at: 'Day 3, 09:00', kind: 'email.received', text: 'Case study email with 3 client logos' },
      { at: 'Day 12, 09:00', kind: 'email.received', text: 'Reminder: 2 days left, with an upgrade link' },
      { at: 'Day 13, 11:00', kind: 'email.received', text: 'Offer: 20% off the first year before the trial ends', tone: 'ok' },
      { at: 'Day 13, 11:05', kind: 'webhook', text: 'Battlecard updated, every email linked' },
    ],
    caption: 'A competitor’s whole free trial, every email dated. Brightline Analytics and Competitor A are invented.',
    desk: {
      clock: 'Day 13 11:05',
      value: { n: '11', label: 'emails kept in 14 days' },
      tool: {
        kind: 'chat',
        brand: 'teams',
        app: 'Microsoft Teams · Brightline Analytics',
        channel: '# competitive',
        style: 'channel',
        messages: [
          { from: 'Hana Ito', text: 'Sales keeps hearing Competitor A discounts at the end of the trial. Do we know when?', when: 'Fri 11:20' },
          { from: 'Rafael Costa', text: 'Reps say day 13. Nobody has it written down.', when: 'Fri 11:34' },
          { from: 'Obsession', text: 'Competitor A’s 14 day trial, kept to the last day: 11 emails, 4 prompts in the app and 1 offer. On day 13 at 11:00 it offered 20% off the first year. No rep got in touch.', when: 'Day 13', agent: true },
        ],
      },
      toast: {
        from: 'Trial teardown',
        title: 'Competitor A offers 20% off on day 13',
        body: 'Saved from its 14 day trial, with all 11 emails linked. Post the battlecard to #competitive?',
        no: 'Not now',
        ok: 'Post battlecard',
        done: 'Posted to #competitive',
      },
    },
  },

  unit: 'trial teardown',
  per: 'competitor',
  /* What each tier includes, by its name. Its price and the rest come from the pricing JSON (content/blueprint-tiers.ts). */
  tiers: [
    { name: 'Free', includes: ['A persona signs up as a new user', 'Every onboarding email, prompt and offer, by trial day', 'Plan limits and upgrade prompts, screenshotted'] },
    { name: 'Starter', includes: ['Trials of up to 14 days, signed in daily', 'What sign up asks, and whether a card is needed', 'The whole trial on 1 page'] },
    { name: 'Team', includes: ['A persona in any country, with a local number', 'Each trial day in your CRM, Slack or a table', 'Your own trial too, after a release'] },
    { name: 'Scale', includes: ['Every competitor’s trial side by side', 'A report you can share'] },
  ],

  run: {
    tab: 'Competitor A’s 14 day trial',
    recipe: 'trial',
    task: 'Start Competitor A’s free trial as a new US user, with no card. Keep every email, prompt, limit and offer until it ends.',
    targets: 'competitor-a.example, reporting software',
    journey: ['Start the trial, no card', 'Sign in daily like a new user', 'Keep every email and prompt', 'Stay to the last day'],
    schedule: 'Daily, until the trial ends',
    report: 'A battlecard in your CRM, and the API',
    kit: ['Persona: new user · US', 'Its own inbox', 'Signs in daily', '14 days kept'],
    events: [
      { time: 'Day 0, 10:00', text: 'Trial started with no card.' },
      { time: 'Day 0, 10:01', text: 'Welcome email with a 6 step setup checklist.' },
      { time: 'Day 3, 09:00', text: 'Case study email with 3 client logos.' },
      { time: 'Day 12, 09:00', text: 'Reminder: 2 days left, with an upgrade link.' },
      { time: 'Day 13, 11:00', text: 'Offer: 20% off the first year if you upgrade before the trial ends.' },
    ],
    finding: '11 emails, 4 prompts in the app and 1 offer in 14 days. Competitor A saves its 20% off for day 13.',
    fix: 'On Competitor A’s battlecard in your CRM, with every email linked.',
    ledger: 'No rep got in touch, so the persona stayed to the last day.',
  },

  steps: [
    { title: 'Name the apps', line: 'Any software with a free trial: a competitor’s, a client’s or your own.' },
    {
      title: 'Define the persona',
      line: 'A new user, a trial user in another country or a team admin. Trials that need a card use yours, if you say so.',
    },
    { title: 'It signs in like a new user', line: 'Every email, prompt, limit and offer, kept by trial day, and any message from a rep.' },
    {
      title: 'Every event lands where you work',
      line: 'Day by day in your CRM, Slack, a table or the API, and a fresh run when a competitor changes its trial.',
    },
  ],

  checks: [
    {
      group: 'Signing up',
      items: [
        { title: 'What’s asked', line: 'The fields, the questions and whether a card is needed.' },
        { title: 'First minutes', line: 'The welcome email, the checklist and the first prompt.' },
      ],
    },
    {
      group: 'During the trial',
      items: [
        { title: 'Onboarding emails', line: 'Each with its trial day, time and what it asks the user to do.' },
        { title: 'Prompts in the app', line: 'Tours, nudges and upgrade prompts, screenshotted on the day they show.' },
        { title: 'Plan limits', line: 'What the free plan includes, where it stops and when the upgrade prompt appears.' },
      ],
    },
    {
      group: 'The end',
      items: [
        { title: 'Before it ends', line: 'The reminders, and how many days before the end each one comes.' },
        { title: 'The offer', line: 'The discount or extension at the end, and how long it lasts.' },
        { title: 'If a rep gets in touch', line: 'When, what the rep says, and what the persona did next.' },
      ],
    },
  ],

  outputs: {
    heading: 'The whole trial on 1 page, and a battlecard your reps can use.',
    items: [
      { format: 'A battlecard', line: 'Offers, limits and timings for each competitor, in your CRM or Slack.' },
      { format: 'Competitors side by side', line: 'Several trials compared in 1 table.' },
      { format: 'What changed', line: 'When a competitor changes its trial, its emails or its offer.' },
    ],
  },

  settings: [
    { k: 'Apps', v: 'Any software with a free trial' },
    { k: 'Persona', v: 'New user, trial user or team admin' },
    { k: 'Country', v: 'Any you choose: the persona connects from a home there, with a local number' },
    { k: 'Activity', v: 'Signs in daily, or goes quiet after day 1' },
    { k: 'If a rep gets in touch', v: 'Close the trial, carry on, or reply and say it’s an AI' },
    { k: 'Where it lands', v: 'Your CRM, Slack, a table or the API' },
  ],

  table: {
    heading: 'Competitor A offers 20% off on day 13. Competitor C offers 30% off once the trial ends.',
    line: 'Set to close a trial when a rep writes. Competitor B’s closed on day 6.',
    cols: ['Competitor A', 'Competitor B', 'Competitor C'],
    rows: [
      { label: 'Trial length', values: ['14 days', '14 days', '14 days'] },
      { label: 'Time to a first report', values: ['20 min', '3 days', '45 min'] },
      { label: 'Onboarding emails', values: ['11', '4 by day 6', '7'] },
      { label: 'Offer at the end', values: ['20% off on day 13', 'None seen', '30% off for 7 days after the end'] },
      { label: 'A rep got in touch', values: ['No', 'Day 6, trial closed', 'No'] },
    ],
  },

  faq: {
    heading: 'Every email in the trial, kept as it arrived.',
    items: [
      {
        q: 'Is it ethical to sign up for a competitor’s free trial?',
        a: 'A free trial is open to anyone, and Trial teardown’s persona starts it on the public sign up page. When it talks to a person, it says it’s an AI.',
      },
      {
        q: 'Will Trial teardown talk to a sales rep?',
        a: 'If you want it to. Trial teardown can close the trial, carry on quietly or reply, and the persona says it’s an AI when it does.',
      },
      {
        q: 'What about trials that need a card?',
        a: 'Trial teardown starts them on your own payment card if you say so, and stops before paying for a plan.',
      },
      {
        q: 'Will the competitor know who asked?',
        a: 'No. Trial teardown’s persona has its own name, inbox and number, so the trial sees 1 new user. Who asked is never shown.',
        link: { label: 'See how a persona works', to: '/personas' },
      },
      {
        q: 'Can I run Trial teardown on my own trial?',
        a: 'Yes. Point Trial teardown at your own app to read your onboarding the way a new user does, after every release.',
        link: { label: 'See the blueprint', to: '/blueprints/website-audit' },
      },
      {
        q: 'How long does Trial teardown take?',
        a: 'Trial teardown takes as long as the trial. The first emails land in minutes, and the whole trial is in your event log the day it ends.',
        link: { label: 'See inboxes for AI agents', to: '/email' },
      },
      {
        q: 'What does Trial teardown cost?',
        a: 'It’s billed on the pieces it uses, at list rates: browser hours, an inbox, and a local number where a trial asks for one. Through the trial the persona mostly waits for the next email, and waiting costs nothing.',
        link: { label: 'See the cloud browser', to: '/browser' },
      },
    ],
  },

  final: {
    heading: 'Know every competitor’s trial offer before your buyer quotes it.',
    sub: 'Try it on the Free plan with the competitor your reps lose to most.',
    capture: {
      kind: 'waitlist',
      source: 'recipe-trial-final',
      button: 'Start free',
      interest: 'trial',
    },
    link: { label: 'More blueprints to work behind logins', to: '/blueprints/work-behind-logins' },
  },
}
