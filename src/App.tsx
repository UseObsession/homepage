import { Suspense, useEffect, useLayoutEffect, useRef, type ComponentType } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useNavigationType, useParams } from 'react-router-dom'
import { ConsentBanner } from './components/ConsentBanner'
import { SignupPanel } from './components/SignupPanel'
import { SoonDialog } from './components/SoonDialog'
import { Footer } from './components/Footer'
import { DeskBar, DeskFoot } from './components/desk/DeskBar'
import { Nav } from './components/Nav'
import { NavProgress } from './components/NavProgress'
import { catalog } from './content/catalog'
import { headFor } from './content/head'
import { ctaFor, nav } from './content/nav'
import { absolute, cleanPath } from './content/paths'
import { kitLinks } from './content/kitPaths'
import { casePathList, teamPathList, teamPathSet } from './content/teamPaths'
import { deskPathList, deskPathSet } from './content/deskPaths'
import { pieceOrder, piecePaths } from './content/piecePaths'
import { recipeWords, refWords, studyWords } from './content/words'
import { JAMES_PATHS, isJamesPath } from './legacy/jamesPaths'
import { lazyPage, type LazyPage } from './lib/lazy'
import { endNav, startNav } from './lib/navProgress'
import { siteStyles } from './lib/siteStyles'

/* Each page's code (and its words) is its own chunk, loaded for the page that shows it (lib/lazy.ts): the app itself
   carries only the nav, the footer and the index of every page (content/catalog.ts, content/heads.ts). A page is named
   by its file, which is also how the prerender finds the chunks a page loads (routeFile). */
const PAGE_FILES = import.meta.glob<Record<string, unknown>>('./pages/*.tsx')
function page<P extends object = object>(file: string, name = file) {
  return lazyPage(() => PAGE_FILES[`./pages/${file}.tsx`]().then((m) => m[name] as ComponentType<P>), `src/pages/${file}.tsx`)
}
const Home = page('Home')
const Agencies = page('Agencies')
const Compare = page('Compare')
const Sales = page('Sales')
const Marketing = page('Marketing')
const Developers = page('Developers')
const NoCode = page('NoCode')
const SuperAgents = page('SuperAgents')
const Verify = page('Verify')
const Recipes = page('Recipes')
const Recipe = page<{ slug: string }>('Recipe')
const Resources = page('Resources')
const UseCases = page('UseCases')
const UseCase = page<{ path: string }>('UseCase', 'UseCaseAt')
const ProspectIntelligence = page('ProspectIntelligence')
const PriceIntelligence = page('PriceIntelligence')
const RetentionAgencies = page('RetentionAgencies')
const EcommerceStores = page('EcommerceStores')
const CroAgencies = page('CroAgencies')
const Blog = page('Blog')
const BlogPost = page<{ slug: string }>('BlogPost', 'BlogPostAt')
const SampleOutput = page('SampleOutput')
const Privacy = page('Privacy')
const Security = page('Security')
const Contact = page('Contact')
const Lookup = page('Lookup')
const Pricing = page('Pricing')
const PricingRates = page('PricingRates')
const WebBehindTheLogin = page('WebBehindTheLogin')
/* Each piece's own page (content/pieces), one component for all 6. */
const Piece = page<{ path: string }>('Piece', 'PieceAt')
/* Each type of blueprint's own page (content/kits, 22 Nov), one component for all 6, at /blueprints/SLUG. */
const Kit = page<{ path: string }>('Kit', 'KitAt')
/* Each team's page (content/teams, 22 Nov), one component for all 8, at the addresses the nav's Teams column links. */
const Team = page<{ path: string }>('Team', 'TeamAt')
/* Each desk page (content/desks, 29 Nov 2026): the landing pages of the $20,000 campaign, one component for all 6. */
const Desk = page<{ path: string }>('Desk', 'DeskAt')
const Agents = page('Agents')
const NotFound = page('NotFound')
const Reference = page<{ path: string }>('Reference', 'ReferenceAt')
const AlternativesHub = page('ReferenceHub', 'AlternativesHub')
const GlossaryHub = page('ReferenceHub', 'GlossaryHub')

