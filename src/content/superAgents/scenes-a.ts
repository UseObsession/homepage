import type { BlueprintScene } from '../types'

/* What-if scenes for /super-agents chapter 7 (30 Nov 2026). The subject companies are real and named only in `who` and
   `caption`, built from their public work; every desk shows the outside world the agent meets or the customer's own
   tool, never the company's own screens. Every person, customer, vendor and address is invented. */

export const scenesA: Record<'ashby' | 'ramp' | 'toast' | 'lemonade', BlueprintScene> = {
  ashby: {
    who: 'What if · Juno, a recruiting agent for one Ashby customer',
    note: 'Interview booked by text, thread open for weeks',
    fleet: '1 recruiting agent per customer · 3,000,000 candidate threads held at once',
    rows: [
      { at: 'Mon 09:02', kind: 'email.sent', text: 'Intro email to Mei Tanaka from recruiting@northgate-labs.example · says it is an AI assistant' },
      { at: 'Mon 09:02', kind: 'message.sent', text: 'Text from the agent’s own number · two interview slots offered' },
      { at: 'Tue 17:40', kind: 'message.received', text: 'Mei replies: Thursday 10:00 works' },
      { at: 'Tue 17:41', kind: 'message.sent', text: 'Held for Dana Whitfield · confirm before the email goes', tone: 'ok' },
      { at: 'Tue 17:44', kind: 'email.sent', text: 'Dana confirmed · invite sent for Thursday 10:00 · thread stays open for references' },
    ],
    caption:
      'What if · illustration. Ashby is named from its public work; Northgate Labs, Dana, Mei and the numbers are invented. Nothing here is an Ashby screen.',
    desk: {
      clock: 'Tue 17:41',
      value: { n: '1 thread', label: 'per candidate, open for weeks' },
      tool: {
        kind: 'chat',
        brand: 'messages',
        app: 'Messages · Northgate Labs recruiting',
        channel: 'Mei Tanaka',
        style: 'bubbles',
        messages: [
          { from: 'Juno', text: 'Hi Mei, this is Juno, the AI assistant for recruiting at Northgate Labs. Dana would like to meet you. Would Thursday 10:00 or Friday 14:00 suit?', when: 'Mon 09:02', agent: true },
          { from: 'Mei Tanaka', text: 'Thursday 10:00 works for me. Is it on video?', when: 'Tue 17:40' },
          { from: 'Juno', text: 'Great. Thursday 10:00, on video with Dana Whitfield. I’ll email the invite and the link now, and I’ll check in again the day before.', when: 'Tue 17:44', agent: true },
        ],
      },
      toast: {
        from: 'Juno',
        title: 'Send Mei the Thursday invite?',
        body: 'Juno drafted the reply and the calendar invite. Nothing goes to a candidate until you confirm.',
        ok: 'Send invite',
        no: 'Edit first',
        done: 'Sent at 17:44',
      },
    },
  },

  ramp: {
    who: 'What if · Linden, a super agent beside Ramp’s AP agents',
    note: 'Missing invoice found, handed over to be coded and paid',
    fleet: '1 agent per Ramp customer · 1,000,000 vendor invoices chased a month',
    rows: [
      { at: '08:10', kind: 'email.sent', text: 'Asks Halden Packaging for the missing October invoice · from ap@brightfield.example' },
      { at: '08:42', kind: 'email.received', text: 'Vendor replies: download it from our portal' },
      { at: '08:44', kind: 'message.received', text: 'Portal sign-in code arrives by text on the agent’s own number' },
      { at: '08:46', kind: 'browser.step', text: 'Invoice HP-5531 downloaded in the browser · $4,180.00' },
      { at: '08:47', kind: 'event.logged', text: 'Held for Ines Marlow, controller · $180 over PO-2291', tone: 'ok' },
    ],
    caption:
      'What if · illustration. Ramp is named from its public work; Brightfield, Halden Packaging, Ines and every amount are invented. Nothing here is a Ramp screen.',
    desk: {
      clock: 'Thu 08:47',
      value: { n: '300', label: 'vendor portals signed in to every Monday' },
      tool: {
        kind: 'mail',
        brand: 'outlook',
        app: 'Outlook · ap@brightfield.example',
        folder: 'Inbox',
        list: [
          { from: 'Ines Marlow', subject: 'Invoice HP-5531 needs approval', when: '08:47' },
          { from: 'Halden Packaging', subject: 'Re: Missing October invoice', when: '08:42' },
          { from: 'Orla Finch', subject: 'Courier statement, November', when: '08:05' },
          { from: 'Brightfield Payroll', subject: 'Payroll run confirmation', when: 'Wed' },
        ],
        open: {
          from: 'Linden, AI assistant at Brightfield AP',
          to: 'ines.marlow@brightfield.example',
          subject: 'Invoice HP-5531 needs approval',
          body: 'Halden Packaging’s October invoice HP-5531 is $4,180.00, $180 over PO-2291, so it waits for you before AP pays it. I downloaded it from their portal at 08:46.',
          when: '08:47',
        },
        reply: {
          from: 'Ines Marlow',
          body: 'Approved. Send it to AP.',
          when: '08:49',
        },
      },
      toast: {
        from: 'Linden',
        title: 'Approve invoice HP-5531, $4,180?',
        body: '$180 over PO-2291, so it waits for the controller before AP pays it.',
        ok: 'Approve',
        no: 'Not now',
        done: 'Approved at 08:49',
      },
    },
  },

  toast: {
    who: 'What if · a Friday team of agents at one restaurant on Toast',
    note: 'Bookings, supplies, a shift and reviews, before 5pm',
    fleet: '5 agents per restaurant · 189,000 restaurant Fridays a week',
    rows: [
      { at: '15:00', kind: 'message.sent', text: 'Tonight’s 41 bookings confirmed by text from the restaurant’s own number' },
      { at: '15:12', kind: 'browser.step', text: 'Order placed in the distributor’s portal · 6 items · $612 · inside the owner’s $800 limit' },
      { at: '15:20', kind: 'message.sent', text: 'Asks the weekend list to cover the 18:00 shift · Tomás says yes at 15:26' },
      { at: '15:30', kind: 'email.sent', text: 'Replies to 4 of last night’s reviews · each says it’s from an AI assistant' },
      { at: '15:41', kind: 'event.logged', text: 'Held for Rosa Delgado · a $1,350 order is over the limit', tone: 'ok' },
    ],
    caption:
      'What if · illustration. Toast is named from its public work; Casa Delgado, Rosa, Tomás and the distributor are invented. The picture shows the owner’s own sheet, not a Toast screen.',
    desk: {
      clock: 'Fri 15:41',
      value: { n: '5 agents', label: 'on one restaurant’s Friday' },
      tool: {
        kind: 'table',
        brand: 'sheets',
        app: 'Google Sheets · Casa Delgado',
        title: 'Friday run',
        cols: ['Job', 'Status', 'Detail', 'Owner'],
        rows: [
          ['Supplies, distributor', '! Waiting for Rosa', '$1,350 · over limit', 'Supplies agent'],
          ['Bookings tonight', '+ 41 confirmed', 'By text', 'Bookings agent'],
          ['18:00 shift', '+ Tomás covers', 'Filled 15:26', 'Shifts agent'],
          ['Reviews', '+ 4 answered', 'Signed as AI', 'Reviews agent'],
          ['Staples order', '+ Placed $612', 'Inside $800', 'Supplies agent'],
        ],
        status: 1,
        shift: { before: '! Waiting for Rosa', after: '+ Ordered $1,350', tone: 'ok' },
        change: [{ col: 2, to: 'Approved 15:43' }],
      },
      toast: {
        from: 'Supplies agent',
        title: 'Approve the $1,350 order?',
        body: 'Fish and dairy for the weekend, in the distributor’s portal. It is over the $800 order limit you set.',
        ok: 'Approve order',
        no: 'Not now',
        done: 'Ordered at 15:43',
      },
    },
  },

  lemonade: {
    who: 'What if · Corin, a super agent on one open claim at Lemonade',
    note: 'Estimate and police report chased, filed, payout held',
    fleet: '1 agent per open claim · 1,000,000 claim chases a day',
    rows: [
      { at: 'Mon 09:15', kind: 'email.sent', text: 'Asks Oakway Roofing for the repair estimate · from claims@harbourline.example' },
      { at: 'Mon 09:16', kind: 'email.sent', text: 'Emails the police records desk for the incident report from its own inbox' },
      { at: 'Wed 11:02', kind: 'email.received', text: 'Estimate arrives: $6,240 · filed to claim 70418' },
      { at: 'Wed 14:20', kind: 'browser.step', text: 'Reads the repair shop’s portal · report no. 22-0931 matches the claim' },
      { at: 'Wed 14:24', kind: 'event.logged', text: 'Held for Ines Barros · payout of $6,240 waits for a person', tone: 'ok' },
    ],
    caption:
      'What if · illustration. Lemonade is named from its public work; Harbourline, Oakway Roofing, Ines and every number are invented. The picture is the repair shop’s portal, not a Lemonade screen.',
    desk: {
      clock: 'Wed 14:24',
      value: { n: '1 agent', label: 'on every open claim until the file is complete' },
      tool: {
        kind: 'page',
        brand: 'browser',
        url: 'portal.oakwayroofing.example/jobs/70418',
        title: 'Job 70418',
        lines: [
          { label: 'Job', value: '70418 · storm damage' },
          { label: 'Estimate', value: '$6,240.00' },
          { label: 'Police report', value: 'No. 22-0931 attached' },
          { label: 'Status', value: 'Waiting for claim' },
        ],
        shift: { before: 'Waiting for claim', after: 'Filed, payout held', tone: 'ok' },
      },
      toast: {
        from: 'Corin',
        title: 'Release the $6,240 payout?',
        body: 'The estimate and report are filed to claim 70418. Payouts always wait for a person.',
        ok: 'Release payout',
        no: 'Not now',
        done: 'Released at 14:26',
      },
    },
  },
}
