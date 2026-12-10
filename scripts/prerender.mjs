/* Prerenders every page to static HTML after `vite build`, so crawlers, link previews and AI agents get the full copy
   without running JavaScript. React hydrates the same HTML in the browser (src/main.tsx). Run by `npm run build`.

   Writes, into the built site:
   - 1 HTML file per page with its own head: title, description, canonical, robots, Open Graph and Twitter large image
     tags, the JSON-LD @graph (src/lib/jsonld.ts), the preloads for the fonts it sets and its styles written into it,
     and at its end the page's boot script (src/boot.ts) in place of the app's script tag. Pages are written as PATH.html
     (dist/agencies.html, dist/recipes/mystery-shopper.html), which Cloudflare's static assets serve at /agencies with
     a 200, sending /agencies/ to /agencies: the canonical, with no trailing slash. dist/index.html is Home.
   - 404.html (noindex), which the host serves for any other address.
   - sitemap.xml (every page, recipe, use case and post, each dated by the date a post states or else the last commit to
     its words), robots.txt (search engines and AI crawlers welcome), llms.txt (what Obsession is, and every page with
     its 1 line answer) and llms-full.txt (every page's words as plain text, read from the HTML written here).
   - blog/rss.xml: every post, newest first (RSS 2.0), linked from every page's head, while the blog has a live post.
   - screens/WORKSPACE/NAME.html: every app screen's HTML in both workspaces, drawn from its component, for a page
     reached client side to fetch (components/screens.ts). Parts of pages, never pages: public/_headers keeps them
     out of search.
   Then it checks what it wrote: 1 h1 per page, alt text on every image, unique titles and descriptions, every share image present, the JSON-LD
   parses, and every internal link lands on a page or a file. Broken promises fail the build; style notes only warn.

   It builds its own server bundle with a fixed config instead of reading vite.config.ts. Without wrangler.jsonc,
   Cloudflare's own deploy set up added its Vite plugin at build time, which moved the client build to dist/client and
   would break a second `vite build --ssr`; wrangler.jsonc now names dist/ itself, and dist/client is still read if
   it is ever there. Then it trims the shared stylesheet (scripts/purge-css.mjs) and writes each page's own copy of it,
   trimmed again, into the page. */
import react from '@vitejs/plugin-react'
import { execFileSync } from 'node:child_process'
import { existsSync, readdirSync } from 'node:fs'
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, join, relative, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { parseFragment } from 'parse5'
import { build, minify, transformWithOxc } from 'vite'
import { purge, purgeCss, tokensOf } from './purge-css.mjs'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const server = join(root, 'dist-server')

const dist = [join(root, 'dist', 'client'), join(root, 'dist')].find((d) => existsSync(join(d, 'index.html')))
if (!dist) throw new Error('No built index.html in dist/ or dist/client/. Run vite build first.')

/* The server build renders every app screen into the page: components/screens.ts (the browser's, which fetches a screen
   only on a client side move) is swapped for screens.server.ts, which draws every screen from its component. The partner
   marks' drawings work the same way (components/partnerMarks.ts and partnerMarks.server.ts), and so does Home's how it
   works block (components/sections/howBody.ts and howBody.server.ts). */
await build({
  configFile: false,
  root,
  logLevel: 'warn',
  plugins: [react()],
  resolve: {
    alias: [
      { find: /^\.\/screens$/, replacement: join(root, 'src/components/screens.server.ts') },
      { find: /^\.\/partnerMarks$/, replacement: join(root, 'src/components/partnerMarks.server.ts') },
      { find: /^\.\/howBody$/, replacement: join(root, 'src/components/sections/howBody.server.ts') },
    ],
  },
  build: { ssr: 'src/entry-server.tsx', outDir: server, emptyOutDir: true },
})

const { render, routeFile, entries, notFound, jsonLdScript, absolute, SITE, llms, CONTROLLER, AGENCY_SCREENS, screenFiles, postFileOf, posts, references, refFileOf, sourceProblems, blogUi, blogPage, isJamesPath } = await import(
  pathToFileURL(join(server, 'entry-server.js')).href
)
const postEntries = entries.filter((e) => e.kind === 'post')
const FEED = `${SITE}/blog/rss.xml`
const template = await readFile(join(dist, 'index.html'), 'utf8')

/* Each app screen's own CSS, built as its own file (vite.config.ts: build.manifest). A page links the CSS of the screens
   it shows (AppScreen's data-screen) right after the site's stylesheet, so they apply before the first paint and win
   over the screens' shared base. The manifest itself is not part of the site, so it goes once read. */
const manifestFile = join(dist, '.vite', 'manifest.json')
const manifest = existsSync(manifestFile) ? JSON.parse(await readFile(manifestFile, 'utf8')) : {}
const screenCss = new Map(
  Object.entries(manifest)
    .map(([src, m]) => [src.match(/^src\/screens\/css\/([\w-]+)\.css$/)?.[1], m.file])
    .filter(([name, file]) => name && file),
)
await rm(join(dist, '.vite'), { recursive: true, force: true })
/* The site's 1 stylesheet, the one Vite links in the template (vite.config.ts groups every style but the screens' into it). */
const stylesheet = /<link rel="stylesheet"[^>]*href="\/assets\/([\w.-]+\.css)"[^>]*>/
const siteSheet = template.match(stylesheet)?.[1]
if (!siteSheet) throw new Error('dist/index.html links no stylesheet.')

