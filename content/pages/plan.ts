/** The Time Back Plan: the free thing an owner gets for telling us the problem. The address, /plan, is said out loud in videos, so keep it.
 *  Josh and Reiss have to keep every promise here (what's in it, one business day, no list), so change them only with their yes. */
export const PLAN = 'Time Back Plan';
export const hours = ['1 to 3', '4 to 6', '7 to 10', 'More than 10'];
/** The answer a number from the home page calculator falls under. */
export const hoursAnswer = (n: number) => hours[n <= 3 ? 0 : n <= 6 ? 1 : n <= 10 ? 2 : 3];
/** Full-time weeks a year at the low end of each answer: hours x 52 / 40, rounded down. */
export const weeksFor: Record<string, string> = { '1 to 3': 'at least a full week of work', '4 to 6': 'at least 5 full weeks of work', '7 to 10': 'at least 9 full weeks of work', 'More than 10': 'more than 13 full weeks of work' };

/** What every plan has in it. */
export const inPlan = [
  { title: 'What to fix first', text: 'The one job worth taking off your plate before the others, and why.' },
  { title: 'How we’d do it', text: 'In plain English, with the part you’d still check yourself.' },
  { title: 'Roughly what it costs', text: 'The build and the monthly upkeep, side by side.' },
  { title: 'One thing to try yourself', text: 'Something free you can do this week, with or without us.' },
];

/** A made-up business. The price is the one on /pricing. */
export const sample = {
  who: 'Sample business, 12-person roofing company',
  said: 'I’m still writing quotes after everyone’s gone to bed. Maybe 8 hours a week.',
  parts: [
    ['Fix first', 'The first draft of each quote. The measuring and the final price stay with you.'],
    ['How', 'The tool reads the request and your price list, then has a draft waiting. You change what’s wrong and send it.', 'more'],
    ['Leave alone', 'The site visit. It’s where you win the job.', 'more'],
    ['Try this week', 'Save your three most common quotes as templates, so you never start from a blank page.'],
  ],
};
