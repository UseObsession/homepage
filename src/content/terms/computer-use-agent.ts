import type { ReferencePage } from '../reference'

/* /glossary/computer-use-agent (Wave 2, 7 Dec 2026; WRITER_BRIEF_WAVE2.md, writer C). Owns "what is a computer use agent";
   also "computer use agent meaning", "computer using agent" and "cua". "Computer use agent" itself stays with
   /blog/computer-use-agents. For anyone meeting the term, and developers choosing how an agent acts. Read on 7 Dec 2026,
   each on its own page: Anthropic's computer use tool docs (the screenshot, decide, act loop, 17 actions, the latency
   limit, the security advice); OpenAI's computer use guide and its Computer-Using Agent post of 23 Jan 2025; Google's
   Gemini Computer Use docs; Microsoft Learn's computer use page, updated 5 Dec 2026 (Computer-Using Agents as the model,
   5 Copilot Credits a step, adapts when buttons move); and the GitHub pages of Agent S and Browser Use. Obsession's lines
   come from the browser and sandbox pages. kestrel.example is invented. No dashes. */
const DEFINITION =
  'A computer use agent is an AI agent that operates a computer the way a person does, by reading screenshots of the screen and acting through a virtual mouse and keyboard.'

const CLAUDE_CU = 'https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool'
const OPENAI_CU = 'https://developers.openai.com/api/docs/guides/tools-computer-use'
const OPENAI_CUA = 'https://openai.com/index/computer-using-agent/'
const GEMINI_CU = 'https://aistudio.google.com/docs/computer-use'
const MS_CU = 'https://learn.microsoft.com/en-us/microsoft-copilot-studio/computer-use'
const AGENT_S = 'https://github.com/simular-ai/Agent-S'
const BROWSER_USE = 'https://github.com/browser-use/browser-use'