/* The app's script tag Vite writes in the head gives way to the page's boot script (src/boot.ts), written inline at the
   end of the body: it plays the app screens in view and loads the app once the first frame is painted. */
const appScript = template.match(/\s*<script type="module" crossorigin src="(\/assets\/[^"]+\.js)"><\/script>/)
/* Vite's modulepreload links for the app's own chunks go too: the app loads after the first paint, and fetches them then. */
const modulePreloads = /\s*<link rel="modulepreload"[^>]*>/g
if (!appScript) throw new Error('dist/index.html has no app script tag for the boot script to load.')
const bootSource = await readFile(join(root, 'src/boot.ts'), 'utf8')
const bootJs = (await minify('boot.js', (await transformWithOxc(bootSource, 'boot.ts', { lang: 'ts' })).code, { compress: true, mangle: true })).code
if (!/\bENTRY\b/.test(bootJs) || !/\bSHEETS\b/.test(bootJs))
  throw new Error('src/boot.ts no longer names ENTRY and SHEETS, the app it loads and the screens\' styles it brings.')
/* The boot script of a page: SHEETS is the page's screens' styles that its first view doesn't show, by screen. */
const bootFor = (sheets) =>
  `<script>(()=>{${bootJs
    .trim()
    .replace(/\bENTRY\b/, () => JSON.stringify(appScript[1]))
    .replace(/\bSHEETS\b/g, () => JSON.stringify(sheets))}})()</script>`

/* The app screens a page's first view shows: those in its hero, except a hero tab that is not chosen (inert). Their
   styles are written into the page; every other screen's load as it comes near (src/boot.ts). */
const attrOf = (n, name) => n.attrs?.find((a) => a.name === name)?.value
function firstViewScreens(html) {
  const out = new Set()
  const walk = (n, hero, inert) => {
    const cls = attrOf(n, 'class') ?? ''
    hero ||= n.tagName === 'section' && /\bs-hero\b/.test(cls)
    inert ||= attrOf(n, 'inert') !== undefined
    if (hero && !inert && /\bil\b/.test(cls) && /\bappx-il\b/.test(cls)) for (const [, s] of cls.matchAll(/\bapp-([a-z]+)\b/g)) out.add(s)
    for (const c of n.childNodes ?? []) walk(c, hero, inert)
  }
  walk(parseFragment(html), false, false)
  return out
}
if (!template.includes('<div id="root"></div>')) throw new Error('dist/index.html is already prerendered. Run vite build first.')

const problems = []
const notes = []
const fail = (m) => problems.push(m)
const warn = (m) => notes.push(m)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

/* The fonts a page sets, preloaded so they are in hand before its first layout: a font that lands after it lays the
   whole page out again. The latin sans the words use; the latin mono the app screens and the agent's words use; and, on
   a page that shows one, the 3 symbols (the arrows and the return key) cut into fonts of their own. */
const assets = existsSync(join(dist, 'assets')) ? readdirSync(join(dist, 'assets')) : []
const mainFont = assets.find((f) => /^geist-latin-wght-normal-[\w-]+\.woff2$/.test(f))
const monoFont = assets.find((f) => /^geist-mono-latin-wght-normal-[\w-]+\.woff2$/.test(f))
const symbolFonts = assets.filter((f) => /^geist(-mono)?-symbols-wght-normal-[\w-]+\.woff2$/.test(f))
if (!mainFont) fail('The Geist latin font is missing from the build (src/styles/fonts.css).')
if (!monoFont) fail('The Geist Mono latin font is missing from the build (src/styles/fonts.css).')
if (symbolFonts.length !== 2) fail('The 2 Geist symbol fonts are missing from the build, or written into the CSS (vite.config.ts assetsInlineLimit).')
const SYMBOLS = /[\u2190\u2192\u21b5]|&#x(2190|2192|21b5);|&#(8592|8594|8629);|&(larr|rarr|crarr);/i

function head(e, { noindex = false } = {}) {
  const m = e.meta
  const url = absolute(m.path)
  const image = absolute(m.ogImage)
  const alt = [e.headline, e.line].filter(Boolean).join(' ')
  return [
    noindex ? '' : `<link rel="canonical" href="${url}" />`,
    noindex ? `<meta name="robots" content="noindex" />` : `<meta name="robots" content="index, follow, max-image-preview:large" />`,
    /* A post is an article (docs/SEARCH.md 8E): its dates, section, authors and tags travel with every share. */
    ...(e.article
      ? [
          `<meta property="og:type" content="article" />`,
          `<meta property="article:published_time" content="${e.article.published}" />`,
          `<meta property="article:modified_time" content="${e.article.updated}" />`,
          `<meta property="article:section" content="${esc(e.article.section)}" />`,
          ...e.article.authors.map((a) => `<meta property="article:author" content="${esc(a.name)}" />`),
          ...e.article.keywords.slice(0, 6).map((k) => `<meta property="article:tag" content="${esc(k)}" />`),
        ]
      : [`<meta property="og:type" content="website" />`]),
    `<meta property="og:site_name" content="Obsession" />`,
    `<meta property="og:locale" content="en_GB" />`,
    /* A noindex page (404.html) has no address of its own to share. */
    noindex ? '' : `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(alt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${esc(alt)}" />`,
    `<script type="application/ld+json">${jsonLdScript(e)}</script>`,
    /* llms.txt, announced on every page: AI assistants fetch a file a page links to, and almost never one it doesn't. */
    `<link rel="alternate" type="text/markdown" href="${SITE}/llms.txt" title="Obsession for AI assistants" />`,
    postEntries.length ? `<link rel="alternate" type="application/rss+xml" title="${esc(blogUi.feedTitle)}" href="${FEED}" />` : '',
  ]
    .filter(Boolean)
    .join('\n    ')
}

