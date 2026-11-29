import { deskPrice } from './ui'
import type { DeskPage } from './types'

/* P5. Revenue desks at B2B firms of 50 to 500 staff (/for/revenue-teams, 29 Nov 2026). The Head of Sales (or the
   founder-CEO at smaller firms) decides, the Head of RevOps or GTM champions it, the RevOps or GTM engineer owns it
   after (plan_20k/brief.json P5; COUNCIL/plan_20k/sterling_penny.md). The emails it matches: emails/P5_*.txt (email 4:
   two weeks on one team's inbound at no cost). Peer proof: a builder's own post (r/n8n, 25 Apr 2026), never ours. Tessaly
   and Ridgeline Freight are invented, at .example addresses. 
   Proof source (kept here, never linked on the page, Seun 29 Nov 2026): https://www.reddit.com/r/n8n/comments/1svbbph/ */

const path = '/for/revenue-teams'
const m = deskPrice.usd(deskPrice.monthly)

const sub =
  'An AI agent replies to every inbound lead and campaign reply from your domain within a minute. It follows up in the same thread until they book or say no, and hands warm leads to the right rep with the history.'

export const desk: DeskPage = {
  id: 'revenue-teams',
  play: 'P5',
  name: 'Revenue teams',
  meta: {
    path,
    title: 'AI inbound SDR: every lead answered in a minute, then booked',
    description:
      'An AI agent answers every inbound lead and reply in a minute and follows up until they book, while reps stay on calls. Two weeks on one team at no cost.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Revenue teams', path },
    ],
  },

  hero: { pill: 'For revenue teams', headline: 'Inbound leads: answered in a minute and followed up until booked, while your reps stay on calls.', sub },

  unit: { one: 'team’s inbound', button: 'Start two weeks on one team’s inbound', question: 'Which team’s inbound would you want it on first?', placeholder: 'North America, mid-market' },
  start: 'Your desk starts on the date we agree in writing, with your last 90 days of lead timestamps counted before then.',
  kpi: 'minutes to first reply on inbound leads',
  baseline: 'your CRM’s last 90 days of lead timestamps',

  scene: {
    steps: [
      { icon: 'mail', label: 'A lead fills in your demo form at 7pm' },
      { icon: 'clock', label: 'The agent replies in under a minute' },
      { icon: 'retry', label: 'It follows up until they book' },
      { icon: 'person', label: 'The right rep gets the history' },
    ],
    who: 'Inbound desk at Tessaly · North America team',
    note: 'Answered in 52 seconds, booked by morning',
    fleet: '4 sales regions · 9,000 leads and replies a month',
    rows: [
      { at: 'Thu 19:04', kind: 'email.received', text: 'Demo form · VP Operations, Ridgeline Freight · “Pricing for 40 seats?”' },
      { at: 'Thu 19:04', kind: 'email.sent', text: 'Reply from sales@ in 52 seconds · two times tomorrow and the pricing page' },
      { at: 'Fri 08:30', kind: 'email.sent', text: 'Follow-up in the same thread · a two-minute case study for freight teams' },
      { at: 'Fri 09:12', kind: 'email.received', text: 'Lead · “Tomorrow at 2pm, and add our CFO”', tone: 'ok' },
      { at: 'Fri 09:12', kind: 'webhook', text: 'Handed to Dana, account executive for logistics · thread and CRM record attached' },
    ],
    desk: {
      tool: {
        kind: "table",
        brand: "salesforce",
        app: "Salesforce · Tessaly",
        title: "Inbound leads · North America",
        cols: [
          "Lead",
          "Company",
          "Source",
          "First reply",
          "Status"
        ],
        rows: [
          [
            "Jordan Price",
            "Ridgeline Freight",
            "Demo form",
            "None yet",
            "New"
          ],
          [
            "Nina Volkov",
            "Arcway Health",
            "Webinar",
            "2h 40m",
            "!Waiting"
          ],
          [
            "Sam Ortiz",
            "Bluefin Labs",
            "Demo form",
            "6h 05m",
            "!Waiting"
          ],
          [
            "Mara Quinn",
            "Halden Foods",
            "Pricing page",
            "0:48",
            "+Meeting booked"
          ],
          [
            "Theo Laine",
            "Corrin Labs",
            "Demo form",
            "1:05",
            "+Replied"
          ],
          [
            "Ruth Adeyemi",
            "Northpass",
            "Chat",
            "0:39",
            "+Meeting booked"
          ]
        ],
        status: 4,
        shift: {
          before: "New",
          after: "Meeting booked",
          tone: "ok"
        },
        change: [
          {
            col: 3,
            to: "0:52"
          }
        ]
      },
      toast: {
        from: "Inbound desk",
        title: "Reply drafted for Jordan Price",
        body: "Ridgeline Freight asked about 40 seats. Pricing and two times with Dana are drafted.",
        ok: "Approve and send",
        no: "Edit",
        done: "Sent in 52 seconds"
      },
      clock: "Thu 19:04",
      value: {
        n: "52 s",
        label: "first reply, day or night"
      }
    },
    caption: 'An evening demo request gets a reply in 52 seconds and a meeting by the next morning, handed to the right rep with the whole thread. Tessaly and Ridgeline Freight are invented examples.',
  },

  waits: {
    heading: 'The leads you lose go cold in the hours nobody answers.',
    line: 'Reps can’t reply between calls, evening leads wait until morning, and campaign replies sit in a shared inbox.',
    items: [
      { title: 'Hours to a first reply', line: 'Hot leads wait while reps finish the call they’re on.' },
      { title: 'One touch, then silence', line: 'A lead who doesn’t answer the first email rarely hears from you again.' },
      { title: 'Replies lost in a shared inbox', line: 'Answers to campaigns arrive where nobody owns them.' },
    ],
  },

  seats: {
    heading: 'Three people decide, and each sees a different number move.',
    line: 'Whoever owns pipeline, whoever owns the process, and the engineer who keeps it running.',
    items: [
      {
        id: 'decides',
        tab: 'I run sales',
        role: 'Head of Sales, or the founder-CEO',
        outcome: 'Minutes to first reply fall and meetings booked rise against your last 90 days, for less than a GTM engineer costs you.',
        watch: ['Minutes to first reply', 'Meetings booked per 100 inbound leads', 'Pipeline from inbound', 'Win rate on inbound'],
        fear: {
          q: 'What if it says the wrong thing to a big prospect?',
          a: 'It starts on drafts your team approves, answers only people who wrote in, says it’s an AI, and hands anything it shouldn’t answer to a named rep.',
        },
        forward: {
          to: 'your CFO',
          line: `Every inbound lead and campaign reply gets an answer in a minute and a follow-up until it books. It costs ${m} a month, about a sixth of the engineer we were about to hire.`,
        },
        ask: 'Which team’s inbound would you want it on first?',
      },
      {
        id: 'champions',
        tab: 'I run revenue operations',
        role: 'Head of RevOps or GTM',
        outcome: 'One-touch leads drop and meetings per lead rise against last quarter, with every touch on record beside the CRM.',
        watch: ['One-touch leads', 'Lead-to-meeting conversion rates', 'Leads followed to a booking or a no', 'CRM data quality'],
        fear: {
          q: 'Our sequencer already stops on replies.',
          a: 'This answers the first message in under a minute, follows up in the thread the lead started, and hands the reply to a named rep, on leads your sequencer never saw.',
        },
        forward: {
          to: 'your head of sales',
          line: 'Every inbound lead and campaign reply gets an answer in a minute and a follow-up in the same thread until it books, each handed to a named rep with the history.',
        },
        ask: 'Which lead source would you want it on first?',
      },
      {
        id: 'owns',
        tab: 'I keep the system running',
        role: 'RevOps or GTM engineer',
        outcome: 'You stop patching hand-offs, and you can see every lead’s path from first reply to booking.',
        watch: ['Hand-offs patched by hand', 'Leads with a full touch history', 'CRM fields updated on time'],
        fear: {
          q: 'Another tool writing into our CRM.',
          a: 'It writes the fields you name and nothing else, every write sits in the event log with the before and after, and a restart never repeats one.',
        },
        forward: {
          to: 'your head of RevOps',
          line: 'Every lead’s path from first reply to booking sits in one log beside the CRM, so I stop patching hand-offs.',
        },
        ask: 'Which replies would you want it picking up first?',
      },
    ],
  },

  weeks: {
    heading: 'Two weeks on one team’s inbound, then you decide whether to hand it back.',
    line: 'The price and the plan are agreed before it starts. On day 14 you see it against your last 90 days.',
    days: [
      {
        day: 'Day 0',
        title: 'Agreed in writing',
        line: 'The team, its forms and inboxes, the price of the plan and the date of your review.',
        rows: [
          { k: 'Team', v: 'North America, mid-market' },
          { k: 'Baseline', v: 'Last 90 days of lead timestamps' },
          { k: 'Plan after day 14', v: `${m} a month, agreed now` },
          { k: 'Review', v: 'Booked for day 14' },
        ],
      },
      {
        day: 'Day 1',
        title: 'Every lead answered',
        line: 'Replies go from your domain within a minute, in drafts until your team switches on sending.',
        rows: [
          { k: 'Inbound leads', v: '64' },
          { k: 'Median first reply', v: '48 seconds', tone: 'ok' },
          { k: 'Sent to a rep', v: '9, with the thread', tone: 'wait' },
        ],
      },
      {
        day: 'Day 7',
        title: 'Following up until they book',
        line: 'Each lead gets a short follow-up in the same thread until they book or say no.',
        rows: [
          { k: 'Booked after a follow-up', v: '31%' },
          { k: 'Double sends', v: 'None' },
          { k: 'Meetings booked', v: '27', tone: 'ok' },
        ],
      },
      {
        day: 'Day 14',
        title: 'Your review',
        line: 'Minutes to first reply and meetings booked against your last 90 days. Keep it on the plan, or hand it back.',
        rows: [
          { k: 'Minutes to first reply', v: 'Under 1, down from 540', tone: 'ok' },
          { k: 'Meetings per 100 leads', v: '14, up from 8' },
          { k: 'Every touch', v: 'In the event log, beside the CRM' },
        ],
      },
    ],
    keep: 'Keep it on the plan',
    back: 'Hand it back',
    kept: 'It stays on the plan agreed on day 0, and takes your next team or your renewals desk when you’re ready.',
  },

  proof: {
    heading: 'A builder published what a fast first reply is worth.',
    stat: { from: '9 hours', to: '90 seconds', label: 'median reply to hot leads' },
    who: 'A builder posted that cutting the median reply to hot leads from 9 hours to 90 seconds took a 220-person software firm’s SQL conversion from 12% to 34%.',
    holds: [
      { title: 'It holds every lead for weeks', line: 'Each lead is followed in the thread they started, however long they take to answer.' },
      { title: 'It never sends twice', line: 'It stops the moment a lead replies, and a restart never repeats a message.' },
      { title: 'Every touch, with the original', line: 'Each email and reply lands in the event log, in order, with the original.' },
    ],
  },

  price: {
    per: 'revenue team',
    beside: { label: 'one GTM engineer, at the median for software developers', dollars: 134040, source: 'US Bureau of Labor Statistics, software developers, May 2025' },
    grows: 'A second team, or a renewals desk beside inbound, is another desk at the same price.',
    payback: {
      heading: 'Four $25,000 deals kept from going cold pay for it five times over.',
      line: 'Set your own numbers.',
      inputs: [
        { id: 'deal', label: 'First-year value of an average deal', min: 2000, max: 500000, step: 1000, value: 25000, prefix: '$' },
        { id: 'deals', label: 'Deals a year kept from going cold', min: 1, max: 200, step: 1, value: 4 },
      ],
      model: 'deals',
      unit: 'in first-year deals kept a year',
      note: 'Counts only deals that would otherwise go cold waiting for a reply. Your day-14 review compares minutes to first reply and meetings booked against your own last 90 days.',
    },
  },

  faq: {
    heading: 'The questions sales, RevOps and IT will ask.',
    items: [
      {
        q: 'Demo requests already book on our form.',
        a: 'It answers the leads that don’t book on the form, and the replies to your campaigns, which wait the longest.',
      },
      {
        q: 'Will it sound like us?',
        a: 'It writes in the voice and with the facts you give it, starts on drafts your team approves, and says it’s an AI when it talks to a person.',
      },
      {
        q: 'Another tool writing into our CRM.',
        a: 'It writes the fields you name and nothing else, every write sits in the event log with the before and after, and a restart never repeats one.',
      },
      {
        q: 'Our security team will want a review.',
        a: 'You get a written security pack, your questionnaire answered and a data processing agreement before it goes live.',
      },
      {
        q: 'Our procurement won’t prepay.',
        a: 'Then sign now and be invoiced on the start date we agree in writing, at the same price. If you prepay, every dollar comes back if we miss that date.',
      },
      {
        q: 'What do the two weeks cost, and what happens after?',
        a: 'Nothing. Before they start we agree in writing the team, the price of the plan and the date of your review. On day 14 you keep it on that plan or hand it back.',
      },
    ],
  },

  close: {
    heading: 'One team’s inbound first. Then every lead your company gets.',
    line: 'The same agent takes your next team, your renewals and your campaigns, from 2,000 leads a month to 200,000.',
    scale: ['1 team', 'Every region', 'Inbound, replies and renewals'],
  },
  runs: [{ label: 'Speed-to-lead callback blueprint', to: '/blueprints/speed-to-lead-callback' }, { label: 'Email', to: '/email' }, { label: 'AI SDR', to: '/use-cases/ai-sdr' }, { label: 'Browse blueprints', to: '/blueprints' }],
  more: { label: 'AI SDR', to: '/use-cases/ai-sdr' },
}