const RECIPES = new Set(catalog.recipes.map((r) => r.slug))
const PIECES = new Set(Object.values(piecePaths))
const KITS = new Set(kitLinks.map((k) => k.path))
/* The worked examples the study system draws. The pages in James's format (legacy/jamesPaths) are their own pages at their own addresses. */
const STUDIES = new Set(catalog.studies.map((s) => s.path).filter((p) => !isJamesPath(p)))
const POSTS = new Set(catalog.posts.map((p) => p.slug))
/* The comparisons, alternatives pages and glossary terms (content/reference.ts), by their address. */
const REFERENCES = new Set(catalog.references.map((r) => r.path))
const PAGES: Record<string, LazyPage> = {
  '/': Home,
  '/agencies': Agencies,
  '/compare': Compare,
  '/sales': Sales,
  '/marketing': Marketing,
  '/developers': Developers,
  '/no-code': NoCode,
  '/super-agents': SuperAgents,
  '/verify': Verify,
  '/blueprints': Recipes,
  '/resources': Resources,
  '/use-cases': UseCases,
  '/sample-output': SampleOutput,
  '/privacy': Privacy,
  '/security': Security,
  '/contact': Contact,
  '/lookup': Lookup,
  '/pricing': Pricing,
  '/pricing/rates': PricingRates,
  '/use-cases/web-behind-the-login': WebBehindTheLogin,
  '/agents': Agents,
  '/alternatives': AlternativesHub,
  '/glossary': GlossaryHub,
  [JAMES_PATHS.prospect]: ProspectIntelligence,
  [JAMES_PATHS.price]: PriceIntelligence,
  [JAMES_PATHS.retention]: RetentionAgencies,
  [JAMES_PATHS.stores]: EcommerceStores,
  [JAMES_PATHS.cro]: CroAgencies,
  ...(catalog.blogLive ? { '/blog': Blog } : {}),
}

/* What the page at a path is made of, as AppRoutes finds it: its component, and the words it loads for itself (a
   recipe's or a worked example's, content/words.ts). */
function routeOf(path: string): { page: LazyPage; words?: { preload: () => Promise<unknown> } } {
  const p = cleanPath(path)
  const [, first, slug] = p.split('/')
  if (teamPathSet.has(p)) return { page: Team }
  if (deskPathSet.has(p)) return { page: Desk }
  if (PAGES[p]) return { page: PAGES[p] }
  if (PIECES.has(p)) return { page: Piece }
  if (KITS.has(p)) return { page: Kit }
  if (first === 'blueprints' && slug && RECIPES.has(slug)) return { page: Recipe, words: recipeWords(slug) }
  if (first === 'use-cases' && STUDIES.has(p)) return { page: UseCase, words: studyWords(p) }
  if (first === 'blog' && catalog.blogLive && slug && POSTS.has(slug)) return { page: BlogPost }
  if (REFERENCES.has(p)) return { page: Reference, words: refWords(p) }
  return { page: NotFound }
}

/* Loads the code and words of the page at a path, so it draws at once: the prerender awaits it before drawing a page
   (entry-server.tsx) and the browser before hydrating it (main.tsx). */
// oxlint-disable-next-line react/only-export-components -- the routes' own loader, beside the routes it mirrors
export function preloadRoute(path: string): Promise<unknown> {
  const { page, words } = routeOf(path)
  return Promise.all([page.preload(), words?.preload()])
}

/* The source file of the page component at a path: the prerender trims each page's styles to what its HTML names and
   what the code it loads (this file's chunk and the chunks it imports) can set. A page's words set no classes. */
// oxlint-disable-next-line react/only-export-components -- read by the prerender, beside the routes it mirrors
export function routeFile(path: string): string {
  return routeOf(path).page.file
}

const idOf = (hash: string) => {
  try {
    return decodeURIComponent(hash.slice(1))
  } catch {
    return hash.slice(1)
  }
}

/* The head follows the page on every route change, so a tab, a bookmark or a share made after moving around the site
   names the page the reader is on. The prerender writes the full head for each page; this keeps the 3 that change. */
function syncHead(pathname: string) {
  const head = headFor(pathname)
  document.title = head.title
  document.querySelector('meta[name="description"]')?.setAttribute('content', head.description)
  document.querySelector('link[rel="canonical"]')?.setAttribute('href', absolute(head.path))
}

const SCROLL_STORE = 'obs-scroll'

