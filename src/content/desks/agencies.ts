import { deskPlan } from '../prices'
import { deskPrice } from './ui'
import type { DeskPage } from './types'

/* P3. Agencies that run lead and client desks for many clients, 2 to 50 staff (/for/agencies, 29 Nov 2026). The
   founder decides alone; the lead builder or automation engineer owns it after (plan_20k/brief.json P3; COUNCIL/
   plan_20k/sterling_penny.md). The emails it matches: emails/P3_*.txt (the gap in email 1: a follow-up that keeps
   sending after a client's mailbox login lapses; email 4: two weeks on one client's leads at no cost). Peer proof: a
   builder's own post (r/n8n, 25 Apr 2026), never ours. Fernway Digital and Northgate Roofing are invented, at
   .example addresses. The account size (10 or 20 client desks) is Seun's and James's to choose; prices.ts holds it. 
   Proof source (kept here, never linked on the page, Seun 29 Nov 2026): https://www.reddit.com/r/n8n/comments/1svbbph/ */

const path = '/for/agencies'
const m = deskPrice.usd(deskPrice.monthly)

const sub =
  'An AI agent runs a lead desk for each client. It replies from the client’s own domain and follows up in the same thread until the lead answers. Warm leads go to the client’s team, and each client’s results stay apart to show them.'

