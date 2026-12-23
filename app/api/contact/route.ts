import { NextResponse } from "next/server";
import { confirmation, fromUnBusy, leadHtml } from "@/lib/lead-email";
import { formatLead, validate, type Lead } from "@/lib/leads";
import { sendMetaLead } from "@/lib/meta-capi";
import { sendToPortal } from "@/lib/portal";
import { formatVisitor, readVisitor } from "@/lib/visitor";

export const runtime = "nodejs";

/* Small in-memory limiter. Resets on redeploy, which is fine for this volume. */
const hits = new Map<string, number[]>();
const WINDOW = 60_000;
const MAX = 5;

/* What the lead email is called, by form. */
const SUBJECTS: Record<string, string> = { free_chat: "Free chat", time_back_plan: "Time Back Plan" };

/* A line break in a name would make the mail provider refuse the whole email. */
const oneLine = (text: string) => text.replace(/\s+/g, " ");

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX;
}

/** Tells the visitor we have their request. A failure here never fails the request: we already have it. */
async function confirm(lead: Lead, key: string, from: string, replyTo: string) {
  // Starts by itself once LEAD_FROM_EMAIL is a gounbusy.com address. Until then a visitor would see our old name.
  if (!from.endsWith("@gounbusy.com>")) return;
  const reply = confirmation(lead);
  if (!reply) return;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      signal: AbortSignal.timeout(4000),
      body: JSON.stringify({ from, to: [lead.email], reply_to: replyTo, ...reply }),
    });
    if (!res.ok) console.error(`[UNBUSY CONFIRMATION — DELIVERY FAILED ${res.status}]`);
  } catch {
    console.error("[UNBUSY CONFIRMATION — PROVIDER UNAVAILABLE]");
  }
}

export async function POST(req: Request) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return NextResponse.json(
      { ok: false, error: "rate_limited" },
      { status: 429 },
    );
  }

  let body: Partial<Lead>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, error: "bad_json" }, { status: 400 });
  }

  // Honeypot: bots fill it, people never see it. Accept silently, deliver nothing.
  if (body.website) return NextResponse.json({ ok: true });

  const errors = validate(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const lead: Lead = {
    name: String(body.name).trim(),
    email: String(body.email).trim(),
    company: String(body.company ?? "").trim(),
    broken: String(body.broken).trim(),
    timeline: String(body.timeline ?? "").trim(),
    phone: body.phone ? String(body.phone).trim() : undefined,
    industry: body.industry ? String(body.industry).trim() : undefined,
    people: body.people ? String(body.people).trim() : undefined,
    format: body.format ? String(body.format).trim() : undefined,
    heard: body.heard ? String(body.heard).trim() : undefined,
    projectType: body.projectType || undefined,
    leak: body.leak ? String(body.leak).slice(0, 300) : undefined,
    attribution: body.attribution
      ? String(body.attribution).slice(0, 800)
      : undefined,
  };

  const visitor = readVisitor(req, body.context);

  const to = process.env.CONTACT_EMAIL ?? "founders@gounbusy.com";
  const key = process.env.RESEND_API_KEY;
  const from = fromUnBusy(process.env.LEAD_FROM_EMAIL ?? "onboarding@resend.dev");
  const background = formatVisitor(visitor);
  const text = formatLead(lead) + background;
  const kind =
    lead.projectType === "survey_5_address"
      ? "Free sample, 5 addresses"
      : Object.hasOwn(SUBJECTS, lead.projectType ?? "")
        ? SUBJECTS[lead.projectType!]
        : "Operations review";

  if (!key) {
    // No mail provider configured. Log it so it is recoverable, then FAIL LOUDLY.
    //
    // Returning ok:true here was a real trap: the client fires its `scope_request`
    // conversion event on a 200, so the analytics dashboard would report healthy
    // conversions while nothing reached an inbox — and spend would be scaled on
    // the strength of a number that meant nothing. A non-200 makes the form show
    // its mailto: fallback instead, which preserves what the visitor typed.
    console.error(
      `[SKOX LEAD — NO MAIL PROVIDER CONFIGURED] ${new Date().toISOString()}\n${text}\n`,
    );
    return NextResponse.json(
      { ok: false, error: "no_mail_provider" },
      { status: 503 },
    );
  }

  let res: Response;
  try {
    res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      signal: AbortSignal.timeout(10000),
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: lead.email,
        subject: oneLine(`${kind}: ${lead.company || lead.name}`),
        text,
        html: leadHtml(lead, kind, background),
      }),
    });
  } catch {
    console.error(`[SKOX LEAD — PROVIDER UNAVAILABLE]\n${text}\n`);
    return NextResponse.json(
      { ok: false, error: "delivery_failed" },
      { status: 502 },
    );
  }

  if (!res.ok) {
    // Log it too, so a provider outage can't silently eat a real lead.
    console.error(`[SKOX LEAD — DELIVERY FAILED ${res.status}]\n${text}\n`);
    return NextResponse.json(
      { ok: false, error: "delivery_failed" },
      { status: 502 },
    );
  }

  // After delivery, so a portal or ad platform outage can never cost the lead.
  await Promise.all([
    sendToPortal(
      {
        status: "submitted",
        email: lead.email,
        name: lead.name,
        company: lead.company,
        // The pipeline's "type" column now carries what the firm does.
        projectType: lead.industry || lead.projectType,
        // The pipeline has no phone column, so the number goes above the message.
        message: lead.phone ? `Phone: ${lead.phone}\n\n${lead.broken}` : lead.broken,
        timeline: lead.timeline,
        // The pipeline has no column for it; the answer rides along with the source.
        attribution: lead.heard
          ? `${lead.attribution ?? ""}\n  heard: ${lead.heard}`.trim()
          : lead.attribution,
      },
      visitor,
    ),
    sendMetaLead(req, lead, visitor),
    confirm(lead, key, from, to),
  ]);

  return NextResponse.json({ ok: true, delivered: "email" });
}