/* A page reached from another one rises in (components/NavProgress.css), so the move shows. Never on the first load,
   and never for a jump within the same page. */
function arrive() {
  const main = document.getElementById('main')
  if (!main) return
  main.classList.remove('s-page-enter')
  void main.offsetWidth
  main.classList.add('s-page-enter')
  main.addEventListener('animationend', () => main.classList.remove('s-page-enter'), { once: true })
}

/* Where each page opens:
   - A link to another page opens at its top (or its #anchor), with focus on the page itself so a screen reader starts
     reading there.
   - Back and Forward return to where the reader was on that page. The site keeps each history entry's position itself
     (the browser's own restore runs before the page it returns to has rendered, so it lands in the wrong place), and
     hands restoring back to the browser when the page is left, so a reload or a return from another site works too.
   - The first load keeps the browser's own position, or the #anchor in the address. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const how = useNavigationType()
  /* The entry whose position was last set: null until the first load is handled. React's development double run of
     effects sees the same entry again and leaves it alone. */
  const handled = useRef<string | null>(null)
  const current = useRef(key)
  /* The page last shown, so a jump to an anchor on the same page doesn't play the arrival. */
  const shown = useRef(pathname)
  const saved = useRef<Record<string, number>>({})

  useEffect(() => {
    try {
      saved.current = JSON.parse(sessionStorage.getItem(SCROLL_STORE) ?? '{}') as Record<string, number>
    } catch {
      /* storage blocked: positions last for this page only */
    }
    const own = () => {
      history.scrollRestoration = 'manual'
    }
    const save = () => {
      saved.current[current.current] = window.scrollY
    }
    const leave = () => {
      save()
      try {
        sessionStorage.setItem(SCROLL_STORE, JSON.stringify(saved.current))
      } catch {
        /* storage blocked */
      }
      history.scrollRestoration = 'auto'
    }
    const back = (e: PageTransitionEvent) => {
      if (e.persisted) own()
    }
    own()
    window.addEventListener('scroll', save, { passive: true })
    window.addEventListener('pagehide', leave)
    window.addEventListener('pageshow', back)
    return () => {
      window.removeEventListener('scroll', save)
      window.removeEventListener('pagehide', leave)
      window.removeEventListener('pageshow', back)
      history.scrollRestoration = 'auto'
    }
  }, [])

  useLayoutEffect(() => {
    /* From here on, scrolling is saved against the entry now showing. */
    current.current = key
    syncHead(pathname)
    if (handled.current === null || handled.current === key) {
      handled.current = key
      return
    }
    handled.current = key
    /* The new page has committed: the bar ends (lib/navProgress.ts), and a new page rises in. */
    endNav()
    if (shown.current !== pathname) arrive()
    shown.current = pathname
    const target = hash ? document.getElementById(idOf(hash)) : null
    if (how === 'POP') {
      const y = saved.current[key]
      if (typeof y === 'number') window.scrollTo(0, y)
      else if (target) target.scrollIntoView()
      else window.scrollTo(0, 0)
      return
    }
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
    /* A target that can take focus takes it (a job on /recipes, reached from the nav's Recipes menu), so the next Tab
       starts there and not back at the skip link. */
    if (target?.hasAttribute('tabindex')) target.focus({ preventScroll: true })
    else if (!hash) document.getElementById('main')?.focus({ preventScroll: true })
  }, [pathname, hash, key, how])

  return null
}

/* The header's call to action (James, 13 Nov): "Look up your site" on every page, in place of early access, going to
   /lookup (on /lookup itself, to its box). /agents keeps its own: a company asking about an agent writes to us. The
   story pages' hero forms and final forms are unchanged; only the header's button moved. */
function ctaAt(pathname: string) {
  return ctaFor(pathname)
}

/* The pages whose first view has no button of their own (their hero has no form), so the bar's call to action is the
   view's 1 primary from the first paint. Everywhere else it starts as the secondary beside the hero's own (Nav.tsx). */
const NO_HERO_FORM = new Set(['/privacy', '/security', '/agents', '/pricing', '/pricing/rates', '/blueprints', '/resources', '/use-cases', '/blog', ...Object.values(JAMES_PATHS)])
/* A comparison, an alternatives page or a glossary term opens on the article's header, with no form (pages/Reference). */
const REFERENCE_PREFIXES = ['/blog/', '/compare/', '/alternatives/', '/glossary/']
const heroFormAt = (clean: string) => !NO_HERO_FORM.has(clean) && !REFERENCE_PREFIXES.some((p) => clean.startsWith(p))

