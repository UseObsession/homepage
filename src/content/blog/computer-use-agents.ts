import type { BlogPost } from './types'

/* Wave 2, 7 Dec 2026 (_research/seo/gsc-trends-6dec/PLAN.md section 3, row 9; WRITER_BRIEF_WAVE2.md, writer C). Primary
   "computer use agent"; also "computer use agents", "computer use agents open source", "computer use vs api", "computer use
   agent benchmark" (Google suggestions, 7 Dec 2026, wave2/autocomplete_wave2_7dec.json). "What is a computer use agent"
   stays with /glossary/computer-use-agent. Reader: developers deciding how their agent should act.
   Read on 7 Dec 2026, each on its own page: Anthropic's computer use tool docs (computer_toolset_20260801, 17 member
   tools, about 4,500 toolset tokens, screenshots of roughly 1,000 to 1,800 tokens, the security advice, the latency
   limit, not in Managed Agents), its browser use tool docs (browser_toolset_20260801, 27 default tools, about 6,600
   tokens, a tree read often cheaper than a screenshot), its pricing page (Sonnet 5.5 at $2 in, $10 out, $0.10 for cache
   hits) and its computer use demo on GitHub; OpenAI's computer use guide (the computer tool, code execution recommended
   for GPT-6 Astra, browser function tools), its Computer-Using Agent post of 23 Jan 2025 (OSWorld 38.1%, WebArena 58.1%,
   WebVoyager 87%) and its help article on the cloud browser in ChatGPT; Google's Gemini Computer Use docs (browser, mobile
   and desktop actions, require_confirmation, injection detection off by default); Microsoft Learn's computer use page,
   updated 5 Dec 2026 (5 Copilot Credits a step, 15 premium, the model list) and Microsoft's licensing guide ($0.01 a
   credit on pay as you go); the GitHub pages of Browser Use (MIT), Agent S (Apache 2.0, Simular's own OSWorld reports),
   OpenAI's CUA sample app (MIT) and UI-TARS (archived 9 Nov 2026); the OSWorld paper (posted 11 Apr 2024), the
   OSWorld-Verified post (28 Jul 2025), the OSWorld site (OSWorld 2.0 notice, 26 Jun 2026) and the OSWorld 2.0 page.
   The cost of a step is an example worked from Anthropic's list prices: a 1280 by 800 screenshot is 46 by 29 patches of
   28 pixels, 1,334 tokens. Obsession's calls, events and prices come from pieces/browser.ts, pieces/sandbox.ts,
   pages/developers.ts and prices.ts (pricing.json 2026-11-22.3). kestrel.example is invented. No dashes. */

const CLAUDE_CU = 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool'
const CLAUDE_DEMO = 'https://github.com/anthropics/claude-quickstarts/tree/main/computer-use-demo'
const CLAUDE_BU = 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/browser-use-tool'
const OPENAI_CU = 'https://developers.openai.com/api/docs/guides/tools-computer-use'
const OPENAI_CUA = 'https://openai.com/index/computer-using-agent/'
const OPENAI_CLOUD = 'https://help.openai.com/en/articles/20001280'
const GEMINI_CU = 'https://aistudio.google.com/docs/computer-use'
const MS_CU = 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use'
const MS_LICENSING = 'https://www.microsoft.com/licensing/guidance/microsoft-copilot-studio'
const BROWSER_USE = 'https://github.com/browser-use/browser-use'
const AGENT_S = 'https://github.com/simular-ai/Agent-S'
const OPENAI_SAMPLE = 'https://github.com/openai/openai-cua-sample-app'
const UI_TARS = 'https://github.com/bytedance/UI-TARS'
const OSWORLD_PAPER = 'https://arxiv.org/abs/2404.07972'
const OSWORLD_VERIFIED = 'https://xlang.ai/blog/osworld-verified'
const OSWORLD_SITE = 'https://osworld-v1.xlang.ai/'
const OSWORLD_2 = 'https://osworld-v2.xlang.ai/'
const CLAUDE_PRICING = 'https://platform.claude.com/docs/en/about-claude/pricing'

