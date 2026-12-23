import type { Lead } from "@/lib/leads";

/* The emails the forms send, as HTML. Mail apps ignore stylesheets and modern layout, so this is tables and inline styles. */

const FONT = "font-family:Helvetica,Arial,sans-serif;";
const BLUE = "#1F4DF3";
// The black is part of the picture: mail apps that recolor backgrounds in dark mode would hide a white logo.
const LOGO = "https://gounbusy.com/email/unbusy-logo-on-black.png";

/** Everything in a lead was typed by a stranger, so nothing reaches the HTML unescaped. */
const safe = (text: string) =>
  text.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const lines = (text: string) => safe(text.trim()).replace(/\r?\n/g, "<br>");

/** The sending address stays whatever the mail provider has verified; the name people see is ours. */
export function fromUnBusy(sender: string): string {
  const address = sender.match(/<([^<>]+)>/)?.[1] ?? sender;
  return `UnBusy <${address.trim()}>`;
}

/** The page every email sits on: the logo on black, then the message on white. */
const layout = (title: string, inner: string) => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${safe(title)}</title></head>
<body style="margin:0;padding:0;background:#EFEFEF;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#EFEFEF;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#FFFFFF;border-radius:16px;overflow:hidden;">
<tr><td bgcolor="#000000" style="background:#000000;padding:22px 28px;"><img src="${LOGO}" width="130" alt="UnBusy" style="display:block;border:0;width:130px;height:auto;color:#FFFFFF;${FONT}font-size:20px;"></td></tr>
${inner}
</table></td></tr></table>
</body></html>`;

export function leadHtml(lead: Lead, kind: string, visitor: string): string {
  const mailto = `mailto:${encodeURIComponent(lead.email)}?subject=${encodeURIComponent(`Re: ${kind}`)}`;
  const rows = [
    ["Email", lead.email],
    ["Phone", lead.phone],
    ["Company", lead.company],
    ["Business", lead.industry],
    ["People", lead.people],
    ["When", lead.timeline],
    ["Format", lead.format],
    ["Heard about us", lead.heard],
    ["Leak", lead.leak],
  ].filter((row): row is [string, string] => Boolean(row[1]));
  const background = [lead.attribution, visitor].filter((part) => part?.trim()).map((part) => lines(part!)).join("<br><br>");

  return layout(kind, `<tr><td style="padding:30px 28px 0;${FONT}color:#000000;">
<p style="margin:0;font-size:16px;line-height:1.4;color:#595959;">${safe(kind)}</p>
<h1 style="margin:4px 0 0;font-size:28px;line-height:1.2;font-weight:500;word-break:break-word;">${safe(lead.name)}</h1>
<p style="margin:22px 0 0;font-size:18px;line-height:1.5;word-break:break-word;">${lines(lead.broken)}</p>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin:26px 0 30px;"><tr><td bgcolor="${BLUE}" style="border-radius:99px;background:${BLUE};"><a href="${safe(mailto)}" style="display:inline-block;padding:13px 24px;${FONT}font-size:16px;color:#FFFFFF;text-decoration:none;">Reply by email</a></td></tr></table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
${rows.map(([label, value]) => `<tr><td valign="top" style="padding:11px 16px 11px 0;border-top:1px solid #DDDDDD;${FONT}font-size:15px;line-height:1.4;color:#595959;white-space:nowrap;">${label}</td><td valign="top" style="padding:11px 0;border-top:1px solid #DDDDDD;${FONT}font-size:15px;line-height:1.4;color:#000000;word-break:break-word;">${lines(value)}</td></tr>`).join("\n")}
</table></td></tr>
<tr><td style="padding:18px 28px 28px;${FONT}font-size:13px;line-height:1.6;color:#595959;word-break:break-word;">${background}</td></tr>`);
}

/** The day and time picked on the call form, as it writes them. Anything else is left out of the reply. */
const SLOT = /^Call ([A-Z][a-z]{2,8}, [A-Z][a-z]{2,8} \d{1,2} at \d{1,2}:\d{2} [AP]M Eastern)$/;

/**
 * What we send back to the person who filled in a form. Anyone can type someone else's address into a public form,
 * so nothing they wrote is repeated here: it can't be used to send a stranger's words under our name.
 */
export function confirmation(lead: Lead): { subject: string; text: string; html: string } | null {
  const slot = lead.timeline.match(SLOT)?.[1];
  const copy =
    lead.projectType === "time_back_plan"
      ? {
          subject: "We got it. Your Time Back Plan is next.",
          heading: "Your plan is next",
          body: [
            "We have your request. We’ll email your Time Back Plan within one business day.",
            "Want to add anything? Reply to this email. It comes straight to us.",
          ],
        }
      : lead.projectType === "free_chat"
        ? {
            subject: "We got your call request",
            heading: "We got your call request",
            body: [
              `${slot ? `You asked for ${slot}. ` : ""}We’ll email you within one business day to confirm the time.`,
              "It’s twenty minutes, by phone, and it’s free. There’s nothing to prepare. If you need a different time, reply to this email.",
            ],
          }
        : null;
  if (!copy) return null;

  const why = "You’re getting this because someone entered this address at gounbusy.com. If that wasn’t you, you can ignore it.";
  return {
    subject: copy.subject,
    text: [copy.heading, ...copy.body, "UnBusy\nhttps://gounbusy.com", why].join("\n\n"),
    html: layout(copy.subject, `<tr><td style="padding:30px 28px 28px;${FONT}color:#000000;">
<h1 style="margin:0;font-size:28px;line-height:1.2;font-weight:500;">${copy.heading}</h1>
${copy.body.map((part) => `<p style="margin:18px 0 0;font-size:17px;line-height:1.55;">${part}</p>`).join("\n")}
<p style="margin:30px 0 0;padding-top:18px;border-top:1px solid #DDDDDD;font-size:13px;line-height:1.6;color:#595959;"><a href="https://gounbusy.com" style="color:#595959;">gounbusy.com</a><br>${why}</p>
</td></tr>`),
  };
}
