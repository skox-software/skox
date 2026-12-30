import type { Case } from './demo';
import type { Job } from './jobs';

/** The page for small internet providers, at /isp. Every address, name and number in the samples is made up.
    We haven't built for an internet provider yet, and the page says so. Change that answer when it stops being true. */
export const cases: Case[] = [
  {
    tab: 'A new lead', from: 'What came in', subject: 'Website form, 8:47 PM',
    note: ['Hi, this is ', ['who', 'Marcus Hale'], '. We’re at ', ['addr', '212 Quarry Ln'], ' and want ', ['plan', 'the 500 Mbps plan'], '. Best number is ', ['who', '555-0142, evenings'], '. I think ', ['dup', 'we had you guys a few years back'], '.'],
    made: 'Ready for your billing system',
    rows: [
      { id: 'who', label: 'Contact', value: 'Marcus Hale', note: '555-0142, evenings' },
      { id: 'addr', label: 'Service address', value: '212 Quarry Ln', note: 'On your coverage list' },
      { id: 'plan', label: 'Plan', value: '500 Mbps, $79 a month' },
      { id: 'dup', label: 'Old account, closed in 2023', value: 'Needs you', note: 'Reopen it, or start a new one?', flag: true },
    ],
    sum: ['Left to retype', 'Nothing'], ask: 'Nothing is saved until someone on your team approves it.', button: 'Approve the lead', done: 'Approved. When the install is done, your lead list gets updated too.',
  },
  {
    tab: 'Not on a bill', from: 'What came in', subject: 'Two lists that should match',
    note: ['Network, last night: ', ['ridge', '14 Ridge Rd, online'], ', ', ['mill', '220 Mill St, 500 Mbps'], ', ', ['harbor', '9 Harbor Ln, online'], ', ', ['depot', '31 Depot Rd, 200 Mbps'], '.\n\nBilling, today: ', ['mill', '220 Mill St, 200 Mbps plan'], ', ', ['harbor', '9 Harbor Ln, closed in May'], ', ', ['depot', '31 Depot Rd, 200 Mbps plan'], '.'],
    made: 'Four homes checked',
    rows: [
      { id: 'ridge', label: '14 Ridge Rd', value: '$79 a month', note: 'Online, with no account in billing', flag: true },
      { id: 'mill', label: '220 Mill St', value: '$20 a month', note: 'Gets 500 Mbps, pays for 200', flag: true },
      { id: 'harbor', label: '9 Harbor Ln', value: '$79 a month', note: 'Closed in May, still online', flag: true },
      { id: 'depot', label: '31 Depot Rd', value: 'Matches' },
    ],
    sum: ['Look into', '$178 a month'], ask: 'Nothing changes in either system until someone on your team changes it.', button: 'Approve the list', done: 'Approved. Your team has three homes to fix.',
  },
  {
    tab: 'A build invoice', from: 'What came in', subject: 'Contractor’s invoice 1187',
    note: ['Please remit for the Oak Street run. ', ['duct', 'Conduit placed, 4,200 ft at $9'], '. ', ['holes', 'Handholes, 6 at $850'], '. ', ['splice', 'Splice closures, 3 at $400'], '. As-builts and photos are in the shared folder.'],
    made: 'Checked against the as-builts',
    rows: [
      { id: 'duct', label: 'Conduit', value: '$3,150', note: 'The as-built shows 3,850 ft, not 4,200', flag: true },
      { id: 'holes', label: 'Handholes, 6', value: 'Matches', note: 'Six on the map, six photos' },
      { id: 'splice', label: 'Splice closures, 3', value: '$400', note: 'Only two have photos', flag: true },
    ],
    sum: ['Ask before you pay', '$3,550'], ask: 'You decide what gets paid.', button: 'Approve the questions', done: 'Approved. The note to your contractor is ready to send.',
  },
];