export const desk: DeskPage = {
  id: 'agencies',
  play: 'P3',
  name: 'Agencies',
  meta: {
    path,
    title: 'AI lead follow-up for agencies, resold inside each retainer',
    description:
      'Answer every client’s leads in a minute and follow up until booked, from one account you resell inside each retainer. Two weeks on one client, no cost.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Agencies', path },
    ],
  },

  hero: { pill: 'For agencies running client desks', headline: 'Every client’s leads: answered in a minute and followed up until booked, from one account you resell.', sub },

  unit: { one: 'client', button: 'Start two weeks on one client', question: 'Which client would you want it running for first?', placeholder: 'Northgate Roofing' },
  start: 'A first run of 20 follow-ups on that client’s quiet leads can start this month, and the full desk runs from the start date we agree in writing.',
  kpi: 'minutes to first reply for that client',
  baseline: 'that client’s last 30 days of leads',

  scene: {
    steps: [
      { icon: 'mail', label: 'A lead fills in a client’s form at 7:42pm' },
      { icon: 'domain', label: 'The agent replies from the client’s own domain' },
      { icon: 'retry', label: 'It follows up in the same thread' },
      { icon: 'person', label: 'The lead answers, and the client’s team takes over' },
    ],
    who: 'Lead desk for Northgate Roofing · run by Fernway Digital',
    note: 'Answered in 47 seconds, from the client’s domain',
    fleet: '20 client desks · 3,800 leads a month',
    rows: [
      { at: 'Wed 19:42', kind: 'email.received', text: 'Northgate Roofing · new lead · “Quote for a full re-roof?”' },
      { at: 'Wed 19:42', kind: 'email.sent', text: 'Reply from hello@northgateroofing.example · 47 seconds after the form' },
      { at: 'Fri 09:00', kind: 'email.sent', text: 'Follow-up in the same thread · two survey times next week' },
      { at: 'Fri 10:16', kind: 'email.received', text: 'Lead · “Thursday at 10 works”', tone: 'ok' },
      { at: 'Fri 10:16', kind: 'webhook', text: 'Handed to Northgate’s estimator with the thread · follow-ups stopped' },
    ],
    desk: {
      tool: {
        kind: "mail",
        brand: "gmail",
        app: "hello@northgateroofing · New leads",
        folder: "New leads",
        list: [
          {
            from: "Chris Hale",
            subject: "Quote for a full re-roof?",
            when: "19:42"
          },
          {
            from: "Jo Martin",
            subject: "Gutter repair this week?",
            when: "18:15"
          },
          {
            from: "Ray Patel",
            subject: "Re: Survey times",
            when: "Wed"
          },
          {
            from: "Kim Lowe",
            subject: "Flat roof leak",
            when: "Wed"
          }
        ],
        open: {
          from: "Chris Hale",
          to: "hello@northgateroofing.example",
          subject: "Quote for a full re-roof?",
          body: "Hi, we need a quote for a full re-roof on a three-bed semi. When could someone come out?",
          when: "19:42"
        },
        reply: {
          from: "Northgate Roofing",
          body: "Hi Chris, thanks for getting in touch. We can survey on Tuesday at 10am or Thursday at 2pm. Which suits you? I’m the AI assistant for Northgate’s team.",
          when: "19:42"
        }
      },
      toast: {
        from: "Northgate desk",
        title: "New lead for Northgate Roofing",
        body: "Chris Hale asked for a re-roof quote. A reply with two survey times is drafted from the client’s own address.",
        ok: "Approve and send",
        no: "Edit",
        done: "Sent in 47 seconds"
      },
      clock: "Wed 19:42",
      value: {
        n: "47 s",
        label: "first reply, any hour"
      }
    },
    caption: 'A lead from a client’s form gets a reply in 47 seconds and books a survey two days later, and the chasing stops the moment they answer. Fernway Digital and Northgate Roofing are invented examples.',
  },

  waits: {
    heading: 'Every client you add multiplies the builds, the caps and the replies nobody reads.',
    line: 'After hand-over, a client’s mailbox login lapses, the sends still look healthy, and leads who already answered keep getting chased.',
    items: [
      { title: 'Leads answered hours late', line: 'Evening and weekend leads wait for someone at the client to notice them.' },
      { title: 'Replies nobody reads', line: 'A lapsed login or a broken step leaves answers unread while follow-ups keep going.' },
      { title: 'A rebuild for every client', line: 'Each new client means another build to wire, cap and repair at night.' },
    ],
  },

  seats: {
    heading: 'The founder signs alone. The builder lives with it.',
    line: 'One sees margin and renewals. The other sees fewer evenings fixing client builds.',
    items: [
      {
        id: 'decides',
        tab: 'I run the agency',
        role: 'Agency founder',
        outcome: 'You show each client minutes to first reply and calls booked against its last 30 days, and resell the desk inside the retainer at your margin.',
        watch: ['Revenue per client', 'Margin per client', 'Client retention', 'Delivery hours per client'],
        fear: {
          q: 'What if an AI embarrasses a client in front of their leads?',
          a: 'It writes only to people who raised a hand, in the thread they started, from the client’s own domain, and says it’s an AI. Drafts first, for any client who wants to see every reply before it goes.',
        },
        ask: 'Which client would you want it running for first?',
      },
      {
        id: 'owns',
        tab: 'I build the automations',
        role: 'Lead builder or automation engineer',
        outcome: 'You spend fewer evenings repairing client builds, and every client’s replies and follow-ups are on record.',
        watch: ['Builds broken after hand-over', 'Hours maintaining client builds', 'Replies read within a minute'],
        fear: {
          q: 'I can build this myself.',
          a: 'You can, once per client: a table, a switch, a schedule and a lock for every job. Here the state, order, timers and crash safety come once, and your existing builds keep running beside it.',
        },
        forward: {
          to: 'the founder',
          line: 'One account runs a lead desk for every client, each kept apart with its own log. We bill each client monthly for it, and it costs less than the builder we’d otherwise hire.',
        },
        ask: 'Which client build would you hand it first?',
      },
    ],
  },

  weeks: {
    heading: 'Two weeks on one client, then you decide whether to hand it back.',
    line: 'The price and the plan are agreed before it starts. On day 14 you see that client’s numbers against its last 30 days.',
    days: [
      {
        day: 'Day 0',
        title: 'Agreed in writing',
        line: 'The client, its inboxes and domain, the price of the plan and the date of your review.',
        rows: [
          { k: 'Client', v: 'Northgate Roofing' },
          { k: 'Baseline', v: 'Last 30 days of leads' },
          { k: 'Plan after day 14', v: `${m} a month, agreed now` },
          { k: 'Review', v: 'Booked for day 14' },
        ],
      },
      {
        day: 'Day 1',
        title: 'Every new lead answered',
        line: 'Replies go from the client’s domain within a minute, in drafts if the client wants to see them first.',
        rows: [
          { k: 'New leads', v: '58' },
          { k: 'Median first reply', v: '52 seconds', tone: 'ok' },
          { k: 'Quiet leads re-opened', v: '20' },
        ],
      },
      {
        day: 'Day 7',
        title: 'Following up until they answer',
        line: 'Each lead gets a short follow-up in the same thread until they book or say no.',
        rows: [
          { k: 'Answered after a follow-up', v: '37%' },
          { k: 'Double sends', v: 'None' },
          { k: 'Calls booked', v: '19', tone: 'ok' },
        ],
      },
      {
        day: 'Day 14',
        title: 'Your review, and the client’s',
        line: 'The client’s numbers against its last 30 days, ready to show them. Keep it on the plan, or hand it back.',
        rows: [
          { k: 'Minutes to first reply', v: 'Under 1, down from 312', tone: 'ok' },
          { k: 'Calls booked', v: '41, up from 22' },
          { k: 'Every reply', v: 'In that client’s own log' },
        ],
      },
    ],
    keep: 'Keep it on the plan',
    back: 'Hand it back',
    kept: 'It stays on the plan agreed on day 0, and each new client you add gets its own desk on the same account.',
  },

  proof: {
    heading: 'A builder published what a fast first reply is worth.',
    stat: { from: '12%', to: '34%', label: 'lead conversion' },
    who: 'A builder posted that answering hot leads in 90 seconds instead of 9 hours took a 220-person software firm’s lead conversion from 12% to 34%.',
    holds: [
      { title: 'It holds every lead for weeks', line: 'Each lead is followed in the thread they started, however long they take to answer.' },
      { title: 'It never sends twice', line: 'It stops the moment a lead replies, and a restart never repeats a message.' },
      { title: 'Each client has its own record', line: 'Every email and reply lands in that client’s event log, in order, with the original.' },
    ],
  },

  price: {
    per: `agency account, up to ${deskPlan.agencyDesks} client desks`,
    beside: { label: 'one automation builder, offshore', dollars: 36000, source: 'the Clean Room study’s agency records, 2026' },
    grows: `Each client beyond ${deskPlan.agencyDesks} adds ${deskPrice.usd(deskPlan.agencyExtra)} a year. You set your own price inside each retainer.`,
    payback: {
      heading: 'From about 17 clients billed $500 a month for the desk, it pays for itself five times over.',
      line: 'Set your own numbers.',
      inputs: [
        { id: 'clients', label: 'Clients on the desk', min: 1, max: 500, step: 1, value: 17 },
        { id: 'fee', label: 'What each pays you for it a month', min: 100, max: 5000, step: 50, value: 500, prefix: '$' },
      ],
      model: 'billings',
      unit: 'billed to your clients a year',
      note: 'Counts only what your clients pay you for the desk. Builder hours you no longer spend on each client come on top. Your day-14 review uses that client’s own counts.',
    },
  },

  faq: {
    heading: 'The questions your clients and your builders will ask.',
    items: [
      {
        q: 'Can we resell it under our own brand?',
        a: 'Yes. Each client desk runs on the client’s own domain, and you set your own price inside the retainer. Your clients see results from their own inbox and their own log.',
      },
      {
        q: 'Will automated follow-ups hurt a client’s domain?',
        a: 'It writes only to people who raised a hand, in the thread they started, from inboxes on the client’s own domain, and it says it’s an AI. Clients who want to see every reply first get drafts.',
      },
      {
        q: 'A client won’t give an agent write access to their CRM.',
        a: 'The desk writes the fields you name and nothing else, every write sits in the event log with the before and after, and a restart never repeats one.',
      },
      {
        q: 'What if you change the price later?',
        a: 'The price you agree is held for 24 months, the event log streams to you whenever you like, and every blueprint sits in your account with its history.',
      },
      {
        q: 'Our clients buy monthly, not yearly.',
        a: 'You bill them monthly at your own price. The account is yearly because it carries every client desk you add.',
      },
      {
        q: 'What do the two weeks cost, and what happens after?',
        a: 'Nothing. Before they start we agree in writing the client, the price of the plan and the date of your review. On day 14 you keep it on that plan or hand it back.',
      },
    ],
  },

  close: {
    heading: 'One client first. Then every client you sign.',
    line: 'The same account takes your next client and the one after, from 1,900 leads a month to 190,000.',
    scale: ['1 client', 'Every client you sign', 'A product you resell'],
  },
  runs: [{ label: 'Speed-to-lead callback blueprint', to: '/blueprints/speed-to-lead-callback' }, { label: 'Email', to: '/email' }, { label: 'Agencies', to: '/agencies' }, { label: 'Browse blueprints', to: '/blueprints' }],
  more: { label: 'Obsession for agencies', to: '/agencies' },
}
