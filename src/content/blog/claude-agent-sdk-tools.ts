import type { BlogPost } from './types'

/* Wave 1, 6 Dec 2026 (_research/seo/gsc-trends-6dec/PLAN.md, post 2; WRITER_BRIEF.md, writer B). Primary "claude agent
   sdk tools"; also "claude agent sdk custom tools", "claude agent sdk tool calling", "claude managed agents tools".
   Reader: developers building on Anthropic's Claude Agent SDK or Claude Managed Agents. Both are described only from
   Anthropic's documentation (code.claude.com/docs and platform.claude.com/docs), read on 6 Dec 2026, and Anthropic's
   post of 2 Dec 2026 on Managed Agents for Amazon Bedrock. Names are the ones the docs show (tool, @tool,
   createSdkMcpServer, create_sdk_mcp_server, mcpServers, allowedTools, permission_policy, canUseTool,
   agent_toolset_20260401, mcp_toolset, agent.custom_tool_use, user.custom_tool_result, user.tool_confirmation).
   Code is described step by step because posts have no code block. Obsession's calls and events exactly as
   pages/developers.ts and pieces/*.ts write them; prices from prices.ts (pricing.json: inbox $0.50 a month with 3 on
   Free, US number $2 a month, text $0.015, browser $0.10 an hour, events $5 per million). No MCP address is printed
   (the Free plan includes API and MCP keys; Claude Code takes claude mcp add --transport http obsession <address>, the address coming with API access). larkfield.example is
   invented. No dashes. */

const SDK_OVERVIEW = 'https://code.claude.com/docs/en/agent-sdk/overview'
const SDK_TOOLS_REF = 'https://code.claude.com/docs/en/tools-reference'
const SDK_CUSTOM = 'https://code.claude.com/docs/en/agent-sdk/custom-tools'
const SDK_MCP = 'https://code.claude.com/docs/en/agent-sdk/mcp'
const SDK_PERMISSIONS = 'https://code.claude.com/docs/en/agent-sdk/permissions'
const SDK_INPUT = 'https://code.claude.com/docs/en/agent-sdk/user-input'
const MA_OVERVIEW = 'https://platform.claude.com/docs/en/managed-agents/overview'
const MA_TOOLS = 'https://platform.claude.com/docs/en/managed-agents/tools'
const MA_EVENTS = 'https://platform.claude.com/docs/en/managed-agents/events-and-streaming'
const MA_MCP = 'https://platform.claude.com/docs/en/managed-agents/mcp-connector'
const MA_POLICIES = 'https://platform.claude.com/docs/en/managed-agents/permission-policies'
const MA_BEDROCK_POST = 'https://claude.com/blog/claude-managed-agents-for-amazon-bedrock'
const MA_BEDROCK = 'https://platform.claude.com/docs/en/managed-agents/amazon-bedrock'

