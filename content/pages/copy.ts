/** The offer, as Josh's offer list has it. A build's price and its monthly upkeep always appear together. */
export const BUILD = 3500, UPKEEP = 500, FIRST_YEAR = BUILD + 12 * UPKEEP, WEEKS = 52;
export const usd = (n: number) => '$' + Math.round(n).toLocaleString('en-US');

/** A sample business. Each unit stands for $156 a year. */
export const SHEET = 156;
export const office = [
  { job: 'Slow quotes', sheets: 100, why: '8 lost jobs a year', todo: 'Fix first' }, // 8 x $1,950 profit
  { job: 'Retyping orders', sheets: 70, why: '7 hours a week', todo: 'Fix second' }, // at $30 an hour
  { job: 'Chasing payments', sheets: 50, why: '5 hours a week', todo: 'Look again later' },
  { job: 'Unbilled extras', sheets: 30, why: '$390 a month missed', todo: 'Look again later' },
  { job: 'Monthly report', sheets: 20, why: '2 hours a week', todo: 'Leave alone' },
];

/** The buttons under the question. `say` goes in the box, `look` is where we would start. */
export const problems = [
  { chip: 'Quotes after dinner', say: 'I’m still writing quotes after everyone’s gone to bed.', look: 'We’d follow one request from the first call to the sent quote, find where it waits for you, and see how much of it can be drafted before you sit down.' },
  { chip: 'Invoices on Sunday', say: 'Sunday is when I catch up on invoices.', look: 'We’d put a month of finished jobs next to the invoices that went out, then see what could be ready for you to approve by Friday.' },
  { chip: 'Typing it all twice', say: 'We type the same thing into three different places.', look: 'We’d watch it happen once, then see if the software you already have can share it without anyone retyping.' },
  { chip: 'I can’t take a day off', say: 'If I take a day off, everything waits for me.', look: 'We’d list everything that only you can do today, then see what a tool could get ready so your team can finish it.' },
  { chip: 'Awake over the numbers', say: 'I lie awake not knowing if we made money this month.', look: 'We’d ask which five numbers you’d check every morning, then find where each one lives today.' },
  { chip: 'I don’t know where AI fits', say: 'I think AI could help us, but I don’t know where.', look: 'You’re who we built this for. Walk us through a normal week and we’ll point at the places worth a look.' },
];
/** Shown one at a time in the empty box. */
export const examples = ['I’m the last one out because…', 'Every Sunday night I’m still…', 'I missed the game again because…', 'I can’t switch off until…'];

/** The three things we do. Each has a page at /services/<slug>, a card on the home page and a place in the menu.
    A build's price never appears without its upkeep. */
export const TRAINING = 750;
/** The free first call. */
export const CALL = 'Get It Done call';
/** What every caller hears before we hang up. Josh and Reiss have to keep this, so change it only with their yes. */
export const callAnswers = ['Whether AI can help with it', 'Where we’d start', 'Roughly what it would cost'];
export const services = [
  { slug: 'review', sheet: 'review', name: 'Find what’s eating your time', text: 'You get a written plan: what each problem costs you, which to fix first, and what to leave alone.', price: '$500, taken off the price of a build' },
  { slug: 'tools', sheet: 'quotes', name: 'Take it off your plate', text: 'Pick one job you’re tired of doing: quotes, paperwork, reports or something odder. We build the AI tool that does it, and you approve the work.', price: `From ${usd(BUILD)}, plus upkeep from ${usd(UPKEEP)} a month` },
  { slug: 'training', sheet: 'training', name: 'Train your team', text: 'So it doesn’t all come back to you. In a half day, everyone gets AI helping with one task of their own.', price: `From ${usd(TRAINING)}, with no build needed` },
];

/** The five kinds of tool. The slug picks the sample sheet in components/site/Sheets.tsx and is the link on /services/tools. */
export type Build = { slug: string; name: string; text: string; give: string; check: string };
export const builds: Build[] = [
  { slug: 'paperwork', name: 'Paperwork that files itself', text: 'It reads a document, pulls out what matters and puts it in the right place.', give: 'Scans, PDFs and photos, and how you like your folders named.', check: 'Anything it can’t read or can’t place.' },
  { slug: 'quotes', name: 'Quotes started for you', text: 'A first draft from your own prices and past quotes.', give: 'The customer’s request, your price list and a few old quotes.', check: 'The price, and whatever the customer left out.' },
  { slug: 'typing', name: 'No more typing it twice', text: 'Details move from an email or a form into the system you use.', give: 'The emails or forms, and a login to the system they end up in.', check: 'Each entry before it saves.' },
  { slug: 'answers', name: 'Answers from your own files', text: 'Your team asks in plain English and sees where the answer came from.', give: 'Your price lists, how-to notes, policies and past jobs.', check: 'The source, which sits under every answer.' },
  { slug: 'numbers', name: 'The weekly numbers, ready', text: 'A report built from the tools you already have.', give: 'The numbers you’d want every Monday, and where each one lives today.', check: 'Anything that looks off. The report points it out.' },
];
export const included = [
  { title: 'In the build', items: ['The one job written in your contract', 'Setup in the software you already use', 'Testing on your own past work', 'Showing your team how to use it'] },
  { title: 'In the monthly upkeep', items: ['Fixing the tool if it stops doing that job', 'Adjusting when a form, website or program it uses changes', 'Small changes to wording or rules, up to two hours a month', 'Questions from your team by email'] },
  { title: 'A new project, priced first', items: ['A second job', 'Moving to different software', 'Extra steps the contract doesn’t list', 'A half-day training session'] },
];

export const faq: { q: string; a: string; home?: true }[] = [
  { home: true, q: 'What if I don’t know what to ask for?', a: 'That’s what the free call is for. Tell us how your week goes, and we’ll think it through together.' },
  { q: 'What kinds of problems do you take on?', a: 'Quotes, billing, paperwork, reports, planning, or something nobody has a name for yet. If AI isn’t the right fix, we say so.' },
  { home: true, q: 'What if the AI gets something wrong?', a: 'Sometimes it will. A person on your team approves the work before it goes out, and the tool flags what it can’t find. Upkeep covers the fix, and we rerun past mistakes before we change anything.' },
  { q: 'How is the $500 review different from the free plan?', a: 'The free plan is half a page, written from what you tell us. For the review, we watch the work get done, put a yearly cost on each problem and give you a fixed price for the first fix.' },
  { q: 'What if it doesn’t work?', a: 'We agree in writing what the job is. You pay half to start and half when the tool does that job. The monthly fee starts then too.' },
  { q: 'How long does a build take?', a: 'It depends on the job. We give you a date before you pay for a build, and that date goes in the contract.' },
  { home: true, q: 'Do we have to change our software?', a: 'Usually not. We check yours before we quote a build. You keep paying those companies directly.' },
  { home: true, q: 'Where do our files go?', a: 'We tell you in writing which companies store or process them, before you send us any.' },
  { q: 'Who owns what?', a: 'Your files and your rules are yours. We own and run the software underneath, and keep improving it.' },
  { q: 'Are you trying to replace my staff?', a: 'No. We’re after the work they’d happily give up.' },
  { home: true, q: 'There are only two of you. What if you disappear?', a: 'You get a written copy of the steps and rules your tool follows, and a copy of your files any time you ask.' },
];
