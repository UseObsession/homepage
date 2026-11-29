import { kitPathOf } from '../../kitPaths'
import type { TeamPage } from '../types'

/* AI agents for sales teams (/use-cases/ai-agents-for-sales-teams, 30 Nov 2026): an agent beside every rep, the seller
   desk. Plan: _research/seo/seller-agents-30nov/PLAN.md (Seun, 30 Nov: "borrow pull and learn from this and build a use
   case", then "Yes, plan the page" and "build a powerful compelling landing page and use case page"). The use case and its
   evidence: 3 Validation/Obsession Agents for Every Seller (30 Nov 2026).html; the buyer file
   _research/icp-files/revenue_rep_agents.json. Persona: sales leaders, RevOps and GTM engineers, account executives,
   sales development and customer success, each in their own KPIs (persona-kpis). The agent writes only to people who
   raised a hand, says it is an AI, and every send waits for the rep. No sizes block (plan decision 2: list usage at 500
   sellers would sit beside the seller desk's price); scale lives in the fleet line. Northwind and Pell & Co are
   invented, at .example addresses. */

const path = '/use-cases/ai-agents-for-sales-teams'

const sub =
  'Obsession, the toolkit for AI agents, gives each rep’s agent its own inbox and browser under one identity. It answers new leads, sends the recap after every call, keeps each thread going until the buyer replies and updates your CRM. Nothing goes to a buyer until the rep approves it, and every action lands in one event log.'

