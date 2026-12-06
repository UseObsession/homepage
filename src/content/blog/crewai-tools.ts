import type { BlogPost } from './types'

/* Wave 1, 6 Dec 2026 (_research/seo/gsc-trends-6dec/PLAN.md, post 3; WRITER_BRIEF.md, writer B). Primary "crewai
   tools"; also "crewai custom tools", "crewai tools list", "crewai mcp". Reader: Python developers building crews.
   CrewAI is described only from its own documentation (docs.crewai.com: tools, create custom tools, MCP overview,
   agents, tasks, crews) and the crewai-tools page on PyPI, read on 6 Dec 2026. The 32 tools are the tools page's own
   table, grouped by job. Names are the ones the docs show (BaseTool, @tool, args_schema, _run, cache_function,
   format_output_for_agent, ToolFailure, tool_failure_policy, mcps, MCPServerStdio, MCPServerHTTP, MCPServerSSE,
   MCPServerAdapter, StdioServerParameters, create_static_tool_filter, Crew, kickoff). Obsession's calls and events
   exactly as pages/developers.ts and pieces/*.ts write them (TypeScript there; the developers FAQ says the same API
   answers from Python or plain HTTP, so no Python method name is invented). Prices from prices.ts (pricing.json:
   inbox $0.50 a month with 3 on Free, US number $2 a month, text $0.015, browser $0.10 an hour, events $5 per
   million). Rule of 7 Dec (Seun, via the lead): Obsession named in the answer's first two sentences and in the
   opening, and a "by job" picks list before the first other H2. CrewAI's MCP page, re-read 7 Dec 2026: "Server names
   are prefixed to tool names"; MCPServerHTTP takes tool_filter; its example prints [tool.name for tool in mcp_tools];
   it doesn't say whether a filter matches the prefixed or the original name. larkfield.example is invented; +1 202 555 0142 is in
   the range kept for fiction. No dashes. */

const CREW_AGENTS = 'https://docs.crewai.com/en/concepts/agents'
const CREW_TOOLS = 'https://docs.crewai.com/en/concepts/tools'
const PYPI = 'https://pypi.org/project/crewai-tools/'
const CREW_TASKS = 'https://docs.crewai.com/en/concepts/tasks'
const CREW_CREWS = 'https://docs.crewai.com/en/concepts/crews'
const CREW_CUSTOM = 'https://docs.crewai.com/en/learn/create-custom-tools'
const CREW_MCP = 'https://docs.crewai.com/en/mcp/overview'

