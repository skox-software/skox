/** The page for small internet providers, at /isp. Kept short on purpose: Josh wants it obvious at a glance.
    Every address and number in the pictures is made up. We haven't built for an internet provider yet, and the page
    says so. Change that answer when it stops being true. */
export type Card = { title: string; rows: { left: string; right: string; mark?: true }[] };

export const cards: Card[] = [
  { title: 'Update the lead when the install is done', rows: [{ left: 'Install', right: 'Done today' }, { left: 'Billing', right: 'Active' }, { left: 'Lead list', right: 'Updated', mark: true }] },
  { title: 'Find homes online with no bill', rows: [{ left: '31 Depot Rd', right: 'Billed' }, { left: '220 Mill St', right: 'Billed' }, { left: '14 Ridge Rd', right: 'Online, no bill', mark: true }] },
  { title: 'Check contractor invoices', rows: [{ left: 'They billed', right: '4,200 ft' }, { left: 'They built', right: '3,850 ft' }, { left: 'Ask about', right: '350 ft', mark: true }] },
  { title: 'Get your FCC data ready', rows: [{ left: 'Due', right: 'March 1' }, { left: 'Addresses', right: 'Checked' }, { left: 'Missing speeds', right: '12 to fix', mark: true }] },
  { title: 'Put grant paperwork together', rows: [{ left: 'Invoices', right: 'Filed' }, { left: 'Permits', right: 'Filed' }, { left: 'Photos', right: '3 missing', mark: true }] },
  { title: 'Track equipment nobody returned', rows: [{ left: 'Canceled', right: '14 homes' }, { left: 'Came back', right: '11 routers' }, { left: 'Still out', right: '3 routers', mark: true }] },
  { title: 'Catch old bills you still pay', rows: [{ left: 'Tower lease', right: 'Matches' }, { left: 'Main circuit', right: 'Matches' }, { left: 'Circuit you dropped', right: '$240 a month', mark: true }] },
  { title: 'Keep up with dig tickets and permits', rows: [{ left: 'New tickets', right: '9' }, { left: 'Permits waiting', right: '2' }, { left: 'Due tomorrow', right: '3 tickets', mark: true }] },
];

/** Published stories about other companies' work, checked 2026-12-30. None of it is ours, and the page says so. */
export const others = [
  { big: '40–60%', text: 'fewer errors once customer records synced with Sonar', who: 'LiveOak Fiber', href: 'https://mpiresolutions.com/case-study/live-oak-fiber/' },
  { big: '12,000 hours', text: 'saved in a year by automating 13 office jobs', who: 'Community Fibre', href: 'https://www.cognizant.com/us/en/case-studies/community-fibre-automation' },
  { big: 'Never billed', text: 'some customers, found when it changed billing systems', who: 'Triad Wireless', href: 'https://visp.net/blog/case-study-how-triad-wireless-deferred-100k-in-backhaul-expenses-increased-monthly-revenue-with-a-new-billing-system' },
];

export const faq = [
  { q: 'Have you built this for an ISP before?', a: 'Not yet. We built a tool for a Florida survey firm that pulls county records for each job from just an address. It’s in use today.' },
  { q: 'Will it change our billing system?', a: 'Only what your team approves.' },
  { q: 'Don’t our systems already connect?', a: 'Maybe partly. We look for what still gets typed by hand. If nothing does, we’ll say so.' },
];
