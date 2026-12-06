import type { BlogPost } from './types'

/* Wave 2, post A (_research/seo/gsc-trends-6dec/PLAN.md section 3, row 6; WRITER_BRIEF_WAVE2.md, Seun's "build wave 2",
   7 Dec 2026): what an AI phone agent is, what it needs and what it costs. Primary "ai phone agent"; secondaries from
   Google suggestions (US and UK, 7 Dec 2026, wave2/autocomplete_wave2_7dec.json): ai phone agents, ai phone agents for
   business, ai phone agent pricing, what is an ai phone agent. Never "ai receptionist" (/use-cases/ai-receptionist), "ai
   receptionist cost" (/blog/ai-receptionist-cost), "ai voice agent pricing" (/blog/ai-voice-agent-for-small-business),
   "can ai make phone calls" (/blog/can-ai-make-phone-calls) or the industry phrases "ai phone agent for healthcare" and
   "for restaurants" (their industry guides). Readers: owners and operations leads at clinics, trades, salons, law firms,
   insurers and lenders, and agencies that build phone agents for them.
   Every vendor price was read on its own page on 7 Dec 2026, US dollars before tax: Retell AI's pricing page (voice
   agents $0.07 to $0.31 a minute; calls on a Retell number $0.015 a minute; numbers $2 a month; 20 free concurrent calls,
   then $8 each a month; $10 of free credit; calls under 10 seconds bill as 10; the voice agent fee stops at a transfer
   while telephony continues); Vapi's pricing page ($0.05 a minute hosting plus providers; its calculator puts 1,000 minutes
   at $82 to $129; 4 concurrent calls and 1 number on pay as you go; Core $29 a month; HIPAA $2,000 a month); Bland's
   billing docs (docs.bland.ai/platform/billing: Start free at $0.14 a minute, Build $299 at $0.12, Scale $499 at $0.11,
   daily caps of 100, 2,000 and 5,000 calls, $0.015 per outbound attempt, texts $0.02, number price not stated; plans in
   effect since 5 Dec 2025) and its Agent Phone plan page ($19.99 a month, or $9.99 the first month, US and Canada minutes up to
   1,000 a day, 1 call at a time, 50 calls a day); AgentPhone's pricing page (Relay Innovations, Inc.: numbers $3 a month, your
   agent over a webhook 13¢ a minute, hosted agent 22¢, billed per second, texts 2¢ a segment, recording $5 a month, $5
   credit); Synthflow's pricing page (annual enterprise agreement priced to call volume, no free plan, trial or per-minute
   rate; a HIPAA setting with a business associate agreement; "1M+ calls daily for 100+ enterprise customers").
   The rules, read the same day on their primary pages: the FCC's Declaratory Ruling FCC 24-17 (adopted 2 Feb, released
   8 Feb 2024, docs.fcc.gov, paragraphs 2 and 5 and note 13); 47 CFR 64.1200(a)(2) and (b) (Cornell LII); the FCC's Report
   and Order FCC 26-67 (adopted 30 Sep, released 1 Oct 2026, docs.fcc.gov, note 1 and the revised 64.1200(a)(10)); the
   Federal Register notice of it on govinfo (91 FR 67214, FR Doc 2026-21821, published 26 Oct 2026, "Effective November 25,
   2026"); RCW 9.73.030 (Washington State Legislature); the AI Act Service Desk's Article 50 and Article 113 (Article 50
   applies from 2 August 2026). The BLS pages for receptionists and customer service representatives (both modified
   29 Oct 2026, May 2025 wages) were read the same day. Left out: ElevenLabs (its page gives agent minutes by plan without
   telephony) and Call Agent AI (directory listings disagree and its own page shows no price).
   Obsession's figures are list rates from src/lib/pricing/pricing.json (version 2026-11-22.3): number $2 a month, calls
   $0.012 a minute, a persona's own voice $0.0676 a minute, tokens on Auto $0.975 and $4.875 per million, texts $0.015,
   inbox $0.50, emails $0.40 per 1,000, events $5 per million, US texting registration $25 once then $17 a month per
   campaign; plans $20, $99, $499 covering $20, $111, $588. Tokens per call minute (15,000 in, 300 out) are pricing.json's
   own assumption (phone.callTokensPerMinute), labelled an estimate. Each month was billed by the engine (cheapestPlan in
   src/lib/pricing/engine.js) on example inputs: calls of 3 minutes, a text per call, 1 in 4 replied, one email per call,
   4 events per call plus one per text, one number and inbox per location, one campaign per business. Riverside Dental at
   riverside-dental.example is invented. General information, not legal advice. British English, no dashes. */

