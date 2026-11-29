import { deskPrice } from './ui'
import type { DeskPage } from './types'

/* P2 in-house: talent acquisition teams at firms outside staffing (/for/talent-acquisition, 29 Nov 2026). The list
   builder's signal "inhouse" (321 people at in-house hiring teams with a recruiting operations person). The emails it
   matches: emails/P2_*_inhouse_*.txt (time to hire and hiring managers, not placements and desks; email 4: one
   department's open roles for the decider, one hiring team's for the rest). /for/recruiting?k=inhouse forwards here.
   The head of talent acquisition decides (the founder or CEO at a smaller firm, never at a large one), the head of
   recruiting or talent operations champions it, the recruiting coordinator owns it after. Peer proof: an HR team's own
   post, which is an in-house team. Corvana is invented, at a .example address. 
   Proof source (kept here, never linked on the page, Seun 29 Nov 2026): https://www.reddit.com/r/n8n/comments/1pkhi0a/ */

const path = '/for/talent-acquisition'
const m = deskPrice.usd(deskPrice.monthly)

const sub =
  'An AI agent with its own email address asks every hiring manager for interview slots and feedback and follows up until they reply. Your recruiters get the answer the moment it lands.'

export const desk: DeskPage = {
  id: 'talent-acquisition',
  play: 'P2',
  tag: '20k-p2-inhouse',
  name: 'Talent acquisition',
  meta: {
    path,
    title: 'AI for talent acquisition: chase hiring manager feedback',
    description:
      'An AI agent chases every hiring manager for interview slots and feedback until each answers, so time to hire falls. Two weeks on one hiring team, no cost.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Talent acquisition', path },
    ],
  },

  hero: { pill: 'For talent acquisition teams', headline: 'Time to hire: every hiring manager chased for slots and feedback until they answer.', sub },

  unit: { one: 'hiring team', button: 'Start two weeks on one hiring team', question: 'Which hiring team would you want it on first?', placeholder: 'Platform engineering' },
  start: 'The first 20 chases on your stalled roles can start this month, and the agent takes every role from the start date we agree in writing.',
  kpi: 'days from interview to feedback',
  baseline: 'last quarter’s stage dates in your tracking system',

  scene: {
    steps: [
      { icon: 'clock', label: 'A hiring manager sits on feedback after an interview' },
      { icon: 'mail', label: 'The agent nudges them in the thread they already use' },
      { icon: 'check', label: 'Feedback lands, and the candidate is offered the next round' },
      { icon: 'person', label: 'Your recruiter gets the answer' },
    ],
    who: 'Hiring agent at Corvana · Platform engineering roles',
    note: 'Feedback in two hours, not four days',
    fleet: '9 hiring teams · 380 open roles',
    rows: [
      { at: 'Tue 08:00', kind: 'blueprint.result', text: 'Morning list · 7 roles waiting on hiring manager feedback for 3 days or more' },
      { at: 'Tue 08:01', kind: 'email.sent', text: 'To the hiring manager, same thread · “Any thoughts on Marco after Friday’s interview?”' },
      { at: 'Tue 10:22', kind: 'email.received', text: 'Hiring manager · “Yes to a final round. Thursday works.”', tone: 'ok' },
      { at: 'Tue 10:23', kind: 'email.sent', text: 'To Marco, same thread · Thursday 11am or 3pm, with who he’ll meet' },
      { at: 'Tue 10:23', kind: 'webhook', text: 'Your tracking system updated · recruiter told, thread attached' },
    ],
    desk: {
      tool: {
        kind: "mail",
        brand: "gmail",
        app: "Corvana talent · Platform engineering",
        folder: "Platform engineering",
        list: [
          {
            from: "Elena Ruiz",
            subject: "Re: Marco Silva, final round?",
            when: "10:22"
          },
          {
            from: "Marco Silva",
            subject: "Thanks for Friday",
            when: "Fri"
          },
          {
            from: "Ben Ward",
            subject: "Re: Interview slots next week",
            when: "Mon"
          },
          {
            from: "Ivy Chen",
            subject: "Offer letter question",
            when: "Mon"
          }
        ],
        open: {
          from: "Elena Ruiz",
          to: "hiring@corvana.example",
          subject: "Re: Marco Silva, final round?",
          body: "Yes to a final round. Thursday works for me and two of the team.",
          when: "10:22"
        },
        reply: {
          from: "Corvana talent",
          body: "Thanks Elena. I’ve offered Marco Thursday at 11am or 3pm and will book it the moment he picks. I’m the AI agent on the talent team.",
          when: "10:23"
        }
      },
      toast: {
        from: "Hiring agent",
        title: "Feedback in for Marco Silva",
        body: "Elena said yes to a final round. A reply offering Thursday is drafted in the thread.",
        ok: "Approve and send",
        no: "Edit",
        done: "Sent in thread"
      },
      clock: "Tue 10:23",
      value: {
        n: "2 h",
        label: "to feedback, after 4 days quiet"
      }
    },
    caption: 'A hiring manager silent for four days answers two hours after one follow-up, and the candidate has a final round booked the same morning. Corvana is an invented example.',
  },

  waits: {
    heading: 'Time to hire depends on hiring managers more than candidates.',
    line: 'They sit on slots and feedback, good people accept other offers while they wait, and your tracking system only reminds.',
    items: [
      { title: 'Days lost waiting on feedback', line: 'A candidate waits while a hiring manager means to reply.' },
      { title: 'Offers lost to faster companies', line: 'By Friday the best people have accepted somewhere that answered sooner.' },
      { title: 'Recruiters chasing between everything else', line: 'Asking for slots and feedback, then asking again.' },
    ],
  },

  seats: {
    heading: 'Three people decide, and each watches a different hiring number.',
    line: 'Whoever runs talent acquisition, whoever runs recruiting operations, and whoever schedules the interviews.',
    items: [
      {
        id: 'decides',
        tab: 'I run talent acquisition',
        role: 'Head of talent acquisition or people (the founder or CEO at a smaller firm)',
        outcome: 'Time to hire and offers lost fall against last quarter, for less than one recruiter costs you.',
        watch: ['Time to hire', 'Offers lost', 'Offer acceptance', 'Cost per hire'],
        fear: {
          q: 'Will hiring managers resent being chased by an AI?',
          a: 'It says it’s an AI, writes only about candidates they’ve interviewed, keeps one thread per candidate, and stops the moment they answer.',
        },
        forward: {
          to: 'your CFO',
          line: `It chases every hiring manager for slots and feedback until they answer, for ${m} a month. That is less than one recruiter, with every dollar back if our start date is missed.`,
        },
        ask: 'Which department would you want it on first?',
      },
      {
        id: 'champions',
        tab: 'I run recruiting operations',
        role: 'Head of talent acquisition operations',
        outcome: 'Days to feedback fall and offers accepted rise against last quarter, and you can see which hiring managers hold roles up.',
        watch: ['Days from interview to feedback', 'Offer acceptance', 'Days at each stage', 'Candidates waiting on feedback'],
        fear: {
          q: 'Will it write into our applicant tracking system and make a mess?',
          a: 'Each candidate’s history sits in one log and writes back to your tracking system the way your other tools do. Name your system before signing and we confirm it.',
        },
        forward: {
          to: 'your head of talent',
          line: 'Every hiring manager gets chased in the same thread until they answer, our recruiters get the reply the moment it lands, and it costs less than one recruiter.',
        },
        ask: 'Which hiring team would you want it on first?',
      },
      {
        id: 'owns',
        tab: 'I schedule the interviews',
        role: 'Recruiting coordinator',
        outcome: 'You get your days back for candidates, and each morning you see exactly which roles are stuck.',
        watch: ['Roles stuck this morning', 'Interviews booked', 'Hours spent chasing', 'Follow-ups sent for you'],
        fear: {
          q: 'Will candidates feel they’re dealing with a machine?',
          a: 'Candidates hear from your recruiters as before. The agent chases the hiring managers, books the slot and tells the recruiter.',
        },
        forward: {
          to: 'your head of recruiting',
          line: 'It asks every hiring manager for slots and feedback, follows up until they reply and books the interview, so I spend my day on candidates.',
        },
        ask: 'Which hiring team would you want it on first?',
      },
    ],
  },

  weeks: {
    heading: 'Two weeks on one hiring team, then you decide whether to hand it back.',
    line: 'The price and the plan are agreed before it starts. On day 14 you see days to feedback against last quarter.',
    days: [
      {
        day: 'Day 0',
        title: 'Agreed in writing',
        line: 'The hiring team, its open roles, the price of the plan and the date of your review.',
        rows: [
          { k: 'Hiring team', v: 'Platform engineering' },
          { k: 'Baseline', v: 'Last quarter’s stage dates' },
          { k: 'Plan after day 14', v: `${m} a month, agreed now` },
          { k: 'Review', v: 'Booked for day 14' },
        ],
      },
      {
        day: 'Day 1',
        title: 'The first morning list',
        line: 'Every hiring manager sitting on feedback or slots, and the follow-up each one gets.',
        rows: [
          { k: 'Waiting 3 days or more', v: '14' },
          { k: 'Follow-ups sent', v: '14, each in its own thread' },
          { k: 'Answered by evening', v: '8', tone: 'ok' },
        ],
      },
      {
        day: 'Day 7',
        title: 'Chasing runs itself',
        line: 'Each answer reaches the recruiter with the thread before your weekly hiring review. A manager still quiet gets a second, shorter note.',
        rows: [
          { k: 'Days to feedback', v: '1.2, down from 4.8', tone: 'ok' },
          { k: 'Interviews booked', v: '23' },
          { k: 'Hours your recruiters spend chasing', v: 'Under 1 a week' },
        ],
      },
      {
        day: 'Day 14',
        title: 'Your review',
        line: 'Days to feedback and offers accepted, against last quarter. Keep it on the plan, or hand it back.',
        rows: [
          { k: 'Offer acceptance', v: '86%', tone: 'ok' },
          { k: 'Roles waiting on feedback', v: '2, down from 14' },
          { k: 'Every follow-up', v: 'Logged against its role' },
        ],
      },
    ],
    keep: 'Keep it on the plan',
    back: 'Hand it back',
    kept: 'It stays on the plan agreed on day 0, and takes your next hiring team when you’re ready.',
  },

  proof: {
    heading: 'Same-day answers decide who accepts your offer.',
    stat: { from: '61%', to: '84%', label: 'offer acceptance' },
    who: 'When one HR team moved from answering applicants in 2 to 3 weeks to answering them the same day, it reported offer acceptance rising from 61% to 84%. Candidates stopped accepting elsewhere first.',
    holds: [
      { title: 'It keeps every thread for weeks', line: 'Each hiring manager is followed in the thread they already have, however long they take.' },
      { title: 'One nudge at a time', line: 'It stops the moment a manager answers, and a restart never sends the same note again.' },
      { title: 'A trail for every role', line: 'Each follow-up and answer is logged against the role, in order, with the original, for HR and legal to review.' },
    ],
  },

  price: {
    per: 'hiring team',
    beside: { label: 'the median pay of one recruiter on your team', dollars: 75940, source: 'US Bureau of Labor Statistics, human resources specialists, May 2025' },
    grows: 'Another hiring team or department is another plan at the same price.',
    payback: {
      heading: 'From about 53 hours of chasing a week, it pays for itself five times over.',
      line: 'Set your own numbers for one hiring team.',
      inputs: [
        { id: 'people', label: 'Recruiters and coordinators on the team', min: 1, max: 200, step: 1, value: 7 },
        { id: 'hours', label: 'Hours each spends chasing managers a week', min: 1, max: 20, step: 1, value: 8, suffix: ' h' },
      ],
      model: 'hours-per-person',
      rate: { dollars: 36.51, source: 'BLS median for human resources specialists, May 2025' },
      unit: 'recruiter hours back a year',
      note: 'Counts the hours your team spends chasing today, at the BLS median of $36.51 an hour. A hire made before the candidate accepts elsewhere is worth more on top. Your day-14 review uses your own counts.',
    },
  },

  faq: {
    heading: 'The questions legal, IT and your hiring managers will ask.',
    items: [
      {
        q: 'Will the agent make any hiring decision?',
        a: 'No. Hiring decisions stay with your hiring managers and recruiters. The agent asks for feedback and interview slots, waits, and passes on the answer. It says it’s an AI and writes only about candidates already in your process.',
      },
      {
        q: 'Where does candidate data sit, and who can see it?',
        a: 'Before it goes live, your security and HR teams get a written pack on what is stored, where it is kept and who can see it. We answer your security questionnaire and sign a data processing agreement.',
      },
      {
        q: 'Our hiring managers are senior. Will they mind being chased?',
        a: 'Each follow-up is short, sits in the thread they already have, and stops the moment they answer. You choose how often it follows up.',
      },
      {
        q: 'Our applicant tracking system isn’t on any connector list.',
        a: 'Your HR systems team connects it the way they connect other tools, through the system’s API, or an automation you already run writes each update from the event log. Name your system before signing and we confirm it in writing.',
      },
      {
        q: 'Our procurement won’t prepay.',
        a: 'Sign now and we invoice on the start date we agree in writing, at the price agreed today. If your team prefers to prepay, every dollar comes back if we miss that date.',
      },
      {
        q: 'What do the two weeks cost, and what happens on day 14?',
        a: 'Nothing. Before they start we agree in writing which hiring team, the plan’s price and your review date. On day 14 you keep it on that plan or hand it back, judged on your own days to feedback.',
      },
    ],
  },

  close: {
    heading: 'One hiring team first. Then every role you open.',
    line: 'The same agent takes your next team and your next hiring push, from 40 open roles to 4,000.',
    scale: ['1 hiring team', 'Every department', 'Every hiring push'],
  },
  runs: [{ label: 'Document chaser blueprint', to: '/blueprints/document-chaser' }, { label: 'Email', to: '/email' }, { label: 'Personas', to: '/personas' }, { label: 'Browse blueprints', to: '/blueprints' }],
  more: { label: 'AI recruiter', to: '/use-cases/ai-recruiter' },
}
