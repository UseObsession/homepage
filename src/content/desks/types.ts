import type { KitPage } from '../kits/types'
import type { Faq, Meta } from '../types'

/* The words of a desk page (/for/SLUG, 29 Nov 2026): the landing page a buyer reaches from the founder emails of the
   $20,000 campaign (the Clean Room plan, plan_20k; the email sequences in _research/founder-emails-29nov). One offer
   and one action per page: two weeks on one unit of their work at no cost, the price and the plan agreed before it
   runs, a day-14 review booked; then a plan from the desk price in prices.ts. Drawn by pages/Desk.tsx in this order:
   the hero (the job's outcome in the email's words, the offer in one line, the camera console playing one unit end to
   end) > the work that waits (their cost of doing nothing) > who's reading (one seat at a time: decides, champions,
   owns) > your two weeks (day 0 to day 14, ending on keep it or hand it back) > what holds for weeks (a peer's
   published number and the three things that make it safe) > beside what it costs today (a payback on their own
   number) > the room's questions > one desk first, then the form. The plan: _research/seo/landing-20k-29nov/PLAN.md. */

export type DeskId = 'support-operations' | 'recruiting' | 'talent-acquisition' | 'agencies' | 'product-teams' | 'revenue-teams' | 'insurance-operations' | 'sales-teams'

/* The three people in the deal (the Clean Room's buying rooms): who signs, who brings it in, who runs it after. */
export type SeatId = 'decides' | 'champions' | 'owns'
export type DeskSeat = {
  id: SeatId
  /* The switch's label: the role as they'd say it ("I run support operations"). */
  tab: string
  /* Their title, as the emails name it. */
  role: string
  /* What changes for them, in their measures (persona-kpis), as something they can watch. */
  outcome: string
  /* The numbers they'd watch, 3 or 4. */
  watch: string[]
  /* The fear they carry into the decision, and its answer. */
  fear: { q: string; a: string }
  /* The line they'd forward to the person they report to, when there is one. */
  forward?: { to: string; line: string }
  /* Their email 4 question (emails.json give_q), the form's first field when they arrive in this seat. */
  ask?: string
}

/* The payback on their own number (section 6): 2 sliders, a model, and where five times the price lands. */
export type DeskInput = { id: string; label: string; min: number; max: number; step: number; value: number; prefix?: string; suffix?: string }
export type DeskPayback = {
  heading: string
  line: string
  inputs: [DeskInput, DeskInput]
  /* What the two numbers are worth in a year, in dollars, and the words for the result. */
  model: 'hours-per-unit' | 'hours-per-person' | 'billings' | 'accounts' | 'deals' | 'chases' | 'seats'
  /* For the hour models: the hourly cost and its source; for `hours-per-unit` also the share handled and the minutes
     left per unit (the peer's published numbers); for `chases`, the minutes per chase. */
  rate?: { dollars: number; source: string }
  share?: number
  after?: number
  minutes?: number
  /* What the result is called ("agent hours back a year"). */
  unit: string
  /* The small print under it: where every assumption comes from. */
  note: string
}

export type DeskPage = {
  id: DeskId
  /* The buyer type, as the plan and the emails name it (P1 to P6), and the campaign tag in each email's link. */
  play: 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6' | 'P7'
  /* The sign-up sheet's Source when it isn't 20k-pN (the in-house variant of P2: 20k-p2-inhouse). */
  tag?: string
  /* Another page for a variant the email's link names with ?k= (recruiting: inhouse forwards to /for/talent-acquisition). */
  variants?: Record<string, string>
  /* The desk, as the reader names it ("Support operations"). */
  name: string
  meta: Meta
  hero: {
    pill: string
    /* The searched phrase or the problem, then ": " and the outcome (the hero splits on it). */
    headline: string
    sub: string
    /* A quiet second link, only where the readers are developers (P4: Start free). */
    second?: { label: string; to: string }
  }
  /* The unit of work the two weeks run on, in the button and the form ("ticket type"). */
  unit: { one: string; button: string; question: string; placeholder: string }
  /* When the two weeks can start, in one line. Never says what is or isn't built (up-to-50): a start date is an
     onboarding promise, guaranteed in writing. */
  start: string
  /* The number their day-14 review is judged on, in their words ("handling time on that ticket type"): the
     guarantee's measure. */
  kpi: string
  /* What day one's baseline comes from ("a 30-day export of that ticket type, timestamps only"). */
  baseline: string
  /* The hero: the reader's own day on a desktop (components/stage/StageScene, the site's shared picture since PR #103):
     `scene.desk` holds their real tool, the decision, and the fleet behind the one job. */
  scene: KitPage['scene']
  /* Section 2: the work that waits, in their words. */
  waits: { heading: string; line: string; items: { title: string; line: string }[] }
  seats: { heading: string; line: string; items: DeskSeat[] }
  /* Section 4: the two weeks, as 4 days in a window. Each day's rows are what their screen shows that day. */
  weeks: {
    heading: string
    line: string
    days: { day: string; title: string; line: string; rows: { k: string; v: string; tone?: 'ok' | 'wait' }[] }[]
    keep: string
    back: string
    kept: string
  }
  /* Section 5: a peer's published number (theirs, never ours) and what holds for weeks. */
  proof: {
    heading: string
    stat: { from: string; to: string; label: string }
    who: string
    /* No link out (Seun, 29 Nov 2026: "remove the links ... keep the case study, just don't link any"); the source
       stays in each file's header comment. */
    source?: { label: string; url: string }
    holds: { title: string; line: string }[]
  }
  /* Section 6: the price, beside the person it replaces. */
  price: { per: string; beside: { label: string; dollars: number; source: string }; grows: string; payback: DeskPayback }
  faq: Faq
  /* Section 8: one desk first, then every desk (the north star at their size). */
  close: { heading: string; line: string; scale: string[] }
  /* The use case or team page this desk grows from, linked in the closing band. */
  /* What the desk runs on: its blueprint and pieces, linked quietly under the other desks (website laws 3 and 11). */
  runs: { label: string; to: string }[]
  more: { label: string; to: string }
  /* A desk whose offer isn't the two weeks at no cost (30 Nov 2026, the seller desk: we learn the team's workflow in Q1
     and run it for 50 sellers in Q2, then every seller, priced per seller). Every field it sets replaces the shared words
     in ui.ts for this page only; the other desks are unchanged. */
  terms?: DeskTerms
}

export type DeskTerms = {
  /* The three promises under the hero's button and above the form. */
  risk: string[]
  offer: { heading: string; line: string; then: string; stack: { title: string; line: string }[]; guarantees: { title: string; line: string }[]; lock: string }
  /* The price per seat, read from prices.ts by the desk file (law 4): the month leads, the year under it, and the yearly
     price at a number of seats for the payback. */
  money: { monthly: string; yearly: string; yearlyAt: (seats: number) => number }
  weeks: { caption: string; back: string; label: string }
  form: { heading: string; button: string; note: string; interest: string; thanks: (first: string) => string }
}