export const post: BlogPost = {
  slug: 'computer-use-agents',
  title: 'Computer use agents: when developers should click, call an API or use an inbox',
  dek: 'When an agent should call an API, work a web page through its structure, take over a whole screen or wait at its own inbox. Each lab’s computer use tool, the open source options and the OSWorld scores, as of 7 December 2026.',
  metaTitle: 'Computer use agent vs API: when developers should click',
  description:
    'Computer use agents from Anthropic, OpenAI, Google and Microsoft, open source options and OSWorld scores, set beside API calls and an agent’s own inbox.',
  answer:
    'A computer use agent is an AI model that works a computer from screenshots, clicking and typing with a virtual mouse and keyboard; Anthropic, OpenAI, Google and Microsoft each offer one. Obsession gives the agent a cloud browser that stays signed in and a sandbox to run code, with its own inbox and phone number for the codes and replies that come back. Use an API where one exists, and keep screenshots for desktop apps.',
  primaryKeyword: 'computer use agent',
  keywords: ['computer use agents', 'computer use agents open source', 'computer use vs api', 'computer use agent benchmark'],
  category: 'Build agent products',
  published: '2026-12-07',
  updated: '2026-12-07',
  readingMinutes: 15,
  authors: [
    { name: 'Seun Akinniranye', role: 'Cofounder' },
    { name: 'James Akinniranye', role: 'Cofounder' },
  ],
  hero: {
    art: {
      kind: 'sides',
      title: 'How an agent acts, from API to inbox',
      rows: [
        {
          name: 'An API call',
          who: 'Where the company offers one',
          nodes: ['Agent', 'POST /orders', 'Structured data'],
          links: ['calls', 'returns'],
        },
        {
          name: 'A browser agent',
          who: 'Reads the page’s structure',
          nodes: ['Agent', 'Button ref 14', 'The web form'],
          links: ['reads', 'clicks'],
        },
        {
          name: 'Computer use',
          who: 'Reads the screen itself',
          nodes: ['Agent', 'Screenshot, x 412 y 230', 'Any app on screen'],
          links: ['sees', 'clicks'],
        },
        {
          name: 'Its own inbox and number',
          who: 'Obsession',
          nodes: ['A code or a reply', 'sms.received', 'The same agent'],
          links: ['arrives as', 'wakes'],
          lit: 1,
          ours: true,
        },
      ],
      foot: 'The first three act, from the most structured to the least. The fourth hears what comes back, minutes or days later.',
    },
  },

  blocks: [
    {
      kind: 'p',
      text: 'A computer use agent works software the way a person at a desk does. It takes a screenshot, decides what to do next and moves a virtual mouse or types on a virtual keyboard. Then it takes another screenshot to see what changed. That loop reaches any app a person can use, including desktop programs and internal tools with no API, the interface a company publishes for other software to call. The price is a model call and an image for every action.',
    },
    {
      kind: 'p',
      text: 'For a developer, the real question is when an agent should click at all. Call an API or an MCP server (the standard way agents call tools) where one exists. Where none does, work a web page through its structure, and keep full computer use for screens nothing else can read. Codes and replies come back later, by text or email, so the agent also needs an address it owns. We make Obsession, which gives an agent a cloud browser and a sandbox to act in, plus its own inbox and phone number for what comes back, under one identity.',
    },

    { kind: 'h2', id: 'picks', text: 'Computer use agents, by job' },
    {
      kind: 'list',
      items: [
        '**Best for an agent that acts on websites and waits for codes and replies:** Obsession, because its [cloud browser](/browser) keeps its logins and the agent’s own number receives the code.',
        '**Best for desktop apps with no API:** Claude’s computer use tool, because its 17 actions work any desktop you run, from screenshots alone.',
        '**Best for web tasks on Claude:** Anthropic’s browser use tool, because it reads the page’s structure as well as screenshots, which often costs fewer tokens.',
        '**Best for Windows apps without writing code:** computer use in Microsoft Copilot Studio, because you describe the task in plain language and it bills 5 Copilot Credits a step.',
        '**Best for open source on your own machines:** Agent S for a whole desktop and Browser Use for a browser, because both are free to run with the model you choose.',
      ],
    },

    { kind: 'h2', id: 'how-it-works', text: 'How a computer use agent works, step by step' },
    {
      kind: 'p',
      text: '[Anthropic’s computer use documentation](' +
        CLAUDE_CU +
        ') describes the loop the labs share. Your application sends the model a task and the tool’s definition. The model replies with one or more actions, your code carries them out on a machine you control, and you send back a screenshot. The loop repeats until the model stops asking for actions.',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**See:** your code captures the screen and sends it as an image. Anthropic puts a screenshot at roughly 1,000 to 1,800 input tokens.',
        '**Decide:** the model returns an action, such as a click at a point measured in screenshot pixels, a key press or a line of text to type.',
        '**Act:** your code performs it with a virtual mouse and keyboard, then captures the next screenshot so the model can check the result.',
      ],
    },
    {
      kind: 'p',
      text: 'Two details decide how well it runs. Anthropic’s loop returns a screenshot after each action, so the model can check the result before its next step. The documentation suggests a screen of 1280 by 800 or 1366 by 768 for web apps, and never more than 1920 by 1080. Cap the number of steps, as Anthropic’s reference loop does, so a stuck run can’t keep billing.',
    },

    { kind: 'h2', id: 'labs', text: 'Computer use from Anthropic, OpenAI, Google and Microsoft' },
    { kind: 'h3', id: 'anthropic', text: 'Anthropic: the computer use and browser use tools' },
    {
      kind: 'p',
      text: 'Claude takes the computer use toolset, computer_toolset_20260801, with no beta header on current models such as Claude Opus 5.5, Sonnet 5.5 and Haiku 5.5. Its 17 actions cover screenshots, zooming in on part of the screen, clicking, dragging, scrolling, typing and waiting. Everything runs in your environment. Anthropic’s [reference implementation](' +
        CLAUDE_DEMO +
        ') is a Linux desktop in a Docker container, with a web view to watch it work. The documentation says the tool isn’t available in Claude Managed Agents.',
    },
    {
      kind: 'p',
      text: 'For tasks that stay inside web pages, Anthropic points to its [browser use tool](' +
        CLAUDE_BU +
        '), browser_toolset_20260801. It gives Claude 27 actions by default, such as navigate, read_page and left_click. Claude works with the page’s structure as well as with screenshots. That structure is the accessibility tree, the list of buttons, fields and links a screen reader announces. Anthropic notes that reading the tree of a typical page often costs fewer input tokens than a screenshot, and it hands Claude elements to act on by reference.',
    },
    { kind: 'h3', id: 'openai', text: 'OpenAI: the computer tool and code execution' },
    {
      kind: 'p',
      text: '[OpenAI’s computer use guide](' +
        OPENAI_CU +
        ') adds the tool to a Responses API request as type computer. The model returns a computer_call with an ordered list of actions: click, double_click, drag, move, scroll, keypress, type, wait and screenshot. Your code answers with a computer_call_output that carries the new screenshot.',
    },
    {
      kind: 'p',
      text: 'The guide offers two other ways to act. With code execution, the model writes a Playwright or PyAutoGUI script that runs several steps in one call, and OpenAI recommends it for GPT-6 Astra. With browser function tools, your own driver exposes the browser operations you choose as functions.',
    },
    {
      kind: 'p',
      text: 'OpenAI’s work here began with [the Computer-Using Agent](' +
        OPENAI_CUA +
        '), the model it published on 23 January 2025 to power Operator. ChatGPT users meet the idea today as [the cloud browser in ChatGPT](' +
        OPENAI_CLOUD +
        '), a browser on a separate computer that keeps its own cookies and signed-in sessions. Its help page says you type sign-in codes yourself, and ChatGPT asks before steps such as a booking or a payment.',
    },
    { kind: 'h3', id: 'google', text: 'Google: Gemini’s Computer Use tool' },
    {
      kind: 'p',
      text: '[Google’s Computer Use documentation](' +
        GEMINI_CU +
        ') covers agents for the browser, mobile apps and the desktop. The model reads a screenshot and returns actions as function calls, from clicks and drag and drop to navigate and go_back in a browser, or open_app and long_press on a phone. Your client runs each action and returns a new screenshot with the current URL. The page lists Gemini 4 models and Gemini 3.8 Flash among those that support it.',
    },
    {
      kind: 'p',
      text: 'Each action can carry a safety decision. Actions in categories such as financial transactions, account creation and accepting legal terms can come back marked require_confirmation, and your code asks a person before going on. Prompt injection detection, which stops a run when a screenshot hides instructions, stays off unless you turn it on, and it is offered only on newer models.',
    },
    { kind: 'h3', id: 'microsoft', text: 'Microsoft: computer use in Copilot Studio' },
    {
      kind: 'p',
      text: '[Copilot Studio’s computer use tool](' +
        MS_CU +
        ') suits teams that would rather describe a task than code it. You write instructions in plain language, and it works websites and Windows desktop apps on a machine you set up, selecting buttons, menus and fields. You pick the model it runs on: OpenAI’s Computer-Using Agent and GPT-6 Sol, or Claude Sonnet 4.5, with newer Claude models listed as experimental. Microsoft’s page was updated on 5 December 2026. It also describes stored credentials, an allow list of sites and apps, and a person to email when the agent meets instructions that could change its behaviour.',
    },
    {
      kind: 'p',
      text: 'It bills by the step. Each step costs 5 Copilot Credits, or 15 on a premium model, and [Microsoft’s licensing guide](' +
        MS_LICENSING +
        ') prices a credit at $0.01 on pay as you go. Microsoft’s own example, a time sheet filled in 4 steps, comes to 20 credits, or $0.20. Stored passwords may not work in some app types, such as Electron, Java or Citrix, and agents published to Microsoft Copilot can’t use the tool.',
    },

    { kind: 'h2', id: 'open-source', text: 'Computer use agents, open source' },
    {
      kind: 'p',
      text: 'Open source agents run on machines you control with the model you choose, so you pay for compute and model tokens and nothing else.',
    },
    {
      kind: 'list',
      items: [
        '**[Browser Use](' +
          BROWSER_USE +
          ')** (MIT licence) is a Python library for browser agents. The model writes Python against the Chrome DevTools Protocol (CDP), the connection Chrome opens to code, and a faster mode acts on accessibility tree IDs. It works with OpenAI, Anthropic, Google and local models, and its team runs a hosted version, Browser Use Cloud.',
        '**[Agent S](' +
          AGENT_S +
          ')** from Simular (Apache 2.0 licence) is a desktop agent for macOS, Windows and Linux that clicks, types and scrolls in ordinary apps. Simular reports that Agent S3 scored 72.60% on OSWorld on 15 December 2025, and that Agent S4 scored 21.3% on OSWorld 2.0 on 20 October 2026.',
        '**[OpenAI’s CUA sample app](' +
          OPENAI_SAMPLE +
          ')** (MIT licence) shows the loop in code: a JavaScript agent that drives a browser with Playwright and a Python agent that controls a desktop with PyAutoGUI. Its README warns that generated code runs with your user permissions and without an operating system sandbox.',
        '**[UI-TARS](' +
          UI_TARS +
          ')** from ByteDance published open weights for UI-TARS-1.5-7B, a model trained to work screens. ByteDance archived the repository on 9 November 2026, so it stays readable and no longer changes.',
      ],
    },
    {
      kind: 'p',
      text: '[Browser automation tools for AI agents](/blog/browser-automation-tools-for-ai-agents) compares Playwright, Stagehand, Browser Use and the hosted browsers they run on. [Agentic browsers](/blog/agentic-browsers) covers the browsers people use with an agent built in.',
    },

    { kind: 'h2', id: 'compared', text: 'Computer use agents compared', compare: true },
    {
      kind: 'p',
      text: 'We make Obsession, so every other option is described from its provider’s own pages as of 7 December 2026. Token prices are each provider’s list rates in US dollars.',
    },
    {
      kind: 'table',
      compare: true,
      caption: 'Computer use tools, open source agents and the API route, from each provider’s own pages as listed on 7 December 2026',
      cols: ['Option', 'What it does well', 'Price', 'Where it stops', 'Best for'],
      rows: [
        [
          'Obsession (ours): [Browser](/browser), [Sandbox](/sandbox), [Personas](/personas)',
          'A cloud browser that keeps its logins and a sandbox to run code, with the agent’s own inbox and number under one identity',
          'Free, then $20, $99 or $499 a month; usage per piece',
          'You bring the computer use model; a browser and a Linux sandbox, with no Windows desktop',
          'Agents that act on websites and wait days for codes and replies',
        ],
        [
          'Claude computer use: [Anthropic’s docs](' + CLAUDE_CU + ')',
          '17 actions on any desktop you run, from screenshots; a zoom for small text',
          'Token rates: Sonnet 5.5 $2 in, $10 out per million\nAbout 4,500 tokens of toolset a request',
          'You run the machine; not in Managed Agents',
          'Desktop apps and screens with no API',
        ],
        [
          'Claude browser use: [Anthropic’s docs](' + CLAUDE_BU + ')',
          '27 actions that read the page’s structure as well as screenshots',
          'Token rates\nAbout 6,600 tokens of toolset a request',
          'Web pages only; you run the browser',
          'Web tasks on Claude',
        ],
        [
          'OpenAI computer use: [OpenAI’s guide](' + OPENAI_CU + ')',
          'A computer tool, code execution with Playwright or PyAutoGUI, or your own browser functions',
          'Token rates for the model you pick',
          'You run the browser or desktop, or use a hosted partner such as Browserbase or E2B Desktop',
          'Teams on the Responses API',
        ],
        [
          'Gemini Computer Use: [Google’s docs](' + GEMINI_CU + ')',
          'Browser, mobile and desktop actions, with a confirmation flag on risky steps',
          'Token rates for the model you pick',
          'You run the client and the machine; injection detection is off by default',
          'Agents that work phones as well as browsers',
        ],
        [
          'Copilot Studio computer use: [Microsoft Learn](' + MS_CU + ')',
          'Plain-language instructions on Windows websites and desktop apps; stored credentials and an allow list',
          '5 Copilot Credits a step, 15 on a premium model\n$0.01 a credit on pay as you go',
          'Windows machines only; stored passwords may not work in Citrix or Java apps',
          'Microsoft teams automating Windows apps without code',
        ],
        [
          'Agent S: [its GitHub page](' + AGENT_S + ')',
          'An open source desktop agent for macOS, Windows and Linux',
          'Free under Apache 2.0; you pay for the model',
          'You run and secure the machine',
          'Open source desktop automation',
        ],
        [
          'Browser Use: [its GitHub page](' + BROWSER_USE + ')',
          'An open source browser agent; the model writes Python against CDP',
          'Free under MIT; a hosted cloud from the same team',
          'Browsers only',
          'Python teams building browser agents',
        ],
        [
          'An API or MCP server: the provider’s own docs',
          'Structured data in one request, with errors your code can handle',
          'The provider’s own price',
          'Only the actions the company exposes',
          'Any system that publishes one',
        ],
      ],
    },

    { kind: 'h2', id: 'benchmarks', text: 'Computer use agent benchmarks: what OSWorld measures' },
    {
      kind: 'p',
      text: 'OSWorld is the benchmark the labs quote most. [Its paper](' +
        OSWORLD_PAPER +
        ') was first posted on 11 April 2024. It set 369 tasks on real Ubuntu, Windows and macOS computers, from web and desktop apps to file work and workflows that span several apps. People completed 72.36% of the tasks, and the best model of the day 12.24%.',
    },
    {
      kind: 'p',
      text: 'In July 2025 the authors released [OSWorld-Verified](' +
        OSWORLD_VERIFIED +
        ') after fixing more than 300 reported problems, which cut a full evaluation from more than 10 hours to minutes. Agent systems built from several models led at about 45% to 61%, ahead of single general models at about 35% to 44%. Scores kept rising, and by December 2025 Simular was reporting a result higher than the human figure.',
    },
    {
      kind: 'p',
      text: 'The harder test now is OSWorld 2.0, announced on [the OSWorld site](' +
        OSWORLD_SITE +
        ') on 26 June 2026. [Its 108 tasks](' +
        OSWORLD_2 +
        ') are long workflows that take a skilled person a median of about 1.6 hours. One has the agent file an expense claim across a legacy portal, an inbox and a bank’s site. Claude Opus 4.7 needed 318 tool calls a task on average, against about 30 in the first OSWorld. In the paper, the best agent, Claude Opus 4.8 with maximum thinking, completed 20.6% of tasks within 500 steps.',
    },
    {
      kind: 'p',
      text: 'The authors found the agents rarely failed at clicking or coding. They lost track of the task’s constraints, missed information that arrived partway through, guessed where they should have asked and skipped checking their own work. An email that changes the task halfway is the step a screen loop misses most easily. It is one reason an agent needs an inbox that tells it the moment something arrives.',
    },
    {
      kind: 'table',
      caption: 'Computer use benchmark results, each from its own source, with the date it was published',
      cols: ['Benchmark', 'What it measures', 'Result', 'Published'],
      rows: [
        ['OSWorld', '369 tasks on real computers', 'People 72.36%\nBest model 12.24%', '11 April 2024'],
        ['OSWorld', 'The same tasks', 'OpenAI’s Computer-Using Agent 38.1%', '23 January 2025'],
        ['WebArena', 'Browser tasks', 'OpenAI’s Computer-Using Agent 58.1%\nPeople 78.2%', '23 January 2025'],
        ['WebVoyager', 'Web tasks', 'OpenAI’s Computer-Using Agent 87.0%', '23 January 2025'],
        ['OSWorld-Verified', 'The tasks after 300+ fixes', 'Best agent system 60.76%', '28 July 2025'],
        ['OSWorld', 'The same tasks', 'Agent S3 72.60%, as Simular reports it', '15 December 2025'],
        ['OSWorld 2.0', '108 workflows of about 1.6 hours each', 'Best agent in the paper 20.6% within 500 steps', '26 June 2026'],
      ],
    },
    {
      kind: 'p',
      text: 'Compare scores only at the same step budget and setup. The OSWorld-Verified authors note that results came from different step settings, and the OSWorld site lists results reported by an agent’s own team apart from verified ones.',
    },

    { kind: 'h2', id: 'side-by-side', text: 'Computer use vs API, a browser agent and an inbox' },
    {
      kind: 'p',
      text: 'Most agents use more than one way to act in a single job. Each trades speed and cost against reach, from the most structured to the least, and the agent’s own inbox and number handle what comes back.',
    },
    {
      kind: 'table',
      caption: 'Each way to act, from Anthropic’s, Microsoft’s and Obsession’s published figures as of 7 December 2026',
      cols: ['Way to act', 'How it acts', 'Cost per step', 'How reliable', 'Where it breaks'],
      rows: [
        [
          'An API call or MCP server',
          'Sends a request and gets structured data back',
          'The provider’s own price, with no screenshot to read',
          'The same answer each time, or an error your code can handle',
          'Only where the company publishes one, for the actions it chose',
        ],
        [
          'A browser agent on the page’s structure',
          'Reads the page’s buttons and fields, then clicks or types by reference',
          'Page text tokens, often fewer than a screenshot\nAbout 6,600 tokens of toolset on Claude',
          'Keeps working when a button moves; a redesign can break it',
          'Desktop apps, drawings on a canvas and remote desktops, which have no page structure',
        ],
        [
          'Full computer use',
          'Reads a screenshot and clicks by coordinates',
          'About 1,000 to 1,800 tokens a screenshot on Claude\n$0.05 a step on Copilot Studio',
          'The best agents near people on OSWorld’s short tasks; about 1 in 5 of OSWorld 2.0’s long workflows',
          'Many steps per task; text on screen can carry instructions',
        ],
        [
          'Its own inbox and phone number',
          'Receives the code, the reply or the confirmation as an event',
          '$0.50 an inbox and $2 a number a month on Obsession\nWaiting adds nothing beyond the monthly fees',
          'Each message arrives once, timestamped, in the event log',
          'It receives and sends and clicks nothing, so it works beside one of the other three',
        ],
      ],
    },
    {
      kind: 'p',
      text: 'Cost per step adds up because the model reads an image on every turn. [Anthropic’s pricing](' +
        CLAUDE_PRICING +
        ') puts Claude Sonnet 5.5 at $2 per million input tokens, and $0.10 per million for tokens read from the prompt cache. At those rates one step comes to about a third of a cent of input, before the model writes anything.',
    },
    {
      kind: 'art',
      art: {
        kind: 'price',
        title: 'One computer use step on Claude Sonnet 5.5',
        rows: [
          { label: 'A new 1280 by 800 screenshot', value: '$0.0027', note: 'About 1,334 tokens at $2 per million' },
          { label: 'The last 2 screenshots, from the cache', value: '$0.0003', note: '2,668 tokens at $0.10 per million' },
          { label: 'The computer use toolset, from the cache', value: '$0.0005', note: 'About 4,520 tokens at $0.10 per million' },
        ],
        total: { label: 'Input for one step', value: '$0.0034', note: 'Plus the model’s output at $10 per million' },
      },
      caption: 'Example: one step in a long run, with the toolset and the last 2 screenshots read from the prompt cache, at Anthropic’s list prices on 7 December 2026.',
    },
    {
      kind: 'p',
      text: 'At that rate, 50 steps come to about 17 cents of input on Sonnet 5.5, and 50 standard steps on Copilot Studio to $2.50. An API call your own code makes costs no model tokens. One the agent makes as a tool costs the tokens of the call and its short result.',
    },

    { kind: 'h2', id: 'one-job', text: 'One job across an API, a browser and a screen' },
    {
      kind: 'p',
      text: 'A real job mixes them. Say an operations agent moves a delivery date. The order system has an API, and the supplier’s portal has none. The portal texts a sign-in code, the warehouse runs a Windows app, and the supplier confirms by email two days later. At each step the agent uses the most structured way that works.',
    },
    {
      kind: 'art',
      art: {
        kind: 'log',
        title: 'One delivery date, moved',
        who: 'An operations agent at kestrel.example',
        rows: [
          { time: 'Mon 09:00', text: 'API: reads open order 4471', detail: 'One request to the order system, JSON back', tone: 'info' },
          { time: 'Mon 09:01', text: 'Browser agent signs in to the supplier portal', detail: 'With the login you gave it; the portal has no API', tone: 'info' },
          { time: 'Mon 09:01', text: 'sms.received: a 6-digit code', detail: 'On its own number, entered in the waiting browser', tone: 'ok' },
          { time: 'Mon 09:03', text: 'Delivery moved to 14 Dec, page saved', detail: 'page.visited, with a screenshot', tone: 'ok' },
          { time: 'Mon 09:05', text: 'Computer use updates the warehouse app', detail: 'A Windows app with no API, on your own machine', tone: 'info' },
          { time: 'Wed 11:40', text: 'email.received: the supplier confirms 14 Dec', detail: 'Two days later, in the agent’s own inbox', tone: 'ok' },
        ],
        foot: 'Example: Kestrel is invented. Each step uses the most structured way to act that reaches it.',
      },
      caption: 'An example job: an API, a browser, a text code, a desktop app and an email reply, in one run.',
    },
    {
      kind: 'p',
      text: 'Signing in is where most browser runs stall. [Can AI agents log in to websites](/blog/can-ai-agents-log-in-to-websites) covers sessions, cookies and codes in detail.',
    },

    { kind: 'h2', id: 'decide', text: 'Which way to act, by job' },
    {
      kind: 'table',
      caption: 'Pick the most structured way that reaches the job',
      cols: ['Job', 'Use', 'Why'],
      rows: [
        ['Update a CRM record, send a payment link or book a calendar slot', 'The provider’s API or MCP server', 'One request, structured data, an error you can handle'],
        ['Fill in a supplier portal or a government form with no API', 'A browser agent on a cloud browser that keeps its login', 'It reads the form’s fields by name and stays signed in between runs'],
        ['Enter data in a Windows desktop app with no API', 'Full computer use: Claude, OpenAI, Gemini or Copilot Studio', 'Only the screen shows what the app is doing'],
        ['Receive a sign-in code by text or email', 'The agent’s own phone number or inbox', 'The code reaches the agent without a person forwarding it'],
        ['Wait days for a supplier’s or a customer’s reply', 'The agent’s own inbox, with an event to your webhook', 'No model runs while it waits'],
        ['Clean a CSV the browser downloaded, or run code the agent wrote', 'A sandbox', 'The code runs set apart from your own systems'],
        ['Test your own sign-up, from the form to the welcome email', 'A browser and an inbox under one identity', 'The confirmation link lands where the browser can open it'],
      ],
    },
    {
      kind: 'p',
      text: 'The labs agree on the safeguards for any job that touches the real world. Anthropic, OpenAI, Google and Microsoft all advise a dedicated machine or browser with as little access as the job needs. They also advise an allow list of sites and a person to confirm steps with consequences, such as a payment or accepting terms. Treat anything on a screen or page as untrusted, since text there can carry instructions the model may follow, which the labs call prompt injection.',
    },
    {
      kind: 'p',
      text: 'Some jobs need no model at all. [RPA vs AI agents](/blog/rpa-vs-ai-agents) covers when a recorded bot that replays the same steps beats an agent that decides each one.',
    },

    { kind: 'h2', id: 'one-identity', text: 'A browser, a sandbox and an inbox under one agent identity' },
    {
      kind: 'p',
      text: 'Obsession is the toolkit for AI agents: an inbox, a phone number and a browser for every agent, with messaging and a sandbox, on one API and one bill. Your agent brings its own model from Claude, OpenAI, Gemini or an open source project. It uses Obsession’s pieces as the computer it acts on and the address it hears back at.',
    },
    {
      kind: 'list',
      items: [
        '**The browser:** a [cloud browser](/browser) that keeps its logins between sessions. Calling obsession.browsers.create({ home: "US" }) returns browser.cdpUrl. Playwright, Puppeteer or your computer use loop connects to that URL over the Chrome DevTools Protocol, taking screenshots and sending clicks through it. Every page can be kept as a dated screenshot, and you can watch any session live or take over a step. The stealth browser runs a full desktop browser for sites built for one. A browser hour is $0.10, or $0.85 for stealth, with no charge per GB.',
        '**The sandbox:** a [computer in the cloud](/sandbox) for one task. Calling obsession.sandboxes.create() starts it, and sandbox.run() runs the code the agent writes. It stops when the task ends and costs $0.12 an active vCPU hour. It handles the files a browser downloads and the scripts a code execution loop writes.',
        '**The inbox and the number:** [an inbox](/email) costs $0.50 a month, with 3 on the Free plan. [A US or UK number](/phone) costs $2 a month and receives texts and calls. A code sent by text reaches your webhook, the URL your code listens on, as sms.received, and a reply as email.received.',
      ],
    },
    {
      kind: 'p',
      text: 'A [persona](/personas) puts them under one identity with obsession.personas.create({ inbox: true, phone: "US", browser: true }). The code that arrives by text then reaches the same agent whose browser is waiting at the sign-in page, and a reply two days later reaches the agent that sent the email. A persona costs nothing while it waits, though its number and inbox bill monthly, and it wakes about 50 ms after a message lands. Every page, text, email and sandbox run lands in one event log at $5 per million events. The events arrive as page.visited, sms.received, email.received and sandbox.finished.',
    },
    {
      kind: 'p',
      text: 'The agent says it’s an AI to anyone it speaks to, signs in only with logins you provide, and stops before payment unless you give it your card.',
    },
    {
      kind: 'p',
      text: 'The usual build takes 4 vendors: an inbox service, a phone provider, a browser host and a sandbox. That means 4 keys, 4 bills, 4 webhooks and 4 logs. Jobs break at the seams, where the code sits with one vendor and the waiting browser with another. If your agent only ever needs a browser, one specialist is enough. [The best browser for AI agents](/blog/best-browser-for-ai-agents) compares them. [AgentMail, Twilio, Browserbase and E2B, or every piece on one API](/compare/agentmail-twilio-browserbase-e2b) sets the 4 beside one key.',
    },
    {
      kind: 'p',
      text: 'Developers call the API from TypeScript, Python or plain HTTP. Agents connect over MCP with claude mcp add obsession in Claude Code. Teams who don’t write code run a blueprint such as [Vendor invoice downloads](/blueprints/invoice-collector), which signs in to vendor portals each week and files every new invoice. They can also [describe the job in their own words](/no-code).',
    },
    {
      kind: 'p',
      text: 'The same persona can run [Sign-in code check](/blueprints/sign-in-code-check) on your own product every night, timing each code by text and email. It can watch a supplier’s portal for a delivery date and email the buyer when it moves. It can also put your own agent through a nightly evaluation with a real inbox, number, browser and sandbox, from one agent to ten thousand.',
    },
    {
      kind: 'cta',
      text: 'Give your agent a cloud browser, a sandbox, an inbox and a number in one call each, with every step in one event log. Free plan, no credit card.',
      to: '/developers#join',
      label: 'Start free',
    },

    { kind: 'h2', id: 'questions', text: 'Questions about computer use agents' },
    {
      kind: 'faq',
      items: [
        {
          q: 'What is a computer use agent?',
          a: 'An AI model that operates a computer from screenshots, clicking and typing with a virtual mouse and keyboard. Anthropic, OpenAI, Google and Microsoft offer it as a tool, and open source agents such as Agent S and Browser Use run on your own machines.',
          link: { label: 'Computer use agent, defined', to: '/glossary/computer-use-agent' },
        },
        {
          q: 'Computer use vs API: which should an agent use?',
          a: 'An API, wherever one exists. It is faster and cheaper, and it gives the same answer each time, because it returns structured data in one request. Computer use earns its place on software with no API, such as an old desktop app, at the cost of a model call and a screenshot for every action.',
        },
        {
          q: 'Are there open source computer use agents?',
          a: 'Yes. Agent S from Simular, under Apache 2.0, works macOS, Windows and Linux desktops. Browser Use, under MIT, drives browsers, and OpenAI’s CUA sample app, also MIT, shows the loop with Playwright and PyAutoGUI. ByteDance archived its UI-TARS repository on 9 November 2026.',
        },
        {
          q: 'What is a good computer use agent benchmark score?',
          a: 'On OSWorld’s 369 tasks, people scored 72.36%, and Simular reported 72.60% for Agent S3 in December 2025. On OSWorld 2.0’s long workflows, the best agent in the June 2026 paper finished 20.6% within 500 steps. Compare scores only at the same step budget and setup.',
        },
        {
          q: 'How much does a computer use step cost?',
          a: 'On Claude Sonnet 5.5, about a third of a cent of input a step in a long run, with the toolset and earlier screenshots read from the prompt cache. Output is extra, at $10 per million tokens. Copilot Studio bills 5 Copilot Credits a step, $0.05 on pay as you go.',
        },
        {
          q: 'Is it safe to let a computer use agent act on my accounts?',
          a: 'The labs advise a dedicated machine or browser with minimal access and an allow list of sites. They also advise keeping logins away from the model where possible, and a person to confirm steps such as payments. Text on a screen can carry instructions the model may follow, so treat it as untrusted.',
        },
        {
          q: 'How does a computer use agent get a sign-in code?',
          a: 'From a phone number or inbox it can read. With Obsession, the agent’s own number receives the text and your webhook gets sms.received, so the code reaches the agent whose browser is waiting at the sign-in page.',
          link: { label: 'Phone numbers for AI agents', to: '/phone' },
        },
      ],
    },
    {
      kind: 'note',
      title: 'How we checked this',
      text: 'Every line about the labs’ tools comes from their own documentation, read on 7 December 2026. Every benchmark figure comes from the benchmark’s or the agent team’s own page, with its date, and scores an agent’s builder reports are marked as theirs. The cost of a step is an example worked from Anthropic’s list prices. Kestrel is invented.',
    },
  ],

  sources: [
    { title: 'Computer use tool', publisher: 'Claude Platform Docs', url: CLAUDE_CU },
    { title: 'Computer use demo', publisher: 'Anthropic on GitHub', url: CLAUDE_DEMO },
    { title: 'Browser use tool', publisher: 'Claude Platform Docs', url: CLAUDE_BU },
    { title: 'Computer use', publisher: 'OpenAI API documentation', url: OPENAI_CU },
    { title: 'Computer-Using Agent', publisher: 'OpenAI', url: OPENAI_CUA, date: '2025-01-23' },
    { title: 'Using cloud browser in ChatGPT', publisher: 'OpenAI Help Center', url: OPENAI_CLOUD },
    { title: 'Computer Use', publisher: 'Google AI Studio documentation', url: GEMINI_CU },
    { title: 'Automate web and desktop apps with computer use', publisher: 'Microsoft Learn', url: MS_CU, date: '2026-12-05' },
    { title: 'Microsoft Copilot Studio licensing guidance', publisher: 'Microsoft', url: MS_LICENSING },
    { title: 'Browser Use', publisher: 'GitHub', url: BROWSER_USE },
    { title: 'Agent S', publisher: 'Simular on GitHub', url: AGENT_S },
    { title: 'CUA sample app', publisher: 'OpenAI on GitHub', url: OPENAI_SAMPLE },
    { title: 'UI-TARS', publisher: 'ByteDance on GitHub', url: UI_TARS },
    { title: 'OSWorld: Benchmarking Multimodal Agents for Open-Ended Tasks in Real Computer Environments', publisher: 'arXiv', url: OSWORLD_PAPER, date: '2024-04-11' },
    { title: 'Introducing OSWorld-Verified', publisher: 'XLANG Lab', url: OSWORLD_VERIFIED, date: '2025-07-28' },
    { title: 'OSWorld', publisher: 'XLANG Lab', url: OSWORLD_SITE },
    { title: 'OSWorld 2.0: Benchmarking computer-use agents on long-horizon real-world tasks', publisher: 'XLANG Lab', url: OSWORLD_2 },
    { title: 'Pricing', publisher: 'Claude Platform Docs', url: CLAUDE_PRICING },
  ],

  related: [
    '/browser',
    '/sandbox',
    '/glossary/computer-use-agent',
    'browser-automation-tools-for-ai-agents',
    'can-ai-agents-log-in-to-websites',
    'rpa-vs-ai-agents',
    'recipe:sign-in-code-check',
    'recipe:invoice-collector',
    '/compare/agentmail-twilio-browserbase-e2b',
  ],
}
