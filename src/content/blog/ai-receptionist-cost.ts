import type { BlogPost } from './types'

/* Wave 1, post C (_research/seo/gsc-trends-6dec/PLAN.md section 3, row 4; WRITER_BRIEF.md, Seun's "Yes, approve",
   6 Dec 2026): what an AI receptionist costs. Primary "ai receptionist cost"; secondaries from Google suggestions (US and
   UK, 6 Dec 2026, autocomplete_wave1_6dec.json): ai receptionist pricing, ai receptionist cost per month, ai front desk
   cost. Never bare "ai receptionist" or "ai receptionist for small business" (/use-cases/ai-receptionist), "ai receptionist
   phone number" (/blueprints/answer-every-customer), the voice agent pricing phrases (/blog/ai-voice-agent-for-small-business)
   or the build phrases (/blog/how-to-build-an-ai-receptionist). Readers: owners of clinics, trades, salons and law firms,
   and agencies that resell receptionists.
   Every vendor price was read on its own page on 6 Dec 2026, US dollars before tax: Smith.ai's AI Receptionist pricing
   ($50 for 25 calls up to $800 for 500, $2.10 to $3 an extra call, $1,000+ quoted from 1,000 calls, every AI-answered call
   counts, up to 10% removed for flagged spam); Ruby (two price sets on one page without a label: $250 or $255 for 50
   minutes, $1,725 or $1,770 for 500; no overage listed); Goodcall ($79, $129, $299 for 100, 500, 2,000 unique callers, 79,
   26 and 15 cents an extra caller, about 150, 750 and 3,000 calls by its own estimate, a local number included, minutes not
   metered); RingCentral AI Receptionist ($49 a month with 100 minutes standalone, or $39 plus a $30 RingEX Core plan;
   $0.50 a minute past the included minutes in 30-second increments; HIPAA and SOC 2 listed; 14-day trial); Nextiva's
   pricing page (XBert pay as you go $1.50 an interaction after 10 free; Premium $100 with 100 conversations then $0.99;
   Premium+ $2,500 with 1,000, overage not stated); Zoom Virtual Agent Receptionist ($25 a month billed annually for 100
   minutes; with Zoom Phone from $0.25 a minute billed annually plus Zoom Phone; no monthly price or add-on minute price
   shown); Jobber's pricing page (Core $29, Connect $99, Grow $149 a month billed annually; Receptionist add-on $99) and its
   help article updated 1 Dec 2026 (100 conversations, $0.79 each after, unlimited on Plus, a pause setting); Rosie ($49,
   $149, $299 for 250, 1,000, 2,000 minutes; no booking or transfers on $49; overage question unanswered on the page);
   GoTo Connect (no price, contact sales; 100 AI receptionist credits on its Phone System + AI Receptionist plan); Beside
   ($99 for 5,000 credits, $249.99 for 12,500; no credit rate per call); Retell AI ($0.07 to $0.31 a minute) and Vapi (its
   calculator: 1,000 minutes $82 to $129; HIPAA add-on $2,000 a month). The BLS receptionists page (modified 29 Oct 2026,
   May 2025 wages), Invoca's call answer rate post (19 Aug 2026, its 2026 Lead Conversion Benchmarks over 70 million
   calls) and CallRail's consumer survey post (25 Sep 2025, 1,000 US consumers) were read the same day. Dialpad and the
   two products called Sophie/Sophiie were looked at and left out (no price on their own pages). Obsession's figures are
   list rates from src/lib/pricing/pricing.json (version 2026-11-22.3): number $2 a month, calls $0.012 a minute, a
   persona's own voice $0.0676 a minute, tokens on Auto $0.975 and $4.875 per million, texts $0.015, inbox $0.50, emails
   $0.40 per 1,000, events $5 per million, US texting registration $25 once then $17 a month per campaign, counted toward
   a plan's covered usage; plans $20, $99, $499 covering $20, $111, $588. Tokens per call minute (15,000 in, 300 out) are
   pricing.json's own assumption (phone.callTokensPerMinute), labelled an estimate. Each month was billed by the engine
   (cheapestPlan in src/lib/pricing/engine.js) on example inputs: calls of 3 minutes, a text per call, 1 in 4 replied, one
   email per call, 4 events per call plus one per text, one campaign per business. Every size table is a labelled example.
   General information, not legal advice. British English, no dashes. */