export const post: BlogPost = {
  slug: 'crewai-tools',
  title: 'CrewAI tools: the built-in list, custom tools and an inbox per agent',
  dek: 'How the 32 built-in CrewAI tools, custom tools and MCP servers (tools another service publishes) work, and how to give each agent in a crew its own inbox, number and browser.',
  metaTitle: 'CrewAI tools for developers: built-in, custom and MCP tools',
  description:
    'CrewAI tools from the docs: 32 built-in tools, custom tools with BaseTool or @tool, MCP servers, and an inbox, number and browser for each agent in a crew.',
  answer:
    'CrewAI tools are the 32 built-in tools in crewai_tools, such as SerperDevTool, plus custom tools written with BaseTool or @tool and tools from MCP servers. Each agent can take an Obsession persona with its own inbox, phone number and browser, so it emails, texts and browses as itself through custom tools or Obsession’s MCP server. A task’s own tools list limits the agent to those tools for that task.',
  primaryKeyword: 'crewai tools',
  keywords: ['crewai tools', 'crewai custom tools', 'crewai tools list', 'crewai mcp'],
  category: 'Build agent products',
  order: 3,
  published: '2026-12-07',
  updated: '2026-12-07',
  readingMinutes: 10,
  authors: [
    { name: 'Seun Akinniranye', role: 'Cofounder' },
    { name: 'James Akinniranye', role: 'Cofounder' },
  ],
  hero: {
    art: {
      kind: 'sides',
      title: 'Where each CrewAI tool runs',
      rows: [
        {
          name: 'Built-in tools',
          who: 'crewai_tools',
          nodes: ['Agent', 'SerperDevTool, FileReadTool', 'Web pages and files'],
          links: ['uses', 'reads'],
        },
        {
          name: 'Custom tools',
          who: 'Your own code',
          nodes: ['Agent', 'BaseTool or @tool', 'Your own systems'],
          links: ['uses', 'runs'],
        },
        {
          name: 'MCP servers',
          who: 'Another service',
          nodes: ['Agent', 'Its mcps list', 'The service’s tools'],
          links: ['loads', 'lists'],
        },
        {
          name: 'Real-world tools',
          who: 'Obsession',
          nodes: ['Agent', 'Its own inbox, number', 'Anyone it writes to'],
          links: ['sends from', 'reaches'],
          lit: 1,
          ours: true,
        },
      ],
      foot: 'CrewAI runs the crew. What each agent can reach outside your code depends on its tools.',
    },
  },

  blocks: [
    {
      kind: 'p',
      text: 'A tool is something an agent in a crew can do besides write: search the web, read a file, query a database or call your own code. In CrewAI each agent has a role, a goal, a backstory and its own tools list, which [the agents page](' +
        CREW_AGENTS +
        ') says starts empty. Tasks go to agents, and a crew runs them.',
    },
    {
      kind: 'p',
      text: 'We make Obsession, which gives each agent in a crew its own inbox, phone number and browser. The researcher, the outreach agent and the closer then never share one login. CrewAI is described from its own documentation, read on 6 December 2026. It changes between releases, so check each name against the linked pages for the version you install.',
    },

    { kind: 'h2', id: 'picks', text: 'CrewAI tools, by job' },
    {
      kind: 'list',
      items: [
        '**Best for an inbox, phone number and browser each agent owns:** Obsession, because one persona per agent keeps every reply, text and login with the agent it belongs to.',
        '**Best for web search:** SerperDevTool or ExaSearchTool from crewai_tools, because each is one import and one entry in an agent’s tools list.',
        '**Best for reading files and documents:** FileReadTool and the document search tools such as PDFSearchTool, because they work on the text you point them at.',
        '**Best for your own systems:** a custom tool built on BaseTool or with @tool, because it runs your code with an input schema you control.',
        '**Best for another service’s tools:** that service’s MCP server in an agent’s mcps list, because the service maintains the tools and you add one line.',
      ],
    },

    { kind: 'h2', id: 'tools-list', text: 'The CrewAI tools list' },
    {
      kind: 'p',
      text: 'Install the tools with **pip install \'crewai[tools]\'** and import them from crewai_tools. [CrewAI’s tools page](' +
        CREW_TOOLS +
        ') lists 32 tools as of 6 December 2026. The package behind them, crewai-tools, reached version 1.15.50 on 4 December 2026, [according to PyPI](' +
        PYPI +
        ').',
    },
    {
      kind: 'table',
      caption: 'The 32 tools in CrewAI’s tools table, grouped by job, as listed on 6 December 2026',
      cols: ['Job', 'Tools', 'What they work on'],
      rows: [
        ['Search the web', 'SerperDevTool\nExaSearchTool\nFirecrawlSearchTool', 'Search results'],
        [
          'Read and scrape web pages',
          'ScrapeWebsiteTool\nScrapeElementFromWebsiteTool\nFirecrawlCrawlWebsiteTool\nFirecrawlScrapeWebsiteTool\nBrowserbaseLoadTool\nApifyActorsTool',
          'Public pages, through each provider',
        ],
        [
          'Search inside documents and sites',
          'WebsiteSearchTool\nPDFSearchTool\nCSVSearchTool\nDOCXSearchTool\nJSONSearchTool\nTXTSearchTool\nXMLSearchTool\nMDXSearchTool\nDirectorySearchTool\nGithubSearchTool\nCodeDocsSearchTool\nYoutubeChannelSearchTool\nYoutubeVideoSearchTool\nRagTool',
          'The site, file, folder or channel you name',
        ],
        ['Search a database', 'PGSearchTool\nMongoDBVectorSearchTool', 'A Postgres or MongoDB database'],
        ['Read files and folders', 'FileReadTool\nDirectoryReadTool', 'Your local files'],
        ['Run code and work with images', 'CodeInterpreterTool\nDALL-E Tool\nVision Tool', 'Code you hand it, images to make or read'],
        ['Bring in other tool sets', 'ComposioTool\nLlamaIndexTool', 'Composio’s and LlamaIndex’s tools'],
      ],
    },
    {
      kind: 'p',
      text: 'Each agent takes its own list: **Agent(role=..., goal=..., backstory=..., tools=[search_tool])**. A task can narrow it, because [the tasks page](' +
        CREW_TASKS +
        ') describes a task’s tools as the ones the agent is limited to for that task. A crew built with **Crew(agents=[...], tasks=[...])** runs with **crew.kickoff(inputs={...})**, as [the crews page](' +
        CREW_CREWS +
        ') shows.',
    },

    { kind: 'h2', id: 'custom-tools', text: 'CrewAI custom tools: BaseTool or @tool' },
    {
      kind: 'p',
      text: '[CrewAI’s custom tools guide](' +
        CREW_CUSTOM +
        ') shows two ways to write a tool. The class route takes 4 steps:',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**Describe the input.** Write a Pydantic model (a Python class that describes and checks the shape of data) such as MyToolInput, with each field and its description.',
        '**Subclass BaseTool,** imported with from crewai.tools import BaseTool.',
        '**Set name, description and args_schema.** The guide calls the description vital, because the agent reads it to decide when to use the tool.',
        '**Write _run,** which receives the arguments and returns the result as a string.',
      ],
    },
    {
      kind: 'p',
      text: 'The decorator route is shorter: **@tool("Tool Name")** on a function whose docstring describes the tool, such as my_simple_tool(question: str) -> str. Both routes take async code too, as an async function under @tool or async methods on a BaseTool class.',
    },
    {
      kind: 'p',
      text: '[The tools page](' +
        CREW_TOOLS +
        ') adds two controls. A tool can return a Pydantic model and override format_output_for_agent to choose what the agent reads. And a **cache_function** receives the arguments and the result, and returns True when the result should be cached.',
    },
    { kind: 'h3', id: 'tool-failures', text: 'When a tool fails' },
    {
      kind: 'p',
      text: 'A tool can return a **ToolFailure** instead of an error string, so the failure is visible to everything downstream. **tool_failure_policy** decides what happens next: ignore, warn (the default) or raise. The most specific setting wins, in the order tool, task, agent, crew, then warn. CrewAI also steps in when an agent calls the same tool with the same arguments and gets the same result five times in a row.',
    },
    {
      kind: 'p',
      text: 'For a tool that sends an email or a text, set raise, so a failed send stops the task instead of passing as a warning.',
    },

    { kind: 'h2', id: 'mcp', text: 'CrewAI MCP: tools from a server' },
    {
      kind: 'p',
      text: 'The Model Context Protocol (MCP) is the standard way an agent connects to another service’s tools. [CrewAI’s MCP page](' +
        CREW_MCP +
        ') gives two ways in:',
    },
    {
      kind: 'list',
      items: [
        '**The mcps field on an agent.** After uv add mcp, list servers as strings: a remote URL, a URL ending in #get_forecast to take one tool, or the slug of a server connected in CrewAI’s catalogue. For more control, import MCPServerStdio, MCPServerHTTP or MCPServerSSE from crewai.mcp. MCPServerHTTP takes a url, headers such as an Authorization bearer token, and streamable, which defaults to True.',
        '**MCPServerAdapter from crewai_tools.** After uv pip install \'crewai-tools[mcp]\', open it as a context manager with MCPServerAdapter(server_params, connect_timeout=60) and pass its tools to an agent. The server params are StdioServerParameters for a local server, or a dict with a url and a transport of sse or streamable-http.',
      ],
    },
    {
      kind: 'p',
      text: 'A **tool_filter** keeps an agent’s list short. create_static_tool_filter(allowed_tool_names=[...], blocked_tool_names=[...]) names the tools an agent may see, and create_dynamic_tool_filter can decide from the agent’s context, such as its role. The page’s own advice reads “Always ensure that you trust an MCP Server before using it.” Keep secrets in environment variables, and expect tools from the adapter, without a server’s prompts or resources. [AI agent tools versus MCP](/blog/ai-agent-tools-vs-mcp) covers when to write a tool and when to connect one.',
    },

    { kind: 'h2', id: 'real-world', text: 'Giving the crew real-world tools' },
    {
      kind: 'p',
      text: 'Every tool in that list reads: the web, documents, databases and files. A crew that books, sells or supports also has to be reached. Each agent needs an email address the reply comes back to, a phone number for texts and calls, or a browser that stays signed in to a portal.',
    },
    {
      kind: 'p',
      text: 'Shared accounts break crews quietly. If the researcher, the outreach agent and the closer share one inbox, a reply carries nothing that tells your code which agent it answers. With an identity each, every reply arrives already addressed to its agent.',
    },
    {
      kind: 'p',
      text: 'Obsession is the toolkit for AI agents: an inbox, a phone number and a browser for every agent, with messaging and a sandbox. They sit behind one API (one set of calls on one key) and one bill. [Its developers page](/developers) writes each call in TypeScript, and the same API answers from Python or plain HTTP, which is how a CrewAI tool reaches it.',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**One persona per agent.** Create them once with **obsession.personas.create({ inbox: true, phone: "US", browser: true })**, the developers page’s call. The researcher, the outreach agent and the closer each hold an inbox, a number and a browser under their own identity.',
        '**One tool per piece, bound to its persona.** Write a SendEmail class on BaseTool with an args_schema of to, subject and text. Its _run sends from that agent’s inbox through the API, the call the developers page writes as inbox.send. Give it to the outreach agent alone, and do the same for texts (number.sms) on the closer.',
        '**Limit each task.** The outreach task lists tools=[send_email], so on that task the outreach agent can email and do nothing else.',
        '**Sign in once.** The researcher signs in to a portal with the logins you give it, and the login stays in its browser for the next run. On its own, **obsession.browsers.create({ home: "US" })** returns a browser that Playwright connects to through browser.cdpUrl.',
      ],
    },
    {
      kind: 'art',
      art: {
        kind: 'sides',
        title: 'One persona for each agent in the crew',
        rows: [
          {
            name: 'Researcher',
            who: 'research@larkfield.example',
            nodes: ['Researcher', 'Its own browser', 'Supplier portal'],
            links: ['signs in with', 'reads'],
            lit: 1,
          },
          {
            name: 'Outreach agent',
            who: 'outreach@larkfield.example',
            nodes: ['Outreach agent', 'Its own inbox', 'Buyer’s reply'],
            links: ['sends from', 'returns to'],
            lit: 1,
          },
          {
            name: 'Closer',
            who: '+1 202 555 0142',
            nodes: ['Closer', 'Its own number', 'Customer’s text'],
            links: ['texts from', 'answered on'],
            lit: 1,
          },
        ],
        foot: 'Example: each reply reaches the agent that sent the message. larkfield.example is invented.',
      },
      caption: 'An example crew: three agents, three personas, and no shared inbox or login.',
    },
    {
      kind: 'p',
      text: 'Replies come back as events. Every email, text and call reaches your webhook (a URL your app gives Obsession, which it calls for each event) as **email.received**, **sms.received** or **call.received**. The developers page’s example payload names the inbox the email arrived at, in data.inbox. Your code hands the reply to the agent that sent the message and starts its next task with crew.kickoff(inputs={...}).',
    },
    {
      kind: 'p',
      text: 'Obsession’s MCP server gives an agent the same calls as tools, without a class per piece. They are inboxes.create and inbox.send, numbers.create and number.sms, browsers.create and events.list. Add it to the agent’s mcps list with MCPServerHTTP, the server address that comes with your API access and your Obsession MCP key. To keep the outreach agent to sending email, give MCPServerHTTP a tool_filter from create_static_tool_filter that allows only the send tool.',
    },
    {
      kind: 'p',
      text: 'CrewAI’s MCP page says server names are prefixed to tool names, and it doesn’t say which name a filter matches, so allowed_tool_names=["inbox.send"] may match nothing. List the exact names first. Open MCPServerAdapter on the same server and print [tool.name for tool in mcp_tools], the line CrewAI’s own example uses, then put the send tool’s name in allowed_tool_names exactly as it prints.',
    },
    {
      kind: 'p',
      text: 'Each agent says it’s an AI to anyone it speaks to, texts and calls only people who gave the business their number, and signs in only with logins you provide.',
    },

    { kind: 'h2', id: 'one-identity', text: 'One agent, one identity, every piece the job needs' },
    {
      kind: 'p',
      text: 'A persona puts the pieces under one identity: one name, one address, one number, one browser profile. The sign-in code that arrives by text reaches the same agent whose browser waits at the login page. A customer who emails and then calls reaches the same agent, with the whole history.',
    },
    {
      kind: 'list',
      items: [
        '**The inbox:** [email for agents](/email) sends and receives, keeps threads and attachments, and reads codes and links out of each email. An inbox is $0.50 a month, and the Free plan includes 3.',
        '**The number:** [a phone number](/phone) sends and receives texts and takes calls, with your own voice agent or ours. A US number is $2 a month and a text $0.015.',
        '**The browser:** [a cloud browser](/browser) keeps its logins between sessions, at $0.10 a browser hour.',
        '**The event log:** every email, text, call and page lands in one log, dated, with screenshots of the pages. Reading one agent’s history takes obsession.events.list({ persona: persona.id }), at $5 per million events.',
      ],
    },
    {
      kind: 'p',
      text: 'A persona costs nothing while it waits, though its number and inbox still bill monthly, and persona.on("email.received", handler) runs your code on Obsession’s runtime about 50 ms after an email lands. The usual alternative is four vendors for email, phone, browser and sandbox, each with its own key, webhook and log. [AgentMail, Twilio, Browserbase and E2B, or every piece on one API](/compare/agentmail-twilio-browserbase-e2b) sets them side by side. A crew that needs email alone can use one specialist, as [the best email API for AI agents](/blog/best-email-api-for-ai-agents) shows.',
    },
    {
      kind: 'p',
      text: 'The same pattern runs in other frameworks: [OpenAI Agents SDK tools](/blog/openai-agents-sdk-tools) (Python and JavaScript) and the [LangChain email agent](/blog/langchain-email-agent) wrap the same calls. Teams who don’t write code can run a blueprint such as [Lead follow-up](/blueprints/lead-follow-up) instead. With a persona each, a recruiting crew can text candidates who applied. A supplier crew can chase quotes by email for weeks. A QA crew can sign up to your product and check that the 6-digit code arrives, with one agent or ten thousand.',
    },
    {
      kind: 'cta',
      text: 'Give each agent in your crew an inbox, a number and a browser in one call each. Free plan, no credit card.',
      to: '/developers#join',
      label: 'Start free',
    },

    { kind: 'h2', id: 'questions', text: 'Questions about CrewAI tools' },
    {
      kind: 'faq',
      items: [
        {
          q: 'What tools does CrewAI include?',
          a: 'CrewAI’s tools page lists 32 tools in the crewai_tools package, installed with pip install \'crewai[tools]\'. They cover web search (SerperDevTool, ExaSearchTool), scraping (ScrapeWebsiteTool), search inside files and sites (PDFSearchTool, WebsiteSearchTool), databases, local files, code and images.',
        },
        {
          q: 'How do I create a custom tool in CrewAI?',
          a: 'Subclass BaseTool from crewai.tools, set its name, description and args_schema (a Pydantic model of the inputs), and write _run to return the result. For a short tool, decorate a function with @tool("Tool Name") and describe the tool in its docstring.',
        },
        {
          q: 'How does CrewAI use MCP servers?',
          a: 'List them in an agent’s mcps field, as URL strings or as MCPServerStdio, MCPServerHTTP or MCPServerSSE objects from crewai.mcp. Or open MCPServerAdapter from crewai_tools as a context manager and pass its tools to the agent. A tool_filter limits which of a server’s tools each agent sees.',
        },
        {
          q: 'Can a CrewAI task restrict an agent’s tools?',
          a: 'Yes. A task’s tools field lists the tools the agent is limited to for that task, so an outreach task can allow sending email while the agent’s other tools stay out of reach.',
        },
        {
          q: 'What happens when a CrewAI tool fails?',
          a: 'The tool can return a ToolFailure, and tool_failure_policy decides what follows: ignore, warn (the default) or raise. The most specific setting wins, from tool to task to agent to crew.',
        },
        {
          q: 'How do I give a CrewAI agent an email address or phone number?',
          a: 'Give each agent a persona with its own inbox and number, and wrap the sending calls as custom tools, or add Obsession’s MCP server to the agent’s mcps list. Replies reach your webhook as events such as email.received, carrying the inbox they arrived at.',
          link: { label: 'See the API and MCP', to: '/developers' },
        },
      ],
    },
    {
      kind: 'note',
      title: 'How we checked this',
      text: 'Every line about CrewAI comes from CrewAI’s documentation and the crewai-tools page on PyPI, read on 6 December 2026. The patterns follow CrewAI’s documented names and Obsession’s documented calls; check each name against your crewai-tools version. Larkfield is invented.',
    },
  ],

  sources: [
    { title: 'Agents', publisher: 'CrewAI documentation', url: CREW_AGENTS },
    { title: 'Tools', publisher: 'CrewAI documentation', url: CREW_TOOLS },
    { title: 'crewai-tools 1.15.50', publisher: 'PyPI', url: PYPI, date: '2026-12-04' },
    { title: 'Tasks', publisher: 'CrewAI documentation', url: CREW_TASKS },
    { title: 'Crews', publisher: 'CrewAI documentation', url: CREW_CREWS },
    { title: 'Create custom tools', publisher: 'CrewAI documentation', url: CREW_CUSTOM },
    { title: 'MCP servers as tools in CrewAI', publisher: 'CrewAI documentation', url: CREW_MCP },
  ],

  related: [
    '/developers',
    'openai-agents-sdk-tools',
    'langchain-email-agent',
    'ai-agent-tools-vs-mcp',
    'recipe:lead-follow-up',
    '/email',
  ],
}
