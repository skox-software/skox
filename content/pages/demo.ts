/** The live examples on the home page. Every business, name and number here is made up. */
export type Row = { id: string; label: string; value: string; note?: string; flag?: boolean };
export type Case = { tab: string; from: string; subject: string; note: (string | [id: string, text: string])[]; made: string; rows: Row[]; sum: [string, string]; ask: string; button: string; done: string };

export const cases: Case[] = [
  {
    tab: 'A quote', from: 'What came in', subject: 'Email from Dana, 9:14 PM',
    note: ['Hi! Can you do the back fence, ', ['fence', 'about 120 ft, same cedar as the front'], '. ', ['remove', 'Old one has to come out too'], '. Also ', ['gate', 'a gate by the driveway'], '. ', ['date', 'Need it before the 14th'], ' if you can. Thanks!'],
    made: 'Quote for Dana',
    rows: [
      { id: 'fence', label: 'Cedar fence, 120 ft', value: '$5,040', note: '$42 a foot, from the front fence job' },
      { id: 'remove', label: 'Take out the old fence', value: '$720', note: '$6 a foot, from your price list' },
      { id: 'gate', label: 'Gate by the driveway', value: 'Needs you', note: 'Dana didn’t say how wide. Ask before pricing it.', flag: true },
      { id: 'date', label: 'Done before the 14th', value: 'Start by the 9th' },
    ],
    sum: ['So far', '$5,760'], ask: 'Nothing goes to Dana until you say so.', button: 'Approve the draft', done: 'Approved, with a question for Dana about the gate. You press send.',
  },
  {
    tab: 'A missed bill', from: 'What came in', subject: 'Tech’s ticket, Tuesday',
    note: [['cap', 'Swapped the capacitor'], '. Unit was low so ', ['gas', 'added 2 lb of refrigerant'], '. ', ['drain', 'Cleared the drain line'], ' while I was up there. ', ['hours', 'Hour and a half'], ', all good now.'],
    made: 'Checked against the invoice',
    rows: [
      { id: 'cap', label: 'Capacitor', value: 'Billed' },
      { id: 'gas', label: 'Refrigerant, 2 lb', value: '$190', note: 'Not on the invoice', flag: true },
      { id: 'drain', label: 'Drain line cleared', value: '$95', note: 'Not on the invoice', flag: true },
      { id: 'hours', label: 'Labor, 1.5 hours', value: '$60', note: 'Only one hour was billed', flag: true },
    ],
    sum: ['Never billed', '$345'], ask: 'You decide what gets billed.', button: 'Approve the fix', done: 'Approved. The corrected invoice is ready to send.',
  },
  {
    tab: 'Monday’s numbers', from: 'What came in', subject: 'Four places you’d have to look',
    note: ['Bank: ', ['cash', '$48,210 in checking'], '. Books: ', ['owed', '11 open invoices, $23,900'], ', ', ['late', 'the Miller job is 52 days late'], '. Calendar: ', ['jobs', '9 jobs, 2 crews'], '. Inbox: ', ['quotes', '4 people waiting on a quote'], '.'],
    made: 'Your Monday page',
    rows: [
      { id: 'cash', label: 'In the bank', value: '$48,210' },
      { id: 'owed', label: 'Owed to you', value: '$23,900' },
      { id: 'late', label: 'Call first', value: 'Miller, 52 days', flag: true },
      { id: 'jobs', label: 'On the calendar', value: '9 jobs, 2 crews' },
    ],
    sum: ['Quotes waiting', '4'], ask: 'Ready before you get in.', button: 'Looks right', done: 'Good. See you next Monday.',
  },
];