function page(e, rendered, opts) {
  /* React writes the preloads it wants (the nav lockup's images) at the start of the markup it renders; they belong in
     the head, beside the font's, not inside the root React hydrates. */
  const hints = rendered.match(/^(?:<link rel="preload"[^>]*\/>)+/)?.[0] ?? ''
  const appHtml = rendered.slice(hints.length)
  /* A screen can be drawn by another screen's sheet too: agencytask is compose's markup with its own few rules on top
     (class "app-compose app-agencytask"), so every app-NAME on a screen's root brings that sheet, not only its own. */
  const screens = [
    ...new Set([
      ...[...appHtml.matchAll(/\sdata-screen="([\w-]+)"/g)].map((m) => m[1]),
      ...[...appHtml.matchAll(/class="il appx-il ([^"]+)"/g)].flatMap((m) => [...m[1].matchAll(/\bapp-([a-z]+)\b/g)].map((n) => n[1])),
    ]),
  ]
  for (const s of screens) if (!screenCss.has(s) && existsSync(join(root, `src/screens/css/${s}.css`))) fail(`${e.meta.path}: no built CSS for the ${s} screen.`)
  const first = firstViewScreens(appHtml)
  const screenLinks = screens.filter((s) => screenCss.has(s) && first.has(s)).map((s) => `<link rel="stylesheet" crossorigin href="/${screenCss.get(s)}">`)
  /* Each other screen's sheets, by the name on its frame (data-screen): its own and any other app-NAME on its root. The
     frame may carry other attributes after data-screen (data-nosnippet). */
  const later = {}
  for (const [, name, cls] of appHtml.matchAll(/\sdata-screen="([\w-]+)"[^>]*><div class="il appx-il ([^"]+)"/g)) {
    const own = [...cls.matchAll(/\bapp-([a-z]+)\b/g)].map((m) => m[1]).filter((s) => screenCss.has(s) && !first.has(s))
    if (own.length) later[name] = [...new Set([...(later[name] ?? []), ...own.map((s) => `/${screenCss.get(s)}`)])]
  }
  /* Every screen's styles reach the page: written into it for its first view, or in the boot script's SHEETS. */
  const brought = new Set(Object.values(later).flat())
  for (const s of screens)
    if (screenCss.has(s) && !first.has(s) && !brought.has(`/${screenCss.get(s)}`)) fail(`${e.meta.path}: the ${s} screen's styles are neither in the page nor in its boot script.`)
  const fonts = [mainFont, monoFont, ...(SYMBOLS.test(appHtml) ? symbolFonts : [])]
  const preloads = [
    ...fonts.filter(Boolean).map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`),
    ...(hints.match(/<link[^>]*\/>/g) ?? []),
  ].filter(Boolean)
  /* Replacements are functions, so a "$" in the copy is never read as a pattern. */
  const html = template
    .replace(/<title>[\s\S]*?<\/title>/, () => [...preloads, `<title>${esc(e.meta.title)}</title>`].join('\n    '))
    .replace(/<meta\s+name="description"[\s\S]*?\/>/, () => `<meta name="description" content="${esc(e.meta.description)}" />`)
    .replace(appScript[0], '')
    .replace(modulePreloads, '')
    .replace(stylesheet, (link) => [link, ...screenLinks].join('\n    '))
    .replace('</head>', () => `    ${head(e, opts)}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${appHtml}</div>`)
    .replace('</body>', () => `  ${bootFor(later)}\n  </body>`)
  if (html.includes('<div id="root"></div>')) throw new Error(`Nothing rendered for ${e.meta.path}`)
  return html
}

/* PATH.html for a page, never PATH/index.html: Cloudflare answers /PATH with it and sends /PATH/ to /PATH. */
const fileFor = (path) => (path === '/' ? join(dist, 'index.html') : join(dist, `${path.slice(1)}.html`))
async function write(path, html) {
  const f = fileFor(path)
  await mkdir(dirname(f), { recursive: true })
  await writeFile(f, html)
}

/* ---- Pages ---- */
const rendered = []
for (const e of entries) {
  const app = await render(e.meta.path)
  if (/<!--\$[?!]/.test(app)) fail(`${e.meta.path}: part of the page did not draw (a page's code or words did not load before it).`)
  await write(e.meta.path, page(e, app))
  rendered.push({ e, app })
}

/* The store lookup (content/pages/lookup.ts) is one of `entries` since 14 Nov: indexed, in the sitemap and llms.txt. */

/* Hosts serve 404.html, with a 404 status, for any path without its own page. */
await writeFile(join(dist, '404.html'), page(notFound, await render('/404'), { noindex: true }))

/* ---- screens/WORKSPACE/NAME.html: each app screen's HTML, fetched when a page is reached client side. ---- */
for (const [key, html] of screenFiles()) {
  const f = join(dist, 'screens', `${key}.html`)
  await mkdir(dirname(f), { recursive: true })
  await writeFile(f, html)
}

/* ---- sitemap.xml: every page and recipe, dated by the last commit that changed its words. ---- */
function lastCommit(file) {
  try {
    return execFileSync('git', ['log', '-1', '--format=%cs', '--', file], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
  } catch {
    return ''
  }
}
/* A shallow clone (a CI build that fetched only the newest commit) has no older commits, so every page would be dated
   by that commit and the dates would stop meaning a change. Cloudflare's build clones that way: on 28 Oct 2026 the
   live sitemap dated 40 of its 80 pages 27 Oct, the day of the newest commit, though their words last changed on 23 or
   24 Oct. Bing reads lastmod to choose what to crawl again (Bing Webmaster Guidelines 3), so the build fetches the
   rest of the history first (about 15 MB). If that fails it says so and still ships. */
const shallow = () =>
  execFileSync('git', ['rev-parse', '--is-shallow-repository'], { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim() === 'true'
try {
  if (shallow()) {
    try {
      execFileSync('git', ['fetch', '--unshallow', '--quiet'], { cwd: root, stdio: 'ignore', timeout: 120000 })
    } catch {
      /* No remote or no network: the warning below says what the dates are. */
    }
    if (shallow())
      warn('sitemap.xml: this is a shallow git clone and fetching its history failed, so every lastmod is the newest commit\'s date. Build with full history (git fetch --unshallow, then npm run build).')
  }
} catch {
  /* Not a git checkout: lastCommit gives no dates either. */
}
await writeFile(
  join(dist, 'sitemap.xml'),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
    ...entries.map((e) => {
      const date = e.lastmod || lastCommit(e.source)
      /* A post's photograph, so image search finds it with its page (Google's image sitemap: the location only). */
      const image = e.article?.image ? `<image:image><image:loc>${absolute(e.article.image.src)}</image:loc></image:image>` : ''
      return `  <url><loc>${absolute(e.meta.path)}</loc>${date ? `<lastmod>${date}</lastmod>` : ''}${image}</url>`
    }),
    '</urlset>',
    '',
  ].join('\n'),
)

/* ---- robots.txt: every search engine and AI crawler is welcome, by name for the ones that look for their own. Each
   search and answer crawler has its own group, so a later change to * can't shut one out by accident; tokens are
   spelled as each operator documents them (_research/seo/AI-SEARCH-RUBRIC.md A). Brave Search has no token: it
   crawls what Googlebot may. The training crawlers are named too, allowed (docs/SEARCH.md 7: Training Allow). ---- */
const CRAWLERS = [
  /* Search and answer */
  'Googlebot',
  'bingbot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot',
  'DuckAssistBot',
  /* Training */
  'GPTBot',
  'ClaudeBot',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
]
await writeFile(
  join(dist, 'robots.txt'),
  [
    '# useobsession.com welcomes search engines and AI assistants. Every page is static HTML.',
    '# What Obsession is, for AI assistants: /llms.txt, and every page as plain text: /llms-full.txt',
    '',
    'User-agent: *',
    'Allow: /',
    '',
    ...CRAWLERS.flatMap((bot) => [`User-agent: ${bot}`, 'Allow: /', '']),
    `Sitemap: ${SITE}/sitemap.xml`,
    '',
  ].join('\n'),
)

/* ---- The parts of llms-full.txt (23 Nov 2026): the whole site in one file is too long for most AI tools to read whole
   (about 5 MB), so the same words are also split by part, each file small enough to read in one go: the product pages,
   the blueprints and their types, the teams and use cases, the comparisons and glossary, and the guides by their hub.
   llms.txt lists each under Optional. ---- */
const hubSlug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
function partOf(e) {
  const p = e.meta.path
  if (e.kind === 'post') return [`guides-${hubSlug(e.article?.section ?? 'other')}`, `Guides: ${e.article?.section ?? 'Other'}`]
  if (p.startsWith('/blueprints')) return ['blueprints', 'Blueprints and their types']
  if (p.startsWith('/use-cases') || e.kind === 'team' || e.kind === 'desk') return ['use-cases', 'Teams and use cases']
  if (p.startsWith('/compare') || p.startsWith('/alternatives') || p.startsWith('/glossary')) return ['compare', 'Comparisons, alternatives and glossary']
  return ['product', 'The product, pricing and developers']
}
function llmsParts() {
  const m = new Map()
  for (const e of entries) {
    const [slug, title] = partOf(e)
    const cur = m.get(slug) ?? [slug, title, 0]
    cur[2]++
    m.set(slug, cur)
  }
  return [...m.values()]
}

/* ---- llms.txt (llmstxt.org): what Obsession is, then every page with the 1 or 2 sentences it answers. A section with
   no pages is left out (the blog's, while every post is archived), so the file never has an empty heading. ---- */
const link = (e) => `- [${e.name}](${absolute(e.meta.path)}): ${e.meta.answer}`
const ofKind = (...kinds) => entries.filter((e) => kinds.includes(e.kind)).map(link)
/* Pages by address, in the order given (26 Nov 2026: the For companies section). */
const byPath = (...paths) => paths.map((p) => entries.find((e) => e.meta.path === p)).filter(Boolean).map(link)
const llmsSections = [
  /* 29 Nov 2026: what a super agent is and how Obsession makes one (llms.superAgents), first, with site paths made absolute. */
  ['Super agents', llms.superAgents.map((l) => `- ${l.replace(/\]\((\/[^)\s]*)\)/g, (_, p) => `](${SITE}${p})`)}`)],
  ['Pages', ofKind('home', 'audience', 'developers', 'no-code', 'pricing', 'verify', 'recipes', 'sample', 'lookup', 'resources')],
  /* 26 Nov 2026: companies running agents across teams, platforms with many users, agencies that resell, and the trust pages they read first. */
  ['For companies', byPath('/use-cases/ai-agents-for-enterprise', '/use-cases/ai-agent-platforms', '/agencies', '/security', '/pricing')],
  ['Questions companies ask', llms.companies.map((c) => `- ${c.q} ${c.a}`)],
  /* Each piece an agent can take on its own (content/pieces). */
  ['Pieces', ofKind('piece')],
  /* Each job agents do, as the pieces and blueprints it uses (content/kits). */
  ['Types of blueprints', ofKind('kit')],
  /* Each team, with the use cases from the six jobs (content/teams). */
  ['Teams', ofKind('team')],
  /* One job run end to end for a company, two weeks on its own work first (content/desks, 29 Nov 2026). */
  ['Desks', ofKind('desk')],
  /* The comparisons, alternatives and glossary (content/reference.ts), each under its hub. */
  ['Compare', ofKind('compare', 'comparison')],
  ['Alternatives', ofKind('alternatives-hub', 'alternatives')],
  ['Glossary', ofKind('glossary', 'term')],
  ['Blueprints', ofKind('recipe')],
  ['Use cases', ofKind('use-cases', 'use-case')],
  ['Blog', ofKind('blog')],
  /* The guides, by the reader they serve (each post's hub), so an assistant reads the structure as well as the lines. */
  ...[...new Set(entries.filter((e) => e.kind === 'post').map((e) => e.article?.section).filter(Boolean))].map((hub) => [
    `Guides: ${hub}`,
    entries.filter((e) => e.kind === 'post' && e.article?.section === hub).map(link),
  ]),
  ['Trust', ofKind('agents', 'privacy', 'security', 'contact')],
  ['Optional', [
    `- [Every page as plain text](${SITE}/llms-full.txt): the words on every page above, in 1 file.`,
    ...llmsParts().map(([slug, title, n]) => `- [${title}, as plain text](${SITE}/llms/${slug}.txt): the words on its ${n} pages, in a file an assistant can read whole.`),
  ]],
]
/* The intro names every recipe, so it can't drift from the recipes the site has. */
for (const e of entries.filter((x) => x.kind === 'recipe'))
  if (!llms.intro.toLowerCase().includes(e.name.toLowerCase())) fail(`llms.txt: the intro (llms.intro in content/site.ts) doesn't name the recipe ${e.name}.`)
await writeFile(
  join(dist, 'llms.txt'),
  [
    '# Obsession',
    '',
    `> ${llms.summary}`,
    '',
    llms.intro,
    '',
    ...llmsSections.filter(([, links]) => links.length).flatMap(([heading, links]) => [`## ${heading}`, '', ...links, '']),
  ].join('\n'),
)

/* ---- blog/rss.xml: every post, newest first. Written only while the blog has a live post (content/blog/archive keeps
   the rest), so an archived blog leaves no feed behind. ---- */
const xml = (s) => esc(s).replace(/'/g, '&apos;')
const rfc822 = (iso) => new Date(`${iso}T09:00:00Z`).toUTCString()
if (postEntries.length) await mkdir(join(dist, 'blog'), { recursive: true })
if (postEntries.length) await writeFile(
  join(dist, 'blog', 'rss.xml'),
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">',
    '  <channel>',
    `    <title>${xml(blogUi.feedTitle)}</title>`,
    `    <link>${absolute('/blog')}</link>`,
    `    <description>${xml(blogPage.meta.description)}</description>`,
    '    <language>en-gb</language>',
    `    <atom:link href="${FEED}" rel="self" type="application/rss+xml" />`,
    ...(postEntries[0] ? [`    <lastBuildDate>${rfc822(postEntries[0].article.updated)}</lastBuildDate>`] : []),
    ...postEntries.map((e) =>
      [
        '    <item>',
        `      <title>${xml(e.article.headline)}</title>`,
        `      <link>${absolute(e.meta.path)}</link>`,
        `      <guid isPermaLink="true">${absolute(e.meta.path)}</guid>`,
        `      <pubDate>${rfc822(e.article.published)}</pubDate>`,
        `      <description>${xml(e.line)}</description>`,
        `      <category>${xml(e.article.section)}</category>`,
        ...e.article.authors.map((a) => `      <dc:creator>${xml(a.name)}</dc:creator>`),
        '    </item>',
      ].join('\n'),
    ),
    '  </channel>',
    '</rss>',
    '',
  ].join('\n'),
)

/* ---- llms-full.txt: every page's own words (the main element, without the nav and footer every page repeats), read
   from the HTML written above. The app screens are pictures of the product: their alt text stands in for them. ---- */
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])
const BLOCK = new Set(['address', 'article', 'aside', 'blockquote', 'dd', 'div', 'dl', 'dt', 'fieldset', 'figcaption', 'figure', 'footer', 'form', 'header', 'hr', 'legend', 'li', 'main', 'nav', 'ol', 'p', 'pre', 'section', 'summary', 'table', 'tr', 'ul', 'br', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'])
/* Forms are the capture's controls, not the page's words. */
const SKIP = new Set(['script', 'style', 'svg', 'template', 'noscript', 'form', 'select', 'textarea'])
const decode = (s) =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
const attr = (attrs, name) => attrs.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]
/* A hidden element is not the page's words, unless it's a panel the reader opens by picking a tab or a chip (Use cases,
   Who it's for, Every kind of): those carry data-llms="keep" and are read like the rest. A picture's invented example
   rows (the scene desks: an inbox, a log, a dock) carry data-llms="skip": the page reads as the picture's caption, not
   as log lines (the SEO council, 29 Nov 2026). */
const hiddenFromWords = (attrs) =>
  (/\shidden(=|\s|$)/.test(attrs) && !/\sdata-llms="keep"/.test(attrs)) || /\sdata-llms="skip"/.test(attrs)

function textOf(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/)?.[1] ?? html
  const src = main.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '')
  const out = []
  const stack = []
  let skip = 0
  for (const m of src.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>|([^<]+)/g)) {
    const [, close, rawName, attrs = '', selfClose, text] = m
    if (text !== undefined) {
      if (!skip) out.push(decode(text).replace(/\s+/g, ' '))
      continue
    }
    const name = rawName.toLowerCase()
    if (close) {
      /* A skipped element sits on the stack as !name, so its own closing tag must find it too. */
      const i = stack.findLastIndex((n) => n === name || n === '!' + name)
      if (i === -1) continue
      const popped = stack.splice(i)
      skip -= popped.filter((n) => n.startsWith('!')).length
      if (BLOCK.has(name) && !skip) out.push('\n')
      continue
    }
    const hidden = SKIP.has(name) || /\saria-hidden="true"/.test(attrs) || hiddenFromWords(attrs)
    /* An app screen (role="img") reads as its description; a heading with its own label reads as the label. */
    const pictured = /\srole="img"/.test(attrs) && attr(attrs, 'aria-label')
    const labelled = /^h[1-6]$/.test(name) && attr(attrs, 'aria-label')
    if (!skip) {
      /* A list item that opens with a block (a heading, a paragraph) keeps its marker on the block's own line. */
      if (BLOCK.has(name)) {
        if (out[out.length - 1] !== '- ') out.push('\n')
      }
      else if (out.length && !/\s$/.test(out[out.length - 1])) out.push(' ')
      if (/^h[1-6]$/.test(name)) out.push('#'.repeat(Number(name[1])) + ' ')
      if (name === 'li') out.push('- ')
      if (name === 'img' && attr(attrs, 'alt')) out.push(`[Image: ${decode(attr(attrs, 'alt'))}]`)
      if (pictured) out.push(`[Image: ${decode(attr(attrs, 'aria-label'))}]`)
      if (labelled) out.push(decode(attr(attrs, 'aria-label')))
    }
    if (VOID.has(name) || selfClose) continue
    const skipping = hidden || pictured || labelled
    stack.push(skipping ? '!' + name : name)
    if (skipping) skip++
  }
  return out
    .join('')
    .split('\n')
    .map((l) => l.replace(/\s+/g, ' ').trim())
    .filter((l, i, all) => l && !/^(- |#+ )$/.test(l) && !(l === all[i - 1]))
    .join('\n')
    .replace(/\n(#+ )/g, '\n\n$1')
    .trim()
}

/* How many h2s a reader sees on a page: those outside the app screens (role="img", read as their description) and
   outside anything hidden. llms-full.txt must carry every one of them as a "## " line. */
function visibleH2s(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*)<\/main>/)?.[1] ?? html
  const src = main.replace(/<!--[\s\S]*?-->/g, '').replace(/<(script|style)\b[\s\S]*?<\/\1>/gi, '')
  const stack = []
  let n = 0
  for (const [, close, rawName, attrs = '', selfClose] of src.matchAll(/<(\/?)([a-zA-Z][\w-]*)([^>]*?)(\/?)>/g)) {
    const name = rawName.toLowerCase()
    if (close) {
      const i = stack.findLastIndex((s) => s.name === name)
      if (i !== -1) stack.splice(i)
      continue
    }
    const out = /\srole="img"/.test(attrs) || /\saria-hidden="true"/.test(attrs) || hiddenFromWords(attrs) || SKIP.has(name)
    if (name === 'h2' && !out && !stack.some((s) => s.out)) n++
    if (VOID.has(name) || selfClose) continue
    stack.push({ name, out })
  }
  return n
}

const full = [
  '# Obsession: every page as plain text',
  '',
  `> ${llms.summary}`,
  '',
  `The words on every page of ${SITE}, page by page. The short guide is ${SITE}/llms.txt.`,
  '',
]
/* Every page's answer (meta.answer, the line llms.txt and the JSON-LD give for it) opens with words the page shows: its
   first sentence must be in the page's own text, so an assistant that quotes it quotes the page. The privacy notice
   opens with the notice instead. James's 2 use case pages (src/legacy/james) are his words as he wrote them, so the answer
   the head gives for them (JSON-LD, llms.txt) is not a line of theirs. */
const letters = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
const firstSentence = (s) => s.match(/^.+?[.!?](?=\s|$)/)?.[0] ?? s
const parts = new Map()
for (const { e, app } of rendered) {
  const text = textOf(app)
  if (e.kind !== 'privacy' && !isJamesPath(e.meta.path) && !letters(text).includes(letters(firstSentence(e.meta.answer))))
    fail(`${e.meta.path}: the first sentence of meta.answer isn't on the page (make the hero's sub open with it).`)
  const sections = text.split('\n').filter((l) => l.startsWith('## ')).length
  const h2s = visibleH2s(app)
  if (sections < h2s) fail(`${e.meta.path}: llms-full.txt carries ${sections} of the page's ${h2s} sections (textOf in scripts/prerender.mjs).`)
  const page = ['---', '', `Page: ${e.meta.title}`, `URL: ${absolute(e.meta.path)}`, `In short: ${e.meta.answer}`, '', text, '']
  full.push(...page)
  const [slug, title] = partOf(e)
  if (!parts.has(slug)) parts.set(slug, { title, lines: [`# Obsession: ${title.charAt(0).toLowerCase() + title.slice(1)}, as plain text`, '', `> ${llms.summary}`, '', `Part of ${SITE}/llms-full.txt. The short guide is ${SITE}/llms.txt.`, ''] })
  parts.get(slug).lines.push(...page)
}
await writeFile(join(dist, 'llms-full.txt'), full.join('\n'))
await mkdir(join(dist, 'llms'), { recursive: true })
for (const [slug, { lines }] of parts) await writeFile(join(dist, 'llms', `${slug}.txt`), lines.join('\n'))

/* ---- Checks ---- */
const titles = new Map()
const descriptions = new Map()
for (const { e, app } of rendered) {
  const where = e.meta.path
  const h1s = app.match(/<h1[\s>]/g)?.length ?? 0
  if (h1s !== 1) warn(`${where}: ${h1s} h1 elements (the page should have exactly 1).`)
  /* Every image says what it shows: search engines and AI answers read the alt text, not the picture. An empty alt
     counts as missing (Bing's Site Scan flagged the nav card's alt="" on 79 pages, 28 Oct 2026). */
  for (const img of app.match(/<img\b[^>]*>/g) ?? [])
    if (!/\salt="[^"]*\S[^"]*"/.test(img)) fail(`${where}: an image has no alt text (${img.match(/\ssrc="([^"]*)"/)?.[1] ?? 'no src'}). Say what it shows.`)
  const t = e.meta.title.length
  const d = e.meta.description.length
  if (t < 55 || t > 60) warn(`${where}: title is ${t} characters (55 to 60).`)
  if (d < 140 || d > 155) warn(`${where}: description is ${d} characters (140 to 155).`)
  if (titles.has(e.meta.title)) fail(`${where} and ${titles.get(e.meta.title)} share the title "${e.meta.title}".`)
  if (descriptions.has(e.meta.description)) fail(`${where} and ${descriptions.get(e.meta.description)} share a description.`)
  titles.set(e.meta.title, where)
  descriptions.set(e.meta.description, where)
  if (!existsSync(join(dist, e.meta.ogImage.slice(1)))) fail(`${where}: the share image ${e.meta.ogImage} is missing (scripts/og.mjs).`)
  try {
    const data = JSON.parse(jsonLdScript(e))
    if (!Array.isArray(data['@graph']) || data['@context'] !== 'https://schema.org') throw new Error('no @graph')
  } catch (err) {
    fail(`${where}: the JSON-LD does not parse (${err.message}).`)
  }
}

/* A post's address is its slug, and its file is named for it (content/registry.ts). */
for (const e of postEntries) {
  const slug = e.meta.path.split('/').pop()
  if (postFileOf[slug] !== slug) fail(`${e.meta.path}: the post's slug and its file's name differ (src/content/blog/${postFileOf[slug]}.ts).`)
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(`${e.meta.path}: a post's slug is lower case words joined by single hyphens.`)
}

/* A post's sources are what its text links to, each listed once with its own date (lib/sources). */
for (const p of posts) {
  const { fails, warns } = sourceProblems(p)
  for (const m of fails) fail(`/blog/${p.slug}: ${m}`)
  for (const m of warns) warn(`/blog/${p.slug}: ${m}`)
}

/* A reference page's address ends in its file's name, and its sources are what its text links to (lib/sources). */
for (const r of references) {
  const where = r.meta.path
  if (refFileOf[where]?.split('/').pop() !== where.split('/').pop()) fail(`${where}: the page's address and its file's name differ (src/content/${refFileOf[where]}.ts).`)
  const { fails, warns } = sourceProblems(r)
  for (const m of fails) fail(`${where}: ${m}`)
  for (const m of warns) warn(`${where}: ${m}`)
}

/* The browser never loads a screen to see whose workspace it shows, so components/workspace.ts lists the agency ones:
   every screen that says "Your agency" must be on it. */
for (const [key, html] of screenFiles()) {
  const [workspace, name] = key.split('/')
  if (workspace === 'agency' && html.includes('Your agency') && !AGENCY_SCREENS.has(name))
    fail(`The ${name} screen is drawn for an agency: add it to AGENCY_SCREENS in src/components/workspace.ts.`)
}

/* Every internal link lands on a page, a redirect or a file. */
const known = new Set(entries.map((e) => e.meta.path))
const redirects = existsSync(join(dist, '_redirects'))
  ? (await readFile(join(dist, '_redirects'), 'utf8'))
      .split('\n')
      .map((l) => l.trim().split(/\s+/)[0])
      .filter((s) => s && !s.startsWith('#'))
  : []
const redirected = (p) => redirects.some((r) => (r.endsWith('/*') ? p.startsWith(r.slice(0, -1)) || p === r.slice(0, -2) : r === p))
for (const { e, app } of rendered) {
  for (const [, href] of app.matchAll(/\shref="(\/[^"#?]*)/g)) {
    const p = href.length > 1 ? href.replace(/\/$/, '') : href
    if (known.has(p) || redirected(p) || existsSync(join(dist, p.slice(1)))) continue
    warn(`${e.meta.path}: links to ${href}, which has no page.`)
  }
}

/* The privacy notice names its controller: the founders supply the registered name and address before it ships. Until
   then the notice gives only its contact line. A bracketed placeholder on any page fails the build. */
if (!CONTROLLER) warn('/privacy: no controller named yet (CONTROLLER in content/site.ts). The founders supply the registered name and address before the site ships.')
for (const { e, app } of [...rendered, { e: notFound, app: await render('/404') }])
  if (/\[(registered|company name|address|placeholder|todo)[^\]]*\]/i.test(app)) fail(`${e.meta.path}: a bracketed placeholder is on the page.`)

await rm(server, { recursive: true, force: true })

/* The site's whole stylesheet, without the rules no page uses (scripts/purge-css.mjs): each page's copy is cut from it. */
const purged = await purgeCss(dist, siteSheet)
if (purged) notes.push(`css: ${purged.to}, ${Math.round(purged.before / 1024)} KB to ${Math.round(purged.after / 1024)} KB (${purged.dropped} unused rules dropped).`)

/* Then each page carries its styles in its own head, in the same order (the site's, then its screens'), so its first
   paint waits for the page alone and never for another request. Each is trimmed again, to the rules the page itself can
   use: those its HTML names, or the code it loads (its chunks, from Vite's manifest) can set. The site's whole sheet
   stays a file, named on the page's copy (data-site), for a page reached client side (lib/siteStyles.ts); the screens'
   sheets stay files for the same reason (components/screens.ts). */
const chunksOf = (key, into = new Set()) => {
  const m = manifest[key]
  if (!m || into.has(m.file)) return into
  into.add(m.file)
  for (const i of m.imports ?? []) chunksOf(i, into)
  return into
}
const appChunks = chunksOf('index.html')
/* The waitlist card is code the app loads on demand, once a reader touches a form (components/CaptureForm), so it is
   never one of a page's static imports. Its styles still have to be in the head of every page whose code can open it,
   or the card would arrive unstyled: its class names count for each such page. */
const cardKey = 'src/components/JoinCard.tsx'
const opensCard = (chunks) => Object.values(manifest).some((m) => chunks.has(m.file) && m.dynamicImports?.includes(cardKey))
const chunkTokens = new Map()
const tokensOfChunk = async (file) => {
  if (!chunkTokens.has(file)) chunkTokens.set(file, tokensOf(await readFile(join(dist, file), 'utf8')))
  return chunkTokens.get(file)
}
const files = new Map()
const fileText = async (href) => {
  if (!files.has(href)) {
    const css = await readFile(join(dist, href.slice(1)), 'utf8')
    if (/<\/style/i.test(css)) fail(`${href} cannot be written inside a style element.`)
    files.set(href, css)
  }
  return files.get(href)
}
const sheetLink = /\s*<link rel="stylesheet" crossorigin href="(\/assets\/[\w.-]+\.css)">/g
const siteHref = purged ? `/assets/${purged.to}` : `/assets/${siteSheet}`
/* A page's code that Vite loads names the site's sheet as something to load first (scripts/purge-css.mjs renames it
   there too). It is already in the page, so a disabled link under that name tells Vite's loader so. It names the file
   that exists, because some browsers fetch a disabled link anyway. */
const siteMark = `<link rel="stylesheet" href="${siteHref}" disabled />`
const sizes = []
for (const [path, f] of [...entries.map((e) => [e.meta.path, fileFor(e.meta.path)]), ['/404', join(dist, '404.html')]]) {
  const html = await readFile(f, 'utf8')
  const links = [...html.matchAll(sheetLink)].map((m) => m[1])
  if (links[0] !== siteHref) fail(`${relative(dist, f)}: its first stylesheet is not the site's.`)
  const chunks = new Set(appChunks)
  if (!manifest[routeFile(path)]) fail(`${path}: no chunk in the build for ${routeFile(path)}.`)
  chunksOf(routeFile(path), chunks)
  if (opensCard(chunks)) chunksOf(cardKey, chunks)
  const tokens = tokensOf(html)
  for (const c of chunks) for (const t of await tokensOfChunk(c)) tokens.add(t)
  const [site, ...screens] = await Promise.all(links.map(async (href) => purge(await fileText(href), tokens).css))
  sizes.push(site.length + screens.join('').length)
  const styles = `\n    <style data-site="${siteHref}">${site}</style>${screens.length ? `\n    <style>${screens.join('\n')}</style>` : ''}\n    ${siteMark}`
  let first = true
  await writeFile(f, html.replace(sheetLink, () => (first ? ((first = false), styles) : '')))
}
notes.push(`styles written into each page: ${Math.round(Math.min(...sizes) / 1024)} to ${Math.round(Math.max(...sizes) / 1024)} KB.`)

for (const n of [...new Set(notes)]) console.warn(`  note: ${n}`)
if (problems.length) {
  for (const p of problems) console.error(`  error: ${p}`)
  throw new Error(`The prerender found ${problems.length} problem${problems.length > 1 ? 's' : ''}.`)
}
console.log(
  `Prerendered ${rendered.length} pages (${postEntries.length} posts) and 404.html into ${relative(root, dist)}/, with sitemap.xml, robots.txt, llms.txt, llms-full.txt${postEntries.length ? ' and blog/rss.xml' : ' (blog archived: no feed)'}.`,
)
