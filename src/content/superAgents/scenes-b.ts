import type { BlueprintScene } from '../types'

/* Four "what if" desks for the super agents thesis page (chapter 7). The companies are named from their public work; every
   person, merchant, practice and address inside the pictures is invented, at .example. */
export const scenesB: Record<'duolingo' | 'andela' | 'waystar' | 'gorgias', BlueprintScene> = {
  duolingo: {
    who: 'A new learner in each market, on every variant of an experiment',
    note: 'Variant B’s Tuesday reminder arrived 3 hours late in Brazil',
    fleet: '5,000 learners · 2,000,000 reminders checked a month',
    rows: [
      { at: 'Day 0 · 08:00', kind: 'persona.created', text: 'New learner · Brazil · variant B' },
      { at: 'Day 0 · 08:02', kind: 'email.received', text: 'Welcome, your first lesson is ready' },
      { at: 'Day 1 · 18:00', kind: 'sms.received', text: 'Practice reminder, on time' },
      { at: 'Day 7 · 18:00', kind: 'email.received', text: 'Your week in review' },
      { at: 'Day 14 · 21:00', kind: 'blueprint.result', text: 'Variant B: Tuesday reminder 3 h late in Brazil', tone: 'fail' },
    ],
    caption:
      'What if · illustration. Duolingo is named from its public work; every learner, market result and address shown is invented, at learner.example.',
    desk: {
      clock: 'Mon 09:12',
      value: { n: '14 days', label: 'every variant watched as a learner' },
      tool: {
        kind: 'table',
        brand: 'sheets',
        app: 'Google Sheets · Experiment gate',
        title: 'Reminder test 31 · learners by market',
        cols: ['Market', 'Gate', 'Welcome', 'Reminders'],
        rows: [
          ['Brazil · variant B', '', '08:02, on time', '1 of 2 late'],
          ['Germany · variant B', '+ Passed', '+ 08:01', '+ 2 of 2'],
          ['Japan · variant B', '+ Passed', '+ 08:03', '+ 2 of 2'],
          ['Mexico · variant B', '+ Passed', '+ 08:02', '+ 2 of 2'],
          ['Brazil · variant A', '+ Passed', '+ 08:02', '+ 2 of 2'],
        ],
        status: 1,
        shift: { before: 'Waiting', after: 'Held', tone: 'fail' },
        change: [{ col: 3, to: '1 of 2 late' }],
      },
      toast: {
        from: 'Learner BR-7',
        title: 'Hold variant B before it reaches everyone?',
        body: 'The Tuesday reminder reached Brazil at 21:00 instead of 18:00. Germany, Japan and Mexico were on time.',
        no: 'Not now',
        ok: 'Hold variant B',
        done: 'Held at 09:12',
      },
    },
  },

  andela: {
    who: 'An agent engineer in a pod at a client, beside people',
    note: 'The deploy waits for an Andela engineer',
    fleet: '4,000 agent engineers · 2,000,000 tasks a month',
    rows: [
      { at: '09:00', kind: 'invite.accepted', text: 'Invited to the client’s Slack and Jira' },
      { at: '09:02', kind: 'email.received', text: 'Work email set up at pod.example' },
      { at: '09:14', kind: 'sms.received', text: 'Sign-in code for GitHub entered' },
      { at: '11:40', kind: 'sandbox.finished', text: '212 tests passed in the sandbox' },
      { at: '11:41', kind: 'blueprint.result', text: 'Deploy waiting for an Andela engineer', tone: 'ok' },
    ],
    caption:
      'What if · illustration. Andela is named from its public work; the client, engineers, repository and addresses shown are invented, at pod.example.',
    desk: {
      clock: 'Thu 11:41',
      value: { n: '1 click', label: 'to remove an agent from a client' },
      tool: {
        kind: 'chat',
        brand: 'slack',
        app: 'Slack · Fenwick Freight',
        channel: '# pod-payments',
        style: 'channel',
        messages: [
          { from: 'Imani Okoye', text: 'Rowan, can you fix the refund rounding bug and get it ready for Friday?', when: '09:05' },
          { from: 'Tomás Reyes', text: 'It’s one of Andela’s agents. A person from their side signs off the deploy.', when: '09:06' },
          { from: 'Rowan (AI agent, Andela pod)', text: 'Fixed in pull request 318. 212 tests passed in the sandbox. The deploy waits for an Andela engineer to approve it.', when: '11:41', agent: true },
        ],
      },
      toast: {
        from: 'Rowan',
        title: 'Approve the deploy of pull request 318?',
        body: 'The refund rounding fix passed 212 tests. Approve it as the pod’s engineer, or send it back with a note.',
        no: 'Send back',
        ok: 'Approve deploy',
        done: 'Approved at 11:42',
      },
    },
  },

  waystar: {
    who: 'A prior authorisation blueprint, signed in under each practice’s own login',
    note: 'Case 5 changed from pending to approved overnight',
    fleet: '600 practices · 1,000,000 status checks a month',
    rows: [
      { at: '06:00', kind: 'persona.woke', text: 'Wakes for Lakeside Family Clinic' },
      { at: '06:01', kind: 'page.visited', text: 'payer.example/portal · signed in with the practice’s login' },
      { at: '06:02', kind: 'page.visited', text: '14 open prior authorisations read' },
      { at: '06:03', kind: 'record.updated', text: 'Case 5 · approved · screenshot saved', tone: 'ok' },
      { at: '06:03', kind: 'record.saved', text: 'Kept in Lakeside’s record only' },
    ],
    caption:
      'What if · illustration. Waystar is named from its public work; the payer portal, practice, patients and addresses shown are invented, at payer.example.',
    desk: {
      clock: 'Wed 06:03',
      value: { n: '14', label: 'cases read before the clinic opens' },
      tool: {
        kind: 'page',
        brand: 'browser',
        url: 'payer.example/portal/authorisations',
        title: 'Prior authorisations · Lakeside Family Clinic',
        lines: [
          { label: 'Signed in as', value: 'Lakeside Family Clinic' },
          { label: 'Open cases', value: '14' },
          { label: 'Case 5 · MRI, left knee', value: 'Submitted 22 Nov' },
          { label: 'Reference', value: 'PA-48271' },
        ],
        shift: { before: 'Pending review', after: 'Approved 29 Nov', tone: 'ok' },
      },
      toast: {
        from: 'Portal desk',
        title: 'Tell the front desk case 5 is approved?',
        body: 'The MRI for the left knee was approved overnight. Add it to Lakeside’s morning list.',
        no: 'Not now',
        ok: 'Add to the list',
        done: 'Added at 06:03',
      },
    },
  },

  gorgias: {
    who: 'Test shoppers with their own inboxes and numbers, asking a merchant’s AI Agent',
    note: 'The returns answer said 14 days, the policy says 30',
    fleet: '10,000 merchants · 20,000,000 test questions a month',
    rows: [
      { at: '07:00', kind: 'persona.created', text: 'Shopper in Spain asks about a late parcel' },
      { at: '07:01', kind: 'chat.sent', text: 'Can I still return an order from 3 weeks ago?' },
      { at: '07:01', kind: 'chat.received', text: 'Returns are accepted within 14 days' },
      { at: '07:02', kind: 'page.visited', text: 'The returns policy page says 30 days' },
      { at: '07:02', kind: 'blueprint.result', text: 'Wrong answer: 14 days, the policy says 30', tone: 'fail' },
    ],
    caption:
      'What if · illustration. Gorgias is named from its public work; the merchant, shoppers and addresses shown are invented, at store.example.',
    desk: {
      clock: 'Tue 07:02',
      value: { n: '30 days', label: 'of returns the answer got wrong' },
      tool: {
        kind: 'chat',
        brand: 'teams',
        app: 'Microsoft Teams · Hollis & Vane',
        channel: 'Support quality',
        style: 'channel',
        messages: [
          { from: 'Priya Nair', text: 'We change the returns policy to 30 days on Friday. Check the AI Agent in every market before then.', when: 'Mon 16:20' },
          { from: 'Dev Okafor', text: 'The test shoppers run each market every morning until Friday.', when: 'Mon 16:24' },
          { from: 'Obsession', text: 'Spain, 07:01: the AI Agent said returns are accepted within 14 days. The policy page says 30. The full transcript is attached to ticket 20931 in your help desk.', when: 'Tue 07:02', agent: true },
        ],
      },
      toast: {
        from: 'Shopper ES-3',
        title: 'Send the wrong answer to your help desk?',
        body: 'The AI Agent told a shopper in Spain 14 days. Open a ticket with the transcript attached.',
        no: 'Not now',
        ok: 'Open the ticket',
        done: 'Ticket 20931 opened',
      },
    },
  },
}