export const post: BlogPost = {
  slug: 'claude-agent-sdk-tools',
  title: 'Claude Agent SDK tools: custom tools, MCP and an inbox for your agent',
  dek: 'How the Claude Agent SDK and Managed Agents run tools, and how to give the agent its own inbox, number and browser.',
  metaTitle: 'Claude Agent SDK tools for developers: custom tools and MCP',
  description:
    'How tools work in the Claude Agent SDK and Claude Managed Agents: custom tools, MCP servers, allowedTools and approvals, plus an inbox and a phone number.',
  answer:
    'Claude Agent SDK tools are Claude Code’s built-in tools such as Read, Bash and WebFetch, plus your own tools defined with tool() or @tool and passed to query() in an in-process server. Obsession gives the agent a real inbox, phone number and browser of its own, through its SDK or the Model Context Protocol (MCP), the standard way agents call tools. A call runs only when allowedTools, the permission mode or your canUseTool callback approves it.',
  primaryKeyword: 'claude agent sdk tools',
  keywords: ['claude agent sdk tools', 'claude agent sdk custom tools', 'claude agent sdk tool calling', 'claude managed agents tools'],
  category: 'Build agent products',
  order: 2,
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
      title: 'Where Claude Agent SDK tools run',
      rows: [
        {
          name: 'Built-in tools',
          who: 'Claude Code’s own',
          nodes: ['Claude', 'Read, Bash, WebFetch', 'Files and the web'],
          links: ['calls', 'reaches'],
        },
        {
          name: 'Custom tools',
          who: 'Your own code',
          nodes: ['Claude', 'In-process server', 'Your function'],
          links: ['calls', 'runs'],
        },
        {
          name: 'MCP servers',
          who: 'Another service',
          nodes: ['Claude', 'mcp__server__tool', 'Its own tools'],
          links: ['calls', 'runs on'],
        },
        {
          name: 'Real-world tools',
          who: 'Obsession',
          nodes: ['Claude', 'Inbox, number, browser', 'Anyone it writes to'],
          links: ['calls', 'reaches'],
          lit: 1,
          ours: true,
        },
      ],
      foot: 'The SDK runs the loop and checks who approves each call. What a tool reaches outside your code is up to you.',
    },
  },

  blocks: [
    {
      kind: 'p',
      text: 'A tool is anything Claude can do besides write text: read a file, run a command, fetch a page or call your own code. [The Claude Agent SDK](' +
        SDK_OVERVIEW +
        ') gives you the same tools, agent loop and context management that power Claude Code, in Python and TypeScript. Claude asks for a tool by name with its arguments. The SDK checks whether the call may run, runs it and passes the result back, and Claude carries on until the task is done. That loop is tool calling.',
    },
    {
      kind: 'p',
      text: 'We make Obsession, which gives the agent its own inbox, phone number and browser for the work that reaches people outside your code. The SDK and Claude Managed Agents are described from Anthropic’s own documentation, read on 6 December 2026. Both change between releases, so check each name against the linked pages for the version you install.',
    },

    { kind: 'h2', id: 'picks', text: 'Claude Agent SDK tools, by job' },
    {
      kind: 'list',
      items: [
        '**Best for an inbox, phone number and browser the agent owns:** Obsession, because one persona holds all three and every reply lands in one event log.',
        '**Best for files and shell commands:** the built-in Read, Write, Edit and Bash tools, because they ship with the SDK and need no extra code.',
        '**Best for your own systems and data:** a custom tool made with tool() or @tool, because it runs in your process and you control every call.',
        '**Best for another service’s tools:** that service’s own MCP server, because the service maintains the tools and you connect with a URL or a command.',
        '**Best for a hosted agent that works for hours:** Claude Managed Agents, because Anthropic runs the loop, the sandbox and the session history.',
      ],
    },

    { kind: 'h2', id: 'built-in', text: 'The tools Claude starts with' },
    {
      kind: 'p',
      text: '[Anthropic’s tools reference](' +
        SDK_TOOLS_REF +
        ') lists the built-in tools by the exact names you write in permission rules. These are the ones most agents meet first:',
    },
    {
      kind: 'list',
      items: [
        '**Read** reads a file, and needs no permission.',
        '**Write** and **Edit** create and change files, and each call needs permission.',
        '**Bash** runs shell commands, and needs permission.',
        '**WebFetch** and **WebSearch** fetch a page and search the web, and both need permission.',
        '**AskUserQuestion** asks you multiple-choice questions, and **Agent** starts a subagent with its own context window.',
      ],
    },
    {
      kind: 'p',
      text: 'The **tools** option decides which built-ins Claude can see. A list such as ["Read", "Grep"] keeps only those, and an empty list removes every built-in, so Claude works with your own tools alone. An agent whose job is email has no use for Bash, so leave it out.',
    },

    { kind: 'h2', id: 'custom-tools', text: 'Custom tools: tool(), @tool and an in-process server' },
    {
      kind: 'p',
      text: '[The SDK’s custom tools guide](' +
        SDK_CUSTOM +
        ') defines a tool by 4 parts, passed to **tool()** in TypeScript or the **@tool** decorator in Python:',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**A name,** such as get_temperature, that Claude uses to call it.',
        '**A description,** such as “Get the current temperature at a location”. Claude reads it to decide when to call the tool, so write it for Claude.',
        '**An input schema.** In TypeScript it is a Zod schema, and .describe() on a field adds a description Claude sees. In Python it is a dict such as {"latitude": float}, which the SDK turns into JSON Schema, or a full JSON Schema when you need enums or optional fields.',
        '**A handler,** the async function that runs on each call. It returns a content array of text, image, audio or resource blocks, and can set isError: true to mark a failure.',
      ],
    },
    {
      kind: 'p',
      text: 'You then wrap the tools in a server with **createSdkMcpServer** in TypeScript or **create_sdk_mcp_server** in Python. The server runs inside your application, so there is no separate process to start. Pass it to **query()** in the **mcpServers** option under a key such as weather, and list the tool in **allowedTools** to pre-approve its calls.',
    },
    {
      kind: 'p',
      text: 'Each tool’s full name follows the pattern **mcp__{server_name}__{tool_name}**, where the server name is your key in mcpServers. The weather server’s tool is mcp__weather__get_temperature, and the wildcard mcp__weather__* covers every tool on that server.',
    },
    {
      kind: 'p',
      text: 'Servers you didn’t write connect through MCP, the standard way agents reach other services’ tools. [The SDK’s MCP guide](' +
        SDK_MCP +
        ') shows a local server started with a command such as npx. Remote servers connect over HTTP or SSE with a URL and headers such as an Authorization bearer token, and servers can also come from a .mcp.json file at the project root. [AI agent tools versus MCP](/blog/ai-agent-tools-vs-mcp) covers when to write a tool and when to connect one.',
    },
    { kind: 'h3', id: 'annotations', text: 'Annotations, errors and many tools' },
    {
      kind: 'list',
      items: [
        '**readOnlyHint: true** tells Claude a tool changes nothing. Claude can then call it in parallel with other read-only tools. **destructiveHint** and **openWorldHint** (a tool that reaches systems outside your process) both default to true. The guide says annotations describe a tool and enforce nothing.',
        '**Errors don’t stop the loop.** An uncaught exception reaches Claude as an error result carrying the raw message. Catch it and return isError: true with your own message when Claude needs to know what to try next.',
        '**Tool search is on by default,** so Claude sees each tool’s name in a short list and loads its full schema when it needs it.',
      ],
    },

    { kind: 'h2', id: 'approvals', text: 'Who approves a tool call' },
    {
      kind: 'p',
      text: '[The permissions guide](' +
        SDK_PERMISSIONS +
        ') sets out the order in which every call is checked. Each step can decide the call, send it to your callback, or pass it on:',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**Hooks,** your own code, which can deny a call outright.',
        '**Deny rules** from disallowedTools, which hold in every mode.',
        '**Ask rules** from your settings, which send the call to your callback.',
        '**The permission mode:** default, dontAsk, acceptEdits, bypassPermissions, plan or auto.',
        '**Allow rules** from allowedTools and your settings.',
        '**Your canUseTool callback,** for anything still undecided.',
      ],
    },
    {
      kind: 'p',
      text: '[The approvals guide](' +
        SDK_INPUT +
        ') shows the callback. It receives the tool name, its input and an options object. To run the call it returns { behavior: "allow", updatedInput }, with any edits you made. To block it, it returns { behavior: "deny", message }, and Claude reads the message and can change its approach.',
    },
    {
      kind: 'list',
      items: [
        '**An approved call never reaches canUseTool.** A tool listed in allowedTools, or approved by acceptEdits or bypassPermissions, skips your callback. Put checks that must always run in a PreToolUse hook.',
        '**allowedTools doesn’t limit bypassPermissions.** In that mode Claude Code approves calls to tools you never listed, so block a tool with disallowedTools instead.',
        '**MCP tools need explicit permission.** acceptEdits approves file edits and filesystem commands, never MCP tools. List a server’s tools in allowedTools by name, or with a wildcard when every tool on that server is safe to run unasked.',
      ],
    },
    {
      kind: 'p',
      text: 'For a tool that writes to a person, TypeScript adds one more control. Set the tool’s **permission_policy** to **always_ask** on the config object createSdkMcpServer() returns, and allowedTools stops approving it, so every call reaches canUseTool. The field needs Agent SDK v0.3.301 or later, and **always_deny** blocks the tool. In auto or plan mode, set destructiveHint: true as well, or the auto mode classifier can approve some of those calls before your callback runs.',
    },
    {
      kind: 'p',
      text: 'A person may take hours to answer. The callback can wait indefinitely, and the approvals guide suggests a PreToolUse hook that returns the defer decision instead, so the process can exit and resume later from the saved session.',
    },
    {
      kind: 'p',
      text: 'For an agent that emails or texts people, mark lookups readOnlyHint and pre-approve them, and give every tool that sends something always_ask, so a person approves each send. For a headless agent with nobody watching, pair allowedTools with permissionMode: "dontAsk", which turns every other prompt into a denial.',
    },

    { kind: 'h2', id: 'managed-agents', text: 'Claude Managed Agents tools' },
    {
      kind: 'p',
      text: 'In [Claude Managed Agents](' +
        MA_OVERVIEW +
        '), Anthropic runs the agent loop, the tools and a sandbox for you. You set it up through the Claude API, which your code calls over HTTP or with Anthropic’s client libraries. It is in beta, and every endpoint takes the managed-agents-2026-04-01 beta header, which Anthropic’s client libraries set for you.',
    },
    {
      kind: 'p',
      text: 'Four parts make it up. An agent holds the model, system prompt, tools, servers and skills. An environment is where sessions run: an Anthropic cloud sandbox or one you host. A session is a running agent working on one task, and events are the messages between your app and the agent. Sessions keep their history and resume after a pause.',
    },
    { kind: 'h3', id: 'managed-toolset', text: 'The built-in toolset' },
    {
      kind: 'p',
      text: '[The tools page](' +
        MA_TOOLS +
        ') lists the agent toolset, switched on with **agent_toolset_20260401**: bash, read, write, edit, glob, grep, web_fetch and web_search. All 8 are on by default. A configs entry such as { "name": "web_fetch", "enabled": false } turns one off. Setting default_config to enabled false starts from none, so you switch on only what the job needs.',
    },
    { kind: 'h3', id: 'managed-custom', text: 'Custom tools and MCP servers' },
    {
      kind: 'p',
      text: 'A custom tool is declared on the agent with type "custom", a name, a description and an input_schema, and your own code runs it. [The event stream guide](' +
        MA_EVENTS +
        ') describes the round trip. The session emits an agent.custom_tool_use event and pauses with session.status_idle and a requires_action stop reason. It waits until your code sends a user.custom_tool_result carrying the event’s ID in custom_tool_use_id.',
    },
    {
      kind: 'p',
      text: '[The MCP connector](' +
        MA_MCP +
        ') splits a server across two steps. The agent declares it in mcp_servers, as type "url" with a name and a URL, and adds a matching mcp_toolset entry with that mcp_server_name to its tools. The session supplies the credentials through vault_ids, which point at a vault you registered once, so secrets stay out of the reusable agent definition. An agent can declare up to 20 servers.',
    },
    {
      kind: 'p',
      text: '[Permission policies](' +
        MA_POLICIES +
        ') decide when server-run tools fire: always_allow runs the call, always_ask pauses for your approval, and auto lets the server decide. The built-in toolset defaults to always_allow and MCP toolsets to always_ask. You answer a pause with a user.tool_confirmation event, with result allow, or deny plus a deny_message Claude reads. Custom tools sit outside these policies, because your own code runs them.',
    },
    {
      kind: 'p',
      text: 'One line in that guide matters for any agent that reads mail. Under auto, what you post in user.message events counts as your intent, and it can lead the server to allow a call it would otherwise deny. Relay a customer’s email there and the server reads it as your intent too, so the guide advises always_ask on any tool you wouldn’t let that person run without review.',
    },
    { kind: 'h3', id: 'bedrock', text: 'Claude Managed Agents on Amazon Bedrock' },
    {
      kind: 'p',
      text: 'On 2 December 2026 [Anthropic announced Claude Managed Agents for Amazon Bedrock](' +
        MA_BEDROCK_POST +
        ') in public preview. AWS operates it, and the agent’s tools run in AgentCore Runtime sandboxes in your own AWS account, one container per session. Agents reach MCP tools through AgentCore Gateway, which holds credentials and applies your IAM roles. Anthropic’s post says there is no additional charge for Managed Agents: you pay Bedrock prices for Claude and AWS prices for the resources the agents use.',
    },
    {
      kind: 'p',
      text: 'Two differences change tool code. [The tools page](' +
        MA_TOOLS +
        ') says web_fetch and web_search are unavailable on Amazon Bedrock. And [the Bedrock page](' +
        MA_BEDROCK +
        ') says a toolset sent with no permission policy gets auto, or always_ask where auto isn’t available. A client written for the Claude API, where built-in calls run without a pause by default, has to handle confirmation requests there.',
    },
    {
      kind: 'table',
      caption: 'Where tools run and who approves them, from Anthropic’s documentation as of 6 December 2026',
      cols: ['Question', 'Claude Agent SDK', 'Managed Agents', 'Managed Agents on Bedrock'],
      rows: [
        ['Who runs the loop', 'Your own process', 'Anthropic', 'AWS'],
        ['Where built-in tools run', 'Your machine or server', 'Anthropic’s cloud sandbox, or one you host', 'AgentCore Runtime in your AWS account'],
        ['Web fetch and search', 'WebFetch and WebSearch', 'web_fetch and web_search', 'Unavailable'],
        ['MCP servers', 'Local or remote, in code or .mcp.json', 'Remote, by URL, with credentials from a vault', 'Through AgentCore Gateway'],
        ['A call runs when', 'allowedTools, the mode or canUseTool approves it', 'Its policy allows it: built-ins always_allow, MCP always_ask', 'Its policy allows it: auto, or always_ask'],
      ],
    },

    { kind: 'h2', id: 'outside', text: 'What the agent still needs outside the sandbox' },
    {
      kind: 'p',
      text: 'Both run tools that read files, run commands and fetch pages. An agent that books, chases or supports someone needs three more pieces. It needs an email address the reply comes back to, a phone number for texts, calls and sign-in codes, and a browser that keeps a site’s login between sessions. Bought separately, each is one more vendor, key and bill.',
    },
    {
      kind: 'p',
      text: 'The reply also arrives on its own schedule. A supplier may answer an email two days after the tool call returned. The answer arrives as an event at your webhook (a URL the service calls when something happens), and your code passes it back to the agent as a new message. In the Agent SDK you resume the session with it. In Managed Agents you post it to the same session as a user.message event, so Claude reads it with the whole history. [Long running AI agents](/blog/long-running-ai-agents) covers agents that wait for weeks.',
    },

    { kind: 'h2', id: 'real-world', text: 'Giving the agent an inbox, a number and a browser' },
    {
      kind: 'p',
      text: 'Obsession is the toolkit for AI agents: an inbox, a phone number and a browser for every agent, with messaging and a sandbox, on one API and one bill. [Its developers page](/developers) shows each piece as one call, and a Claude agent reaches them in two ways.',
    },
    { kind: 'h3', id: 'over-mcp', text: 'Over MCP' },
    {
      kind: 'p',
      text: 'In Claude Code it takes one line, **claude mcp add --transport http obsession <your server address>**, with the server address that comes with your API access. In the Agent SDK, add the same server to mcpServers with type "http", that address and your Obsession MCP key in an Authorization header. Claude gets the API’s calls as tools: inboxes.create and inbox.send, numbers.create and number.sms, browsers.create, and events.list to read what came back.',
    },
    {
      kind: 'p',
      text: 'Pre-approve only the tools that read, such as events.list, by the full names the SDK’s init message lists. Leave the sending tools out of allowedTools, so each send reaches canUseTool for a person to approve. A wildcard such as mcp__obsession__* would pre-approve every send as well, and canUseTool would never run. In Managed Agents, the server goes in mcp_servers with an mcp_toolset, and its tools ask before each call by default. [Email for Claude Code](/blog/email-for-claude-code) walks through the inbox from a terminal.',
    },
    { kind: 'h3', id: 'as-custom-tool', text: 'As a custom tool' },
    {
      kind: 'p',
      text: 'The TypeScript pattern, with the call names the developers page gives, runs in 5 steps:',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**Create the client and the inbox.** Build **new Obsession({ apiKey: process.env.OBSESSION_API_KEY })**, then call **obsession.inboxes.create()** once. The inbox has its own address, inbox.address.',
        '**Define the tool.** Call **tool()** with the name send_email and the description “Send an email from the agent’s own inbox”. Give it a Zod schema of to, subject and text strings. Its handler calls **inbox.send({ to, subject, text })** and returns a text block naming inbox.address. Set destructiveHint: true in its annotations.',
        '**Wrap it and require approval.** Put it in **createSdkMcpServer({ name: "outreach", version: "1.0.0", tools: [sendEmail] })**. Pass that server as outreach in mcpServers, and give send_email the always_ask policy so each send reaches canUseTool.',
        '**Run it.** Call **query()** with the prompt “Ask bookings@larkfield.example for a table for 2 at 19:30 on Friday.” Claude calls mcp__outreach__send_email, a person approves it, and the email leaves from the agent’s own address.',
        '**Hand back the reply.** Each new email reaches your webhook as **email.received**, and your code resumes the session with it as the next message.',
      ],
    },
    {
      kind: 'art',
      art: {
        kind: 'log',
        title: 'One email, approved and answered',
        who: 'A booking agent on the Agent SDK, with its own inbox',
        rows: [
          { time: 'Tue 09:00', text: 'Claude calls mcp__outreach__send_email', detail: 'To bookings@larkfield.example, a table for 2 on Friday', tone: 'info' },
          { time: 'Tue 09:00', text: 'canUseTool asks a person', detail: 'always_ask holds the call until someone answers', tone: 'info' },
          { time: 'Tue 09:02', text: 'Approved', detail: 'The callback returns behavior "allow"', tone: 'ok' },
          { time: 'Tue 09:02', text: 'inbox.send returns', detail: 'Sent from the agent’s own address', tone: 'ok' },
          { time: 'Thu 14:12', text: 'email.received at your webhook', detail: '“19:30 on Friday works. See you then.”', tone: 'ok' },
          { time: 'Thu 14:12', text: 'The session resumes', detail: 'Claude reads the reply with the whole thread', tone: 'info' },
        ],
        foot: 'Example: the reply comes two days after the tool call, as an event. larkfield.example is invented.',
      },
      caption: 'An example send: a person approves it, and the reply returns as an event two days later.',
    },
    {
      kind: 'p',
      text: 'A number follows the same pattern. **obsession.numbers.create({ country: "US" })** gives the agent a number, **number.sms** sends a text, and texts back arrive as **sms.received** and calls as **call.received**. In Managed Agents, declare send_email as a custom tool instead, call inbox.send when its agent.custom_tool_use event arrives, and return the outcome as a user.custom_tool_result.',
    },

    { kind: 'h2', id: 'one-identity', text: 'One agent, one identity, every piece the job needs' },
    {
      kind: 'p',
      text: 'Wrapping 3 vendors as 3 sets of tools works until a job crosses them. The sign-in code arrives by text at one vendor while the browser waits at another, and the email thread and the call log live in separate places. Obsession puts the pieces under one persona. **obsession.personas.create({ inbox: true, phone: "US", browser: true })** gives the agent an inbox, a number and a browser as one identity. The code that arrives by text then reaches the same agent whose browser waits at the login page.',
    },
    {
      kind: 'list',
      items: [
        '**The inbox:** [email for agents](/email) sends and receives, keeps threads and attachments, and reads codes and links out of each email. An inbox is $0.50 a month, and the Free plan includes 3.',
        '**The number:** [a phone number](/phone) sends and receives texts and takes calls, with your own voice agent or ours. A US number is $2 a month and a text $0.015.',
        '**The browser:** [a cloud browser](/browser) keeps its logins between sessions, so the agent signs in once with the logins you give it. Playwright connects to it through browser.cdpUrl, at $0.10 a browser hour.',
        '**The event log:** every email, text, call and page the persona handles lands in one log, dated, with screenshots of the pages. It costs $5 per million events, and obsession.events.list({ persona: persona.id }) reads it.',
      ],
    },
    {
      kind: 'p',
      text: 'A persona costs nothing while it waits, though its number and inbox still bill monthly, and **persona.on("email.received", handler)** runs your code on Obsession’s runtime about 50 ms after an email lands. If your agent needs one piece, one specialist is enough, and [the best email API for AI agents](/blog/best-email-api-for-ai-agents) compares 8. [AgentMail, Twilio, Browserbase and E2B, or every piece on one API](/compare/agentmail-twilio-browserbase-e2b) sets 4 vendors beside one key. That is four integrations to keep working, four bills and four logs.',
    },
    {
      kind: 'p',
      text: 'Teams who don’t write code can run a blueprint such as the [Inbox agent](/blueprints/inbox-agent), or [describe the job in their own words](/no-code). With its own number and browser, the same agent can confirm appointments by text with customers who gave you their number. It can also chase a supplier’s quote by email for weeks, or sign up to your own product and check that the 6-digit code arrives, from one agent to ten thousand.',
    },
    {
      kind: 'cta',
      text: 'Give your Claude agent an inbox, a number and a browser in one call each. Free plan, no credit card.',
      to: '/developers#join',
      label: 'Start free',
    },

    { kind: 'h2', id: 'questions', text: 'Questions about Claude Agent SDK tools' },
    {
      kind: 'faq',
      items: [
        {
          q: 'How do custom tools work in the Claude Agent SDK?',
          a: 'You define a tool with a name, a description, an input schema and an async handler, using tool() in TypeScript or @tool in Python. Wrap it in a server with createSdkMcpServer or create_sdk_mcp_server, pass that server to query() in mcpServers, and list the tool in allowedTools to pre-approve its calls.',
        },
        {
          q: 'What is a tool’s full name in allowedTools?',
          a: 'mcp__{server_name}__{tool_name}, where the server name is your key in mcpServers. A get_temperature tool on a server keyed weather is mcp__weather__get_temperature, and mcp__weather__* allows every tool on that server.',
        },
        {
          q: 'How does Claude Agent SDK tool calling decide whether a call runs?',
          a: 'Each call passes through 6 checks in order: hooks, deny rules, ask rules, the permission mode, allow rules and your canUseTool callback. An approved call never reaches the callback, so checks that must always run belong in a PreToolUse hook.',
        },
        {
          q: 'What tools do Claude Managed Agents include?',
          a: 'The agent toolset, agent_toolset_20260401: bash, read, write, edit, glob, grep, web_fetch and web_search, all on by default. You can add custom tools that your own code runs, and tools from remote MCP servers through the MCP connector.',
        },
        {
          q: 'Do Claude Managed Agents tools ask before they run?',
          a: 'The built-in toolset defaults to always_allow and MCP toolsets to always_ask. You can set always_allow, always_ask or auto per toolset or per tool. On Amazon Bedrock, a toolset with no policy gets auto, or always_ask where auto isn’t available.',
        },
        {
          q: 'How do I give a Claude agent an email address or a phone number?',
          a: 'Connect an MCP server that offers them, or wrap the calls as custom tools. With Obsession, obsession.inboxes.create() gives the agent an address and obsession.numbers.create gives it a number, and replies reach your webhook as events such as email.received.',
          link: { label: 'See the API and MCP', to: '/developers' },
        },
      ],
    },
    {
      kind: 'note',
      title: 'How we checked this',
      text: 'Every line about the Claude Agent SDK and Claude Managed Agents comes from Anthropic’s documentation, read on 6 December 2026, and Anthropic’s post of 2 December 2026 on Amazon Bedrock. The patterns follow their documented names and Obsession’s documented calls; check each name against the SDK version you install. Larkfield is invented.',
    },
  ],

  sources: [
    { title: 'Agent SDK overview', publisher: 'Claude Code documentation', url: SDK_OVERVIEW },
    { title: 'Tools reference', publisher: 'Claude Code documentation', url: SDK_TOOLS_REF },
    { title: 'Give Claude custom tools', publisher: 'Claude Code documentation', url: SDK_CUSTOM },
    { title: 'Connect to external tools with MCP', publisher: 'Claude Code documentation', url: SDK_MCP },
    { title: 'Configure permissions', publisher: 'Claude Code documentation', url: SDK_PERMISSIONS },
    { title: 'Handle approvals and user input', publisher: 'Claude Code documentation', url: SDK_INPUT },
    { title: 'Claude Managed Agents overview', publisher: 'Claude Platform documentation', url: MA_OVERVIEW },
    { title: 'Tools', publisher: 'Claude Managed Agents documentation', url: MA_TOOLS },
    { title: 'Session event stream', publisher: 'Claude Managed Agents documentation', url: MA_EVENTS },
    { title: 'MCP connector', publisher: 'Claude Managed Agents documentation', url: MA_MCP },
    { title: 'Permission policies', publisher: 'Claude Managed Agents documentation', url: MA_POLICIES },
    {
      title: 'Claude Managed Agents for Amazon Bedrock is now available in public preview',
      publisher: 'Anthropic',
      url: MA_BEDROCK_POST,
      date: '2026-12-02',
    },
    { title: 'Claude Managed Agents for Amazon Bedrock', publisher: 'Claude Managed Agents documentation', url: MA_BEDROCK },
  ],

  related: [
    '/developers',
    'email-for-claude-code',
    'ai-agent-tools-vs-mcp',
    'vercel-ai-sdk-tools',
    'recipe:inbox-agent',
    '/email',
  ],
}
