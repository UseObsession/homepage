import { piecePaths } from '../piecePaths'
import { prices } from '../prices'
import type { PiecePage } from './types'

/* Sandbox (/sandbox), 21 Nov 2026: a code sandbox for AI agents, a computer in the cloud that starts only when a task
   needs it and stops when the task ends. The agent runs the code it writes, installs packages and works with files, set
   apart from the developer's own systems, with the internet only when they allow it. "Code sandbox" stays as people
   type it. Prices are read from prices.ts, never retyped. */

const sub =
  'Obsession gives your AI agents a code sandbox, a computer in the cloud where they run code, install packages and work with files. It starts when a task needs it and stops when the task ends.'

const code = `import { Obsession } from "obsession"

const obsession = new Obsession({ apiKey: process.env.OBSESSION_API_KEY })

// A computer for this task only
const sandbox = await obsession.sandboxes.create()

// Run the code your agent wrote
await sandbox.run("pip install pandas")
await sandbox.run("python report.py")

// When the task ends, the sandbox stops and so does the bill`

export const sandbox: PiecePage = {
  id: 'sandbox',
  name: 'Sandbox',
  meta: {
    path: piecePaths.sandbox,
    title: 'A code sandbox for AI agents, started per task · Obsession',
    description:
      'A code sandbox for AI agents: a cloud computer that starts when a task needs it and stops when it ends. Run Python or Node, install packages, use files.',
    answer: sub,
    breadcrumb: [
      { name: 'Home', path: '/' },
      { name: 'Sandbox', path: piecePaths.sandbox },
    ],
  },

  hero: {
    headline: 'A code sandbox for AI agents: a fresh computer for each task',
    sub,
    code,
  },

  scene: {
    heading: 'A computer for each agent, for the files it finds.',
    line: 'An agent downloads a statement, a spreadsheet or a PDF and needs to work on it. The sandbox runs the code, sends back the result and keeps the output in the log.',
    steps: [
      { icon: 'mail', label: 'A report arrives by email' },
      { icon: 'sandbox', label: 'The agent runs code on it' },
      { icon: 'check', label: 'It checks every row' },
      { icon: 'webhook', label: 'The answer goes to your system' },
    ],
    who: 'Ledger agent 7 at fenwick.example',
    note: '1,204 rows checked in 1.8 seconds',
    fleet: '3,000 runs today',
    rows: [
      { at: '06:00', kind: 'email.received', text: 'Daily settlement report · settlements.csv attached' },
      { at: '06:00', kind: 'sandbox.finished', text: '1,204 rows checked in 1.8 s · 3 don’t match the bank', tone: 'ok' },
      { at: '06:01', kind: 'email.sent', text: 'The 3 mismatches, row by row, to finance@fenwick.example' },
      { at: '06:01', kind: 'webhook', text: 'Mismatch list sent to your accounting system' },
    ],
    caption: 'A report in, code run on it, and the rows that don’t match out, before anyone starts work. Fenwick is an invented example.',
    desk: {
      clock: 'Tue 06:01',
      value: { n: '1.8 s', label: 'to check 1,204 rows' },
      tool: {
        kind: 'term',
        brand: 'terminal',
        app: 'Terminal · sandbox',
        lines: [
          { text: '$ pip install pandas', tone: 'cmd' },
          { text: '$ python report.py', tone: 'cmd' },
          { text: 'reading settlements.csv', tone: 'dim' },
          { text: '1,204 rows checked in 1.8 s', tone: 'ok' },
          { text: '3 rows don’t match the bank', tone: 'fail' },
          { text: 'result written to the log', tone: 'dim' },
        ],
      },
      toast: {
        from: 'Ledger agent 7',
        title: 'Send 3 mismatches to finance?',
        body: 'The rows that don’t match the bank, listed one by one, to finance@fenwick.example.',
        no: 'Edit first',
        ok: 'Send to finance',
        done: 'Sent at 06:01',
      },
    },
  },
  can: {
    heading: 'Your agent runs its own code, away from your systems.',
    line: 'A full Linux computer for each task, gone when the task is done.',
    items: [
      { title: 'Starts when needed', line: 'It starts when your agent calls for one, and stops when the task ends.' },
      { title: 'Any language', line: 'Python and Node are ready to use, with a shell for anything else on Linux.' },
      { title: 'Install what it needs', line: 'pip, npm and apt work as they do on your own machine.' },
      { title: 'Files in and out', line: 'Upload a spreadsheet, run code on it, and download the chart or report it makes.' },
      { title: 'Sealed off', line: 'Each sandbox is set apart from the others and from your systems, so your agent’s code touches only its sandbox.' },
      { title: 'The internet when you allow it', line: 'Turn network access on to fetch data or call an API, or keep it offline.' },
    ],
  },

  events: ['sandbox.finished'],

  price: {
    heading: 'A sandbox is billed only while it works.',
    line: 'Pay for the processor time and memory it uses.',
  },

  together: {
    heading: 'The sandbox does the work the other pieces bring in.',
    line: 'One API key and one bill cover every piece.',
    items: [
      { piece: 'email', line: 'Work through an inbox’s attachments, such as invoices and spreadsheets.' },
      { piece: 'phone', line: 'Turn call transcripts into summaries or tickets.' },
      { piece: 'messaging', line: 'Reply on WhatsApp or Slack with a chart your code made.' },
      { piece: 'browser', line: 'Clean and check the files the browser downloads.' },
      { piece: 'personas', line: 'A persona starts a sandbox only for a task that runs code.' },
    ],
  },

  faq: {
    heading: 'Run the code your agent writes, set apart from everything else.',
    items: [
      {
        q: 'What is a code sandbox for AI agents?',
        a: 'A computer in the cloud, set apart from your systems, where an agent runs the code it writes. It installs packages, reads and writes files and returns the results.',
        link: { label: 'RL environments for AI agents', to: '/blueprints/train-and-test-agents' },
      },
      {
        q: 'Which languages can it run?',
        a: 'Any language that runs on Linux. Python and Node are ready to use, and your agent can install anything else with pip, npm or apt.',
      },
      {
        q: 'What happens when the task ends?',
        a: 'The sandbox stops and billing stops with it. Download the files you want to keep before it stops.',
      },
      {
        q: 'Can a sandbox reach the internet?',
        a: 'Only if you allow it. Turn network access on to fetch data or call an API, or leave it off.',
      },
      {
        q: 'What does a sandbox cost?',
        a: `${prices.sandbox.name}: ${prices.sandbox.amount} ${prices.sandbox.unit}.`,
      },
    ],
  },

  final: {
    heading: 'Give your agent a computer for each task.',
    capture: { kind: 'waitlist', button: 'Start free', interest: 'any', source: 'piece-sandbox' },
  },
}