/* The internal page a link event points at (its path and query), or null for another site, a new tab or a download. */
function linkPath(e: Event): string | null {
  const a = e.target instanceof Element ? e.target.closest('a[href]') : null
  if (!(a instanceof HTMLAnchorElement) || (a.target && a.target !== '_self') || a.hasAttribute('download')) return null
  const url = new URL(a.href, location.href)
  return url.origin === location.origin ? url.pathname + url.search : null
}

/* Moving between pages, so it feels immediate (components/NavProgress.css):
   - A pointer that rests on a link, a focus or a touch loads that page's code and words ahead (preloadRoute), so most
     clicks open a page that is already here.
   - Once the first page is idle, the site's whole stylesheet loads (lib/siteStyles.ts), then every page's code, 1 page
     at a time: about 115 KB compressed in all, so the first move to any page waits only for its words. A reader who
     asks to save data gets neither; their pages load on the pointer or the click, as before.
   - A click on a link to another page, or Back and Forward, starts the bar (lib/navProgress.ts); ScrollManager ends it
     when the new page commits. */
function NavIntent() {
  useEffect(() => {
    let rest: ReturnType<typeof setTimeout> | undefined
    const warm = (path: string | null) => {
      if (path) preloadRoute(new URL(path, location.origin).pathname).catch(() => {})
    }
    const over = (e: Event) => {
      clearTimeout(rest)
      const path = linkPath(e)
      if (path) rest = setTimeout(() => warm(path), 60)
    }
    const now = (e: Event) => warm(linkPath(e))
    const click = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      const path = linkPath(e)
      if (path && path !== location.pathname + location.search) startNav()
    }
    let stopped = false
    const ahead = async () => {
      await siteStyles()
      for (const page of [...Object.values(PAGES), Recipe, UseCase, Reference]) {
        if (stopped) return
        await page.preload().catch(() => {})
      }
    }
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true
    const run = () => void (saveData ? undefined : ahead())
    const idle = window.requestIdleCallback ? window.requestIdleCallback(run, { timeout: 4000 }) : window.setTimeout(run, 1500)
    document.addEventListener('pointerover', over, { passive: true })
    document.addEventListener('focusin', now)
    document.addEventListener('touchstart', now, { passive: true })
    document.addEventListener('click', click, true)
    window.addEventListener('popstate', startNav)
    return () => {
      stopped = true
      clearTimeout(rest)
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle)
      else clearTimeout(idle)
      document.removeEventListener('pointerover', over)
      document.removeEventListener('focusin', now)
      document.removeEventListener('touchstart', now)
      document.removeEventListener('click', click, true)
      window.removeEventListener('popstate', startNav)
    }
  }, [])
  return null
}

function Layout() {
  const { pathname } = useLocation()
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname
  return (
    <>
      <ScrollManager />
      <NavIntent />
      <NavProgress />
      <a className="ob-skip s-skip" href="#main">
        {nav.skip}
      </a>
      {/* The desk pages (/for/*) keep one offer: the landing bar and a one-line footer instead of the menu. */}
      {deskPathSet.has(clean) ? <DeskBar /> : <Nav cta={ctaAt(pathname)} heroForm={heroFormAt(clean)} />}
      <main id="main" tabIndex={-1}>
        <Suspense>
          <Outlet />
        </Suspense>
      </main>
      {deskPathSet.has(clean) ? <DeskFoot /> : <Footer />}
      <ConsentBanner />
      <SoonDialog />
      <SignupPanel />
    </>
  )
}

/* /recipes/SLUG for every recipe in src/content/recipes; any other slug is the 404 page. */
function RecipeRoute() {
  const { slug = '' } = useParams()
  return RECIPES.has(slug) ? <Recipe key={slug} slug={slug} /> : <NotFound />
}

/* /use-cases/SLUG for every worked example in src/content/usecases that the study system draws (the pages in James's
   format have routes of their own, above this one). */