export const useCase: TeamPage = {
  id: 'ai-agents-for-sales-teams',
  kind: 'case',
  name: 'AI agents for sales teams',
  card: 'An agent beside every rep across outbound, inbound and the work in between, with the rep approving each send and your team free to build its own blueprints.',
  meta: {
    path,
    title: 'AI agents for sales teams: an agent beside every rep',
    description: 'Give every rep an AI agent with its own inbox and browser. It answers leads, sends call recaps and follows up, and the rep approves each send.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Use cases', path: '/use-cases' },
      { name: 'AI agents for sales teams', path },
    ],
  },

  hero: { pill: 'AI agents for sales teams', headline: 'An AI agent beside every rep, holding the follow-ups while your team sells.', sub },

  scene: {
    steps: [
      { icon: 'clock', label: 'The call ends and the transcript arrives' },
      { icon: 'mail', label: 'The agent drafts the recap and next step' },
      { icon: 'person', label: 'The rep taps Send in Slack' },
      { icon: 'retry', label: 'Nudges are set and the CRM is updated' },
    ],
    who: 'Juno, Maya’s agent at Northwind · one of 500',
    note: 'Recap sent 4 minutes after the call',
    fleet: '500 sellers · 500 agents · 40,000 threads held this month',
    rows: [
      { at: '11:38', kind: 'call.transcript', text: 'Pell & Co · 31 minutes · from the call tool' },
      { at: '11:40', kind: 'draft.ready', text: 'Recap and next step: security review on Fri 11 Dec' },
      { at: '11:42', kind: 'approval.granted', text: 'Maya approved in Slack', tone: 'ok' },
      { at: '11:42', kind: 'email.sent', text: 'Recap to Dana Reyes, with the security summary attached' },
      { at: '11:43', kind: 'crm.updated', text: 'Next step, last activity and buying group · before and after kept' },
    ],
    caption: 'A rep’s agent turns a call into a recap, a next step and three CRM fields. Northwind and Pell & Co are invented examples.',
    desk: {
      clock: 'Thu 11:42',
      value: { n: '4 min', label: 'from the call’s end to the recap, across 500 reps' },
      tool: {
        kind: 'mail',
        brand: 'gmail',
        app: 'Gmail · Northwind sales',
        folder: 'Pell & Co',
        list: [
          { from: 'Dana Reyes, Pell & Co', subject: 'Today’s call, and your security pack', when: '11:36' },
          { from: 'Arjun Patel, Pell & Co', subject: 'Questionnaire for vendors', when: 'Tue' },
          { from: 'Halden Foods', subject: 'Re: Renewal terms for 2027', when: 'Mon' },
          { from: 'Corrin Labs', subject: 'Re: Pricing for 120 seats', when: 'Mon' },
        ],
        open: {
          from: 'Dana Reyes',
          to: 'Maya Chen',
          subject: 'Today’s call, and your security pack',
          body: 'Thanks for walking us through it. Could you send the security summary and your data note? Arjun will review them before Friday.',
          when: '11:36',
        },
        reply: {
          from: 'Juno, Maya’s assistant at Northwind (AI)',
          body: 'Thanks for the time today, Dana. As agreed, the security summary and our data note are attached for Arjun. We’ll pick up with your team on Friday 11 December, and Maya will join that call.',
          when: '11:42',
        },
      },
      toast: {
        from: 'Juno',
        title: 'Send Dana the recap and the security pack?',
        body: 'Next step: security review on Friday 11 December. Three CRM fields are ready to update.',
        ok: 'Send',
        no: 'Edit first',
        done: 'Sent 11:42 · nudges set for Tue and Fri',
      },
    },
  },

  kinds: {
    heading: 'Every role on the sales team, from SDR to CRO.',
    line: 'Pick a role: what decides its month, the jobs its agent takes on and the numbers it watches.',
    label: 'Roles on the sales team',
    items: [
      {
        name: 'Sales development',
        short: 'SDRs',
        tag: 'Meetings from every lead',
        world: 'An SDR’s month is meetings booked, and every lead that waits an hour or reply that sits in a sequence costs one.',
        jobs: ['Every new lead answered in about a minute and followed until it books', 'Every reply to a sequence answered in the same thread', 'Each target account researched as its customer before the first email'],
        kpis: 'Meetings booked, speed to lead, reply rates',
        blueprints: ['lead-follow-up', 'inbox-agent', 'prospect-intelligence'],
      },
      {
        name: 'Account executives',
        short: 'AEs',
        tag: 'Deals that keep moving',
        world: 'An AE’s quarter is decided between calls: the recap, the next step and the second and third touch.',
        jobs: ['A recap and next step after every call, approved with a tap', 'Proposals followed up on day 3 and day 7 until the buyer answers', 'Security and finance brought in when the buyer names them'],
        kpis: 'Win rate, quota attainment, sales cycle',
        blueprints: ['inbox-agent', 'quote-follow-up', 'prospect-intelligence'],
      },
      {
        name: 'Solutions engineers',
        short: 'SEs',
        tag: 'Evaluations that don’t stall',
        world: 'A solutions engineer carries every technical question, questionnaire and trial at once, and the deal waits on the slowest one.',
        jobs: ['Security questionnaires sent to the right reviewer and followed until signed off', 'Competitors’ trials started and every email kept, for the technical comparison', 'Every technical question logged against the deal with its answer'],
        kpis: 'Technical win rate, evaluation cycle time',
        blueprints: ['inbox-agent', 'trial-teardown', 'quote-follow-up'],
      },
      {
        name: 'Account managers',
        short: 'AMs',
        tag: 'Growth in the accounts you have',
        world: 'An account manager grows the accounts already won, and expansion comes from noticing a change before a competitor does.',
        jobs: ['Each account’s changes noticed: new hires, new products, new pages', 'Expansion and renewal threads followed until the customer answers', 'Each account’s history ready before every call'],
        kpis: 'Net revenue retention, expansion revenue',
        blueprints: ['account-watch', 'inbox-agent', 'quote-follow-up'],
      },
      {
        name: 'Customer success',
        short: 'CSMs',
        tag: 'Renewals without surprises',
        world: 'A CSM’s book renews or doesn’t on threads that went quiet months before.',
        jobs: ['Onboarding documents and access chased until the customer is live', 'Quiet accounts flagged well before the renewal date', 'Renewal threads followed until the customer answers'],
        kpis: 'Renewals, gross retention, days to go live',
        blueprints: ['document-chaser', 'account-watch', 'inbox-agent'],
      },
      {
        name: 'Sales managers',
        short: 'Managers',
        tag: 'Coaching on real work',
        world: 'A sales manager coaches eight reps through a CRM that is a week out of date.',
        jobs: ['Each rep’s deal changes posted before the one-to-one', 'The edits each rep makes to drafts, to coach how they write', 'Deals with no second touch flagged, rep by rep'],
        kpis: 'Team quota attainment, forecast accuracy, ramp time',
        blueprints: ['inbox-agent', 'quote-follow-up', 'lead-follow-up'],
      },
      {
        name: 'Revenue leaders',
        short: 'CRO',
        tag: 'Every seller as good as your best',
        world: 'The CRO owns the number and the forecast, and the gap between the best rep and the median is the biggest lever left.',
        jobs: ['Every seller with the same follow-through as your best one', 'Pipeline and next steps current before the forecast call', 'One log of what every agent did, for the board and for security'],
        kpis: 'Pipeline, win rate, forecast accuracy',
        blueprints: ['lead-follow-up', 'prospect-intelligence', 'outbound-agent-check'],
      },
      {
        name: 'RevOps and GTM engineers',
        short: 'RevOps',
        tag: 'Agents you can ship and govern',
        world: 'RevOps and GTM engineers build the agents and answer for them: what they wrote, where, and under whose name.',
        jobs: ['Each agent given its own inbox, browser and identity in one call', 'Rules for what each agent may do without asking, and one switch that pauses them all', 'Your own blueprints, built or copied from ours and run for every seller'],
        kpis: 'Adoption, data quality, CRM fields, time to production',
        blueprints: ['lead-follow-up', 'inbox-agent', 'outbound-agent-check'],
      },
    ],
  },

  uses: {
    heading: 'Every part of sales, from the first email to the hand-off.',
    line: 'Outbound, inbound, the admin between calls and the rest of the buying group. Each job runs for one rep or every seller, and your team can change any step.',
    items: [
      {
        kit: 'watch',
        name: 'Outbound · Research every account as its customer',
        line: 'A persona signs up at each target account and brings back what it sends its own customers, so the rep’s first email opens on something no database has.',
        blueprint: 'prospect-intelligence',
        pieces: ['personas', 'email', 'browser'],
      },
      {
        kit: 'answer',
        name: 'Outbound · Catch every reply to your campaigns',
        line: 'Replies to your reps’ sequences get an answer in the same thread and are followed until they book or say no.',
        blueprint: 'inbox-agent',
        pieces: ['email', 'personas'],
      },
      {
        kit: 'win',
        name: 'Inbound · Answer every lead in a minute',
        line: 'Every demo request gets a reply in about a minute, and the hot ones reach the right rep with the thread.',
        blueprint: 'lead-follow-up',
        pieces: ['email', 'personas'],
      },
      {
        kit: 'answer',
        name: 'Internal · Recap every call and update the CRM',
        line: 'The transcript comes in from your call tool, the recap and next step go out the same hour, and the fields are filled in, by API or in the browser where there is none.',
        pieces: ['email', 'browser', 'personas'],
      },
      {
        kit: 'answer',
        name: 'Internal · Post the week’s deal changes before the forecast call',
        line: 'Every Friday each rep’s new next steps, quiet deals and fresh replies land in your sales channel in Slack.',
        pieces: ['messaging', 'personas'],
      },
      {
        kit: 'chase',
        name: 'Buying group · Bring in security and finance',
        line: 'After a call, the agent writes to the security reviewer and finance lead the buyer named, books the time and follows each thread until it moves.',
        blueprint: 'quote-follow-up',
        pieces: ['email', 'personas'],
      },
      {
        kit: 'chase',
        name: 'Hand-off · Pass every won deal over with its history',
        line: 'When a deal closes, customer success gets the threads, the promises made and the next date, and onboarding emails keep moving.',
        pieces: ['email', 'personas'],
      },
      {
        kit: 'train',
        name: 'Experience · Write more like your best reps',
        line: 'Every edit a rep makes and every reply a buyer sends is kept, so next week’s drafts sound more like your best reps.',
        pieces: ['personas'],
      },
      {
        kit: 'build',
        name: 'Your own · Build your own blueprints',
        line: 'Describe a job in a sentence or copy one of ours, change any step, and run it for every seller.',
        pieces: ['personas', 'email', 'browser'],
      },
      {
        kit: 'build',
        name: 'Rules · Decide what each agent may do on its own',
        line: 'RevOps sets what each seller’s agent may send without asking, who it may write to and which screens it may open, and one switch pauses every agent.',
        pieces: ['personas'],
      },
      {
        kit: 'test',
        name: 'Your own · Check what your AI SDR sends',
        line: 'Personas join your AI SDR’s lists as prospects and keep every message, so you renew on what buyers actually received.',
        blueprint: 'outbound-agent-check',
        pieces: ['personas', 'email', 'phone'],
      },
    ],
  },

  blueprints: {
    heading: 'Blueprints for sales teams.',
    line: 'No code. Results land in Slack, your CRM or a sheet.',
    slugs: ['lead-follow-up', 'inbox-agent', 'quote-follow-up', 'prospect-intelligence', 'outbound-agent-check', 'speed-to-lead-callback'],
  },

  prices: ['inbox', 'email', 'browser', 'log'],

  who: {
    heading: 'Who decides, and what they watch.',
    items: [
      { role: 'The CRO or VP of sales', gets: 'Every seller following up like the best one, across outbound, inbound and renewals.', watch: 'Pipeline, win rate' },
      { role: 'The head of RevOps or GTM engineering', gets: 'Agents that ship with their own inbox, browser and event log, with rules for what each may do alone.', watch: 'Adoption, data quality' },
      { role: 'Security', gets: 'An identity for every agent instead of borrowed logins, and one log of everything they did.', watch: 'Audit findings, incidents' },
    ],
  },

  examples: { heading: 'Worked examples', paths: ['/use-cases/ai-sdr', '/use-cases/sales-intelligence-behind-the-login'] },

  faq: {
    heading: 'What sales, RevOps and security ask first.',
    items: [
      {
        q: 'Will AI agents replace our SDRs?',
        a: 'The agent takes the admin: answers, recaps, follow-ups and CRM fields. Your reps keep the conversations.',
      },
      {
        q: 'Which companies already work this way?',
        a: 'Ramp switched off the AI SDR behind about 30% of its pipeline in December 2025 and gave its sellers agents instead; more than 90% of its GTM teams use them. Vercel cut its inbound desk from ten SDRs to one with an agent that drafts every reply for review, and LangChain reports its reps got back about 40 hours a month each. Each built it with its own engineers. This is the same work, ready for your team.',
      },
      {
        q: 'Does the agent send anything without the rep?',
        a: 'No. Every email waits for the rep’s approval, it writes only to people who contacted you, replied or met with you, and it says it is an AI.',
        link: { label: 'What every agent keeps to', to: '/agents' },
      },
      {
        q: 'Whose address does it write from?',
        a: 'Its own, as the rep’s assistant, so buyers and your security team can tell the agent from the person. A rep can also keep it to drafts.',
      },
      {
        q: 'Does it work with Salesforce, HubSpot and our call tool?',
        a: 'Yes. The agent reads and writes your CRM through its API, works screens with no API in its own browser, and takes call transcripts by webhook.',
        link: { label: 'Win every lead', to: kitPathOf.win },
      },
      {
        q: 'Can we build our own blueprints?',
        a: 'Yes. Describe the job in a sentence and we set it up as a blueprint, or your GTM engineers copy one of ours and change any step. It runs for every seller on the same inboxes, browsers and event log.',
        link: { label: 'Describe your job', to: '/blueprints#your-own' },
      },
      {
        q: 'We already built our own agent. What does this add?',
        a: 'The pieces it acts with and a log of everything it did: an inbox for each rep’s agent, a browser that stays signed in, one identity and one event log. Your model and code stay yours.',
        link: { label: 'Personas', to: '/personas' },
      },
    ],
  },

  final: {
    heading: 'Give your reps’ agents their own inbox today.',
    capture: { kind: 'waitlist', source: 'case-ai-agents-for-sales-teams', button: 'Start free', interest: 'lead-follow' },
  },
  desk: { line: 'For 300 or more sellers: we learn how your team sells and build bespoke agents around it.', to: '/for/sales-teams', label: 'See the seller desk' },
}
