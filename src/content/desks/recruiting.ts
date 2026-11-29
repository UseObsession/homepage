import { deskPrice } from './ui'
import type { DeskPage } from './types'

/* P2. Recruiting desks: staffing firms of 100+ staff, and companies hiring every week (/for/recruiting, 29 Nov 2026).
   The owner or managing director decides (and usually signs alone), the head of delivery or a recruiting coordinator
   champions it, talent operations or the applicant tracking system admin owns it after (plan_20k/brief.json P2;
   COUNCIL/plan_20k/sterling_penny.md). The emails it matches: emails/P2_*.txt (email 4: two weeks on one desk's
   candidates at no cost). The hiring-manager chase leads: candidates answer texts, which come with V2. Peer proof: an HR
   team's own post. Tallis Staffing is invented, at a .example address. 
   Proof source (kept here, never linked on the page, Seun 29 Nov 2026): https://www.reddit.com/r/n8n/comments/1pkhi0a/ */

const path = '/for/recruiting'
const m = deskPrice.usd(deskPrice.monthly)

const sub =
  'An AI agent chases interview slots, documents and feedback by email, each in that person’s own thread, and hands your recruiter the case the moment the reply lands.'

export const desk: DeskPage = {
  id: 'recruiting',
  play: 'P2',
  variants: { inhouse: '/for/talent-acquisition' },
  name: 'Recruiting desks',
  meta: {
    path,
    title: 'AI for staffing agencies: chase candidates until they answer',
    description:
      'An AI agent chases candidates and hiring managers by email until each answers, and hands your recruiter a ready case. Two weeks on one desk at no cost.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Recruiting desks', path },
    ],
  },

  hero: { pill: 'For staffing and recruiting desks', headline: 'Placements lost to silence: every candidate and hiring manager chased until they answer.', sub },

  unit: { one: 'desk', button: 'Start two weeks on one desk', question: 'Which desk loses the most candidates to slow feedback?', placeholder: 'Engineering contract desk, Boston' },
  start: 'The first 20 chases on your stalled candidates can start this month, and the full desk runs from the start date we agree in writing.',

  kpi: 'days from interview to feedback',
  baseline: 'last month’s stage dates in your tracking system',

  scene: {
    steps: [
      { icon: 'clock', label: 'A hiring manager goes quiet after an interview' },
      { icon: 'mail', label: 'The agent follows up in the same thread' },
      { icon: 'check', label: 'Feedback arrives, the candidate gets the next slot' },
      { icon: 'person', label: 'Your recruiter gets a ready case' },
    ],
    who: 'Desk agent at Tallis Staffing · Engineering contracts',
    note: 'Feedback in hours, not four days',
    fleet: '6 recruiting desks · 1,400 candidates in play',
    rows: [
      { at: 'Mon 08:00', kind: 'blueprint.result', text: 'Morning list · 9 candidates waiting on feedback for 4 days or more' },
      { at: 'Mon 08:01', kind: 'email.sent', text: 'To the hiring manager, same thread · “Any thoughts on Priya after Thursday?”' },
      { at: 'Mon 11:47', kind: 'email.received', text: 'Hiring manager · “Strong yes, can she do Wednesday?”', tone: 'ok' },
      { at: 'Mon 11:48', kind: 'email.sent', text: 'To Priya, same thread · Wednesday 2pm or 4pm, with the interviewers named' },
      { at: 'Mon 11:48', kind: 'webhook', text: 'Case handed to the recruiter · the whole thread attached' },
    ],
    desk: {
      tool: {
        kind: "mail",
        brand: "outlook",
        app: "Tallis Staffing · Engineering contracts",
        folder: "Engineering contracts",
        list: [
          {
            from: "Raj Mehta",
            subject: "Re: Priya Nair, senior backend",
            when: "11:47"
          },
          {
            from: "Priya Nair",
            subject: "Thanks for Thursday",
            when: "Fri"
          },
          {
            from: "Leah Cho",
            subject: "Re: References for Tom Ellis",
            when: "Fri"
          },
          {
            from: "Omar Haddad",
            subject: "Contract start date",
            when: "Thu"
          }
        ],
        open: {
          from: "Raj Mehta",
          to: "desk@tallis.example",
          subject: "Re: Priya Nair, senior backend",
          body: "Strong yes. Can she do a final round on Wednesday?",
          when: "11:47"
        },
        reply: {
          from: "Tallis Staffing",
          body: "Thanks Raj. I’ve offered Priya Wednesday at 2pm or 4pm and will confirm the moment she picks. I’m the AI agent on the Tallis desk.",
          when: "11:48"
        }
      },
      toast: {
        from: "Tallis desk",
        title: "Feedback in for Priya Nair",
        body: "Raj says strong yes. A reply offering Wednesday at 2pm or 4pm is drafted in the thread.",
        ok: "Approve and send",
        no: "Edit",
        done: "Sent in thread"
      },
      clock: "Mon 11:48",
      value: {
        n: "3 h",
        label: "to feedback, after 4 days quiet"
      }
    },
    caption: 'A hiring manager silent for four days answers within hours of one follow-up, and the candidate has a slot the same morning. Tallis Staffing is an invented example.',
  },

  waits: {
    heading: 'Most placements don’t fall through. They go quiet.',
    line: 'Candidates and hiring managers stop answering for days, and recruiters chase between calls when they remember to.',
    items: [
      { title: 'Days lost between stages', line: 'Feedback, slots and documents wait on someone who hasn’t replied.' },
      { title: 'Good candidates take other offers', line: 'The longer the silence, the more likely the best people accept elsewhere.' },
      { title: 'Recruiters spend a day a week chasing', line: 'Time they’d rather spend on calls, clients and offers.' },
    ],
  },

  seats: {
    heading: 'Three people decide, and each sees a different number move.',
    line: 'Whoever runs recruiting, whoever runs talent operations, and whoever coordinates the desk day to day.',
    items: [
      {
        id: 'decides',
        tab: 'I run recruiting',
        role: 'Head of recruiting or operations, or the owner at a smaller firm',
        outcome: 'Days to feedback fall and placements kept rise against last month, for about a quarter of one recruiter’s pay.',
        watch: ['Placements kept', 'Days from interview to feedback', 'Fill rate', 'Margin per recruiter'],
        fear: {
          q: 'Will candidates or clients be put off by a bot?',
          a: 'The agent says it’s an AI, writes only to people already in your process, and stops the moment they answer. Every call, judgement and offer stays with your recruiters.',
        },
        forward: {
          to: 'your finance lead',
          line: `It chases every candidate and hiring manager until they answer, for ${m} a month. That is about a quarter of one recruiter, with every dollar back if our start date is missed.`,
        },
        ask: 'Which desk loses the most candidates to slow feedback?',
      },
      {
        id: 'champions',
        tab: 'I run talent operations',
        role: 'Head of recruiting or talent operations',
        outcome: 'Days at each stage drop, and you can see why any candidate stalled, in the thread where it happened.',
        watch: ['Days at each stage', 'Candidates silent for 5 days or more', 'Days from offer to documents complete', 'Time to fill'],
        fear: {
          q: 'Will it write into our tracking system and make a mess?',
          a: 'Each candidate’s history sits in one log and writes back to your tracking system the way your other tools do, or through the automations you already run. Name your system before signing and we confirm it.',
        },
        forward: {
          to: 'whoever signs',
          line: 'Every candidate and hiring manager gets chased in the same email thread until they answer, our recruiters get ready cases instead of chasing, and it costs about a quarter of one recruiter.',
        },
        ask: 'Which stage would you want it running first?',
      },
      {
        id: 'owns',
        tab: 'I coordinate the desk',
        role: 'Head of delivery or recruiting coordinator',
        outcome: 'Your coordinators get their days back for candidates who are ready, and each morning you see exactly who is stuck.',
        watch: ['Candidates stuck this morning', 'Follow-ups sent for you', 'Hours spent chasing', 'Interviews booked'],
        fear: {
          q: 'Will recruiters lose the relationship with their candidates?',
          a: 'No. The agent sends the “still waiting on your references” emails and tells the recruiter the moment a reply lands. The relationship stays theirs.',
        },
        forward: {
          to: 'your head of recruiting',
          line: 'It sends every “still waiting on you” email for us and hands each reply to the right recruiter, so the desk spends its day on candidates who are ready.',
        },
        ask: 'Which hiring managers would you want it chasing first?',
      },
    ],
  },

  weeks: {
    heading: 'Two weeks on one desk, then you decide whether to hand it back.',
    line: 'The price and the plan are agreed before it starts. On day 14 you see days to feedback against last month.',
    days: [
      {
        day: 'Day 0',
        title: 'Agreed in writing',
        line: 'The desk, its open roles, the price of the plan and the date of your review.',
        rows: [
          { k: 'Desk', v: 'Engineering contracts' },
          { k: 'Baseline', v: 'Last month’s stage dates' },
          { k: 'Plan after day 14', v: `${m} a month, agreed now` },
          { k: 'Review', v: 'Booked for day 14' },
        ],
      },
      {
        day: 'Day 1',
        title: 'The first morning list',
        line: 'Every candidate and hiring manager who has gone quiet, and the follow-up each one gets.',
        rows: [
          { k: 'Waiting 4 days or more', v: '22' },
          { k: 'Follow-ups sent', v: '22, each in its own thread' },
          { k: 'Answered by evening', v: '9', tone: 'ok' },
        ],
      },
      {
        day: 'Day 7',
        title: 'Chasing runs itself',
        line: 'Each reply goes to the recruiter with the thread. Anyone still quiet gets a second, shorter note.',
        rows: [
          { k: 'Days to feedback', v: '1.8, down from 5.6', tone: 'ok' },
          { k: 'Offers with documents complete', v: '82%' },
          { k: 'Recruiter hours chasing', v: 'Near zero' },
        ],
      },
      {
        day: 'Day 14',
        title: 'Your review',
        line: 'Days to feedback and placements kept, against last month. Keep it on the plan, or hand it back.',
        rows: [
          { k: 'Candidates gone silent', v: '3, down from 19', tone: 'ok' },
          { k: 'Interviews booked', v: '41' },
          { k: 'Every message', v: 'In the event log, with its thread' },
        ],
      },
    ],
    keep: 'Keep it on the plan',
    back: 'Hand it back',
    kept: 'It stays on the plan agreed on day 0, and takes your next desk or client book when you’re ready.',
  },

  proof: {
    heading: 'An HR team published what fast answers are worth.',
    stat: { from: '61%', to: '84%', label: 'offer acceptance' },
    who: 'One HR team posted that once they started answering applicants the same day instead of in 2 to 3 weeks, offer acceptance rose from 61% to 84%.',
    holds: [
      { title: 'It keeps every thread for weeks', line: 'Each candidate and hiring manager is followed in the thread they started, however long they take.' },
      { title: 'It never chases twice', line: 'It stops the moment someone answers, and a restart never repeats a message.' },
      { title: 'Every message, with the original', line: 'Each email and reply lands in the event log, in order, with the original.' },
    ],
  },

  price: {
    per: 'recruiting desk',
    beside: { label: 'one recruiter’s median pay', dollars: 75940, source: 'US Bureau of Labor Statistics, human resources specialists, May 2025' },
    grows: 'Another desk or client book is another desk at the same price.',
    payback: {
      heading: 'From about 53 recruiter hours of chasing a week, it pays for itself five times over.',
      line: 'Set your own numbers for one desk.',
      inputs: [
        { id: 'people', label: 'Recruiters on the desk', min: 1, max: 200, step: 1, value: 7 },
        { id: 'hours', label: 'Hours each spends chasing a week', min: 1, max: 20, step: 1, value: 8, suffix: ' h' },
      ],
      model: 'hours-per-person',
      rate: { dollars: 36.51, source: 'BLS median for human resources specialists, May 2025' },
      unit: 'recruiter hours back a year',
      note: 'Counts the hours your recruiters spend chasing today, at the BLS median of $36.51 an hour. A placement kept from going quiet is worth your own fee on top. Your day-14 review uses your own counts.',
    },
  },

  faq: {
    heading: 'The questions legal, IT and your recruiters will ask.',
    items: [
      {
        q: 'Does an AI decide anything about candidates?',
        a: 'No. It asks for documents, interview slots and feedback, waits, and hands the recruiter the case. It says it’s an AI and writes only to people already in your process.',
      },
      {
        q: 'Where does candidate data sit?',
        a: 'You get a written security pack setting out what is stored, where and who can see it, your questionnaire answered, and a data processing agreement before it goes live.',
      },
      {
        q: 'Candidates prefer texts to email.',
        a: 'The hiring-manager chase leads, because managers answer email. Texts to candidates run on the same desk, from the same agent.',
      },
      {
        q: 'There’s no connector for our applicant tracking system.',
        a: 'The agent connects to your tracking system the way your other tools do, through its API, or the automations you already run write the update from the event log. Name your system before signing and we confirm it.',
      },
      {
        q: 'Our procurement won’t prepay.',
        a: 'Then sign now and be invoiced on the start date we agree in writing, at the same price. If you prepay, every dollar comes back if we miss that date.',
      },
      {
        q: 'What do the two weeks cost, and what happens after?',
        a: 'Nothing. Before they start we agree in writing the desk, the price of the plan and the date of your review. On day 14 you keep it on that plan or hand it back.',
      },
    ],
  },

  close: {
    heading: 'One desk first. Then every client book you run.',
    line: 'The same agent takes your next desk and your next client, from 200 candidates in play to 20,000.',
    scale: ['1 desk', 'Every client book', 'Every hiring push'],
  },
  runs: [{ label: 'Document chaser blueprint', to: '/blueprints/document-chaser' }, { label: 'Email', to: '/email' }, { label: 'AI recruiter', to: '/use-cases/ai-recruiter' }, { label: 'Browse blueprints', to: '/blueprints' }],
  more: { label: 'AI recruiter', to: '/use-cases/ai-recruiter' },
}
