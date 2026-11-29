import type { Recipe } from '../types'

/* Lead follow-up (/blueprints/lead-follow-up). Win every lead, PR 2 of the blueprints build (29 Nov 2026,
   _research/blueprints-n8n-29nov/BUILD.md). The pull it copies: the clean n8n read's biggest paid job, answering every
   lead and following up until they book (R01, R04, R17 in its revenue use cases). Owns "ai lead follow up", "lead follow
   up automation" and "automated lead follow up system"; "inbound lead follow up" stays with
   /blog/ai-customers-for-b2b-sales-teams and "speed to lead automation" with /blueprints/speed-to-lead-callback.
   It is the email half of the same job as Speed-to-lead callback (calls) and Missed-call text back (texts).
   Rules kept on the page: it writes only to people who raised a hand; it says it's an AI in its first message and names
   the person one reply away; it never warms, rotates or sends to lists.
   The run is an example (screen: leadfollow): Sunmere Solar, invented, at sunmere-solar.example. Maria's form lands Monday
   at 14:02:07 and is answered at 14:02:55 (48 s); the day 2 follow-up goes in the same thread on Wednesday at 09:00; she
   replies at 09:21 and books Thursday 10:00; Maya Okafor is asked to take the warm lead. */

export const recipe: Recipe = {
  id: 'lead-follow',
  slug: 'lead-follow-up',
  name: 'Lead follow-up',
  group: 'Win every lead',
  line: 'Your AI agent answers every new lead within a minute from its own address, then follows up in the same thread until they book.',
  gets: 'Every lead answered in a minute and followed up on day 2, 4 and 7, with each warm lead handed to a named person.',
  kit: [
    'An inbox on your own domain for the agent',
    'Your web forms and CRM, connected',
    'Your calendar, or the person who takes warm leads',
    'Your follow-up rhythm and what counts as a booking',
    'Every email kept with its time',
    'A timer that wakes each thread on its day',
  ],
  build: {
    line: 'A form or CRM record starts the thread, and every reply, follow-up and result (booked, handed over or stopped) comes back as an event your code can handle.',
    code: `await obsession.blueprints.run("lead-follow-up", {
  sources: ["website-form", "crm"],
  followUp: ["2d", "4d", "7d"],
})

obsession.on("blueprint.result", async (e) => {
  await crm.updateStage(e.data.lead, e.data.outcome)
})`,
    events: [
      { kind: 'email.received', text: 'A lead’s reply, read and answered in the same thread.' },
      { kind: 'email.sent', text: 'Each answer and follow-up, from the agent’s own address, with its time.' },
      { kind: 'timer.fired', text: 'The thread wakes on day 2, 4 or 7 and sends the next follow-up.' },
      { kind: 'blueprint.result', text: 'The outcome for each lead: booked, handed over to a person or stopped, with seconds to first reply.' },
    ],
  },

  meta: {
    path: '/blueprints/lead-follow-up',
    title: 'AI lead follow-up: answer every lead in a minute',
    description:
      'AI lead follow-up that answers every new lead within a minute, follows up in the same thread until they book, and hands warm leads to your team.',
    answer:
      'Lead follow-up answers every new lead from your forms and CRM by email within a minute, from its own address. It follows up in the same thread on day 2, 4 and 7 until the lead books, says no or asks for a person, then hands the warm ones to a named member of your team.',
    ogImage: '/og/lead-follow-up.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Blueprints', path: '/blueprints' },
      { name: 'Lead follow-up', path: '/blueprints/lead-follow-up' },
    ],
  },

  hero: {
    headline: 'Answer every lead in a minute, and follow up until they book.',
    sub: 'Lead follow-up answers every new lead from your forms and CRM by email within a minute, from its own address. It follows up in the same thread on day 2, 4 and 7 until the lead books, says no or asks for a person, then hands the warm ones to a named member of your team. It’s the email half of the job that Speed-to-lead callback does by phone.',
    screen: 'leadfollow',
    capture: {
      kind: 'waitlist',
      source: 'recipe-lead-follow-hero',
      button: 'Start free',
      interest: 'lead-follow',
    },
  },

  scene: {
    who: 'Wren, the lead agent at Sunmere Solar',
    note: 'Answered 48 seconds after the form',
    fleet: '40 teams · 6,200 leads answered this week',
    rows: [
      { at: 'Mon 14:02:07', kind: 'webhook', text: 'Quote request from your form · Maria, a 3-bed house' },
      { at: 'Mon 14:02:55', kind: 'email.sent', text: '48 s to first reply · it says it’s an AI · names Maya one reply away', tone: 'ok' },
      { at: 'Wed 09:00', kind: 'timer.fired', text: 'Day 2 · a follow-up goes in the same thread · two survey slots offered' },
      { at: 'Wed 09:21', kind: 'email.received', text: 'Maria replied: “Thursday at 10 works for us” · booked · day 4 and 7 stopped' },
      { at: 'Wed 09:22', kind: 'blueprint.result', text: 'Warm lead held for Maya Okafor · stage set to Booked in your CRM', tone: 'ok' },
    ],
    caption: 'A form on Monday at 14:02, an answer 48 seconds later and a survey booked by Wednesday. Sunmere Solar is an invented example.',
    desk: {
      clock: 'Wed 09:22',
      value: { n: '48 s', label: 'to the first reply' },
      tool: {
        kind: 'table',
        brand: 'hubspot',
        app: 'Contacts · Sunmere Solar',
        title: 'Quote requests · this week',
        cols: ['Lead', 'Property', 'Stage', 'Source', 'First reply'],
        status: 2,
        rows: [
          ['Maria Costa', '3-bed house', '', 'Quote form', '48 s'],
          ['Tom Whitfield', '4-bed detached', '+Booked', 'Ad page 2', '52 s'],
          ['Aisha Verma', 'Semi, south roof', '+Followed up', 'Quote form', '44 s'],
          ['Jun Park', 'Bungalow', '+Booked', 'Ad page 1', '39 s'],
          ['Lena Hoffmann', '3-bed terrace', '+Followed up', 'Quote form', '47 s'],
          ['Sipho Dlamini', '5-bed house', '+Handed over', 'Ad page 2', '41 s'],
        ],
        shift: { before: 'Followed up', after: 'Booked', tone: 'ok' },
        change: [{ col: 4, to: '48 s' }],
      },
      toast: {
        from: 'Wren',
        title: 'Maya, take Maria’s lead?',
        body: 'Wren answered in 48 seconds and followed up on Wednesday. Maria booked a survey for Thursday at 10:00.',
        no: 'Not now',
        ok: 'Take it',
        done: 'Maya has Maria, Thu 10:00',
      },
    },
  },

  buyer: 'For sales teams, real estate teams and the agencies that run lead follow-up for clients.',
  unit: 'lead followed up',
  per: 'team',
  /* What each tier includes, by its name. Its price and the rest come from the pricing JSON (content/blueprint-tiers.ts). */
  tiers: [
    { name: 'Free', includes: ['Your next 25 leads answered and followed up', 'An inbox on your own domain for the agent', 'Every email, and whether the lead booked, in your event log'] },
    { name: 'Starter', includes: ['Every new lead answered by email in a minute, day and night', 'Follow-ups on day 2, 4 and 7 in the same thread', 'Booked, handed over or stopped, written to the lead’s CRM contact'] },
    { name: 'Team', includes: ['Every reply read and answered until the lead books', 'Warm leads handed to a named person, with the thread', 'Reply rate, bookings and time to first reply in Slack each morning'] },
    { name: 'Agency', includes: ['A persona, an inbox and a report for each client', 'Each client’s rhythm, calendar and hand-off person', 'One morning report across every client'] },
  ],

  run: {
    tab: 'Solar quote requests, all week',
    recipe: 'lead-follow',
    task: 'Answer every new quote request at Sunmere Solar within a minute by email. Say it’s an AI, name Maya as one reply away, then follow up in the same thread on day 2, 4 and 7 until the lead books, says no or asks for a person.',
    targets: 'Sunmere Solar’s quote form, its 2 ad landing pages and the CRM',
    journey: ['A form lead arrives', 'Answered within a minute', 'Follow-up in the same thread', 'Booked, handed to Maya'],
    schedule: 'Every lead, every reply, day 2, 4 and 7',
    report: 'Reply rate, bookings and time to first reply in Slack by 08:00',
    kit: ['1 inbox on Sunmere Solar’s domain for the agent', 'The quote form and ad pages, connected', 'The CRM and the survey calendar', 'Maya Okafor as the person one reply away'],
    events: [
      { time: 'Mon 14:02:07', text: 'A quote request lands from the website form: Maria, a 3-bed house, who ticked “Email me about my quote”.' },
      { time: 'Mon 14:02:55', text: '48 seconds later the agent writes from Sunmere Solar’s own address: “Hi Maria, I’m Wren, Sunmere Solar’s AI assistant. Maya Okafor is one reply away if you’d rather talk to her.”' },
      { time: 'Wed 09:00', text: 'Day 2. The thread wakes and the agent follows up in the same thread, with two survey slots: Thursday 10:00 or Friday 14:00.' },
      { time: 'Wed 09:21', text: 'Maria replies: “Thursday at 10 works for us.” The agent books it, and the day 4 and day 7 follow-ups stop.' },
      { time: 'Wed 09:22', text: 'Her CRM contact moves to Booked with the survey time. Obsession asks Maya to take the warm lead, and she can say yes in one tap.' },
    ],
    finding: 'Maria heard back 48 seconds after her form, was followed up once on day 2 in the same thread, and booked a survey for Thursday at 10:00.',
    fix: 'Her stage, survey time and the whole thread on her CRM contact as each email went, and Maya asked to take the warm lead.',
    ledger: 'Every lead answered, every follow-up sent and every reply kept with its time.',
  },

  steps: [
    {
      title: 'Connect your lead sources',
      line: 'Your website forms, ad lead forms and CRM, or any webhook that sends a new lead with an email address.',
    },
    {
      title: 'Set your rhythm',
      line: 'When to follow up (day 2, 4 and 7 is the default), what counts as a booking, and who takes a warm lead.',
    },
    {
      title: 'It answers within a minute',
      line: 'It says it’s an AI, names the person one reply away, then follows up in the same thread until the lead books, says no or asks for a person.',
    },
    {
      title: 'Every thread lands in your CRM',
      line: 'The stage, the answers and the whole thread on the lead’s contact, with a morning report in Slack or email.',
    },
  ],

  checks: [
    {
      group: 'The first minute',
      items: [
        { title: 'Time to first reply', line: 'Seconds from the form to the first email, for every lead, set beside the form’s own time.' },
        { title: 'Says it’s an AI', line: 'In its first message, with your business’s name and the person one reply away.' },
        { title: 'Raised a hand', line: 'It writes only to people who sent you a form or enquiry, never to a bought, warmed or rotated list.' },
        { title: 'Its own address', line: 'It writes from an inbox on your domain, so every reply comes back to the same thread.' },
      ],
    },
    {
      group: 'Until they book',
      items: [
        { title: 'Follow-up on your rhythm', line: 'Day 2, 4 and 7 by default, in the same thread, each only if the lead hasn’t answered.' },
        { title: 'Replies read and answered', line: 'A question gets an answer. A request for a person goes to that person with the thread.' },
        { title: 'It stops', line: 'On a booking, a no, a bounce or an unsubscribe, the thread ends and nothing more is sent.' },
        { title: 'A named person takes over', line: 'Each warm lead is handed to the person you named, with every touch logged.' },
      ],
    },
    {
      group: 'Where it lands',
      items: [
        { title: 'Your CRM', line: 'The stage, the answers and the thread on the lead’s contact, as each email goes.' },
        { title: 'Slack or email', line: 'Each booking as it happens, and reply rate and time to first reply every morning.' },
        { title: 'Your event log', line: 'Every email, timer and result (booked, handed over or stopped), dated, for your developers and your compliance team.' },
      ],
    },
  ],

  outputs: {
    heading: 'Every lead comes back answered, with what they said and what happens next.',
    items: [
      { format: 'Time to first reply', line: 'Seconds from form to first email, for each lead and as a daily median.' },
      { format: 'The thread', line: 'Every email in and out, in order, with its time.' },
      { format: 'The outcome', line: 'Booked, handed over to a person or stopped, with the reason.' },
      { format: 'The stage', line: 'The lead’s stage and next step, written to your CRM.' },
      { format: 'The hand-off', line: 'The warm lead, the named person and the thread they inherit.' },
      { format: 'A morning report', line: 'Reply rate, bookings and time to first reply by 08:00, in Slack, a sheet or email.' },
    ],
  },

  settings: [
    { k: 'Lead sources', v: 'Website forms, ad lead forms, your CRM, or any webhook with a name and an email address' },
    { k: 'Who gets written to', v: 'Only people who raised a hand: a form, an enquiry or a reply' },
    { k: 'First reply', v: 'Within a minute of the form, day and night' },
    { k: 'The agent', v: 'Says it’s an AI from your business, and names the person one reply away' },
    { k: 'Follow-ups', v: 'Day 2, 4 and 7 by default, in the same thread, or your own rhythm' },
    { k: 'Stops on', v: 'A booking, a no, a bounce or an unsubscribe' },
    { k: 'Hand-off', v: 'A named person for each warm lead, or a calendar link' },
    { k: 'Where it lands', v: 'Your CRM, Slack, a sheet, email or a webhook' },
  ],

  table: {
    heading: 'Your team answers when someone is free. The agent answers in the first minute.',
    cols: ['By hand', 'With Lead follow-up'],
    rows: [
      { label: 'A form at 14:02', values: ['Answered when a rep is free', 'Answered within a minute'] },
      { label: 'A form at 23:00', values: ['Answered the next morning', 'Answered that night'] },
      { label: 'A lead who goes quiet', values: ['A reminder, if someone remembers', 'A follow-up on day 2, 4 and 7, in the same thread'] },
      { label: 'A reply', values: ['Read when the inbox is checked', 'Read and answered, or passed to a named person'] },
      { label: 'A warm lead', values: ['Forwarded, with the thread lost', 'Handed over with the whole thread'] },
      { label: 'Time to first reply', values: ['Guessed', 'Timed for every lead'] },
    ],
  },

  faq: {
    heading: 'Every lead hears from you in the first minute, from an agent that says it’s an AI.',
    items: [
      {
        q: 'How does AI lead follow-up work?',
        a: 'A new lead reaches Obsession from your form or CRM. Within a minute the agent writes from its own address on your domain, says it’s an AI and names the person one reply away. It follows up in the same thread on day 2, 4 and 7 until the lead books, says no or asks for a person.',
      },
      {
        q: 'Who does the agent write to?',
        a: 'Only people who raised a hand: someone who filled in your form, sent an enquiry or replied to you. It never warms, rotates or sends to lists, and a lead who unsubscribes is never written to again.',
        link: { label: 'What every agent keeps to', to: '/agents' },
      },
      {
        q: 'Does the agent say it’s an AI?',
        a: 'Yes, in its first message, with your business’s name and the person one reply away. A lead who asks for a person is passed to that person with the thread.',
      },
      {
        q: 'How is this different from Speed-to-lead callback?',
        a: 'It’s the same job by email. Speed-to-lead callback calls every new lead in the first minute and Missed-call text back texts the ones who miss it. Lead follow-up answers by email and keeps following up in one thread until the lead books. Run all three on one persona.',
        link: { label: 'See Speed-to-lead callback', to: '/blueprints/speed-to-lead-callback' },
      },
      {
        q: 'What is the difference between a follow-up sequence and this?',
        a: 'A sequence sends the same emails on a timer. This reads every reply, answers it, and stops the moment a lead books, says no or asks for a person. Each follow-up is written for that lead and goes in the same thread.',
        link: { label: 'Speed to lead for B2B sales teams', to: '/blog/ai-customers-for-b2b-sales-teams' },
      },
      {
        q: 'Which teams use Lead follow-up?',
        a: 'Sales teams answer inbound demo requests with it, and solar, home services and real estate teams answer every quote request. Agencies run it for clients, one persona and one report each, from one team to hundreds, at thousands of leads a week.',
        link: { label: 'See AI agents for sales teams', to: '/sales' },
      },
      {
        q: 'Can we use our own CRM?',
        a: 'Yes. Each result (booked, handed over or stopped) reaches HubSpot directly. Any other CRM gets it through Zapier, a webhook or our API, and every email stays in your event log.',
      },
      {
        q: 'What does Lead follow-up cost?',
        a: 'It’s billed on the pieces it uses, at list rates: an inbox on your domain, the emails it sends and receives, and the time the agent spends reading each reply. The days between follow-ups cost nothing.',
      },
    ],
  },

  final: {
    heading: 'Answer every lead in the first minute, then keep going until they book.',
    sub: 'Try it on the Free plan: send your own form and get the answer. Then watch your reply rate and bookings each morning.',
    capture: {
      kind: 'waitlist',
      source: 'recipe-lead-follow-final',
      button: 'Start free',
      interest: 'lead-follow',
    },
    link: { label: 'More blueprints to win every lead', to: '/blueprints/win-every-lead' },
  },
}
