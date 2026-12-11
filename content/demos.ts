import type { DeskMock } from "@/components/site/DeskMockup";
import { quoteDeskMock } from "@/content/site";
import { industryBySlug } from "@/content/industries";

/**
 * The /demo pages the Instagram comment-to-DM replies link to
 * (UnBusy Marketing: manychat-comment-dm/dm-flows.md). Every one is a sample
 * desk with invented data, never a client's system, and says so on the page.
 * Where a site desk already shows the job, the demo reuses its sample run.
 *
 * Sample-month figures use the same loaded BLS admin rate as the rest of the
 * site: $926 for 30 hours, about $30.86 an hour.
 */
export type DemoScenario = {
  /** Tab label, and the ?tab= value when lowercased. Only shown when a demo has more than one. */
  tab: string;
  key: string;
  mock: DeskMock;
};

export type Demo = {
  slug: string;
  /** The DM keyword(s) that link here. */
  keywords: string[];
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  scenarios: DemoScenario[];
  stops: string[];
  /** Prefills the review form's trade. */
  trade?: string;
};

const NOTE = "at the BLS median admin wage loaded for benefits. Your numbers go in on the review.";

const fromIndustry = (slug: string): DeskMock => {
  const industry = industryBySlug(slug);
  if (!industry) throw new Error(`No industry ${slug}`);
  return industry.mock;
};

const chaseDocuments: DeskMock = {
  desk: "Chase Desk",
  inbox: [
    { kind: "Client file", label: "2025 tax return, sample client" },
    { kind: "Checklist", label: "Documents needed: 14 items" },
    { kind: "Email", label: "Three earlier asks, no reply" },
    { kind: "Portal", label: "Your client upload portal" },
  ],
  work: [
    { label: "Read the file and the checklist", time: "0:12" },
    { label: "Listed the 5 documents still missing", time: "0:06" },
    { label: "Drafted the ask, one line per document", time: "0:21" },
    { label: "Checked the portal: the W-2 landed", time: "0:04" },
    { label: "Crossed off the W-2, kept the other 4", time: "0:03" },
    { label: "Set the next ask for Tuesday, your day", time: "0:02" },
  ],
  out: {
    title: "Ask for 4 documents: sample client",
    lines: ["Drafted in your words, one line per document", "W-2 received and filed", "Asks again Tuesday if nothing lands"],
    stamp: "Waiting on you",
    action: "Send",
  },
  meter: [
    { n: "120", label: "client files chased" },
    { n: "30", label: "office hours back" },
    { n: "$926", label: "of payroll not spent" },
  ],
  meterNote: `Sample firm: 120 client files a season at 15 minutes of chasing each, ${NOTE}`,
  total: "0:48",
  before: { src: "/brand/stills/cpa.jpg", alt: "", title: "Today: the same chase, by hand.", line: "The checklist, the inbox, the portal, the follow-up email. 120 times a season.", hand: "15:00" },
};

const chaseDates: DeskMock = {
  desk: "Chase Desk",
  inbox: [
    { kind: "Files", label: "Leases and service contracts, 38 PDFs" },
    { kind: "Spreadsheet", label: "Unit list.xlsx" },
    { kind: "Calendar", label: "Your office calendar" },
    { kind: "Template", label: "Your renewal notice letter" },
  ],
  work: [
    { label: "Read 38 leases and contracts", time: "1:40" },
    { label: "Found 112 renewal, notice and end dates", time: "0:18" },
    { label: "Put every date on one calendar", time: "0:09" },
    { label: "Flagged a lease ending in 43 days", time: "0:02" },
    { label: "Drafted the notice from your letter", time: "0:24" },
    { label: "Set reminders 60, 30 and 7 days out", time: "0:03" },
  ],
  out: {
    title: "Unit 4A lease: ends in 43 days",
    lines: ["Every date from 38 files on one calendar", "Renewal notice drafted from your letter", "Renew, renegotiate or let it go: your call"],
    stamp: "Waiting on you",
    action: "Decide",
  },
  meter: [
    { n: "38", label: "leases and contracts watched" },
    { n: "20", label: "office hours back" },
    { n: "$617", label: "of payroll not spent" },
  ],
  meterNote: `Sample portfolio: 38 leases and contracts, about 20 hours a month of reading and reminders by hand, ${NOTE}`,
  total: "2:36",
  before: { src: "/brand/stills/maintenance.jpg", alt: "", title: "Today: the same dates, by hand.", line: "The lease folder, the spreadsheet, the calendar, the letter. One missed date at a time.", hand: "30:00" },
};