export const ref: ReferencePage = {
  kind: 'term',
  name: 'Computer use agent',
  line: 'An AI agent that works a computer from screenshots, clicking and typing like a person at a desk.',
  meta: {
    path: '/glossary/computer-use-agent',
    title: 'What is a computer use agent? An AI that works the screen',
    description:
      'A computer use agent is an AI that reads screenshots and clicks and types like a person. How it works in three steps, who offers one and where it fits.',
    answer: `${DEFINITION} It repeats one loop until the task is done: take a screenshot, decide the next action, then act on it.`,
    ogImage: '/og/glossary-computer-use-agent.png',
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Glossary', path: '/glossary' },
      { name: 'Computer use agent', path: '/glossary/computer-use-agent' },
    ],
  },
  title: 'Computer use agent: an AI agent that sees the screen and clicks',
  dek: 'A computer use agent reaches software that has no API, the interface a company publishes for other programs, by working the screen itself. Anthropic, OpenAI, Google and Microsoft each offer one.',
  primaryKeyword: 'what is a computer use agent',
  keywords: ['computer use agent meaning', 'computer using agent', 'cua'],
  checked: '2026-12-07',
  readingMinutes: 3,
  reader: 'developers',
  term: {
    name: 'Computer use agent',
    alternateName: ['computer-using agent', 'CUA'],
    definition: DEFINITION,
  },
  art: {
    kind: 'log',
    title: 'One task, step by step',
    who: 'A computer use agent in kestrel.example’s stock app',
    rows: [
      { time: '09:00:01', text: 'Screenshot of the stock app', detail: 'Sent to the model as an image', tone: 'info' },
      { time: '09:00:03', text: 'Model decides: click Add item', detail: 'At x 412, y 230 in screenshot pixels', tone: 'info' },
      { time: '09:00:03', text: 'Virtual mouse clicks Add item', detail: 'Your code performs the action', tone: 'info' },
      { time: '09:00:04', text: 'New screenshot: the item form is open', detail: 'The model checks the click worked', tone: 'ok' },
      { time: '09:00:09', text: 'Types RD-4821 and quantity 50, then saves', detail: 'Another screenshot confirms the new row', tone: 'ok' },
    ],
    foot: 'Kestrel and its stock app are invented. Every action is followed by a fresh screenshot.',
  },
  blocks: [
    { kind: 'h2', id: 'how-it-works', text: 'How a computer use agent works, in three steps' },
    {
      kind: 'p',
      text: '[Anthropic’s computer use documentation](' +
        CLAUDE_CU +
        ') describes the loop. Your code sends the model a task, and the model asks for one action at a time on a machine you control.',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**Screenshot:** your code captures the screen and sends it as an image.',
        '**Decide:** the model picks the next action, such as a click at a point in screenshot pixels or text to type.',
        '**Act:** your code moves the virtual mouse or types, then takes a new screenshot to check the result.',
      ],
    },
    {
      kind: 'p',
      text: 'It repeats until the task is done or your step limit runs out. Anthropic’s loop returns a screenshot after every action, so the model can check the result.',
    },
    { kind: 'h2', id: 'examples', text: 'Computer use agents from the labs and open source' },
    {
      kind: 'list',
      items: [
        '**Anthropic:** Claude’s computer use tool, with 17 actions on any desktop you run.',
        '**OpenAI:** [the computer tool](' +
          OPENAI_CU +
          ') in the Responses API. Its first such model, [the Computer-Using Agent](' +
          OPENAI_CUA +
          '), arrived on 23 January 2025 and gave the term its initials, CUA.',
        '**Google:** [Gemini’s Computer Use tool](' + GEMINI_CU + ') returns actions for browsers, phones and desktops.',
        '**Microsoft:** [computer use in Copilot Studio](' +
          MS_CU +
          '), for websites and Windows apps, at 5 Copilot Credits a step.',
        '**Open source:** [Agent S](' +
          AGENT_S +
          ') for desktops and [Browser Use](' +
          BROWSER_USE +
          ') for browsers, each with the model you choose.',
      ],
    },
    { kind: 'h2', id: 'where-it-fits', text: 'Where a computer use agent fits, and the risk' },
    {
      kind: 'p',
      text: 'Each action costs a model call and an image, so it runs slower and costs more than an API call. It earns its place on software nothing else can reach, such as a desktop app with no API.',
    },
    {
      kind: 'p',
      text: 'Text on the screen can carry instructions the model may follow, which the labs call prompt injection. They advise a dedicated machine with little access and a person to confirm steps such as payments.',
    },
    {
      kind: 'p',
      text: 'Obsession gives an agent a [cloud browser](/browser) that keeps its logins and a [sandbox](/sandbox) to run code. Its own inbox and phone number receive the sign-in codes and replies under the same identity. Every page and message lands in one event log. [Computer use agents](/blog/computer-use-agents) compares it with API calls and browser agents.',
    },
    {
      kind: 'faq',
      items: [
        {
          q: 'What does CUA stand for?',
          a: 'Computer-using agent. OpenAI named its model the Computer-Using Agent in January 2025, and Microsoft uses CUA for the models behind computer use in Copilot Studio.',
        },
        {
          q: 'Is a computer use agent the same as RPA?',
          a: 'Both work an app’s screen. An RPA bot replays steps recorded in advance, while a computer use agent decides each step from the screenshot, so it can keep going when a button moves.',
          link: { label: 'RPA vs AI agents', to: '/blog/rpa-vs-ai-agents' },
        },
        {
          q: 'Should an agent use computer use or an API?',
          a: 'An API wherever one exists, because it returns structured data in one request. Computer use is for software with no API.',
          link: { label: 'Computer use agents, compared', to: '/blog/computer-use-agents' },
        },
      ],
    },
  ],
  sources: [
    { title: 'Computer use tool', publisher: 'Claude Platform Docs', url: CLAUDE_CU },
    { title: 'Computer use', publisher: 'OpenAI API documentation', url: OPENAI_CU },
    { title: 'Computer-Using Agent', publisher: 'OpenAI', url: OPENAI_CUA, date: '2025-01-23' },
    { title: 'Computer Use', publisher: 'Google AI Studio documentation', url: GEMINI_CU },
    { title: 'Automate web and desktop apps with computer use', publisher: 'Microsoft Learn', url: MS_CU, date: '2026-12-05' },
    { title: 'Agent S', publisher: 'Simular on GitHub', url: AGENT_S },
    { title: 'Browser Use', publisher: 'GitHub', url: BROWSER_USE },
  ],
  related: [
    'computer-use-agents',
    '/sandbox',
    '/browser',
    '/glossary/headless-browser',
    '/glossary/cloud-browser',
    '/glossary/ai-agent',
    'rpa-vs-ai-agents',
    'browser-automation-tools-for-ai-agents',
    'recipe:sign-in-code-check',
  ],
}