export const jobs: Job[] = [
  { slug: 'leads', trade: 'Stop copying leads between systems', title: 'A lead comes in once and lands everywhere it needs to be.',
    comesIn: ['Web forms, emails and call notes', 'Your lead or order system', 'Your billing system’s customer list'],
    steps: ['Read the lead', 'Check for the same person or address', 'Fill in the account in your billing system', 'Send the status back to your lead list'],
    yours: 'You approve each one',
    stays: ['Talking to the customer', 'Possible duplicates', 'Addresses it can’t place'] },
  { slug: 'unbilled', trade: 'Find who’s online and not on a bill', title: 'Your network and your billing system each keep a list. This compares them.',
    comesIn: ['Who’s online, from your network', 'Who’s billed, and for which plan', 'Recent cancellations'],
    steps: ['Match the two lists by address or account', 'Flag anyone online with no bill', 'Flag anyone on the wrong plan', 'Total what it’s worth a month'],
    yours: 'You decide what to fix',
    stays: ['Changing an account', 'Anything it can’t match', 'The talk with the customer'] },
  { slug: 'contractor-invoices', trade: 'Check contractor invoices before you pay', title: 'So nobody spends an evening counting feet and photos.',
    comesIn: ['The invoice', 'Your contract and unit prices', 'As-builts, work orders and photos'],
    steps: ['Read each line', 'Check the price against the contract', 'Compare footage and counts with the as-builts', 'Draft the questions for your contractor'],
    yours: 'You approve the payment',
    stays: ['Paying it', 'Judging the quality of the work', 'Disputes'] },
  { slug: 'filing-data', trade: 'Get your FCC filing data clean', title: 'Find the gaps before your engineer does.',
    comesIn: ['Your customer export', 'Your coverage list and plan speeds', 'What you filed last time'],
    steps: ['Find customers outside the area you list', 'Find missing speeds and closed accounts', 'Compare with your last filing', 'List what needs an answer'],
    yours: 'Your people certify and file',
    stays: ['Coverage maps and engineering', 'Certifying and filing', 'Any question about the rules'] },
  { slug: 'grant-packets', trade: 'Put the grant packet together', title: 'Invoices, permits and photos, matched to the homes you built to.',
    comesIn: ['Paid invoices', 'Permits, inspections and photos', 'Your state’s template and due dates'],
    steps: ['Sort each paper by project and address', 'Fill in the state’s template', 'List what’s missing', 'Show what’s due next'],
    yours: 'You certify and submit',
    stays: ['Which costs are allowed', 'The engineer’s inspection', 'Signing and submitting'] },
];

export const software = [
  ['Sonar, Splynx, gaiia, UISP or Powercode', 'Your admin creates a key for the tool, and can take it away.'],
  ['NISC, MACC, Innovative Systems or GLDS', 'We’d start with the reports you can export, or ask your vendor what they allow.'],
  ['QuickBooks, spreadsheets and shared folders', 'We’d work from them as they are.'],
];

export const leaveAlone = [
  ['Billing runs, payments and shutoffs', 'Your billing system already does these. Paying us to do them again would be a waste.'],
  ['Answering support calls and texts', 'Other companies build that for internet providers. We don’t.'],
  ['Saying a dig is clear', 'A wrong answer on a locate ticket cuts a line. A person should make that call.'],
];

export const faq = [
  { q: 'Have you built this for an internet provider before?', a: 'Not yet. The closest thing we’ve built is for a Florida land survey firm: type an address, and the county records for the job land in its folder. It’s in use today. You pay half to start and half when the tool does the job.' },
  { q: 'Will it change anything in our billing system?', a: 'Only what someone on your team approves. The lead tool adds an account or updates a status after a yes. The checking tools only read, and hand you a list.' },
  { q: 'Do you need our customers’ names?', a: 'To move leads, yes. To compare two lists, account numbers, service addresses, plans and status are usually enough. Before you send anything, we tell you in writing which companies would store or process it.' },
  { q: 'Don’t our systems already connect?', a: 'Maybe partly. Some order systems already send a finished order to billing. We look for what still gets typed: phone and event leads, orders nobody finished, and status changes that never come back. If yours covers it all, we’ll say so.' },
];