const chaseQuotes: DeskMock = {
  desk: "Chase Desk",
  inbox: [
    { kind: "Sent", label: "14 quotes sent this month" },
    { kind: "Email", label: "\"Looks great!\" 9 days ago, then nothing" },
    { kind: "Template", label: "Your follow-up template" },
    { kind: "Customer list", label: "Your customers and jobs" },
  ],
  work: [
    { label: "Listed 6 quotes with no reply", time: "0:05" },
    { label: "Checked who already answered", time: "0:04" },
    { label: "Drafted the Day 3 nudge from your template", time: "0:14" },
    { label: "Drafted the Day 7 nudge", time: "0:12" },
    { label: "Caught a reply and put it on your desk", time: "0:03" },
    { label: "Took the won job off the list", time: "0:02" },
  ],
  out: {
    title: "Day 7 nudge: kitchen remodel quote",
    lines: ["Drafted from your template, in your words", "1 reply came in: it's on your desk", "5 quiet quotes still on the list"],
    stamp: "Waiting on you",
    action: "Send",
  },
  meter: [
    { n: "60", label: "quotes followed up" },
    { n: "15", label: "office hours back" },
    { n: "$463", label: "of payroll not spent" },
  ],
  meterNote: `Sample contractor: 60 quotes a month at 15 minutes of follow-up each, ${NOTE}`,
  total: "0:40",
  before: { src: "/brand/stills/contractor.jpg", alt: "", title: "Today: the same follow-up, by hand.", line: "The sent folder, the notes, the template, the reminder you forgot. 60 times a month.", hand: "15:00" },
};

const missedCall: DeskMock = {
  desk: "Intake Desk",
  inbox: [
    { kind: "Phone", label: "Missed call, 2:14 pm, (904) 555-0142" },
    { kind: "Your questions", label: "What's the job? Where? A good time?" },
    { kind: "Text reply", label: "\"Water heater leaking in the garage\"" },
    { kind: "Calendar", label: "Your schedule this week" },
  ],
  work: [
    { label: "Texted back in 38 seconds", time: "0:38" },
    { label: "Asked your three questions", time: "0:04" },
    { label: "Read the answers: leak, garage, Tuesday", time: "0:05" },
    { label: "Checked your schedule: Tuesday 8–10 is open", time: "0:03" },
    { label: "Logged the lead with the address", time: "0:06" },
    { label: "Drafted your callback note", time: "0:09" },
  ],
  out: {
    title: "New lead: water heater leak",
    lines: ["Job, address and a good time, collected by text", "Tuesday 8–10 is open on your schedule", "No price quoted. You call back."],
    stamp: "Waiting on you",
    action: "Call back",
  },
  meter: [
    { n: "90", label: "missed calls answered" },
    { n: "15", label: "office hours back" },
    { n: "$463", label: "of payroll not spent" },
  ],
  meterNote: `Sample shop: 90 missed calls a month at 10 minutes each of calling back and writing it up, ${NOTE}`,
  total: "1:05",
  before: { src: "/brand/stills/hvac.jpg", alt: "", title: "Today: the same missed call, by hand.", line: "A voicemail, a callback at 6 pm, a note on a scrap of paper. 90 times a month.", hand: "10:00" },
};

const recordsForms: DeskMock = {
  desk: "Records Desk",
  inbox: [
    { kind: "Email", label: "New client: business owner's policy" },
    { kind: "Attachment", label: "Signed application.pdf" },
    { kind: "Agency system", label: "Your agency management system" },
    { kind: "Forms", label: "ACORD 125, ACORD 140, carrier supplement" },
  ],
  work: [
    { label: "Read the application once", time: "0:16" },
    { label: "Checked it against your rules", time: "0:09" },
    { label: "Filled ACORD 125", time: "0:22" },
    { label: "Filled ACORD 140", time: "0:19" },
    { label: "Filled the carrier supplement", time: "0:17" },
    { label: "Flagged a ZIP that doesn't match the address", time: "0:02" },
  ],
  out: {
    title: "3 forms filled: sample client",
    lines: ["Typed once, from the signed application", "One ZIP flagged, not guessed", "Ready for your check"],
    stamp: "Waiting on you",
    action: "Send",
  },
  meter: [
    { n: "80", label: "clients entered once" },
    { n: "40", label: "office hours back" },
    { n: "$1,234", label: "of payroll not spent" },
  ],
  meterNote: `Sample agency: 80 new clients and renewals a month at 30 minutes each of retyping, ${NOTE}`,
  total: "1:25",
  before: { src: "/brand/stills/insurance.jpg", alt: "", title: "Today: the same client, typed four times.", line: "The application, the agency system, two ACORD forms, the supplement. 80 times a month.", hand: "30:00" },
};

