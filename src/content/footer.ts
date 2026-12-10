/* The footer's words (components/Footer). Since 9 Nov it follows the bar's menus (content/nav menus), so the two always
   match: Products, Integrations, the 2 Solutions columns, Resources, then the company. Names only,
   no lines; then the logo and 1 short line. */
import { barLinks, nav, siteMenus, type MenuId, type NavPage } from './nav'

/* Since W2a (11 Dec 2026) the footer is the bar's four menus, names only, then the company. */
const menuOf = (id: MenuId) => siteMenus.find((m) => m.id === id)!
const names = (items: NavPage[]) => items.map(({ label, to }) => ({ label, to }))
const linksOf = (id: MenuId, take = 99) => {
  const m = menuOf(id)
  const items = m.groups.flatMap((g) => names(g.items))
  const all = m.groups.map((g) => g.all).filter((x): x is NavPage => !!x)
  return [...items.slice(0, take), ...all]
}

export const footer = {
  /* 1 short line under the logo, the 1 sentence's core (docs/SEARCH.md 2). The full sentence stays word for word where
     engines read it (llms.txt, the Organization's JSON-LD, each page's meta answer) and in Home's "What is Obsession?",
     so a page never says the whole definition twice. */
  /* Since 22 Nov, Home's H1 (James). */
  /* The live H1 (11 Dec 2026, Seun: "this evolution positioning Run AI agents you can trust on real business jobs"). */
  tagline: 'Run AI agents you can trust on real business jobs.',
  columns: [
    { label: 'Blueprints', links: [...linksOf('blueprints'), { label: 'Run without code', to: '/no-code' }] },
    { label: 'Solutions', links: linksOf('solutions', 10) },
    { label: 'Developers', links: [...names(menuOf('developers').groups.flatMap((g) => g.items)), ...barLinks.filter((l) => !l.after)] },
    { label: 'Resources', links: names(menuOf('resources').groups[0].items) },
    {
      label: 'Company',
      links: [
        { label: 'Contact', to: '/contact' },
        { label: 'Enterprise', to: '/use-cases/ai-agents-for-enterprise' },
        { label: 'Security', to: '/security' },
        { label: 'How agents behave', to: '/agents' },
        { label: 'Privacy', to: '/privacy' },
        { label: 'LinkedIn', to: 'https://www.linkedin.com/company/useobsession/' },
        { label: 'YouTube', to: 'https://www.youtube.com/@useobsession' },
      ],
    },
  ] satisfies { label: string; links: NavPage[] }[],
  copyright: '© 2026 Obsession',
  label: 'Footer',
  home: nav.home,
}