const RETELL = 'https://www.retellai.com/pricing'
const VAPI = 'https://vapi.ai/pricing'
const BLAND = 'https://docs.bland.ai/platform/billing'
const BLAND_PHONE = 'https://docs.bland.ai/platform/agent-phone-plan'
const AGENTPHONE = 'https://agentphone.ai/pricing'
const SYNTHFLOW = 'https://synthflow.ai/pricing'
const BLS_CSR = 'https://www.bls.gov/ooh/office-and-administrative-support/customer-service-representatives.htm'
const BLS_REC = 'https://www.bls.gov/ooh/office-and-administrative-support/receptionists.htm'
const FCC_24_17 = 'https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf'
const CFR_64_1200 = 'https://www.law.cornell.edu/cfr/text/47/64.1200'
const FCC_26_67 = 'https://docs.fcc.gov/public/attachments/FCC-26-67A1.pdf'
const FED_REG = 'https://www.govinfo.gov/content/pkg/FR-2026-10-26/html/2026-21821.htm'
const WA_RCW = 'https://app.leg.wa.gov/RCW/default.aspx?cite=9.73.030'
const AI_ACT_50 = 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-50'
const AI_ACT_113 = 'https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-113'

export const post: BlogPost = {
  slug: 'ai-phone-agent',
  title: 'AI phone agents for business: what they answer, what they need and what they cost',
  dek: 'An AI phone agent answers your business number, books the appointment, hands callers to a person and calls back new enquiries. Five voice platforms, priced from their own pages on 7 December 2026, and the US calling rules.',
  metaTitle: 'AI phone agent for business: what it does, needs and costs',
  description:
    'What an AI phone agent does for a business, the number, voice, transfer and texts it needs, and its cost: 5 platforms priced per minute on 7 December 2026.',
  answer:
    'An AI phone agent answers and makes calls for a business in a natural voice: it books appointments, takes messages, hands callers to a person and calls back new enquiries. Obsession gives the agent its own number and inbox under one identity, so the text after the call reaches the same agent and every call lands in one event log. On 7 December 2026, voice platforms such as Retell, Vapi and Bland listed $0.07 to $0.31 a minute.',
  primaryKeyword: 'ai phone agent',
  keywords: ['ai phone agents', 'ai phone agents for business', 'ai phone agent pricing', 'what is an ai phone agent'],
  category: 'Answer every customer',
  published: '2026-12-07',
  updated: '2026-12-07',
  readingMinutes: 14,
  authors: [
    { name: 'Seun Akinniranye', role: 'Cofounder' },
    { name: 'James Akinniranye', role: 'Cofounder' },
  ],
  hero: {
    art: {
      kind: 'log',
      title: 'One phone agent, one afternoon',
      who: 'Riverside Dental · riverside-dental.example',
      rows: [
        { time: '14:02', text: 'Answered: a new patient asks for Thursday', detail: 'Booked 10:30 in the practice calendar', tone: 'ok' },
        { time: '14:03', text: 'Confirmation texted with the intake form link', tone: 'ok' },
        { time: '14:20', text: 'Billing question passed to the front desk', detail: 'Warm transfer, caller kept on the line', tone: 'info' },
        { time: '15:10', text: 'Called a web enquiry back 40 seconds after the form', detail: 'Opened by saying it’s an AI', tone: 'ok' },
        { time: '16:45', text: 'Text from the 14:02 patient: “Can my son come too?”', detail: 'Answered, a second slot booked', tone: 'ok' },
        { time: '17:30', text: 'Every call summarised by email to the practice manager', tone: 'info' },
      ],
      foot: 'Every call recorded, transcribed and dated on one timeline',
    },
  },

  blocks: [
    {
      kind: 'p',
      text: 'An AI phone agent is software that answers and makes phone calls in a natural voice. It picks up your business number at any hour and answers from your prices and opening hours. It books into your calendar, takes a message or passes the caller to a person, then texts a confirmation. The same agent can call people back: the enquiry from this morning’s web form, the patient due a reminder, the policyholder whose renewal is next week. On 7 December 2026, voice platforms that bill by the minute listed $0.07 to $0.31 a minute.',
    },
    {
      kind: 'p',
      text: 'Clinics, trades, salons, law firms, insurers and lenders use phone agents for after-hours and overflow calls. They also use them for the callbacks nobody on the team has time to make. Agencies build them for many of those businesses at once. Obsession gives the agent its own phone number and inbox under one identity. The text after the call and the customer’s reply reach the same agent, and every call lands in one event log. A [voice agent](/glossary/voice-agent) is the software that speaks; the phone agent is that voice put to work on a real business line.',
    },

    { kind: 'h2', id: 'picks', text: 'AI phone agents for business, by job' },
    {
      kind: 'list',
      items: [
        '**Best for the call, the text and the email on one identity:** Obsession, because the [number and inbox](/phone) share one persona and one event log, from $0.012 a call minute.',
        '**Best for developers who want to choose every part of the voice:** Retell AI, because it lists a per-minute rate for each model, voice and add-on and includes 20 concurrent calls.',
        '**Best for building on the providers you already use:** Vapi, because its $0.05 a minute hosting sits on top of the transcriber, model and voice you pick.',
        '**Best for one line at a flat price:** Bland’s Agent Phone, because $19.99 a month covers US and Canada minutes (up to 1,000 a day), one call at a time.',
        '**Best for a contact centre buying on a contract:** Synthflow, because it sells annual agreements priced to call volume, with a HIPAA setting.',
      ],
    },

    { kind: 'h2', id: 'what-it-does', text: 'What an AI phone agent does on inbound and outbound calls' },
    { kind: 'h3', id: 'inbound', text: 'Inbound: the calls customers make to you' },
    {
      kind: 'list',
      items: [
        '**Answers every call:** at 2am, at lunch and when four people ring at once. It answers in your business’s name, from the prices, hours and policies you give it.',
        '**Books:** checks the calendar, offers two slots and confirms one. A plumber’s agent asks for the postcode and the fault; a clinic’s asks new or returning patient.',
        '**Takes a message:** the caller’s name, number and reason, sent to the right person by email, text or Slack.',
        '**Hands over:** passes the call to a person when the caller asks, when a policy or legal question comes up, or when the agent can’t answer. A warm transfer keeps the caller on the line and briefs the person first.',
      ],
    },
    { kind: 'h3', id: 'outbound', text: 'Outbound: the calls you make to customers' },
    {
      kind: 'list',
      items: [
        '**Callbacks to new enquiries:** a lead from the website, an ad form or a missed call, called back within a minute while they still remember asking.',
        '**Reminders:** the appointment tomorrow, the document a lender still needs, the policy that renews next week.',
        '**Follow-ups:** the quote sent on Monday, the treatment plan a patient hasn’t booked, the survey a homeowner wanted.',
      ],
    },
    {
      kind: 'p',
      text: 'Outbound calls carry stricter rules than inbound ones, because the business starts the call. In the US, an AI voice calling a mobile or home line needs the person’s prior consent, covered in the section on the rules.',
    },

    { kind: 'h2', id: 'needs', text: 'What an AI phone agent needs to work' },
    {
      kind: 'list',
      ordered: true,
      items: [
        '**A real number on a carrier.** A local or toll-free number that rings and texts like any other. Most businesses forward their existing line to it, so customers dial the number they already know.',
        '**A voice.** Speech recognition to hear the caller, a model to decide what to say, and a voice to say it, or one speech-to-speech model doing all three. Platforms bill each part per minute, and the model and voice you pick set most of the rate.',
        '**The transfer to a person.** A number to pass calls to, the rules for when, and a short summary for whoever picks up. Retell stops its voice agent fee at the transfer while the phone line keeps billing.',
        '**A text after the call.** The confirmation, the link to an intake form, the deposit request. In the US, a business texting from a 10-digit number registers its texting first, a process called [10DLC](/glossary/10dlc).',
        '**Access to your calendar and records.** Read and write access to the booking system or CRM, so a booked slot is a real booking.',
        '**A record of every call.** The recording, the transcript, what was booked and what was passed on, all dated. With it you can settle a disputed booking and correct what the agent got wrong.',
      ],
    },
    {
      kind: 'p',
      text: 'Most of a call’s value arrives after it ends: the reply to the confirmation text, the emailed quote, the patient who rings back. Each has to reach the same agent with the call’s history in front of it. When the number sits with one provider, the texts with another and the email with a third, that history splits across three logs.',
    },

    { kind: 'h2', id: 'pricing', text: 'AI phone agent pricing compared', compare: true },
    {
      kind: 'p',
      text: 'We make Obsession, so every other option is described from its provider’s own pages as of 7 December 2026. Prices are US dollars before tax.',
    },
    {
      kind: 'table',
      compare: true,
      caption: 'Voice platforms for AI phone agents and a person on the line, from each provider’s own pages as listed on 7 December 2026',
      cols: ['Option', 'What it does well', 'Price', 'Where it stops', 'Best for'],
      rows: [
        [
          'Obsession (ours): [Phone](/phone), [Answer every customer](/blueprints/answer-every-customer)',
          'A number and an inbox under one identity; the text after the call reaches the same agent; every call in one event log',
          'Free, then $20, $99 or $499 a month; usage per piece',
          'You bring a voice platform or use the agent’s own voice; US texting registration is $17 a month per business',
          'Teams and agencies that want the call, the text and the email on one identity',
        ],
        [
          'Retell AI: [its pricing page](' + RETELL + ')',
          'A rate for every model, voice and add-on; 20 concurrent calls and $10 of credit to start',
          '$0.07 to $0.31 a minute\nCalls on a Retell number: $0.015 a minute\nNumber: $2 a month',
          'Extra concurrent calls $8 a month each; very short calls with a dynamic opening message bill as 10 seconds',
          'Developers building their own phone agent',
        ],
        [
          'Vapi: [its pricing page](' + VAPI + ')',
          'Any transcriber, model and voice provider, with a calculator for each',
          '$0.05 a minute hosting plus providers\n1,000 minutes: $82 to $129 on its calculator\n1 number included',
          '4 concurrent calls before a plan; HIPAA is $2,000 a month',
          'Developers mixing their own providers',
        ],
        [
          'Bland: [its billing page](' + BLAND + '), [Agent Phone](' + BLAND_PHONE + ')',
          'A lower rate per minute on larger plans; a flat plan for one line',
          'Start: $0.14 a minute\nBuild: $299 a month, then $0.12\nScale: $499 a month, then $0.11\nAgent Phone: $19.99 a month',
          'Daily caps of 100 to 5,000 calls by plan; $0.015 per outbound attempt; Agent Phone: 50 calls a day',
          'Outbound calling at volume',
        ],
        [
          'AgentPhone: [its pricing page](' + AGENTPHONE + ')',
          'Numbers for agents, billed per second, with texts and WhatsApp',
          'Your agent over a webhook: 13¢ a minute\nHosted agent: 22¢ a minute\nNumber: $3 a month; texts 2¢',
          'US and Canadian local numbers; recording is $5 a month extra',
          'An agent you already run that needs a line',
        ],
        [
          'Synthflow: [its pricing page](' + SYNTHFLOW + ')',
          'Voice agents for contact centres and multi-location brands; a HIPAA setting with a business associate agreement',
          'Annual agreement, priced to call volume',
          'No free plan, trial or per-minute rate',
          'Contact centres buying on a contract',
        ],
        [
          'A person on the line: [BLS](' + BLS_CSR + ')',
          'Handles every exception and knows your regulars',
          '$44,770 a year, US median pay for customer service representatives',
          'One call at a time, set hours',
          'Complaints and sensitive calls',
        ],
      ],
    },

    { kind: 'h2', id: 'month', text: 'What 1,000 calls a month cost on each platform' },
    {
      kind: 'p',
      text: 'Each platform bills differently, so the table applies each one’s listed rates to the same example. One location answers 1,000 calls a month of about 3 minutes each, 3,000 minutes in all. Your phone bill or call log gives your own count.',
    },
    {
      kind: 'table',
      caption: 'Example inputs: 1,000 calls of about 3 minutes, one number. Voice minutes and the number, before texts, in US dollars a month, from each provider’s rates as listed on 7 December 2026',
      cols: ['Platform', 'Rate used', '3,000 minutes and a number'],
      rows: [
        ['Obsession, the agent’s own voice', 'About $0.096 a minute, $2 number', '$289'],
        ['Obsession, your voice platform on the number', '$0.012 a minute, $2 number', '$38, plus the platform’s rate'],
        ['Retell AI, on a Retell number', '$0.085 to $0.325 a minute, $2 number', '$257 to $977'],
        ['Vapi, from its calculator', '$0.082 to $0.129 a minute, number included', '$246 to $387'],
        ['Bland, Start plan', '$0.14 a minute', '$420, plus a number'],
        ['Bland, Agent Phone', 'Flat, one call at a time', '$19.99'],
        ['AgentPhone, hosted agent', '22¢ a minute, $3 number', '$663'],
        ['AgentPhone, your agent over a webhook', '13¢ a minute, $3 number', '$393, plus your model'],
        ['Synthflow', 'Annual agreement', 'Quoted'],
      ],
    },
    {
      kind: 'list',
      items: [
        '**Retell:** $0.07 to $0.31 a minute for the voice agent, depending on the model and voice, plus $0.015 a minute for calls on a Retell number. With your own phone line, Retell lists no telephony charge.',
        '**Vapi:** its calculator puts 1,000 minutes at $82 to $129, including the $0.05 a minute hosting fee. At that rate, 3,000 minutes come to $246 to $387.',
        '**Bland:** the free Start plan bills $0.14 a minute and caps calls at 100 a day; 1,000 calls a month is about 33 a day. Outbound calls add $0.015 an attempt.',
        '**Agent Phone:** its limits of 50 calls and 1,000 minutes a day fit 1,000 calls a month. It handles one call at a time, so a busy hour with overlapping calls needs a larger plan.',
        '**Obsession in its own voice:** $0.012 for the call minute, $0.0676 for the agent’s voice and about $0.016 of model tokens on Auto, the default model. The token figure is an estimate: about 15,000 tokens in and 300 out for each minute of conversation.',
      ],
    },
    {
      kind: 'p',
      text: 'Texts are priced on top everywhere. Bland and AgentPhone list 2¢ a text, Retell $0.01 a text plus $20 a month for texting on its numbers, and Obsession $0.015 with carrier fees included. Every US business that texts also pays for its own registration: $25 once and $17 a month at Obsession.',
    },

    { kind: 'h2', id: 'sizes', text: 'From an owner-run trade to an insurer’s service line' },
    {
      kind: 'p',
      text: 'Each month in the table is built from Obsession’s pieces at list rates. It includes the number, the minutes and the event log. Every call sends a confirmation text, with 1 reply in 4, and a summary email, and the business holds one US texting registration. Each size uses whichever plan costs least.',
    },
    {
      kind: 'table',
      caption: 'Example inputs: calls of about 3 minutes, a text per call with 1 in 4 replying, one number and inbox per location, one texting registration per business. US dollars a month at Obsession’s list rates on 7 December 2026, before the registration’s $25 filing',
      cols: ['Business', 'Agent speaks in its own voice', 'Your voice platform on the number'],
      rows: [
        ['An insurer’s or lender’s service line, 20,000 calls on 10 numbers', '$6,078 on Scale, about $72,900 a year', '$1,057 on Scale, plus the platform’s minutes'],
        ['A clinic group, 5 locations, 5,000 calls', '$1,472 on Scale', '$293 on Startup, plus the platform’s minutes'],
        ['One location, 1,000 calls', '$314 on Startup', '$75 on Developer, plus the platform’s minutes'],
        ['An owner-run trade, 200 calls', '$81 on Developer', '$31 on Developer, plus the platform’s minutes'],
      ],
    },
    {
      kind: 'art',
      art: {
        kind: 'price',
        title: 'A clinic group, 5 locations, 5,000 calls',
        rows: [
          { label: 'Five US numbers', value: '$10.00' },
          { label: 'Call minutes', value: '$180.00', note: '15,000 at $0.012' },
          { label: 'The agent’s own voice', value: '$1,014.00', note: '15,000 at $0.0676' },
          { label: 'Model tokens on Auto', value: '$241.32', note: 'about 225M in, 4.5M out' },
          { label: 'Texts', value: '$93.75', note: '6,250 at $0.015' },
          { label: 'US texting registration', value: '$17.00', note: 'one campaign, plus $25 once' },
          { label: 'Inboxes, emails and events', value: '$4.63' },
        ],
        total: { label: 'On Scale, $499 covering $588 of it', value: '$1,471.70', note: '$1,560.70 of usage in all' },
      },
      caption: 'Example: a 5-location clinic group answering 5,000 calls of about 3 minutes in the agent’s own voice, at Obsession’s list rates on 7 December 2026. Each call sends a text and a summary email, and 1 in 4 patients reply.',
    },
    {
      kind: 'p',
      text: 'At the insurer’s size, 20,000 calls of 3 minutes is 60,000 minutes, or 1,000 hours of conversation a month. A voice platform at $0.07 to $0.31 a minute adds $4,200 to $18,600 a month to the $1,057.',
    },
    {
      kind: 'p',
      text: 'Answered by people, the same hours take about 5.8 full-time staff at 173 hours a month each, before breaks and notes. At the [US median pay for customer service representatives](' +
        BLS_CSR +
        '), $44,770, that is about $259,000 a year. One person covering a line around the clock takes about 4.2 full-time staff, about $159,600 a year at the [median for receptionists](' +
        BLS_REC +
        ') of $38,010.',
    },

    { kind: 'h2', id: 'rules', text: 'Is AI calling legal? The US rules for AI phone agents' },
    {
      kind: 'p',
      text: 'The rules turn on who starts the call, who receives it and where each side is. In the US, the Telephone Consumer Protection Act (TCPA) is the federal law on automated calls, and the Federal Communications Commission (FCC) writes the rules under it. The summary that follows is general information on US federal rules, one state and one EU rule.',
    },
    {
      kind: 'p',
      text: 'In February 2024 the FCC confirmed that AI voices fall under the TCPA ([FCC 24-17](' +
        FCC_24_17 +
        ')). So a business needs the called person’s prior express consent before an AI phone agent calls their mobile or home line, unless the call is for an emergency or an exemption applies. A call that advertises or telemarkets needs prior express written consent ([47 CFR §64.1200](' +
        CFR_64_1200 +
        ')).',
    },
    {
      kind: 'quote',
      text: 'They are “artificial” voice messages because a person is not speaking them, and, as a result, when used they represent the types of calls the TCPA seeks to protect consumers from.',
      cite: 'Federal Communications Commission, Declaratory Ruling FCC 24-17, released 8 February 2024',
      href: FCC_24_17,
    },
    {
      kind: 'list',
      items: [
        '**Calls customers make to you.** The ruling ties consent to calls a business starts: it requires the called party’s consent “to initiate such calls”. For calls customers place to your number, the questions are recording and what the caller is told.',
        '**Saying who is calling.** Every artificial voice message must name the business at the start and give a phone number during or after the message (47 CFR §64.1200(b)).',
        '**Stopping the calls.** Since 25 November 2026 ([Federal Register](' +
          FED_REG +
          ')), a caller may name exclusive ways to withdraw consent. The choices are a voice or key-press opt-out on the call, a reply such as “stop” to a text, or a website or number. The caller must state the method on the call or in the text and honour each request within 10 business days ([FCC 26-67](' +
          FCC_26_67 +
          '), which counts any call made with an artificial voice).',
        '**Recording.** Some states ask for everyone’s consent. Washington requires the consent of all participants, which counts as given once one party announces the recording and the announcement is recorded too ([RCW 9.73.030](' +
          WA_RCW +
          ')).',
        '**Saying it’s an AI.** In the EU, [Article 50 of the AI Act](' +
          AI_ACT_50 +
          ') asks providers to design AI systems that talk to people so the people are told they are interacting with an AI, unless that is obvious to a reasonably informed person. The notice comes at the latest at the first interaction, and the rule applies from 2 August 2026 ([Article 113](' +
          AI_ACT_113 +
          ')).',
      ],
    },
    {
      kind: 'p',
      text: 'Texts after the call follow the carriers’ registration rules, covered step by step in [10DLC registration](/blog/10dlc-registration). [Can AI make phone calls](/blog/can-ai-make-phone-calls) covers each calling rule in full, including the exemptions for health care and banking.',
    },

    { kind: 'h2', id: 'one-identity', text: 'A phone agent with its own number, inbox and record' },
    {
      kind: 'p',
      text: 'Obsession gives AI agents phone numbers, inboxes and browsers, plus messaging and a computer to run code. They come on one API, the interface a developer’s code calls, and one bill. For a phone agent, the pieces are:',
    },
    {
      kind: 'list',
      items: [
        '**A phone number:** a US or UK number the agent owns, $2 a month. Point it at a voice platform such as Retell, Vapi or Bland, and audio streams both ways. Or let the agent speak in its own voice. Every call and text triggers your webhook, a message sent to your own system.',
        '**An inbox:** a real email address for the confirmation, the quote and the customer’s reply, $0.50 a month.',
        '**Messaging:** WhatsApp and iMessage from the same identity, for customers who would rather message than call back.',
        '**A browser:** a cloud browser that stays signed in, with the logins you give it, to a booking system or insurer portal with no connection of its own.',
      ],
    },
    {
      kind: 'p',
      text: 'A persona puts them under one name. The patient who calls at 2pm and texts at 4:45pm reaches the same agent, and both land on one timeline with the call transcript. A persona costs nothing while it waits, though its number and inbox bill monthly. Every call, text and email goes into one event log, dated, with the transcript or the message itself. The day’s bookings can go to Slack, a sheet or your CRM.',
    },
    {
      kind: 'p',
      text: 'The agent says it’s an AI to everyone it speaks to. It texts and calls only people who gave the business their number, signs in only with logins you provide, and stops before payment unless you give it your own payment card.',
    },
    {
      kind: 'p',
      text: 'The usual build runs on 4 vendors: a voice platform, a phone and texting provider, an email service and a browser. That means 4 keys, 4 bills and 4 logs, and callers get lost at the seams, where the call sits with one vendor and the reply to the text with another.',
    },
    {
      kind: 'p',
      text: 'If answering the phone is the whole job, a voice platform alone or a finished service from [AI receptionist cost](/blog/ai-receptionist-cost) is enough. [The side-by-side](/compare/agentmail-twilio-browserbase-e2b) sets the 4-vendor build against one API.',
    },
    {
      kind: 'p',
      text: 'Teams without developers pick a ready-made job, and Obsession runs it. [Answer every customer](/blueprints/answer-every-customer) covers calls, email and WhatsApp. [Speed-to-lead callback](/blueprints/speed-to-lead-callback) calls every new form lead within a minute, and [Missed call text back](/blueprints/missed-call-text-back) texts the callers you miss. Developers create the agent with obsession.personas.create({ inbox: true, phone: "US", browser: true }) and receive call.received, call.ended and sms.received at their webhook. They can also connect through the Model Context Protocol (MCP), the standard way AI agents call tools, with claude mcp add obsession. Agencies give each client its own number, inbox and texting registration, from one front desk to 240 clinics.',
    },
    {
      kind: 'p',
      text: 'The same agent can do more of the work around each call. It can email a lender’s applicant for a missing payslip, or check an insurer’s portal for the claim status a caller asked about. It can also send the review request the morning after a job.',
    },
    {
      kind: 'cta',
      text: 'Give your phone agent its own number and inbox in one call. Every call, text and email reaches your webhook, timestamped.',
      to: '/phone',
      label: 'Start free',
    },

    { kind: 'h2', id: 'choose', text: 'Which AI phone agent fits your calls' },
    {
      kind: 'list',
      items: [
        '**One location that wants it answering this week, without building:** a finished AI receptionist service, priced in [AI receptionist cost](/blog/ai-receptionist-cost).',
        '**Developers who want every part of the voice priced per minute:** Retell AI, or Vapi to mix your own providers.',
        '**One line at a flat price, one call at a time:** Bland’s Agent Phone, $19.99 a month.',
        '**A contact centre buying on an annual contract:** Synthflow.',
        '**The call, the text and the email on one identity, across locations or clients:** Obsession’s number and inbox with your voice platform, or the Answer every customer blueprint.',
      ],
    },
    {
      kind: 'p',
      text: 'Before you choose, call each shortlisted agent as a customer: book a slot, ask a price, ask for a person and ring at 11pm. [AI voice agent testing](/blog/ai-voice-agent-testing) has the full checklist, and [AI voice agents for small business](/blog/ai-voice-agent-for-small-business) walks through the setup in 8 steps.',
    },

    { kind: 'h2', id: 'questions', text: 'Questions about AI phone agents' },
    {
      kind: 'faq',
      items: [
        {
          q: 'What is an AI phone agent?',
          a: 'Software that answers and makes phone calls for a business in a natural voice. It hears the caller, decides what to say with an AI model and speaks the answer. Then it books, takes a message, transfers the call to a person or texts a confirmation. An AI receptionist is one kind: a phone agent answering the front desk.',
          link: { label: 'An AI receptionist on its own number', to: '/use-cases/ai-receptionist' },
        },
        {
          q: 'Can an AI agent make phone calls?',
          a: 'Yes. Phone agents call back new enquiries, send appointment reminders and follow up on quotes. In the US, an AI voice counts as an artificial voice under the TCPA. Calling a mobile or home line with one needs the person’s prior express consent, absent an emergency or an exemption. Telemarketing needs prior express written consent.',
          link: { label: 'Can AI make phone calls', to: '/blog/can-ai-make-phone-calls' },
        },
        {
          q: 'How much do AI phone agents cost?',
          a: 'As listed on 7 December 2026, per-minute voice platforms charge $0.07 to $0.31 a minute, so 1,000 calls of 3 minutes cost about $246 to $977 a month in voice minutes. Bland’s Agent Phone is $19.99 a month for one line, and Synthflow quotes annual contracts. Built from Obsession’s pieces with the agent speaking in its own voice, the same month comes to about $314 on the Startup plan, texts and registration included.',
          link: { label: 'Every rate', to: '/pricing/rates' },
        },
        {
          q: 'Is AI calling illegal?',
          a: 'In the US, AI calls are allowed under the same rules as other artificial voice calls. A business calling with an AI voice needs the called person’s prior express consent, must name the business at the start and must honour opt-outs within 10 business days. Some states require everyone’s consent to record a call, and in the EU people must be told they are talking to an AI. This is general information, not legal advice.',
        },
        {
          q: 'Can I run an AI phone agent on my existing business number?',
          a: 'Yes. The agent runs in the cloud on a phone number of its own, and you forward your existing line to it, for every call, after hours or when nobody picks up. Customers keep dialling the number they know.',
          link: { label: 'Phone numbers for AI agents', to: '/phone' },
        },
        {
          q: 'Does an AI phone agent need texting registration?',
          a: 'Yes, if it texts US customers from a 10-digit number. US carriers require each business to register what it texts for, a process called 10DLC. At Obsession it costs $25 once to file and $17 a month while the campaign is active, and each business that texts files its own.',
          link: { label: '10DLC registration', to: '/blog/10dlc-registration' },
        },
        {
          q: 'How do I test an AI phone agent before customers call it?',
          a: 'Call it as a customer would: book a real slot, ask a price that appears on your list, ask for a person and call outside office hours. Obsession’s Voice agent check rings your line each morning as a new customer, says it’s an AI and keeps every call recorded beside your price list and hours.',
          link: { label: 'Voice agent check', to: '/blueprints/voice-agent-check' },
        },
      ],
    },
    {
      kind: 'note',
      title: 'How we checked these prices and rules',
      text: 'Every price comes from the provider’s own pricing page or docs as read on 7 December 2026, in US dollars before tax. The monthly totals apply listed rates to example inputs, and every input is labelled. We did not buy the services. Prices change, so check each page before you sign. The rules come from the FCC’s ruling and order, the federal regulation, Washington’s statute and the EU AI Act’s own text, read the same day. They are general information, never legal advice.',
    },
    {
      kind: 'cta',
      text: 'Every call, email and WhatsApp message answered from one number and one inbox, with every reply in one event log. Pick the job, and Obsession runs it.',
      to: '/blueprints/answer-every-customer',
      label: 'Browse blueprints',
    },
  ],

  sources: [
    { title: 'Pricing', publisher: 'Retell AI', url: RETELL },
    { title: 'Pricing', publisher: 'Vapi', url: VAPI },
    { title: 'Billing and plans', publisher: 'Bland', url: BLAND },
    { title: 'Agent Phone plan', publisher: 'Bland', url: BLAND_PHONE },
    { title: 'Pricing', publisher: 'AgentPhone', url: AGENTPHONE },
    { title: 'Synthflow pricing plans', publisher: 'Synthflow', url: SYNTHFLOW },
    { title: 'Customer service representatives: Occupational Outlook Handbook', publisher: 'U.S. Bureau of Labor Statistics', url: BLS_CSR, date: '2026-10-29' },
    { title: 'Receptionists: Occupational Outlook Handbook', publisher: 'U.S. Bureau of Labor Statistics', url: BLS_REC, date: '2026-10-29' },
    { title: 'Declaratory Ruling FCC 24-17', publisher: 'Federal Communications Commission', url: FCC_24_17, date: '2024-02-08' },
    { title: '47 CFR §64.1200, Delivery restrictions', publisher: 'Legal Information Institute, Cornell Law School', url: CFR_64_1200 },
    { title: 'Enhancing the ability of consumers to control the robocalls they receive (91 FR 67214)', publisher: 'Federal Register', url: FED_REG, date: '2026-10-26' },
    { title: 'Report and Order FCC 26-67', publisher: 'Federal Communications Commission', url: FCC_26_67, date: '2026-10-01' },
    { title: 'RCW 9.73.030', publisher: 'Washington State Legislature', url: WA_RCW },
    { title: 'AI Act, Article 50', publisher: 'European Commission, AI Act Service Desk', url: AI_ACT_50 },
    { title: 'AI Act, Article 113', publisher: 'European Commission, AI Act Service Desk', url: AI_ACT_113 },
  ],

  related: [
    '/use-cases/ai-receptionist',
    '/blueprints/answer-every-customer',
    'recipe:speed-to-lead-callback',
    'recipe:missed-call-text-back',
    'ai-receptionist-cost',
    'ai-voice-agent-for-small-business',
    'can-ai-make-phone-calls',
    '/phone',
    '/pricing/rates',
  ],
}
