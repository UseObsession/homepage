import type { BlogPost } from './types'

/* Wave 2, 7 Dec 2026 (_research/seo/gsc-trends-6dec/PLAN.md, post 8; WRITER_BRIEF_WAVE2.md, writer B). Primary "agentic
   browser"; also "agentic browsers", "agentic browsers list", "agentic browser open source", "free agentic browser"
   (Google suggestions, US and UK, 7 Dec 2026, wave2/autocomplete_wave2_7dec.json). Page one on 7 Dec is security vendors
   and one list; nobody splits the browsers a person uses from the browsers an agent runs alone in the cloud.
   Readers: developers and operators choosing a browser for an agent, and people curious about Comet or ChatGPT's browser.
   /blog/best-browser-for-ai-agents keeps the cloud browser best-of, /blog/best-ai-browser-agents the agents and
   /blog/browser-automation-tools-for-ai-agents the libraries; this guide links all three and owns the category word.
   Every product is described only from its own pages, checked 7 Dec 2026: Perplexity's Comet page (Mac, Windows, iOS,
   Android) and its launch post (free to everyone; an assistant in every tab); OpenAI's help pages (ChatGPT Atlas
   "retired"; ChatGPT Work's cloud browser on ChatGPT's own computer, paid plans except Free and Go), the Atlas launch post
   (21 Oct 2025, the prompt injection warning) and the dots page (29 Sep 2026, its own cloud computer and browser);
   Microsoft's Copilot in Edge page (Cowork in preview, sign-in, free allowance, Microsoft 365 for higher limits; the page
   no longer says "Copilot Mode"); Google's posts of 28 Jan 2026 (auto browse in preview, US, Google AI Pro and Ultra) and
   12 May 2026 (Android, US); Opera Neon's page ($19.90 a month); Fellou's page (no price); BrowserOS's page and GitHub
   (free, AGPL-3.0, 14.6k stars); Anthropic's Claude in Chrome help page; Dia's page (free; describes summaries and answers,
   no tasks on sites). Developer side: Browserbase home and pricing, Browser Use pricing and GitHub (MIT, 122.9k stars),
   Kernel's Series B post (1 Dec 2026) and pricing docs, Steel home, pricing and GitHub (Apache-2.0), Hyperbrowser home and
   pricing, Anchor home and pricing, Vercel Labs' agent-browser on GitHub (Apache-2.0). The risk: Brave's
   research of 20 Aug 2025 and CrowdStrike's page of 29 Jul 2026. Obsession's figures from src/content/prices.ts and
   pricing.json v2026-11-22.3 (browser $0.10 an hour, home connection included; inbox $0.50 a month, 3 on Free; US number
   $2 a month; text $0.015; events $5 per million, 100,000 on Free; Free includes 10 browser hours; plans Free, $20, $99,
   $499). Calls as pages/developers.ts writes them. portal.supplier.example is invented. No dashes. */

const COMET = 'https://www.perplexity.ai/comet'
const COMET_FREE = 'https://www.perplexity.ai/hub/blog/comet-is-now-available-to-everyone-worldwide'
const ATLAS_HELP = 'https://help.openai.com/en/articles/12591856-chatgpt-atlas-release-notes'
const ATLAS_LAUNCH = 'https://openai.com/index/introducing-chatgpt-atlas/'
const OPENAI_CLOUD = 'https://help.openai.com/en/articles/20001280-using-cloud-browser-in-chatgpt'
const DOTS = 'https://openai.com/index/introducing-dots/'
const EDGE = 'https://explore.microsoft.com/en-us/edge/copilot-mode'
const CHROME_JAN = 'https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/'
const CHROME_ANDROID = 'https://blog.google/products-and-platforms/products/chrome/bringing-chrome-ai-to-android/'
const NEON = 'https://www.operaneon.com/'
const FELLOU = 'https://fellou.ai/'
const BROWSEROS = 'https://www.browseros.com/'
const BROWSEROS_GH = 'https://github.com/browseros-ai/BrowserOS'
const CLAUDE_CHROME = 'https://support.claude.com/en/articles/12012173-getting-started-with-claude-in-chrome'
const DIA = 'https://www.diabrowser.com/'
const BB = 'https://www.browserbase.com/'
const BB_PRICING = 'https://www.browserbase.com/pricing'
const BU_PRICING = 'https://browser-use.com/pricing'
const BU_GH = 'https://github.com/browser-use/browser-use'
const KERNEL_B = 'https://www.kernel.sh/blog/series-b-announcement'
const KERNEL_DOCS = 'https://www.kernel.sh/docs/info/pricing'
const STEEL = 'https://steel.dev/'
const STEEL_PRICING = 'https://steel.dev/pricing'
const STEEL_GH = 'https://github.com/steel-dev/steel-browser'
const HB = 'https://www.hyperbrowser.ai/'
const HB_PRICING = 'https://www.hyperbrowser.ai/pricing'
const ANCHOR = 'https://anchorbrowser.io/'
const ANCHOR_PRICING = 'https://anchorbrowser.io/pricing'
const AGENT_BROWSER = 'https://github.com/vercel-labs/agent-browser'
const CROWDSTRIKE = 'https://www.crowdstrike.com/en-us/cybersecurity-101/browser-security/ai-browser/'
const BRAVE = 'https://brave.com/blog/comet-prompt-injection/'

