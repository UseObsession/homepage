import type { Recipe } from '../types'

/* Quote follow-up (/blueprints/quote-follow-up). Chase until it’s done, PR 2 of the blueprints build (29 Nov 2026,
   _research/blueprints-n8n-29nov/BUILD.md). The pull it copies: the clean n8n read’s R06, quotes that go quiet after they
   are sent. Owns "quote follow up automation" and "quote follow up system"; "quote follow up email template" stays free
   for a later guide.
   Rules kept on the page: it sends from the address of the person who quoted; it stops on any answer (yes, no or a
   question); it never discounts or changes a price on its own; every email says it’s the business’s AI assistant and
   names the person to reach.
   The run is an example (screen: quotefollow): Hartwell Heating, invented, at hartwell-heating.example. Dan Whitaker sends
   Nadia Rao a heat pump quote on Mon 10:00; the check-in goes from Dan’s address on Thu 09:00 (day 3); she asks whether
   the loft has to be cleared on Thu 11:20 and is answered in the thread at 11:21; she signs on Fri 08:40 and the deal
   moves to Won. */

export const recipe: Recipe = {
  id: 'quote-follow',
  slug: 'quote-follow-up',
  name: 'Quote follow-up',
  group: 'Chase until it’s done',
  line: 'Checks in on every quote you send, from the address of the person who sent it, until the client says yes, no or asks.',
  gets: 'Every quote answered, with the questions dealt with in the same thread and the result written to your CRM.',
  kit: [
    'An inbox on your domain that sends from each quoter’s address',
    'Your CRM stage or sent folder, read for quotes sent',
    'The quote and your notes, so questions get real answers',
    'Your follow-up days',
    'A hand-off to the person who quoted',
    'The result written back: won, lost or a question',
  ],
  build: {
    line: 'A quote marked “Quote sent” starts the follow-up, and every reply, timer and result comes back as an event your code can handle.',
    code: `await obsession.blueprints.run("quote-follow-up", {
  source: "crm",
  stage: "Quote sent",
})

obsession.on("blueprint.result", async (e) => {
  await crm.deals.update(e.data.deal, { outcome: e.data.outcome })
})`,
    events: [
      { kind: 'email.received', text: 'A reply from the client, in the thread the quote went out in.' },
      { kind: 'timer.fired', text: 'A follow-up day arrives, such as day 3 or day 7 after the quote.' },
      { kind: 'blueprint.result', text: 'The outcome: won, lost or a question, with the thread it came from.' },
    ],
  },

  meta: {
    path: '/blueprints/quote-follow-up',
    title: 'Quote follow-up automation: chase every quote to a yes',
    description:
      'Quote follow-up automation for trades, installers and B2B suppliers: every quote is checked in on from the sender’s own address until the client says yes, no or asks.',
    answer:
      'Quote follow-up reads the quotes you’ve marked “Quote sent” in your CRM and checks in on each one from the address of the person who sent it. It answers the questions it can from the quote and your notes, hands the rest to that person, and stops on any answer.',
    ogImage: '/og/quote-follow-up.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blueprints', path: '/blueprints' },
      { name: 'Quote follow-up', path: '/blueprints/quote-follow-up' },
    ],
  },

  hero: {
    headline: 'Follow up every quote until the client says yes, no or asks.',
    sub: 'Quote follow-up reads the quotes you’ve marked “Quote sent” in your CRM and checks in on each one from the address of the person who sent it. It answers the questions it can from the quote and your notes, hands the rest to that person, and stops on any answer.',
    screen: 'quotefollow',
    capture: {
      kind: 'waitlist',
      source: 'recipe-quote-follow-hero',
      button: 'Start free',
      interest: 'quote-follow',
    },
  },

  scene: {
    who: 'Juno, the quotes agent at Hartwell Heating',
    note: 'A question answered the minute it arrived',
    fleet: '40 agents · 6,200 quotes followed up a month',
    rows: [
      { at: 'Mon 10:00', kind: 'email.sent', text: 'Dan’s heat pump quote goes to Nadia · stage set to Quote sent' },
      { at: 'Thu 09:00', kind: 'timer.fired', text: 'Day 3 · a check-in goes from Dan’s address' },
      { at: 'Thu 11:20', kind: 'email.received', text: 'Nadia asks whether the loft has to be cleared for the install' },
      { at: 'Thu 11:21', kind: 'email.sent', text: 'Answered in the thread from the quote’s notes', tone: 'ok' },
      { at: 'Fri 08:40', kind: 'blueprint.result', text: 'Quote signed · deal moved to Won, follow-up stopped' },
    ],
    caption: 'A quote that went quiet for 3 days, signed the morning after its question was answered. Hartwell Heating is an invented example.',
    desk: {
      clock: 'Thu 11:21',
      value: { n: '6,200', label: 'quotes followed up a month across teams' },
      tool: {
        kind: 'table',
        brand: 'salesforce',
        app: 'Salesforce · Opportunities',
        title: 'Quote sent',
        cols: ['Deal', 'Stage', 'Last touch', 'Owner'],
        rows: [
          ['Nadia Rao · heat pump', 'Quote sent', 'Mon 10:00', 'Dan'],
          ['Tom Ellery · solar', '! Question', 'Wed 15:12', 'Priti'],
          ['Anya Kowal · boiler', '+ Won', 'Wed 09:30', 'Dan'],
          ['Greg Fisher · loft', 'Quote sent', 'Tue 11:00', 'Priti'],
          ['Leah Moss · rewire', '+ Won', 'Tue 16:45', 'Dan'],
          ['Sam Idowu · radiators', 'Quote sent', 'Thu 08:20', 'Priti'],
        ],
        status: 1,
        shift: { before: 'Quote sent', after: 'Won', tone: 'ok' },
        change: [{ col: 2, to: 'Fri 08:40' }],
      },
      toast: {
        from: 'Juno',
        title: 'Send Nadia the installation answer?',
        body: 'The quote’s notes say the loft needs a clear path to the hatch, and nothing else. The reply goes from your address.',
        no: 'Edit first',
        ok: 'Send the answer',
        done: 'Sent at 11:21',
      },
    },
  },

  buyer: 'For trades and home services, installers, B2B suppliers and agencies, and anyone whose quotes go quiet after they’re sent. At 400 quotes a month and $14,200 a quote, that’s $5.7 million a month waiting on an answer.',
  unit: 'quote followed to an answer',
  per: 'team',
  /* What each tier includes, by its name. Its price and the rest come from the pricing JSON (content/blueprint-tiers.ts). */
  tiers: [
    { name: 'Free', includes: ['Your next quotes checked in on from the sender’s address', 'Every reply kept in the thread the quote went out in', 'Follow-up stops on any answer'] },
    { name: 'Starter', includes: ['Your follow-up days set per quote', 'Questions answered from the quote and your notes', 'Anything else handed to the person who quoted'] },
    { name: 'Team', includes: ['Quotes picked up from your CRM stage as you mark them', 'Won, lost or a question written back to each deal', 'A weekly list of quotes still waiting'] },
    { name: 'Agency', includes: ['A persona and an address for each client', 'Each client’s quotes and notes kept apart', 'One weekly list across every client'] },
  ],

  run: {
    tab: 'Quotes sent, every day',
    recipe: 'quote-follow',
    task: 'For every quote Hartwell Heating marks “Quote sent”, check in from the address of the person who sent it on day 3 and day 7. Answer questions from the quote and notes, hand anything else to that person, stop on any answer and write the result to the deal.',
    targets: 'Hartwell Heating’s open quotes, from the “Quote sent” stage in its CRM',
    journey: ['Read the quote sent', 'Check in from the quoter’s address', 'Answer or hand over', 'Write the result to the deal'],
    schedule: 'Check-ins on day 3 and day 7, weekdays 08:00 to 18:00, stopped on any answer',
    report: 'Quotes still waiting, in Slack on Monday at 09:00',
    kit: ['1 inbox on hartwell-heating.example that sends as each quoter', 'The “Quote sent” stage in the CRM', 'The quote and the job’s notes', 'A hand-off to the person who quoted'],
    events: [
      { time: 'Mon 10:00', text: 'Dan sends Nadia Rao a heat pump quote. The deal is set to Quote sent and the follow-up starts.' },
      { time: 'Thu 09:00', text: 'Day 3 arrives, and Hartwell Heating’s AI assistant checks in from Dan’s address: “Hi Nadia, I’m Hartwell’s AI assistant, writing for Dan. Any questions on the quote?”' },
      { time: 'Thu 11:20', text: 'Nadia replies: “Does the loft have to be cleared for the install?” The follow-up stops chasing and reads the question.' },
      { time: 'Thu 11:21', text: 'The quote’s notes say the loft needs a clear path to the hatch, and nothing else. Dan approves the answer and it goes in the same thread.' },
      { time: 'Fri 08:40', text: 'Nadia signs the quote. The deal moves to Won and nothing more is sent.' },
    ],
    finding: 'Nadia’s quote went quiet for 3 days, and nobody had to remember it. Her question about the loft was answered within a minute, and she signed the next morning.',
    fix: 'The deal moved to Won at 08:40. The Monday list showed the three other quotes still waiting, with the day each was last touched.',
    ledger: 'Every email, reply and timer kept with the time it happened, and won, lost or a question written to the deal.',
  },

  steps: [
    {
      title: 'Point it at your quotes',
      line: 'The CRM stage you mark when a quote goes out, such as “Quote sent”, or the quotes in your sent folder.',
    },
    {
      title: 'Set the follow-up days',
      line: 'When it checks in, such as day 3 and day 7, and when it stops for good.',
    },
    {
      title: 'It checks in as the sender',
      line: 'From the address of the person who quoted, saying it’s the business’s AI assistant, until the client replies.',
    },
    {
      title: 'Answers land on the deal',
      line: 'Won, lost or a question written to the deal, with the thread, and anything it can’t answer handed to the person who quoted.',
    },
  ],

  checks: [
    {
      group: 'The follow-up',
      items: [
        { title: 'From the person who quoted', line: 'Each check-in goes from the sender’s own address, in the thread the quote went out in.' },
        { title: 'Says it’s an AI', line: 'Every email says it’s your business’s AI assistant, and names the person to reach.' },
        { title: 'Your days', line: 'Check-ins on the days you set, within the hours you set.' },
        { title: 'Never changes a price', line: 'It never discounts, never offers a deal and never changes a figure in the quote on its own.' },
      ],
    },
    {
      group: 'When the client replies',
      items: [
        { title: 'Stops on any answer', line: 'A yes, a no or a question ends the chasing the minute it arrives.' },
        { title: 'Answers from your quote', line: 'Questions the quote and your notes cover are answered in the thread, once you’ve said that’s fine.' },
        { title: 'Hands over the rest', line: 'Anything else, such as a price change or a custom request, goes to the person who quoted.' },
      ],
    },
    {
      group: 'The result',
      items: [
        { title: 'Written to the deal', line: 'Won, lost or a question, on the deal in your CRM or sheet, with the thread.' },
        { title: 'Nothing sent twice', line: 'A deal that’s won or lost gets no more emails.' },
        { title: 'A weekly list', line: 'Every quote still waiting, with the day each was last touched.' },
      ],
    },
  ],

  outputs: {
    heading: 'Every quote comes back answered, with the result on the deal.',
    items: [
      { format: 'Won, lost or a question', line: 'Won, lost or a question for each quote, written to the deal in your CRM or a sheet.' },
      { format: 'The thread', line: 'Every check-in and reply, in the thread the quote went out in.' },
      { format: 'Answers given', line: 'What it told the client from the quote and your notes, and who approved it.' },
      { format: 'Handed over', line: 'Each question it passed to the person who quoted, with the client’s words.' },
      { format: 'A weekly list', line: 'Quotes still waiting and the day each was last touched, in Slack, a sheet or email.' },
      { format: 'Answer rate', line: 'Quotes answered, days to an answer and where quotes go quiet, each week.' },
    ],
  },

  settings: [
    { k: 'Quotes', v: 'From a CRM stage such as “Quote sent”, a sheet or your sent folder' },
    { k: 'Follow-up days', v: 'Day 3 and day 7, or the days you set' },
    { k: 'Sender', v: 'The address of the person who quoted, on your domain' },
    { k: 'Hours', v: 'Weekdays, 08:00 to 18:00 in the client’s time zone, or the hours you set' },
    { k: 'The assistant', v: 'Says it’s your business’s AI assistant, and names the person to reach' },
    { k: 'Prices', v: 'Never discounts or changes a price on its own' },
    { k: 'Hand-off', v: 'To the person who quoted, for anything the quote and your notes don’t cover' },
    { k: 'Where it lands', v: 'Your CRM, Slack, a sheet or a webhook' },
  ],

  table: {
    heading: 'Quotes go quiet between everything else. The assistant checks in on every one.',
    cols: ['By hand', 'With Quote follow-up'],
    rows: [
      { label: 'The first check-in', values: ['When someone remembers', 'On day 3, from the sender’s address'] },
      { label: 'A question on the quote', values: ['Answered when the sender is back', 'Answered in the thread, within minutes'] },
      { label: 'Who sent it', values: ['A generic address', 'The person who quoted'] },
      { label: 'A quote that’s won or lost', values: ['Updated when someone gets to it', 'Written to the deal at once'] },
      { label: 'Quotes still waiting', values: ['Found by scrolling the pipeline', 'A list every Monday'] },
      { label: 'Days to an answer', values: ['Guessed', 'Counted for every quote'] },
    ],
  },

  faq: {
    heading: 'The assistant checks in until there’s an answer, and says it’s an AI.',
    items: [
      {
        q: 'How does quote follow-up automation work?',
        a: 'Obsession reads the quotes you mark “Quote sent” in your CRM, or find in your sent folder. On the days you set, the assistant checks in from the address of the person who quoted. It stops the moment the client replies with a yes, a no or a question.',
      },
      {
        q: 'What is a quote follow-up system?',
        a: 'It’s the routine that makes sure every quote you send gets an answer: a check-in on a schedule, questions dealt with in the same thread and the result written to the deal. Here an AI assistant runs it for every quote, from each sender’s address.',
      },
      {
        q: 'Does the assistant say it’s an AI?',
        a: 'Yes. Every email says it’s your business’s AI assistant, and names the person on your team to reach.',
        link: { label: 'What every agent keeps to', to: '/agents' },
      },
      {
        q: 'Can it change a price or offer a discount?',
        a: 'No. It never discounts, never offers a deal and never changes a figure in your quote. A client who asks for a different price goes to the person who quoted, with their words.',
      },
      {
        q: 'What happens when the client asks a question?',
        a: 'The chasing stops. If the quote and your notes cover the question, the assistant answers in the same thread once you’ve said that’s fine. Anything else goes to the person who quoted.',
      },
      {
        q: 'Where does each result go?',
        a: 'To the deal in your CRM, a sheet or a webhook: won, lost or a question, with the thread it came from. Each email and reply is also kept in your event log with the time it happened.',
      },
      {
        q: 'Which teams use Quote follow-up?',
        a: 'Trades and home services, installers, B2B suppliers and agencies use it to follow up quotes and proposals, across thousands of quotes a month.',
        link: { label: 'See AI agents for home services', to: '/use-cases/ai-agent-for-home-services' },
      },
      {
        q: 'What does Quote follow-up cost?',
        a: 'It’s billed on the pieces it uses, at list rates: an inbox and the emails it sends and receives. A quote answered on day 1 costs far less than one that takes every check-in.',
        link: { label: 'See inboxes for AI agents', to: '/email' },
      },
    ],
  },

  final: {
    heading: 'Get every quote an answer, with nobody on your team chasing.',
    sub: 'Try it on the Free plan: follow up your next 10 quotes from the sender’s address, then watch how many get an answer.',
    capture: {
      kind: 'waitlist',
      source: 'recipe-quote-follow-final',
      button: 'Start free',
      interest: 'quote-follow',
    },
    link: { label: 'More blueprints to chase until it’s done', to: '/blueprints/chase-until-done' },
  },
}
