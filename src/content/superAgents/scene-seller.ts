import type { BlueprintScene } from '../types'

/* The seller desk in the super agent thesis (30 Nov 2026; Seun: "add it to the thesis and also to the blogs ... a staple
   GTM ... up to 50 rule and go further than Ramp and our north star"). The idea is borrowed from Ramp's published story
   (the agents it built for its own sellers); the picture is the same idea at any company: a buyer's reply to the rep's
   own campaign caught, the CFO brought into the thread, the rep approving in Slack, the CRM updated. Calder, Osprey
   Freight and every person are invented, at .example; the names differ from /use-cases/ai-agents-for-sales-teams so the
   two pages never share a cast. Rules on the page: the agent says it is an AI, writes only to people who raised a hand,
   and nothing goes to a buyer until the rep approves. */

export const sellerScene: BlueprintScene = {
  who: 'Wren, Priya’s agent at Calder · one of 500',
  note: 'Reply caught, CFO brought in, the rep approved',
  fleet: '500 sellers · 500 agents · every reply held until it books or says no',
  rows: [
    { at: '09:12', kind: 'email.received', text: 'Osprey Freight replies to Priya’s campaign: pricing for 120 seats, and copy in our CFO' },
    { at: '09:13', kind: 'crm.read', text: 'Opportunity, 2 earlier calls and the open security review' },
    { at: '09:14', kind: 'draft.ready', text: 'Reply with the 120-seat price and two times for a call with the CFO' },
    { at: '09:20', kind: 'approval.granted', text: 'Priya approved in Slack', tone: 'ok' },
    { at: '09:20', kind: 'email.sent', text: 'To Tomás Ibarra and Lena Ortiz, CFO, in the same thread' },
    { at: '09:21', kind: 'crm.updated', text: 'Buying group: CFO added · next step Thu 3 Dec · before and after kept' },
  ],
  caption:
    'An illustration. Calder, Osprey Freight and every person are examples. Ramp built agents like this for its own sellers; this is the same idea for any company, and nothing goes to a buyer until the rep approves.',
  desk: {
    clock: 'Wed 09:20',
    value: { n: '1 agent', label: 'beside every seller, from 1 to 10,000' },
    tool: {
      kind: 'mail',
      brand: 'gmail',
      app: 'Gmail · Calder sales',
      folder: 'Osprey Freight',
      list: [
        { from: 'Tomás Ibarra, Osprey Freight', subject: 'Re: Route planning for your dispatch team', when: '09:12' },
        { from: 'Lena Ortiz, Osprey Freight', subject: 'Security questionnaire', when: 'Mon' },
        { from: 'Brightwater Logistics', subject: 'Re: Pilot for the Denver depot', when: 'Mon' },
        { from: 'Kestrel Haulage', subject: 'Re: Renewal for 2027', when: 'Fri' },
      ],
      open: {
        from: 'Tomás Ibarra',
        to: 'Priya Shah',
        subject: 'Re: Route planning for your dispatch team',
        body: 'This is timely. What would 120 seats cost, and can we get Lena, our CFO, on a call next week?',
        when: '09:12',
      },
      reply: {
        from: 'Wren, Priya’s assistant at Calder (AI)',
        body: 'Thanks, Tomás. The price for 120 seats is attached, and I’ve copied Lena. Priya can take the call on Thursday at 10:00 or 15:00, whichever suits you both.',
        when: '09:20',
      },
    },
    toast: {
      from: 'Wren',
      title: 'Send Tomás the price and bring in Lena?',
      body: 'Reply drafted in the same thread, the CFO copied, two times offered. The CRM updates when you send.',
      ok: 'Send',
      no: 'Edit first',
      done: 'Sent 09:20 · follow-up set for Mon',
    },
  },
}