function UseCaseRoute() {
  const { slug = '' } = useParams()
  const path = `/use-cases/${slug}`
  return STUDIES.has(path) ? <UseCase key={slug} path={path} /> : <NotFound />
}

/* /compare/obsession-vs-SLUG, /alternatives/SLUG and /glossary/SLUG for every reference page (content/reference.ts). */
function ReferenceRoute({ base }: { base: string }) {
  const { slug = '' } = useParams()
  const path = `/${base}/${slug}`
  return REFERENCES.has(path) ? <Reference key={path} path={path} /> : <NotFound />
}

/* /blog/SLUG for every post in src/content/blog. */
function PostRoute() {
  const { slug = '' } = useParams()
  return POSTS.has(slug) ? <BlogPost key={slug} slug={slug} /> : <NotFound />
}

/* James's old /templates/SLUG links. The host answers these with a 301 (public/_redirects); this covers a link
   followed inside the app. */
function TemplatesRedirect() {
  const { '*': rest = '' } = useParams()
  return <Navigate to={rest ? `/blueprints/${rest}` : '/blueprints'} replace />
}

/* The route tree, shared by the browser (BrowserRouter) and the prerender (StaticRouter). Each route maps to 1 named
   page component in src/pages. The old addresses also have a 301 in public/_redirects. */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="compare" element={<Compare />} />
        <Route path="compare/:slug" element={<ReferenceRoute base="compare" />} />
        <Route path="alternatives" element={<AlternativesHub />} />
        <Route path="alternatives/:slug" element={<ReferenceRoute base="alternatives" />} />
        <Route path="glossary" element={<GlossaryHub />} />
        <Route path="glossary/:slug" element={<ReferenceRoute base="glossary" />} />
        <Route path="developers" element={<Developers />} />
        <Route path="no-code" element={<NoCode />} />
        <Route path="super-agents" element={<SuperAgents />} />
        <Route path="blueprints" element={<Recipes />} />
        <Route path="blueprints/:slug" element={<RecipeRoute />} />
        {/* Recipes were renamed blueprints (21 Nov 2026); the host answers the old addresses with a 301 first. */}
        <Route path="recipes/prospect-research" element={<Navigate to="/blueprints/prospect-intelligence" replace />} />
        <Route path="recipes/*" element={<TemplatesRedirect />} />
        <Route path="resources" element={<Resources />} />
        <Route path="use-cases" element={<UseCases />} />
        <Route path={JAMES_PATHS.prospect.slice(1)} element={<ProspectIntelligence />} />
        <Route path={JAMES_PATHS.price.slice(1)} element={<PriceIntelligence />} />
        <Route path={JAMES_PATHS.retention.slice(1)} element={<RetentionAgencies />} />
        <Route path={JAMES_PATHS.cro.slice(1)} element={<CroAgencies />} />
        <Route path="use-cases/web-behind-the-login" element={<WebBehindTheLogin />} />
        <Route path="use-cases/:slug" element={<UseCaseRoute />} />
        {catalog.blogLive && <Route path="blog" element={<Blog />} />}
        {catalog.blogLive && <Route path="blog/:slug" element={<PostRoute />} />}
        <Route path="sample-output" element={<SampleOutput />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="security" element={<Security />} />
        <Route path="contact" element={<Contact />} />
        <Route path="lookup" element={<Lookup />} />
        <Route path="pricing" element={<Pricing />} />
        <Route path="pricing/rates" element={<PricingRates />} />
        {pieceOrder.map((id) => (
          <Route key={id} path={piecePaths[id].slice(1)} element={<Piece key={id} path={piecePaths[id]} />} />
        ))}
        {[...teamPathList, ...casePathList].map((p) => (
          <Route key={p} path={p.slice(1)} element={<Team key={p} path={p} />} />
        ))}
        {deskPathList.map((p) => (
          <Route key={p} path={p.slice(1)} element={<Desk key={p} path={p} />} />
        ))}
        {kitLinks.map((k) => (
          <Route key={k.id} path={k.path.slice(1)} element={<Kit key={k.id} path={k.path} />} />
        ))}
        <Route path="agents" element={<Agents />} />
        <Route path="sample-report" element={<Navigate to="/sample-output" replace />} />
        <Route path="templates" element={<Navigate to="/blueprints" replace />} />
        <Route path="templates/*" element={<TemplatesRedirect />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