const recordsFolder: DeskMock = {
  desk: "Records Desk",
  inbox: [
    { kind: "Text", label: "Photo of the supplier receipt" },
    { kind: "Email", label: "Signed change order.pdf" },
    { kind: "Camera roll", label: "12 job-site photos" },
    { kind: "Scan", label: "Inspection sign-off, from the paper tray" },
  ],
  work: [
    { label: "Found 19 documents for the job in 6 places", time: "0:31" },
    { label: "Named each one your way", time: "0:14" },
    { label: "Filed them in one job folder", time: "0:06" },
    { label: "Checked them against your job checklist", time: "0:03" },
    { label: "Listed what's missing: the final lien waiver", time: "0:02" },
    { label: "Drafted the ask for it", time: "0:10" },
  ],
  out: {
    title: "Job folder: sample re-roof",
    lines: ["19 documents, named and filed in one place", "Final lien waiver still missing", "The ask for it is drafted"],
    stamp: "Waiting on you",
    action: "Send the ask",
  },
  meter: [
    { n: "30", label: "job folders built" },
    { n: "15", label: "office hours back" },
    { n: "$463", label: "of payroll not spent" },
  ],
  meterNote: `Sample contractor: 30 jobs a month at 30 minutes each of finding and filing paperwork, ${NOTE}`,
  total: "1:06",
  before: { src: "/brand/stills/pile.jpg", alt: "", title: "Today: the same folder, by hand.", line: "A text, the truck, an inbox, the paper tray, the camera roll, the filing box.", hand: "30:00" },
};

const plumbingQuote: DeskMock = {
  desk: "Quote Desk",
  inbox: [
    { kind: "Web form", label: "Request: replace a 50-gallon water heater" },
    { kind: "Photos", label: "4 photos: the tank, the venting, the shutoff" },
    { kind: "Property record", label: "County appraiser: built 1998, one story" },
    { kind: "Your notes", label: "Voice memo from the site visit" },
  ],
  work: [
    { label: "Read the request and the photos", time: "0:09" },
    { label: "Pulled the property record", time: "0:12" },
    { label: "Read your site-visit notes", time: "0:07" },
    { label: "Listed parts and labor from your notes", time: "0:15" },
    { label: "Flagged it: no expansion tank in the photos", time: "0:03" },
    { label: "Laid out the job, ready for your price", time: "0:41" },
  ],
  out: {
    title: "Quote: water heater swap, sample home",
    lines: ["Parts and labor laid out from your notes and photos", "No expansion tank in the photos: flagged", "Price left blank. That's yours."],
    stamp: "Waiting on your price",
    action: "Price it",
  },
  meter: [
    { n: "80", label: "quotes laid out" },
    { n: "40", label: "office hours back" },
    { n: "$1,234", label: "of payroll not spent" },
  ],
  meterNote: `Sample shop: 80 quotes a month at 30 minutes each of writing them up at night, ${NOTE}`,
  total: "1:27",
  before: { src: "/brand/stills/hvac.jpg", alt: "", title: "Today: the same quote, at 9:47 pm.", line: "The photos, the notes, the property record, the price book. 80 times a month.", hand: "30:00" },
};

