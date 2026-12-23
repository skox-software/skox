/** Carries what a visitor picked or worked out into the plan and chat forms, and their time into the thank-you page. Fails quietly if storage is blocked. */
const KEY = 'unbusy-notes';
export type Notes = { work: string; topic: string; cost: string; hours: string; when: string };
const empty: Notes = { work: '', topic: '', cost: '', hours: '', when: '' };

export function readNotes(): Notes {
  try { return { ...empty, ...JSON.parse(sessionStorage.getItem(KEY) ?? '{}') }; } catch { return empty; }
}
export function saveNotes(patch: Partial<Notes>) {
  try { sessionStorage.setItem(KEY, JSON.stringify({ ...readNotes(), ...patch })); } catch { /* storage blocked */ }
  dispatchEvent(new Event('unbusy-notes'));
}
