import { site } from "@/content/site";
import { BUILD, FIRST_YEAR, UPKEEP, builds, faq, services, usd } from "@/content/pages/copy";

/*
 * /llms.txt: a plain-text summary for AI assistants and answer engines
 * (llmstxt.org), built from the same content as the pages so it can't drift.
 */
export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "Two people in Winter Park, Florida. They work on site around Central Florida and by screen share anywhere else in the US.",
    "",
    "## Prices",
    "",
    "- Time Back Plan: free, by email within one business day of telling us what is eating your time.",
    "- Get It Done call: free, 20 minutes by phone.",
    "- The review: $500, taken off the price of a build.",
    `- Build one job: from ${usd(BUILD)}, half to start and half when the tool does the job.`,
    `- Upkeep, with every build: from ${usd(UPKEEP)} a month.`,
    `- A build plus its first year of upkeep starts at ${usd(FIRST_YEAR)}.`,
    "- Team training: from $750 for a half day.",
    "",
    "## The three things we do",
    "",
    ...services.map(({ name, text, price }) => `- ${name}: ${text} ${price}.`),
    "",
    "## Kinds of tool we could build",
    "",
    "These are examples, not past work.",
    "",
    ...builds.map(({ name, text }) => `- ${name}: ${text}`),
    "",
    "## Questions",
    "",
    ...faq.map(({ q, a }) => `- **${q}** ${a}`),
    "",
    "## Pages",
    "",
    ...["/plan", "/services/review", "/services/tools", "/services/training", "/pricing", "/examples", "/isp", "/about", "/chat", "/terms", "/privacy"].map((path) => `- ${site.url}${path}`),
    `- Email: ${site.email}`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