export const demos: Demo[] = [
  {
    slug: "desk",
    keywords: ["APPROVE"],
    title: "A sample desk: one office job, start to finish",
    description: "Not a chatbot. A desk does one office job start to finish, shows where every piece came from, never guesses and stops for your approval.",
    eyebrow: "Sample desk, invented data",
    h1: "One office job, start to finish. Then it stops for you.",
    lead: "Not a chatbot that talks. A desk does one job, shows where every piece came from, never guesses, and waits for your decision. Pick a desk and watch one run.",
    scenarios: [
      { tab: "Quote", key: "quote", mock: quoteDeskMock },
      { tab: "Permit", key: "permit", mock: fromIndustry("contractors") },
      { tab: "Invoice", key: "invoice", mock: fromIndustry("hvac-and-plumbing") },
      { tab: "Work order", key: "maintenance", mock: fromIndustry("property-management") },
    ],
    stops: ["Every send, sign and submit.", "Anything it can't confirm. It says so, never guesses.", "Your customers and your team."],
  },
  {
    slug: "permit",
    keywords: ["PERMIT"],
    title: "Permit Desk demo: permit packets and lien waivers",
    description: "A signed job comes in; the Permit Desk fills the application, attaches your license and insurance and chases the lien waivers. You submit.",
    eyebrow: "Sample desk: the Permit Desk",
    h1: "A signed job in. A permit packet out.",
    lead: "It fills the application from the contract, attaches your license and insurance and chases the lien waivers. Whatever's missing, it tells you. You submit and sign.",
    scenarios: [{ tab: "Permit", key: "permit", mock: fromIndustry("contractors") }],
    stops: ["Signing and submitting.", "A requirement it can't confirm. It says so, never guesses.", "The customer, the inspector and the crew."],
    trade: "Contractors",
  },
  {
    slug: "chase",
    keywords: ["CHASE", "DATES", "NUDGE"],
    title: "Chase Desk demo: documents, dates and quiet quotes",
    description: "The Chase Desk keeps the list of what's owed to you, drafts every ask in your words and asks again on the day you set. You approve every message.",
    eyebrow: "Sample desk: the Chase Desk",
    h1: "Stop chasing. Approve the ask.",
    lead: "It keeps the list of what's owed to you (client documents, lease dates, quiet quotes), drafts each ask in your words and asks again on the day you set. You approve every message.",
    scenarios: [
      { tab: "Documents", key: "documents", mock: chaseDocuments },
      { tab: "Lease dates", key: "dates", mock: chaseDates },
      { tab: "Quiet quotes", key: "quotes", mock: chaseQuotes },
    ],
    stops: ["Sending any message.", "Renew, renegotiate or let it go.", "Anything a reply doesn't settle. It puts it on your desk."],
  },
  {
    slug: "quote",
    keywords: ["QUOTE"],
    title: "Quote Desk demo: the job laid out, ready for your price",
    description: "A request comes in; the Quote Desk reads the photos, the property record and your notes and lays out the whole job for your price. You approve.",
    eyebrow: "Sample desk: the Quote Desk",
    h1: "It's 9:47 pm. The quote's already laid out.",
    lead: "A request comes in. The desk reads the photos, pulls the property record and your site notes, and lays out the whole job, ready for your price. It doesn't guess a number and it doesn't send a thing.",
    scenarios: [{ tab: "Quote", key: "quote", mock: plumbingQuote }],
    stops: ["The price.", "Anything the photos and notes don't settle. It flags it, never guesses.", "Sending the quote and the customer."],
    trade: "HVAC and plumbing",
  },
  {
    slug: "intake",
    keywords: ["MISSED"],
    title: "Missed-call demo: a text back in under a minute",
    description: "Miss a call and the Intake Desk texts back in under a minute, asks your questions and lays the answers out as one request. You call back.",
    eyebrow: "Sample desk: the Intake Desk",
    h1: "Missed the call? It texts them back.",
    lead: "In under a minute it texts back your own questions (what's the job, where is it, what's a good time) and lays the answers out as one request. No robot voice, no made-up price. You call back.",
    scenarios: [{ tab: "Missed call", key: "missed", mock: missedCall }],
    stops: ["Any price or promise.", "The callback. That's you.", "Anything it can't answer. It says so, never guesses."],
  },
  {
    slug: "records",
    keywords: ["RETYPE", "FOLDER"],
    title: "Records Desk demo: type it once, find it in one folder",
    description: "The Records Desk fills every form from one document, and pulls a job's paperwork into one named folder with what's missing listed. You check and send.",
    eyebrow: "Sample desk: the Records Desk",
    h1: "Type it once. Find it in one folder.",
    lead: "The document comes in once and the desk fills every form you'd fill by hand. Or it pulls a job's paperwork from six places into one folder and lists what's missing. Anything that doesn't match is flagged, not guessed.",
    scenarios: [
      { tab: "Forms", key: "forms", mock: recordsForms },
      { tab: "Job folder", key: "folder", mock: recordsFolder },
    ],
    stops: ["Sending any form.", "A mismatch. It flags it, never fixes it quietly.", "Your clients and carriers."],
  },
  {
    slug: "invoice",
    keywords: ["WRAP"],
    title: "Invoice Desk demo: the job closed out, the invoice drafted",
    description: "The crew closes the job; the Invoice Desk prices it from your price book, applies the customer's agreement and drafts the invoice. Your office sends it.",
    eyebrow: "Sample desk: the Invoice Desk",
    h1: "The job's done. So is the invoice.",
    lead: "The crew closes the ticket. The desk prices labor and parts from your price book, applies the customer's agreement and drafts the invoice. Your office checks it and sends.",
    scenarios: [{ tab: "Invoice", key: "invoice", mock: fromIndustry("hvac-and-plumbing") }],
    stops: ["Sending the invoice.", "A price it can't find. It says so, never guesses.", "The customer and the crew."],
    trade: "HVAC and plumbing",
  },
];

export function demoBySlug(slug: string): Demo | undefined {
  return demos.find((d) => d.slug === slug);
}
