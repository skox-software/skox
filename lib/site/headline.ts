/** The headline test. Each visitor gets one at random and keeps it, so a call request can be traced to the headline that led to it. */
export const headlines = ['What’s keeping you late?', 'You should be home by now.', 'Stop taking work home.', 'What would you do with Friday off?'];
const KEY = 'unbusy-headline';

/** Runs in the page before React does, so it can't use anything outside itself. */
function pick(list: string[], key: string): string {
  const all = window as unknown as Record<string, string>;
  try {
    if (!list.includes(localStorage.getItem(key) ?? '')) localStorage.setItem(key, list[Math.floor(Math.random() * list.length)]);
    return localStorage.getItem(key)!;
  } catch { return (all[key] ??= list[Math.floor(Math.random() * list.length)]); } // storage blocked: keep it for this page
}
export const pickHeadline = () => (typeof window === 'undefined' ? headlines[0] : pick(headlines, KEY));
export const headlineScript = (id: string) => `document.getElementById(${JSON.stringify(id)}).textContent=(${pick.toString()})(${JSON.stringify(headlines)},${JSON.stringify(KEY)})`;

/** What this visitor saw, or nothing if they never opened the home page. */
export function seenHeadline(): string {
  try { return localStorage.getItem(KEY) ?? ''; } catch { return (window as unknown as Record<string, string>)[KEY] ?? ''; }
}
export function showHeadline(text: string) {
  try { localStorage.setItem(KEY, text); } catch { /* storage blocked */ }
}
