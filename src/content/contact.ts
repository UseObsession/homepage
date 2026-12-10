import { CONTACT_EMAIL } from './site'
import type { Meta } from './types'

/* /contact and the booking calendar (11 Dec 2026, Seun: "have a contact us premium page with option to send message and
   the calendly link embedded to pick time", "we still need to capture emails", "things before they book time at the
   end of the step"). The work email comes first and is saved before anything else; then the reader sends a message or
   picks a time. The same calendar closes the sign-up card (components/SetupCard), after its questions. Every "Talk to
   us" on the site links here. */

/* Seun's booking page on Calendly: 20 minutes. Embedded by components/Booking. */
export const CALENDAR = {
  url: 'https://calendly.com/seun-useobsession/obsession-20-minutes-with-seun',
  host: 'Seun',
  minutes: 20,
}

/* The calendar's own words, shared by /contact and the sign-up card. */
export const booking = {
  frame: 'Booking calendar: 20 minutes with Seun, one of the founders',
  loading: 'Loading open times',
  booked: 'Booked. The invite is on its way to {email}.',
  open: 'Open the calendar in a new tab',
}

export type ContactPage = {
  meta: Meta
  headline: string
  sub: string
  email: { label: string; placeholder: string; button: string; sending: string }
  ways: { id: 'time' | 'message'; title: string; line: string }[]
  change: string
  message: {
    title: string
    line: string
    name: { label: string; placeholder: string }
    company: { label: string; placeholder: string }
    text: { label: string; placeholder: string }
    button: string
    sending: string
    sent: string
    errors: { text: string }
  }
  time: { title: string; line: string }
  foot: { text: string; link: string; to: string }
  direct: string
}

export const contactPage: ContactPage = {
  meta: {
    path: '/contact',
    title: 'Contact Obsession: message us or book a call with a founder',
    description:
      'Send the founders of Obsession a message about your AI agents, or pick a time for a 20-minute call with Seun. It starts with your work email.',
    answer:
      'Add your work email, then send us a message or pick a time for a 20-minute call with Seun, one of the founders. Messages go to the founders of Obsession, and calls are booked through Calendly.',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
    ],
  },
  headline: 'Talk to the founders, by message or on a call.',
  sub: 'Add your work email, then send us a message or pick a time for a 20-minute call with Seun, one of the founders.',
  email: { label: 'Work email', placeholder: 'you@company.com', button: 'Continue', sending: 'Saving your email' },
  ways: [
    { id: 'time', title: 'Pick a time', line: '20 minutes with Seun, booked in Calendly with your email filled in.' },
    { id: 'message', title: 'Send a message', line: 'Ask anything about your agents. We reply to your work email.' },
  ],
  change: 'Change',
  message: {
    title: 'Send a message',
    line: 'Tell us what your agents should take on first, or ask anything.',
    name: { label: 'Your name', placeholder: 'First and last name' },
    company: { label: 'Company', placeholder: 'Company name' },
    text: { label: 'Message', placeholder: 'For example: we want an agent to chase supplier invoices and log every reply.' },
    button: 'Send message',
    sending: 'Sending your message',
    sent: 'Sent. We’ll reply to {email}.',
    errors: { text: 'Write your message first.' },
  },
  time: { title: 'Pick a time', line: '20 minutes with Seun. Your email is already filled in.' },
  foot: { text: 'Messages go to the founders of Obsession, and calls are booked through Calendly.', link: 'Privacy notice', to: '/privacy' },
  direct: CONTACT_EMAIL,
}
