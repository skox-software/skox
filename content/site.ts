/**
 * Who we are, for metadata and structured data. The words on the pages live in
 * content/pages/.
 *
 * - No invented proof. Every sample says so. Named clients only with their permission.
 * - No founder names or photos until Josh confirms they can go up.
 */

export const site = {
  name: "UnBusy",
  title: "UnBusy | What’s holding your business back?",
  description:
    "UnBusy builds AI tools for small businesses. Tell us the problem and we’ll think it through with you, then build the fix for a fixed price.",
  email: "founders@gounbusy.com",
  /** The host visitors land on; canonicals, OG and the sitemap use it. */
  url: "https://gounbusy.com",
} as const;

/**
 * The company's own details, used in the structured data in
 * app/layout.tsx. Only real, confirmed facts go here: a blank value is left off the
 * page, never filled with a placeholder.
 */
export const company: {
  legalName: string;
  location: { city: string; region: string; regionCode: string };
  address: string[];
  governingState: string;
  social: { label: string; href: string }[];
} = {
  /** The registered entity, exactly as filed, e.g. "UnBusy LLC". Blank until Josh confirms it. */
  legalName: "",
  /** The town we work from, as Josh gave it on 2026-12-20. City level only; no street address. */
  location: { city: "Winter Park", region: "Florida", regionCode: "FL" },
  /** The mailing address, one line per entry. Empty until there is one to publish. */
  address: [],
  /** The state whose law governs the site terms. Blank leaves the clause out. */
  governingState: "",
  /** Public profiles, e.g. { label: "LinkedIn", href: "https://…" }. Only ones that exist. */
  social: [],
};