export const post: BlogPost = {
  slug: 'agentic-browsers',
  title: 'Agentic browsers: the ones people use, and the cloud browsers developers give AI agents',
  dek: 'Comet, Copilot in Edge, Chrome’s auto browse and Opera Neon put an agent inside the browser you use. Browserbase, Browser Use, Kernel and Steel run browsers in the cloud for agents working alone. Both kinds, as listed on 7 December 2026.',
  metaTitle: 'Agentic browsers: 14 compared for people and developers',
  description:
    'Agentic browsers compared: Comet, Copilot in Edge and Chrome auto browse for people; Browserbase, Browser Use, Kernel and Steel for developers’ agents.',
  answer:
    'An agentic browser is a browser an AI agent operates, inside a person’s browser like Perplexity Comet or alone in the cloud like Browserbase and Browser Use. For an agent that works behind logins for days, Obsession adds an inbox and a phone number to a cloud browser that stays signed in, at $0.10 a browser hour.',
  primaryKeyword: 'agentic browser',
  keywords: ['agentic browsers', 'agentic browsers list', 'agentic browser open source', 'free agentic browser'],
  category: 'Work behind logins',
  order: 2,
  published: '2026-12-07',
  updated: '2026-12-07',
  readingMinutes: 13,
  authors: [
    { name: 'Seun Akinniranye', role: 'Cofounder' },
    { name: 'James Akinniranye', role: 'Cofounder' },
  ],
  hero: {
    art: {
      kind: 'sides',
      title: 'Two kinds of agentic browser',
      rows: [
        {
          name: 'Browsers people use',
          who: 'Comet, Edge, Chrome, Opera Neon',
          nodes: ['You', 'Agent in your browser', 'Your own accounts'],
          links: ['ask', 'acts in'],
        },
        {
          name: 'Cloud browsers agents run',
          who: 'Browserbase, Browser Use, Kernel, Steel',
          nodes: ['Your code', 'Agent in a cloud browser', 'Any website'],
          links: ['starts', 'works on'],
        },
        {
          name: 'An agent with its own identity',
          who: 'Obsession',
          nodes: ['Your agent', 'Browser, inbox, number', 'Logins you give it'],
          links: ['runs', 'signs in with'],
          lit: 1,
          ours: true,
        },
      ],
      foot: 'In a person’s browser the agent acts in that person’s session. A cloud browser belongs to the agent, with its own logins.',
    },
  },

  blocks: [
    {
      kind: 'p',
      text: 'An agentic browser is a web browser that an AI agent operates. The agent reads the page, decides the next step, then clicks, types or scrolls until the task is done. Typical tasks are comparing flights, filling in a form or downloading a report from a supplier’s portal. The name covers two different products, and the right choice depends on which kind your job needs.',
    },
    {
      kind: 'p',
      text: 'The first kind is a browser a person uses every day, with an assistant inside that can take over a task. Perplexity Comet, Copilot in Edge, Chrome’s auto browse, Opera Neon, Fellou and the open source BrowserOS work this way. The second kind runs on a provider’s servers for an AI agent working alone, started and steered by code. Browserbase, Browser Use, Kernel, Steel, Hyperbrowser and Anchor sell that kind.',
    },
    {
      kind: 'p',
      text: 'OpenAI has moved from the first kind to the second. [Its help centre](' +
        ATLAS_HELP +
        ') says ChatGPT Atlas “has been retired and no longer receives updates”. ChatGPT Work now gives tasks to [a cloud browser](' +
        OPENAI_CLOUD +
        ') on “a separate computer in the cloud”, with sign-ins kept apart from your personal browser. OpenAI’s [dots](' +
        DOTS +
        '), launched on 29 September 2026, also work in their own browser.',
    },
    {
      kind: 'p',
      text: 'Obsession gives an AI agent its own cloud browser that stays signed in, with an inbox and a phone number beside it under one identity. It suits agents that work behind logins for days. Every other product is described from its own pages as of 7 December 2026.',
    },

    { kind: 'h2', id: 'picks', text: 'Agentic browsers, by job' },
    {
      kind: 'list',
      items: [
        '**Best for an agent that works behind logins for days:** Obsession, because its [cloud browser](/browser) keeps its logins and the same persona’s inbox and number receive the sign-in codes.',
        '**Best free browser for one person’s errands:** Perplexity Comet, because it is free on Mac, Windows, iOS and Android and its assistant can act in any tab.',
        '**Best inside subscriptions you already pay for:** Chrome’s auto browse or Copilot in Edge, because each works in the browser your team already uses.',
        '**Best for cheap browsers at volume:** Browser Use or Kernel, because both list about $0.06 a browser hour and Kernel charges nothing while a browser sits idle.',
        '**Best open source:** BrowserOS for a desktop browser your coding agents drive, Browser Use for the agent and Steel for a browser service your code calls, which you can run yourself.',
      ],
    },

    { kind: 'h2', id: 'how-it-works', text: 'How an agentic browser works' },
    {
      kind: 'p',
      text: 'Every agentic browser runs the same loop. The model receives the page as a screenshot, as the page’s code or as its accessibility tree. That tree is a text outline of every button, link and field. It picks one action, the browser carries it out, and the model reads the new page before choosing the next.',
    },
    {
      kind: 'p',
      text: 'What separates the two kinds is whose browser it is. In a browser a person uses, the agent acts inside that person’s session, with their cookies and saved passwords, while they watch and can take over. A cloud browser belongs to the agent. Code starts it, it keeps its own logins, and it runs when nobody is watching, one at a time or hundreds at once.',
    },
    {
      kind: 'table',
      caption: 'The two kinds of agentic browser, side by side',
      cols: ['Question', 'A browser a person uses', 'A cloud browser an agent runs'],
      rows: [
        ['Who starts the task', 'You, by asking in a side panel', 'Your code, or a schedule'],
        ['Whose logins it uses', 'Yours, in your own session', 'Its own, kept between runs'],
        ['Where it runs', 'On your computer or phone', 'On the provider’s servers'],
        ['Who watches', 'You, and you can take over', 'Nobody, unless you open a live view'],
        ['How it scales', 'One person, one browser', 'Hundreds of browsers at once'],
        ['Examples', 'Comet, Copilot in Edge, Chrome’s auto browse', 'Browserbase, Browser Use, Kernel, Steel'],
      ],
    },

    { kind: 'h2', id: 'people', text: 'The agentic browsers people use' },
    {
      kind: 'list',
      items: [
        '**Perplexity Comet** is free on Mac, Windows, iOS and Android. [Its page](' +
          COMET +
          ') shows the Comet Assistant drafting emails, building a study plan and shopping for an office chair. [Perplexity’s launch post](' +
          COMET_FREE +
          ') says every new tab has an assistant that can “take any action on your behalf”.',
        '**Copilot in Edge** is Microsoft’s. [Its page](' +
          EDGE +
          ') says that with Cowork, in preview, Copilot “can browse and take actions for you in Microsoft Edge”, and you can take control at any time. It has a free usage allowance, and higher limits come with a Microsoft 365 subscription.',
        '**Chrome’s auto browse** is part of Gemini in Chrome. [Google’s post of 28 January 2026](' +
          CHROME_JAN +
          ') launched it in preview for US subscribers to Google AI Pro and Ultra, for jobs such as comparing hotel prices, filling in forms and managing subscriptions. With your permission it uses Google Password Manager, and it pauses for your confirmation before a purchase or a social post. On 12 May 2026 it [came to Android](' +
          CHROME_ANDROID +
          ') in the US.',
        '**Opera Neon** costs $19.90 a month, which [Opera says](' +
          NEON +
          ') switches on its agent features. Neon describes itself as a browser “built to act”, with agents for browsing, research and documents.',
        '**Fellou** calls itself an “Agentic AI Browser”. [Its page](' +
          FELLOU +
          ') describes plans you can review before they run, research across logged-in sites such as Reddit, and a Computer Use feature for apps on your computer. It lists no price.',
        '**BrowserOS** is free and open source. [Its page](' +
          BROWSEROS +
          ') describes agents from Claude Code or Codex working signed in as you, in their own tabs, while you watch.',
        '**Claude in Chrome** is an extension that turns Google Chrome into an agentic browser. [Anthropic’s help page](' +
          CLAUDE_CHROME +
          ') says it lets Claude “read, click, and navigate websites alongside you”, on paid plans, in Chrome only.',
        '**Dia**, from The Browser Company, is an AI browser for work and free to download. [Its page](' +
          DIA +
          ') describes a morning brief, answers drawn from Slack, Notion and Teams, and decks built from your context. It doesn’t describe the browser carrying out tasks on sites.',
      ],
    },

    { kind: 'h2', id: 'agents', text: 'The cloud browsers AI agents run alone' },
    {
      kind: 'list',
      items: [
        '**Browserbase** runs “35m+ browser sessions a month across 10,000 customers”, according to [its home page](' +
          BB +
          '). [Its pricing](' +
          BB_PRICING +
          ') starts with a Free plan of 1 browser hour. Developer is $20 a month with 100 hours, then $0.12 an hour, and Startup is $99 with 500 hours, then $0.10. Proxy traffic past the included amount is $12 or $10 a GB.',
        '**Browser Use** [charges](' +
          BU_PRICING +
          ') $0.06 a browser hour with no subscription, and $5 a GB for traffic through home connections. [Its browser agent](' +
          BU_GH +
          ') is open source under the MIT licence, with 122.9k stars on GitHub.',
        '**Kernel** [raised $60M on 1 December 2026](' +
          KERNEL_B +
          '), led by Lightspeed, for browsers that start in under 30 ms and stay logged in across tasks. [Its docs](' +
          KERNEL_DOCS +
          ') price a headless browser (one with no visible window) at about $0.06 an hour and one with a full screen at about $0.48. Idle time costs nothing.',
        '**Steel** is an open source cloud browser for AI agents, according to [its home page](' +
          STEEL +
          '), and its profiles keep a browser signed in between runs. [Its pricing](' +
          STEEL_PRICING +
          ') has Launch at $0.10 an hour and $10 a GB with 15-minute sessions, and Scale at $250 a month, $0.08 an hour and 1-hour sessions.',
        '**Hyperbrowser** [saves logins between runs](' +
          HB +
          ') and [charges](' +
          HB_PRICING +
          ') $0.10 a browser hour and $10 a GB on every plan from $0 to $100 a month.',
        '**Anchor** describes “a cloud-hosted browser that allows AI agents to interact with the web just like a human would” on [its home page](' +
          ANCHOR +
          '). [Its plans](' +
          ANCHOR_PRICING +
          ') run on credits, from Free to $50, $500 and $2,000 a month, with logged-in browsers from the $50 Starter plan.',
      ],
    },
    {
      kind: 'p',
      text: '[The best browser for AI agents](/blog/best-browser-for-ai-agents) compares these cloud browsers on price and logins. [The best AI browser agents](/blog/best-ai-browser-agents) compares the agents that drive them, and [browser automation tools for AI agents](/blog/browser-automation-tools-for-ai-agents) covers Playwright, Puppeteer and the other libraries underneath.',
    },

    { kind: 'h2', id: 'compared', text: 'Agentic browsers compared', compare: true },
    {
      kind: 'p',
      text: 'We make Obsession, so every other option is described from its provider’s own pages as of 7 December 2026. Prices are in US dollars before tax.',
    },
    {
      kind: 'table',
      compare: true,
      caption: 'Agentic browsers, from each provider’s own pages, as listed on 7 December 2026',
      cols: ['Option', 'What it does well', 'Price', 'Where it stops', 'Best for'],
      rows: [
        [
          'Obsession (ours): [Browser](/browser), [Email](/email), [Phone](/phone), [Work behind logins](/blueprints/work-behind-logins)',
          'A cloud browser that keeps its logins, an inbox and a number for codes, every page in one event log',
          'Free, then $20, $99 or $499 a month; usage per piece',
          'A browser for agents, with no desktop app for a person; signs in only with logins you provide',
          'Agents that work behind logins for days',
        ],
        ['Perplexity Comet', 'An assistant in every tab that can act for you', 'Free', 'Works inside one person’s browser', 'Research and errands'],
        ['Copilot in Edge', 'Cowork browses and acts in Edge; you can take over', 'Free allowance; higher limits with Microsoft 365', 'Cowork is in preview', 'People in Edge and Microsoft 365'],
        ['Chrome auto browse', 'Multi-step tasks in Chrome; uses Google Password Manager with permission', 'Google AI Pro or Ultra', 'Launched in the US; pauses before a purchase', 'Google AI subscribers'],
        ['Opera Neon', 'Agents for browsing, research and documents', '$19.90 a month', 'Agent features need the subscription', 'A desktop browser built around agents'],
        ['Fellou', 'Plans you review; research across logged-in sites', 'No price on its page', 'Its page lists no price or platforms', 'Research across many sites'],
        ['BrowserOS', 'Open source (AGPL-3.0); coding agents work in their own tabs', 'Free', 'Runs on your computer, signed in as you', 'Claude Code and Codex users'],
        ['ChatGPT cloud browser', 'Runs on ChatGPT’s own computer; keeps its own sign-ins', 'Paid ChatGPT plans, not Free or Go', 'Asks before payments; you take over when stuck', 'Tasks handed to ChatGPT Work'],
        ['Browserbase', '35m+ sessions a month; a managed fleet', '$20 or $99 a month with hours; $0.10 to $0.12 an hour after', 'Free plan: 1 browser hour', 'Teams that want a managed fleet'],
        ['Browser Use', 'Open source agent (MIT); low price per hour', '$0.06 an hour; $5 a GB home traffic', '10 browsers at once to start', 'Agents at volume'],
        ['Kernel', 'No charge for idle time; logins kept across tasks', 'About $0.06 an hour headless, $0.48 with a screen; plans $0 to $200', 'Up to 150 browsers at once on Start-Up', 'Agents that wait between steps'],
        ['Steel', 'Open source browser API (Apache-2.0); profiles keep sign-ins', '$0.10 an hour; Scale $250 a month at $0.08', '15-minute sessions on Launch, 1 hour on Scale', 'Self-hosting, or a managed API'],
        ['Hyperbrowser', 'Saves logins between runs', '$0.10 an hour, $10 a GB; plans $0 to $100', 'Free plan runs 1 browser at a time', 'Automation and data fleets'],
        ['Anchor', 'Logged-in browsers for agents that use a computer', 'Credits: Free, then $50, $500 or $2,000 a month', 'Logged-in browsers start on Starter', 'Agents that need sign-in handled'],
      ],
    },

    { kind: 'h2', id: 'free-open-source', text: 'Free and open source agentic browsers' },
    {
      kind: 'p',
      text: 'Comet is free to download and use, Copilot in Edge has a free allowance, and BrowserOS is free. On the developer side, free means starting credit. Browserbase includes 1 browser hour and Kernel $5 a month. Hyperbrowser gives 5,000 credits, Steel $30 once, and Obsession’s Free plan 10 browser hours.',
    },
    {
      kind: 'list',
      items: [
        '**BrowserOS** (AGPL-3.0) is a desktop browser for macOS, Windows and Linux, with 14.6k stars on [GitHub](' +
          BROWSEROS_GH +
          '). Your coding agent drives it while you watch.',
        '**Browser Use** (MIT) is the agent library: give it a task in words and it drives a browser step by step.',
        '**Steel Browser** (Apache-2.0) is a browser API you can run yourself in Docker, with its code on [GitHub](' +
          STEEL_GH +
          ').',
        '**agent-browser** (Apache-2.0), from Vercel Labs, is a command-line tool, open source on [GitHub](' +
          AGENT_BROWSER +
          '). It lets an agent open pages, read them as an accessibility tree and click elements from the shell.',
        '**Fellou’s** Eko 2.0 framework, for building custom agents, is open source. Its page doesn’t describe the Fellou browser itself as open source.',
      ],
    },

    { kind: 'h2', id: 'choose', text: 'How to choose an agentic browser by job' },
    {
      kind: 'p',
      text: 'Three facts decide it: whose logins the agent will use, whether a person watches each run, and whether the job ends today or comes back next week. A browser you use suits a task you would otherwise do yourself. A cloud browser suits a job that runs on a schedule, for many accounts, with nobody at the screen.',
    },
    {
      kind: 'table',
      caption: 'Agentic browsers matched to the job',
      cols: ['The job', 'The kind', 'Start with'],
      rows: [
        ['Research and errands in your own accounts', 'A browser you use', 'Comet, Copilot in Edge, Chrome’s auto browse'],
        ['A coding agent checking your own app as you build it', 'A browser on your computer', 'BrowserOS, agent-browser, Claude in Chrome'],
        ['An agent inside your product, for many users', 'A cloud browser', 'Browser Use, Browserbase, Kernel, Hyperbrowser, Steel'],
        ['A supplier portal, carrier site or client account, worked for weeks', 'A cloud browser with its own logins, inbox and number', 'Obsession'],
        ['A trial or sign-up that sends codes by email and text', 'A cloud browser with an inbox and number', 'Obsession'],
      ],
    },

    { kind: 'h2', id: 'prompt-injection', text: 'Prompt injection: when a page gives the agent orders' },
    {
      kind: 'p',
      text: 'An agent reads everything on a page, including text a person can’t see. Prompt injection is an instruction hidden in that text, which the agent then follows as though you had asked. [CrowdStrike’s explainer](' +
        CROWDSTRIKE +
        '), published on 29 July 2026, says AI models in browsers are vulnerable to it. A malicious site can make the AI reveal stored information or take actions you never authorised.',
    },
    {
      kind: 'p',
      text: 'In August 2025, [Brave’s security researchers showed](' +
        BRAVE +
        ') how it could work in Comet. A hidden Reddit comment told the assistant to find the user’s email address, request a sign-in code and read that code from the user’s Gmail. Brave’s diagnosis was that “the AI treats everything as user requests”. Its fixes were to treat page content as untrusted, ask the user before sensitive actions, and keep agent browsing apart from everyday browsing. Brave later updated its post to say Perplexity’s fix was incomplete.',
    },
    {
      kind: 'p',
      text: 'The vendors write the same about their own products. OpenAI’s [Atlas launch post](' +
        ATLAS_LAUNCH +
        ') warned that agents are “susceptible to hidden malicious instructions”, and Anthropic’s help page calls Claude in Chrome “still risky” even with its safety checks. Chrome’s auto browse pauses before a purchase, and ChatGPT’s cloud browser sends passwords straight to the remote browser, hidden from the model.',
    },
    {
      kind: 'p',
      text: 'For a team, the practical defence is scope. Give each agent its own browser and only the logins its job needs, so a page that fools it can reach only what that browser can reach. Keep a record of every page it opened, so a person can see afterwards what it did and why.',
    },

    { kind: 'h2', id: 'for-days', text: 'What an agent’s own browser needs to work for days' },
    {
      kind: 'p',
      text: 'An agent that checks a supplier’s portal every morning, or works through a 14-day trial, meets the same four needs. [Can AI agents log in to websites](/blog/can-ai-agents-log-in-to-websites) covers the sign-in step in depth, and [long running AI agents](/blog/long-running-ai-agents) covers agents that wait for weeks.',
    },
    {
      kind: 'list',
      items: [
        '**Logins you give it, kept signed in.** A browser that starts empty on each run signs in again each run, and many sites send a fresh code every time. A saved session keeps its cookies, so day 30 starts where day 1 left off.',
        '**An inbox and a number beside the browser.** Sites send sign-in links by email and codes by text. When those reach the agent’s own inbox and number, the agent finishes the step itself, with no person copying a code across.',
        '**A record of every page.** When nobody watches the run, a dated screenshot of each page is how a person checks the work later.',
        '**A way to wake up.** A reply that lands on Thursday should restart the agent that asked on Tuesday, without a script checking all week.',
      ],
    },

    { kind: 'h2', id: 'obsession', text: 'A browser, an inbox and a number under one identity' },
    {
      kind: 'p',
      text: 'Obsession is the toolkit for AI agents: an inbox, a phone number and a browser for every agent, with messaging and a sandbox, on one API and one bill. Its [cloud browser](/browser) belongs to the agent. It keeps its logins between sessions, and its home connection is included with no charge per GB. Playwright, Puppeteer or any tool that speaks the Chrome DevTools Protocol, the interface automation tools use to control Chrome, connects to it with one URL.',
    },
    {
      kind: 'p',
      text: '**obsession.browsers.create({ home: "US" })** returns a browser, and **chromium.connectOverCDP(browser.cdpUrl)** connects Playwright to it. Each page the agent opens can land in the event log as **page.visited**, dated, with a screenshot.',
    },
    {
      kind: 'p',
      text: 'The persona ties it together. **obsession.personas.create({ inbox: true, phone: "US", browser: true })** gives the agent a browser, an inbox and a number as one identity. When a portal emails a sign-in link, it reaches the same agent whose browser waits at the login page, and a code sent by text does the same. A persona costs nothing while it waits, though its inbox and number still bill each month, and it wakes about 50 ms after an email lands.',
    },
    {
      kind: 'list',
      items: [
        '**The browser:** $0.10 a browser hour, with the home connection included. The Free plan includes 10 hours.',
        '**The inbox:** [email for agents](/email) at $0.50 an inbox a month, with 3 on the Free plan.',
        '**The number:** [a phone number](/phone) at $2 a month for a US or UK number, and $0.015 a text.',
        '**The event log:** every page, email, text and call the persona handles, each dated. It costs $5 per million events, with 100,000 on the Free plan.',
      ],
    },
    {
      kind: 'art',
      art: {
        kind: 'log',
        title: 'A supplier portal, signed in all month',
        who: 'A buyer agent with its own browser and inbox',
        rows: [
          { time: '1 Nov 07:00', text: 'Signs in at portal.supplier.example', detail: 'With the login you gave it', tone: 'info' },
          { time: '1 Nov 07:00', text: 'email.received: sign-in code 274019', detail: 'Lands in the same agent’s inbox', tone: 'ok' },
          { time: '1 Nov 07:01', text: 'page.visited: trade prices, 1,240 items', detail: 'Screenshot saved', tone: 'ok' },
          { time: '15 Nov 07:00', text: 'page.visited: 38 prices changed', detail: 'Same session, no new code', tone: 'ok' },
          { time: '30 Nov 07:00', text: 'Still signed in on day 30', detail: 'Every page in the event log', tone: 'ok' },
        ],
        foot: 'portal.supplier.example and its prices are invented. Every step is an event your code or your team can read.',
      },
      caption: 'An example month: the agent signs in once, the code reaches its own inbox, and day 30 starts signed in.',
    },
    {
      kind: 'p',
      text: 'A cloud browser from one vendor with an inbox and a number from two others works until a job crosses them. The code arrives at one vendor while the browser waits at another, and three logs tell the story in pieces. If your agent reads public pages, a browser on its own is enough. [AgentMail, Twilio, Browserbase and E2B, or every piece on one API](/compare/agentmail-twilio-browserbase-e2b) sets four integrations, four bills and four logs beside one key.',
    },
    {
      kind: 'p',
      text: 'Teams who don’t write code can run a blueprint from [Work behind logins](/blueprints/work-behind-logins), or [describe the job in their own words](/no-code). Developers use the API, the SDKs or MCP, the standard way agents call tools, with **claude mcp add obsession** in Claude Code. The same persona could read a supplier’s trade prices every morning or download each month’s invoices from carrier portals. It could also sign up to your own product every day and check that the welcome email and the 6-digit code arrive, from one agent to ten thousand.',
    },
    {
      kind: 'cta',
      text: 'Give your agent a cloud browser that stays signed in, with an inbox and a number beside it. Free plan, no credit card.',
      to: '/developers#join',
      label: 'Start free',
    },
    {
      kind: 'cta',
      text: 'Hand a portal job to an agent with its own browser, inbox and number, and get every page back in your event log.',
      to: '/blueprints/work-behind-logins',
      label: 'See the blueprint',
    },

    { kind: 'h2', id: 'questions', text: 'Questions about agentic browsers' },
    {
      kind: 'faq',
      items: [
        {
          q: 'What is an agentic browser?',
          a: 'A web browser an AI agent can operate to finish a task. One kind is an assistant inside the browser a person uses, such as Comet or Copilot in Edge. The other is a cloud browser an agent runs on its own, such as Browserbase or Browser Use.',
          link: { label: 'Agentic browser, defined', to: '/glossary/agentic-browser' },
        },
        {
          q: 'Is there a free agentic browser?',
          a: 'Yes. Perplexity Comet is free on Mac, Windows, iOS and Android, and Copilot in Edge has a free allowance. BrowserOS is free and open source. Cloud browsers for developers start with free credit, such as Browserbase’s 1 browser hour or Obsession’s 10 browser hours on its Free plan.',
        },
        {
          q: 'Is there an open source agentic browser?',
          a: 'BrowserOS is an open source desktop browser under AGPL-3.0 that coding agents drive. For developers, Browser Use’s agent is MIT licensed, Steel Browser is Apache-2.0, and Vercel Labs’ agent-browser is an Apache-2.0 command-line tool.',
        },
        {
          q: 'What is the best agentic browser?',
          a: 'It depends on who drives it. For one person’s errands, Comet is free and Chrome’s auto browse suits Google AI subscribers. For agents at volume, Browser Use and Kernel list about $0.06 a browser hour. For an agent that works behind logins for days and receives codes by email and text, Obsession pairs the browser with an inbox and a number.',
        },
        {
          q: 'Is ChatGPT an agentic browser?',
          a: 'ChatGPT is an AI assistant that can use a browser. OpenAI retired its ChatGPT Atlas browser, and ChatGPT Work now hands tasks to a cloud browser on ChatGPT’s own computer, on paid plans except Free and Go. OpenAI’s dots also work in their own browser.',
          link: { label: 'Cloud browser, defined', to: '/glossary/cloud-browser' },
        },
        {
          q: 'Are agentic browsers safe to use?',
          a: 'The main risk is prompt injection: instructions hidden in a page that the agent follows. Keep agent browsing apart from your everyday browser, give the agent only the logins its job needs, and require approval before payments or messages.',
        },
        {
          q: 'How is an agentic browser different from a headless browser?',
          a: 'A headless browser has no visible window and follows the steps your code gives it. An agentic browser adds a model that reads each page and decides the next step itself. Cloud browsers for agents often run headless, the cheapest way to run many at once.',
          link: { label: 'Headless browser, defined', to: '/glossary/headless-browser' },
        },
      ],
    },
  ],

  sources: [
    { title: 'ChatGPT Atlas retirement', publisher: 'OpenAI Help Center', url: ATLAS_HELP },
    { title: 'Using cloud browser in ChatGPT', publisher: 'OpenAI Help Center', url: OPENAI_CLOUD },
    { title: 'Introducing dots', publisher: 'OpenAI', url: DOTS, date: '2026-09-29' },
    { title: 'Comet', publisher: 'Perplexity', url: COMET },
    { title: 'The internet is better on Comet', publisher: 'Perplexity', url: COMET_FREE },
    { title: 'Browse smarter with Copilot', publisher: 'Microsoft Edge', url: EDGE },
    { title: 'The new era of browsing: Putting Gemini to work in Chrome', publisher: 'Google', url: CHROME_JAN, date: '2026-01-28' },
    { title: 'Gemini in Chrome with auto browse comes to Android', publisher: 'Google', url: CHROME_ANDROID, date: '2026-05-12' },
    { title: 'Opera Neon', publisher: 'Opera', url: NEON },
    { title: 'Fellou', publisher: 'Fellou', url: FELLOU },
    { title: 'BrowserOS', publisher: 'BrowserOS', url: BROWSEROS },
    { title: 'Getting started with Claude in Chrome', publisher: 'Anthropic', url: CLAUDE_CHROME },
    { title: 'Dia', publisher: 'The Browser Company', url: DIA },
    { title: 'Browserbase', publisher: 'Browserbase', url: BB },
    { title: 'Pricing', publisher: 'Browserbase', url: BB_PRICING },
    { title: 'Pricing', publisher: 'Browser Use', url: BU_PRICING },
    { title: 'browser-use', publisher: 'Browser Use (GitHub)', url: BU_GH },
    { title: 'We’ve raised $60M to give every AI agent a browser', publisher: 'Kernel', url: KERNEL_B, date: '2026-12-01' },
    { title: 'Pricing', publisher: 'Kernel docs', url: KERNEL_DOCS },
    { title: 'Steel', publisher: 'Steel', url: STEEL },
    { title: 'Pricing', publisher: 'Steel', url: STEEL_PRICING },
    { title: 'Hyperbrowser', publisher: 'Hyperbrowser', url: HB },
    { title: 'Pricing', publisher: 'Hyperbrowser', url: HB_PRICING },
    { title: 'Anchor Browser', publisher: 'Anchor', url: ANCHOR },
    { title: 'Pricing', publisher: 'Anchor', url: ANCHOR_PRICING },
    { title: 'BrowserOS', publisher: 'BrowserOS (GitHub)', url: BROWSEROS_GH },
    { title: 'steel-browser', publisher: 'Steel (GitHub)', url: STEEL_GH },
    { title: 'agent-browser', publisher: 'Vercel Labs (GitHub)', url: AGENT_BROWSER },
    { title: 'What is an AI browser?', publisher: 'CrowdStrike', url: CROWDSTRIKE, date: '2026-07-29' },
    { title: 'Agentic Browser Security: Indirect Prompt Injection in Perplexity Comet', publisher: 'Brave', url: BRAVE, date: '2025-08-20' },
    { title: 'Introducing ChatGPT Atlas', publisher: 'OpenAI', url: ATLAS_LAUNCH, date: '2025-10-21' },
  ],

  related: [
    '/browser',
    '/glossary/agentic-browser',
    '/glossary/cloud-browser',
    '/glossary/headless-browser',
    'best-browser-for-ai-agents',
    'best-ai-browser-agents',
    'browser-automation-tools-for-ai-agents',
    'can-ai-agents-log-in-to-websites',
    'long-running-ai-agents',
    '/blueprints/work-behind-logins',
    '/compare/obsession-vs-browserbase',
  ],
}
