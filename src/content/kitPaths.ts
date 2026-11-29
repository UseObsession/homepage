/* The six types of blueprints (22 Nov 2026), one per job AI agents do. They began as "kits"; on the 22 Nov call the
   founders agreed there is one family, blueprints ("we can't have both Blueprint and Kit", James), so each job is a type
   of blueprint, at /blueprints/SLUG beside the blueprints themselves. The code keeps its kit names (KitId, kitLinks,
   pages/Kit.tsx, content/kits/); readers never see the word. Each type lists its blueprints in content/kits/<id>.ts, and
   every blueprint belongs to exactly one type. This file holds only names, lines and addresses, so the nav, the footer,
   Home and the router can name every type without carrying its words. The order is the Product Marketing book's, with
   Buy, book and order (its job 7) added on 23 Nov 2026. */
import type { PersonaIcon } from './types'

export type KitId = 'win' | 'chase' | 'answer' | 'portals' | 'watch' | 'buy' | 'build' | 'test' | 'train'

/* `reader` is the reader colour the type wears (styles/accents.css: James's blueprint tiles' hues, one per reader), the
   one who buys that job most: sales and support teams talk to customers, agencies and QA test sign-ups, developers build
   and train agents, operations founders work behind logins, marketing watches the market. */
export type KitReader = 'sales' | 'agencies' | 'developers' | 'founders' | 'marketing'
export type KitLink = { id: KitId; name: string; line: string; path: string; icon: PersonaIcon; reader: KitReader }

export const kitsPath = '/blueprints'

/* Nine types in a 3 by 3 grid (29 Nov 2026, the blueprints-from-n8n plan, on Seun's yes): the work that pays (win every
   lead, chase until it's done, answer every customer: V1's three engines), then operations and the market, then build
   and check. Talk to customers split into Win and Answer, and Chase was added; /blueprints/talk-to-customers 301s to
   Answer (public/_redirects). */
/* `line` is the menu's one line under each type's name: 40 characters at most, so it sits on one line in the Solutions
   menu's 3 by 3 grid (Nav.css .s-sm__types) from 1024. */
export const kitLinks: KitLink[] = [
  { id: 'win', name: 'Win every lead', line: 'Every lead answered and followed up', path: '/blueprints/win-every-lead', icon: 'target', reader: 'sales' },
  { id: 'chase', name: 'Chase until it’s done', line: 'Invoices, quotes and documents, chased', path: '/blueprints/chase-until-done', icon: 'clock', reader: 'founders' },
  { id: 'answer', name: 'Answer every customer', line: 'Every email, call and message answered', path: '/blueprints/answer-every-customer', icon: 'chat', reader: 'sales' },
  { id: 'portals', name: 'Work behind logins', line: 'Portals worked, signed in for weeks', path: '/blueprints/work-behind-logins', icon: 'key', reader: 'founders' },
  { id: 'watch', name: 'Watch the market', line: 'Competitors’ emails, trials and prices', path: '/blueprints/watch-the-market', icon: 'record', reader: 'marketing' },
  { id: 'buy', name: 'Buy, book and order', line: 'Orders, bookings and receipts, kept', path: '/blueprints/buy-book-and-order', icon: 'cart', reader: 'founders' },
  { id: 'build', name: 'Build agent products', line: 'Every piece your agents need, one key', path: '/blueprints/build-agent-products', icon: 'code', reader: 'developers' },
  { id: 'test', name: 'Test sign-up and agents', line: 'Your sign-up and bots, as users see them', path: '/blueprints/test-sign-up-and-agents', icon: 'check', reader: 'agencies' },
  { id: 'train', name: 'Train and test agents', line: 'Real inboxes and browsers for every run', path: '/blueprints/train-and-test-agents', icon: 'flask', reader: 'developers' },
]

export const kitPathOf = Object.fromEntries(kitLinks.map((k) => [k.id, k.path])) as Record<KitId, string>