const SMITH = 'https://smith.ai/pricing/ai-receptionist'
const RUBY = 'https://www.ruby.com/pricing/'
const GOODCALL = 'https://www.goodcall.com/pricing'
const RINGCENTRAL = 'https://www.ringcentral.com/pricing/ai-receptionist'
const NEXTIVA = 'https://www.nextiva.com/pricing'
const ZOOM = 'https://www.zoom.com/en/products/voip-phone/features/ai-receptionist/'
const JOBBER = 'https://www.getjobber.com/pricing/'
const JOBBER_HELP = 'https://help.getjobber.com/en/articles/receptionistpowered-by-jobber-ai/'
const ROSIE = 'https://heyrosie.com/pricing'
const GOTO = 'https://www.goto.com/pricing/connect'
const BESIDE = 'https://www.beside.com/pricing'
const BLS = 'https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm'
const INVOCA = 'https://www.invoca.com/blog/fix-your-call-answer-rate'
const CALLRAIL = 'https://www.callrail.com/blog/missed-calls-cost-businesses-more-than-ever'
const RETELL = 'https://www.retellai.com/pricing'
const VAPI = 'https://vapi.ai/pricing'

export const post: BlogPost = {
  slug: 'ai-receptionist-cost',
  title: 'AI receptionist cost in 2026: per call, per minute and per month',
  dek: 'Ten AI receptionists and answering services, priced from their own pages on 6 December 2026. Each month is worked out at 200, 1,000 and 3,000 calls, beside a receptionist on staff and the cost of building one.',
  metaTitle: 'AI receptionist cost: what small businesses pay each month',
  description:
    'AI receptionist cost in December 2026: 10 vendors priced per call, minute and month from their own pages, against a receptionist on staff and a build.',
  answer:
    'AI receptionist cost runs from $25 to $100 a month on entry plans to about $172 to $1,499 a month at 1,000 calls, as listed on 6 December 2026. Built from Obsession’s number, call minutes and a model, a 3-minute call costs about $0.29 at list rates for the minutes, the agent’s own voice and model tokens. Goodcall is the lowest finished service we could price at 1,000 calls a month: about $172, against $3,168 for one receptionist on US median pay.',
  primaryKeyword: 'ai receptionist cost',
  keywords: ['ai receptionist pricing', 'ai receptionist cost per month', 'ai front desk cost'],
  category: 'Answer every customer',
  published: '2026-12-07',
  updated: '2026-12-07',
  readingMinutes: 12,
  authors: [
    { name: 'Seun Akinniranye', role: 'Cofounder' },
    { name: 'James Akinniranye', role: 'Cofounder' },
  ],
  hero: {
    art: {
      kind: 'report',
      title: '1,000 calls a month, priced 6 Dec 2026',
      period: 'Each vendor’s own listed prices, US dollars',
      cols: ['Priced by', 'A month'],
      rows: [
        { name: 'Goodcall', cells: ['Caller', '$172'] },
        { name: 'Jobber Receptionist', cells: ['Conversation', '$810 + plan'] },
        { name: 'Nextiva XBert', cells: ['Conversation', '$991'] },
        { name: 'Smith.ai', cells: ['Call', 'From $1,000'] },
        { name: 'RingCentral', cells: ['Minute', '$1,499'] },
        { name: 'Receptionist on staff', cells: ['Salary', '$3,168'], tone: 'info' },
      ],
      notes: [
        'Example volume: 1,000 calls of about 3 minutes, 1 conversation each, about 667 unique callers.',
        'The staff line is US median pay for receptionists (BLS, May 2025), office hours only.',
      ],
    },
  },

  blocks: [
    {
      kind: 'p',
      text: 'AI receptionist cost starts at $25 to $100 a month on vendors’ entry plans, and at 1,000 calls a month the same vendors come to about $172 to $1,499. Past the plan, each extra caller, conversation or call costs 15¢ to $3, and each extra minute $0.25 to $0.50. Every price here is as listed on 6 December 2026.',
    },
    {
      kind: 'p',
      text: 'An AI receptionist answers your business number in a natural voice, books into your calendar, answers from your price list and hours, and texts the caller afterwards. Vendors bill clinics, trades, salons, law firms and the agencies that resell receptionists on 5 different units. The unit is the minute, the call, the unique caller, the conversation or the credit, depending on the vendor. The same month of calls can cost $172 with one vendor and $1,499 with another. For owners and agencies who build their own, Obsession gives the receptionist its own number, inbox and browser under one identity, on one bill. [An AI receptionist on its own number](/use-cases/ai-receptionist) walks through the setup.',
    },

    { kind: 'h2', id: 'picks', text: 'AI receptionist cost, by job' },
    {
      kind: 'list',
      items: [
        '**Best for agencies and builders serving many businesses:** Obsession, because each business gets its own number, inbox and texting registration on one bill, for about $94 a client a month at 250 calls.',
        '**Best for one location with repeat callers:** Goodcall, because it bills each caller once a month, about $172 at 1,000 calls.',
        '**Best for a home service business on Jobber:** Jobber Receptionist, because it books straight into Jobber’s schedule for $99 a month.',
        '**Best for a set pool of minutes with booking on the call:** Rosie, because $149 covers 1,000 minutes with calendar booking and live transfers.',
        '**Best for calls a person should answer:** Ruby, because its live receptionists answer 24/7, from $250 a month for 50 minutes.',
      ],
    },

    { kind: 'h2', id: 'units', text: 'How vendors charge: per minute, call, caller, conversation or credit' },
    {
      kind: 'list',
      items: [
        '**Per minute:** RingCentral, Zoom, Rosie and Ruby count how long each call lasts. RingCentral rounds call time up in 30-second steps.',
        '**Per call:** Smith.ai counts every call its AI answers and lets you remove up to 10% a cycle that you flag as spam.',
        '**Per unique caller:** Goodcall counts each phone number once a month, however often it rings, and puts the average at about 1.5 calls per caller.',
        '**Per conversation:** Jobber and Nextiva count conversations. At Jobber a call and a text thread both count, and a text thread stays one conversation for up to 24 hours.',
        '**Per credit:** Beside sells monthly credits that different actions use in different amounts, and its pricing page lists no credit rate for a call.',
      ],
    },
    {
      kind: 'p',
      text: 'The right unit depends on how your phone rings. A law firm or clinic with long intake calls pays less per call or per caller than per minute. A trade whose customers ring back about the same job pays less per unique caller. A salon with short booking calls does well on a pool of minutes.',
    },

    { kind: 'h2', id: 'compared', text: 'AI receptionist pricing compared', compare: true },
    {
      kind: 'p',
      text: 'We make Obsession, so every other option is described from its provider’s own pages as of 6 December 2026. Prices are US dollars before tax.',
    },
    {
      kind: 'table',
      compare: true,
      caption: 'AI receptionists, answering services and a hire, from each provider’s own pages as listed on 6 December 2026',
      cols: ['Option', 'What it does well', 'Price', 'Where it stops', 'Best for'],
      rows: [
        [
          'Obsession (ours): [Phone](/phone), [AI receptionist](/use-cases/ai-receptionist)',
          'A number, an inbox and a browser under one identity; every call, text and email in one event log',
          'Free, then $20, $99 or $499 a month; usage per piece',
          'You bring a voice agent or use the agent’s own voice; US texting registration is $17 a month per business',
          'Builders and agencies running receptionists for many businesses',
        ],
        [
          'Goodcall: [its pricing page](' + GOODCALL + ')',
          'A local number included or your number forwarded; minutes never metered',
          '$79, $129 or $299 a month for 100, 500 or 2,000 unique callers\nExtra callers 15¢ to 79¢',
          'Billed per unique caller; annual prices not listed',
          'Owner-run shops and groups with repeat callers',
        ],
        [
          'Rosie: [its pricing page](' + ROSIE + ')',
          'Calendar booking, live and warm transfers and texts during the call from $149; 7-day trial',
          '$49, $149 or $299 a month for 250, 1,000 or 2,000 minutes',
          'No calendar booking or transfers on $49; overage rate not stated',
          'Trades and salons that want a set pool of minutes',
        ],
        [
          'RingCentral AI Receptionist: [its pricing page](' + RINGCENTRAL + ')',
          'A new number, texts after the call, HIPAA and SOC 2 listed; 14-day trial',
          '$49 a month with 100 minutes\nOr $39 plus a $30 RingEX plan\n$0.50 a minute after',
          'Minute bundles offered without prices',
          'Low-volume lines, or teams already on RingEX',
        ],
        [
          'Zoom Virtual Agent Receptionist: [its page](' + ZOOM + ')',
          'Works with any phone system, or inside Zoom Phone',
          '$25 a month billed annually for 100 minutes\nWith Zoom Phone: from $0.25 a minute billed annually',
          'Monthly price and extra minutes not listed; Zoom Phone seats on top',
          'Teams already on Zoom Phone',
        ],
        [
          'Jobber Receptionist: [its pricing page](' + JOBBER + '), [its help article](' + JOBBER_HELP + ')',
          'Books jobs straight into Jobber’s schedule from calls and texts',
          '$99 a month add-on with 100 conversations\n$0.79 per extra conversation\nUnlimited on the Plus plan',
          'Needs a Jobber plan, from $29 a month billed annually',
          'Home service businesses already on Jobber',
        ],
        [
          'Nextiva XBert: [its pricing page](' + NEXTIVA + ')',
          'Receptionist, FAQ and after-hours agents; 14-day trial of the receptionist',
          '$1.50 per interaction after 10 free\nPremium: $100 a month for 100, then $0.99\nPremium+: $2,500 for 1,000',
          'Premium+ overage not stated',
          'Businesses on Nextiva’s phone system',
        ],
        [
          'Smith.ai AI Receptionist: [its pricing page](' + SMITH + ')',
          'Intake, booking and transfer to a live receptionist; month to month',
          '$50 a month for 25 calls\n$150 to $800 for 75 to 500 calls\nQuoted from 1,000 calls',
          'Every AI-answered call counts; $2.10 to $3 per extra call',
          'Firms that want a person on standby',
        ],
        [
          'GoTo Connect AI Receptionist: [its pricing page](' + GOTO + ')',
          '100 AI receptionist credits on its Phone System + AI Receptionist plan',
          'Not listed: contact sales',
          'No public price',
          'Teams already on GoTo Connect',
        ],
        [
          'Beside: [its pricing page](' + BESIDE + ')',
          'Monthly credits shared across the agent’s work; bought credits never expire',
          '$99 a month for 5,000 credits\n$249.99 for 12,500',
          'No credit rate per call on the page',
          'Owners comfortable with credit billing',
        ],
        [
          'Ruby: [its pricing page](' + RUBY + ')',
          'Live receptionists 24/7, with AI transcripts at no extra cost',
          '$250 or $255 a month for 50 minutes\n$1,725 or $1,770 for 500 minutes',
          'Two price sets shown without a label; overage not listed',
          'Calls where a person should answer every time',
        ],
        [
          'A receptionist on staff: [BLS](' + BLS + ')',
          'Knows your customers and handles walk-ins',
          '$38,010 a year, US median pay, about $3,168 a month',
          'Office hours, one call at a time',
          'A front desk with walk-ins',
        ],
      ],
    },

    { kind: 'h2', id: 'month', text: 'What a month costs at 200, 1,000 and 3,000 calls' },
    {
      kind: 'p',
      text: 'Each vendor counts differently, so the table applies each one’s listed prices to the same example business. Calls average 3 minutes, each call is 1 conversation, and Goodcall’s own figure of about 1.5 calls per unique caller holds. Your phone bill or call log gives your own call count.',
    },
    {
      kind: 'table',
      caption: 'Example inputs: calls of about 3 minutes, 1 conversation each, about 1.5 calls per unique caller. US dollars a month, from each provider’s prices as listed on 6 December 2026',
      cols: ['Option', '3,000 calls, 3 locations', '1,000 calls, one busy location', '200 calls, an owner-run trade'],
      rows: [
        ['Goodcall', '$299', 'About $172', 'About $105'],
        ['Rosie', 'Past its largest plan', '$299 plus overage at a rate not listed', '$149'],
        ['Zoom, with Zoom Phone', '$2,250 plus Zoom Phone', '$750 plus Zoom Phone', '$150 plus Zoom Phone'],
        ['Jobber Receptionist', '$2,390 plus a Jobber plan', '$810 plus a Jobber plan', '$178 plus a Jobber plan'],
        ['Nextiva XBert, Premium', '$2,971', '$991', '$199'],
        ['Smith.ai AI Receptionist', 'Quoted', 'From $1,000, quoted', '$385'],
        ['RingCentral AI Receptionist', '$4,499', '$1,499', '$299'],
        ['Ruby, live receptionists', 'Quoted', 'Quoted', '$1,725 or more'],
        ['Receptionists on staff, US median pay', '$9,503 for 3, office hours', '$3,168, office hours', '$3,168, office hours'],
        ['Built from the pieces, the agent’s own voice', '$854', '$314', '$81'],
      ],
    },
    {
      kind: 'list',
      items: [
        '**Goodcall:** 2,000 callers on Scale at $299; about 667 on Growth, $129 plus 167 extra callers at 26¢; about 133 on Starter, $79 plus 33 at 79¢.',
        '**Rosie:** 600 minutes fit Scale’s 1,000; 3,000 minutes pass Growth’s 2,000, and 9,000 pass every listed plan.',
        '**Jobber:** $99 plus $0.79 for each conversation past 100, on top of a plan from $29 a month billed annually. The Plus plan includes unlimited conversations.',
        '**Nextiva:** Premium’s $100 plus $0.99 a conversation past 100. Premium+ at $2,500 covers 1,000 conversations.',
        '**Smith.ai:** Pro’s 150 calls for $270 plus 50 extra calls at $2.30. Its 1,000-call tier reads $1,000 and up.',
        '**RingCentral:** $49 plus $0.50 for each minute past 100. It sells minute bundles without listing their prices, and a bundle would bring the larger columns down.',
      ],
    },

    { kind: 'h2', id: 'catches', text: 'What to check before you sign' },
    {
      kind: 'list',
      items: [
        '**What happens past the plan.** Jobber lets you pause its receptionist at the limit, and it then stops answering calls and texts until the next billing cycle. RingCentral keeps answering and bills $0.50 a minute.',
        '**What counts.** Smith.ai counts every call its AI answers, with up to 10% removed for spam you flag. Goodcall and Jobber leave spam out of the count.',
        '**What the entry plan leaves out.** Rosie’s $49 plan has no calendar booking and no call transfers, only a text link to book; both start on its $149 plan.',
        '**Prices the page doesn’t show.** GoTo lists no price. Zoom shows its annual price only. Nextiva says monthly rates on its seat plans are higher than annual, without the figure. Ruby shows two price sets without saying which applies.',
        '**Patient calls.** RingCentral lists HIPAA, the US law on patient data, and SOC 2 on its standalone plan. Vapi, a voice agent builder, lists HIPAA as a $2,000 a month add-on. Ask any vendor for a business associate agreement before patients’ details pass through it.',
        '**The text after the call.** US carriers require a business that texts from a 10-digit number to register first, a process called 10DLC. A finished service files it for you; a build pays for it per business, and [10DLC registration](/blog/10dlc-registration) covers the steps.',
      ],
    },
    {
      kind: 'p',
      text: 'RingCentral’s page also runs an offer of 6 months free, with terms applying. A free period moves the first bill, so compare the month after it.',
    },

    { kind: 'h2', id: 'staff', text: 'What a receptionist on staff costs' },
    {
      kind: 'p',
      text: '[The US Bureau of Labor Statistics](' +
        BLS +
        ') puts median pay for receptionists at $38,010 a year, or $18.27 an hour, in May 2025. In healthcare and social assistance the median was $19.00 an hour. That is about $3,168 a month before payroll taxes, holidays and sick cover, for one person working office hours.',
    },
    {
      kind: 'p',
      text: 'Answering every hour of the week takes more people. A week has 168 hours, so round-the-clock cover is about 4.2 full-time receptionists at 40 hours each, or about $159,600 a year at median pay before payroll taxes. A live answering service sits between the two: Ruby lists $250 a month for 50 minutes.',
    },

    { kind: 'h2', id: 'missed', text: 'What missed calls cost' },
    {
      kind: 'p',
      text: '[Invoca](' +
        INVOCA +
        '), which tracks phone calls for businesses, analysed more than 70 million calls for its 2026 benchmarks and found that 56% of callers to businesses spoke to a person. The rate was 54% in healthcare and 52% in home services. [CallRail surveyed 1,000 US consumers](' +
        CALLRAIL +
        ') and published the results in September 2025. When a business doesn’t answer, 21% said they immediately call another business, and 42% leave a voicemail.',
    },
    {
      kind: 'p',
      text: 'At 3,000 calls a month, Invoca’s rate leaves about 1,320 callers who don’t reach a person. If the survey holds for your callers, about 277 of them ring another business straight away. At 1,000 calls that is about 92 callers a month, and at 200 calls about 18. Multiply by what one booked job is worth to you, from your own invoices, to see what the gap costs each month.',
    },

    { kind: 'h2', id: 'build', text: 'What it costs to build your own AI receptionist' },
    {
      kind: 'p',
      text: 'A developer or an agency can build a receptionist from a phone number, call minutes, a voice with an AI model behind it, and texts with the US registration they need. The worked prices are Obsession’s list rates, read from its [published rates](/pricing/rates) on 6 December 2026; the same steps apply with any provider. The cost for each part:',
    },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**A number:** $2 a month for a US or UK number.',
        '**Call minutes:** $0.012 a minute, in or out.',
        '**A voice and a model:** bring your own voice agent at its own rate. [Retell AI](' +
          RETELL +
          ') lists $0.07 to $0.31 a minute, and [Vapi’s calculator](' +
          VAPI +
          ') puts 1,000 minutes at $82 to $129. Or let the agent speak in its own voice for $0.0676 a minute on top of the call minute, plus model tokens.',
        '**Model tokens:** on Auto, the default model, $0.975 per million tokens in and $4.875 per million out. A minute of conversation sends about 15,000 tokens and gets about 300 back, around $0.016 a minute, an estimate that assumes the transcript so far is sent each turn.',
        '**Texts:** $0.015 each, sent or received, carrier fees included.',
        '**US texting registration:** $25 once to file each business’s campaign, then $17 a month while it’s active. Each business that texts needs its own.',
        '**A plan:** Developer $20, Startup $99 or Scale $499 a month, covering $20, $111 or $588 of that usage; anything past it bills at list rates.',
      ],
    },
    {
      kind: 'p',
      text: 'A minute answered in the agent’s own voice comes to about $0.096 all in, or about $0.29 for a 3-minute call. With your own voice agent, the number, minutes and texts cost about 5¢ to 15¢ a call before the voice agent’s own rate.',
    },
    {
      kind: 'art',
      art: {
        kind: 'price',
        title: 'One location, 1,000 calls a month',
        rows: [
          { label: 'A US number', value: '$2.00' },
          { label: 'Call minutes', value: '$36.00', note: '3,000 at $0.012' },
          { label: 'The agent’s own voice', value: '$202.80', note: '3,000 at $0.0676' },
          { label: 'Model tokens on Auto', value: '$48.27', note: 'about 45M in, 0.9M out' },
          { label: 'Texts', value: '$18.75', note: '1,250 at $0.015' },
          { label: 'US texting registration', value: '$17.00', note: 'plus $25 once' },
          { label: 'Inbox, emails and events', value: '$0.93' },
        ],
        total: { label: 'On Startup, $99 covering $111 of it', value: '$313.75', note: '$325.75 of usage in all' },
      },
      caption: 'Example: one location answering 1,000 calls of about 3 minutes, at Obsession’s list rates on 6 December 2026. Each call sends a text and a summary email, and 1 in 4 callers reply.',
    },
    {
      kind: 'table',
      caption: 'Example inputs as in the picture, with 40 businesses of 250 calls for the agency and one US texting campaign per business. US dollars a month at list rates on 6 December 2026, before each campaign’s $25 filing',
      cols: ['Business', 'Agent speaks in its own voice', 'Your voice agent on the number'],
      rows: [
        ['An agency, 40 clients at 250 calls each', '$3,753 on Scale, about $94 a client', '$1,243 on Scale, plus the voice agent’s minutes'],
        ['3 locations, 3,000 calls', '$854 on Scale', '$178 on Startup, plus the voice agent’s minutes'],
        ['One location, 1,000 calls', '$314 on Startup', '$75 on Developer, plus the voice agent’s minutes'],
        ['Owner-run trade, 200 calls', '$81 on Developer', '$31 on Developer, plus the voice agent’s minutes'],
      ],
    },
    {
      kind: 'p',
      text: 'For an agency, registration is the line that grows with every client, because each business that texts registers its own campaign. At 40 clients that is $680 a month and $1,000 to file.',
    },

    { kind: 'h2', id: 'one-identity', text: 'One receptionist identity for the call, the text and the email' },
    {
      kind: 'p',
      text: 'Most of what a receptionist call is worth arrives after it ends: the booking text, the reply two hours later, the emailed quote, the callback promised for the morning. Each of those has to reach the same agent with the whole history in front of it.',
    },
    {
      kind: 'p',
      text: 'Obsession gives AI agents phone numbers, inboxes and browsers, plus messaging and a computer to run code. They come on one API, the interface a developer’s code calls, and one bill. For a receptionist, that means:',
    },
    {
      kind: 'list',
      items: [
        '**A phone number:** a US or UK number the agent owns. It answers calls through your voice agent or in its own voice, and it sends and receives texts. Every call and text triggers your webhook, a message sent to your own system.',
        '**An inbox:** a real email address for the confirmation, the quote and the customer’s reply.',
        '**Messaging:** WhatsApp and iMessage for customers who would rather message, from the same identity.',
        '**A browser:** a cloud browser that stays signed in, with the logins you give it, to a booking system that offers no connection of its own.',
      ],
    },
    {
      kind: 'p',
      text: 'A persona puts them under one name, so the caller who rings at 9pm and texts at 11pm reaches the same receptionist, with both on one timeline. A persona costs nothing while it waits, though its number and inbox bill monthly. Every call, text and email lands in one event log, dated, with the transcript or message itself. The day’s bookings can go to Slack, a sheet or your CRM.',
    },
    {
      kind: 'p',
      text: 'The receptionist says it’s an AI to everyone it speaks to. It texts and calls only people who gave the business their number, signs in only with logins you provide, and stops before payment unless you give it your card.',
    },
    {
      kind: 'p',
      text: 'The usual build uses 4 vendors: a voice agent, a phone and texting provider, an email service and a browser. Each has its own key, bill and log. Callers get lost at the seams, where the call log sits with one vendor and the reply to the text sits with another. If the phone answered is all you need, a finished service from the table is the simpler choice. [The side-by-side](/compare/agentmail-twilio-browserbase-e2b) sets the 4-vendor build against one API.',
    },
    {
      kind: 'p',
      text: 'Teams without developers pick [missed call text back](/blueprints/missed-call-text-back) and [appointment reminders](/blueprints/appointment-reminders) for the texts around each call and the [Inbox agent](/blueprints/inbox-agent) for the email, and Obsession runs them. Developers create the receptionist with obsession.personas.create({ inbox: true, phone: "US", browser: true }) and receive call.received, call.ended and sms.received at their webhook. Agencies give each client its own number, inbox and texting registration, under their own brand on Enterprise, from one front desk to every front desk at 240 clinics.',
    },
    {
      kind: 'p',
      text: 'The same receptionist can also send the review request the day after a job. It can chase a missing intake form by email before an appointment, or check a supplier’s portal for the part a customer is waiting on.',
    },
    {
      kind: 'cta',
      text: 'See a receptionist on its own number answer a 9pm call, book the visit and text it back, at plumbers, clinics and law firms.',
      to: '/use-cases/ai-receptionist',
      label: 'See how teams use it',
    },

    { kind: 'h2', id: 'choose', text: 'Which option fits your calls' },
    {
      kind: 'list',
      items: [
        '**One location answering this week, with repeat callers:** Goodcall, from $79 a month.',
        '**A set pool of minutes, with booking on the call:** Rosie, from $149 a month.',
        '**Already paying for a phone system:** the receptionist from RingCentral, Zoom, Nextiva or GoTo, priced against your seats.',
        '**A home service business on Jobber:** Jobber Receptionist, $99 a month on top of your plan.',
        '**A person behind the AI:** Smith.ai, or Ruby for a person on every call.',
        '**Receptionists for many businesses, or one that texts, emails and signs in under one identity:** Obsession’s pieces, with missed call text back and appointment reminders for the texts around each call.',
      ],
    },
    {
      kind: 'p',
      text: 'Before you choose, call your shortlist as a customer: book a slot, ask a price, ask for a person and ring at 11pm. [AI voice agent testing](/blog/ai-voice-agent-testing) has the full checklist, [how to build an AI receptionist](/blog/how-to-build-an-ai-receptionist) walks through a build, and [AI voice agents for small business](/blog/ai-voice-agent-for-small-business) covers setup and the calling rules.',
    },

    { kind: 'h2', id: 'questions', text: 'Questions about AI receptionist cost' },
    {
      kind: 'faq',
      items: [
        {
          q: 'How much does an AI receptionist cost per month?',
          a: 'As listed on 6 December 2026, entry plans cost $25 to $100 a month. At 1,000 calls of about 3 minutes, the same vendors come to about $172 to $1,499 a month. The spread comes from what each one bills: callers, conversations, calls or minutes.',
        },
        {
          q: 'What does an AI receptionist cost per call or per minute?',
          a: 'Smith.ai charges $1.60 to $2 a call inside its plans and $2.10 to $3 past them. Nextiva charges $0.99 to $1.50 per conversation, Jobber $0.79 per conversation past 100 and Goodcall 15¢ to 79¢ per extra unique caller. Per minute, RingCentral charges $0.50 past its first 100 and Zoom from $0.25 with Zoom Phone.',
        },
        {
          q: 'Is an AI receptionist cheaper than a human receptionist?',
          a: 'For calls, usually. One receptionist on US median pay costs about $3,168 a month for office hours. Round-the-clock cover takes about 4.2 people, around $159,600 a year. At 1,000 calls a month, the AI receptionists here list $172 to $1,499. A person still handles walk-ins and sensitive calls best.',
          link: { label: 'An AI receptionist on its own number', to: '/use-cases/ai-receptionist' },
        },
        {
          q: 'What does an AI front desk cost for a clinic?',
          a: 'The same prices apply, plus the cost of handling patient data properly. RingCentral lists HIPAA and SOC 2 on its standalone plan, and Vapi lists HIPAA as a $2,000 a month add-on. Ask for a business associate agreement before patients’ details pass through any service. Obsession’s prior authorization blueprint begins after a business associate agreement is signed, so settle that with Obsession’s team before patient data flows. This is general information, not legal advice.',
        },
        {
          q: 'Do I pay extra to text callers after the call?',
          a: 'Finished services such as RingCentral list texts after the call in their plans, and Rosie adds texts during the call from its $149 plan. A build pays per text, $0.015 each at Obsession’s list rate, plus the US texting registration of $25 once and $17 a month per business.',
          link: { label: '10DLC registration', to: '/blog/10dlc-registration' },
        },
        {
          q: 'What does an agency pay to run AI receptionists for clients?',
          a: 'Each client needs its own number and its own US texting registration. At Obsession’s list rates, 40 clients at 250 calls each come to about $3,753 a month with the agent speaking in its own voice. That is about $94 a client, of which $17 is the client’s registration. Filing costs $25 once per client, and Enterprise adds your own brand.',
          link: { label: 'Every rate', to: '/pricing/rates' },
        },
        {
          q: 'How does Obsession price an AI receptionist?',
          a: 'By the piece. A US or UK number is $2 a month, calls $0.012 a minute, the agent’s own voice $0.0676 a minute and texts $0.015 each. US texting registration is $25 once, then $17 a month. Paid plans are $20, $99 or $499 a month and cover that much usage or more. The Free plan’s number receives up to 50 texts and 30 call minutes a month and sends none.',
          link: { label: 'Phone numbers for AI agents', to: '/phone' },
        },
      ],
    },
    {
      kind: 'note',
      title: 'How we checked these prices',
      text: 'Every price comes from the provider’s own pricing or help page as read on 6 December 2026, in US dollars before tax. The monthly totals apply listed prices to example inputs, and every input is labelled. We did not buy the services. Prices and plans change, so check each page before you sign. The notes on patient data and texting registration are general information, never legal advice.',
    },
    {
      kind: 'cta',
      text: 'Every customer email and message answered on one inbox and one number, with appointment reminders sent and every reply in one event log. Pick the job, and Obsession runs it.',
      to: '/blueprints/answer-every-customer',
      label: 'Browse blueprints',
    },
  ],

  sources: [
    { title: 'Goodcall pricing', publisher: 'Goodcall', url: GOODCALL },
    { title: 'Rosie pricing', publisher: 'Rosie', url: ROSIE },
    { title: 'AI Receptionist plans and pricing', publisher: 'RingCentral', url: RINGCENTRAL },
    { title: 'Zoom Virtual Agent Receptionist', publisher: 'Zoom', url: ZOOM },
    { title: 'Jobber pricing', publisher: 'Jobber', url: JOBBER },
    { title: 'Receptionist, powered by Jobber AI', publisher: 'Jobber Help Center', url: JOBBER_HELP, date: '2026-12-01' },
    { title: 'Pricing', publisher: 'Nextiva', url: NEXTIVA },
    { title: 'AI Receptionist pricing', publisher: 'Smith.ai', url: SMITH },
    { title: 'GoTo Connect pricing', publisher: 'GoTo', url: GOTO },
    { title: 'Pricing', publisher: 'Beside', url: BESIDE },
    { title: 'Pricing', publisher: 'Ruby', url: RUBY },
    { title: 'Receptionists: Occupational Outlook Handbook', publisher: 'U.S. Bureau of Labor Statistics', url: BLS, date: '2026-10-29' },
    { title: 'Call answer rate: 2026 benchmarks', publisher: 'Invoca', url: INVOCA, date: '2026-08-19' },
    { title: 'Why businesses can’t afford to miss calls', publisher: 'CallRail', url: CALLRAIL, date: '2025-09-25' },
    { title: 'Pricing', publisher: 'Retell AI', url: RETELL },
    { title: 'Pricing', publisher: 'Vapi', url: VAPI },
  ],

  related: [
    '/use-cases/ai-receptionist',
    'ai-phone-agent',
    '/blueprints/answer-every-customer',
    'recipe:missed-call-text-back',
    'recipe:appointment-reminders',
    'ai-voice-agent-for-small-business',
    'how-to-build-an-ai-receptionist',
    '10dlc-registration',
    '/phone',
    '/pricing/rates',
  ],
}
