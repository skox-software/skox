"use client";

import { useRef, useState } from "react";
import { identify, track } from "@/lib/track";
import { site } from "@/content/site";
import { captureAttribution, formatAttribution, readAttribution, readJourney } from "@/lib/attribution";
import { formatLead, validate, type FieldErrors, type Lead } from "@/lib/leads";

/**
 * The free-sample form: up to five job addresses in, five research packets
 * out. Delivery is the review form's: /api/contact emails the team and files
 * the lead on the portal pipeline. The addresses travel in `broken`, under a
 * header the team can spot, and projectType tags the offer.
 */
export const SAMPLE_OFFER = "survey_5_address";
const MAX_ADDRESSES = 5;

type Fields = { name: string; email: string; company: string; phone: string; county: string; addresses: string; website: string };
type Errors = Partial<Record<keyof Fields, string>>;

const EMPTY: Fields = { name: "", email: "", company: "", phone: "", county: "", addresses: "", website: "" };

function lines(text: string) {
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function toLead(f: Fields): Lead {
  const list = lines(f.addresses).slice(0, MAX_ADDRESSES);
  return {
    name: f.name,
    email: f.email,
    company: f.company,
    phone: f.phone || undefined,
    industry: "Surveying",
    projectType: SAMPLE_OFFER,
    timeline: "",
    website: f.website,
    broken: [`FREE SAMPLE: ${list.length} research packet${list.length === 1 ? "" : "s"}`, `County and state: ${f.county.trim()}`, "Addresses:", ...list.map((a, i) => `${i + 1}. ${a}`)].join("\n"),
  };
}

function check(f: Fields): Errors {
  const e: Errors = {};
  const shared: FieldErrors = validate(toLead(f));
  if (!f.name.trim()) e.name = "Add your name.";
  else if (shared.name) e.name = shared.name;
  if (!f.email.trim()) e.email = "Add your email address.";
  else if (shared.email) e.email = shared.email;
  if (!f.company.trim()) e.company = "Add your firm's name.";
  if (!f.county.trim()) e.county = "Which county are the jobs in?";
  const list = lines(f.addresses);
  if (!list.length) e.addresses = "Add at least one address.";
  else if (list.length > MAX_ADDRESSES) e.addresses = `Five at most. You have ${list.length}.`;
  return e;
}

export function SampleForm() {
  const [fields, setFields] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "failed" | "sent">("idle");
  const [fallback, setFallback] = useState("");
  const form = useRef<HTMLFormElement>(null);
  const started = useRef(false);
  const submitting = useRef(false);

  function change(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const key = event.target.name as keyof Fields;
    setFields((previous) => ({ ...previous, [key]: event.target.value }));
    setErrors((previous) => ({ ...previous, [key]: undefined }));
  }

  function checkOne(key: keyof Fields) {
    if (!fields[key].trim()) return;
    setErrors((previous) => ({ ...previous, [key]: check(fields)[key] }));
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    if (submitting.current) return;
    const found = check(fields);
    setErrors(found);
    if (Object.keys(found).length) {
      track("sample_form_invalid", { fields: Object.keys(found).join(",") });
      form.current?.querySelector<HTMLElement>(`[name="${Object.keys(found)[0]}"]`)?.focus();
      return;
    }
    submitting.current = true;
    setState("sending");
    captureAttribution();
    const lead = { ...toLead(fields), attribution: formatAttribution(readAttribution()) };
    setFallback(`mailto:${site.email}?subject=${encodeURIComponent(`Free sample, 5 addresses: ${fields.company}`)}&body=${encodeURIComponent(formatLead(lead))}`);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...lead, context: JSON.stringify(readJourney()) }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || result.delivered !== "email") throw new Error("Delivery not confirmed");
      identify(fields.email);
      // review_request is the site's lead event: GA4 records it as generate_lead and the ad platforms count it.
      track("review_request", { from: "survey_sample", industry: "Surveying", offer: SAMPLE_OFFER, addresses: lines(fields.addresses).length });
      setState("sent");
    } catch {
      track("sample_request_failed", { offer: SAMPLE_OFFER });
      setState("failed");
      submitting.current = false;
    }
  }

  if (state === "sent") {
    return (
      <div className="sample-sent" role="status">
        <h3>Got them!</h3>
        <p>
          Your research packets arrive within one business day at <strong>{fields.email}</strong>. Questions? Reply to that email.
        </p>
      </div>
    );
  }

  const input = (key: "name" | "email" | "company" | "phone" | "county", label: string, required: boolean, extra: Partial<React.InputHTMLAttributes<HTMLInputElement>> = {}) => (
    <div className="field">
      <label htmlFor={`sample-${key}`}>
        {label} {required && <span className="req" aria-hidden>*</span>}
      </label>
      <input
        id={`sample-${key}`}
        name={key}
        value={fields[key]}
        onChange={change}
        onBlur={() => checkOne(key)}
        required={required}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `sample-${key}-error` : undefined}
        {...extra}
      />
      {errors[key] && (
        <p className="field-error" id={`sample-${key}-error`}>
          {errors[key]}
        </p>
      )}
    </div>
  );

  return (
    <form
      className="sample-form"
      data-clarity-mask="true"
      ref={form}
      method="post"
      action="/api/contact"
      onSubmit={submit}
      noValidate
      aria-busy={state === "sending"}
      onFocusCapture={() => {
        if (!started.current) {
          started.current = true;
          track("review_form_started", { page: window.location.pathname, offer: SAMPLE_OFFER });
        }
      }}
    >
      <div className="honeypot" aria-hidden="true">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" value={fields.website} onChange={change} />
        </label>
      </div>

      <div className="field">
        <label htmlFor="sample-addresses">
          Your next 5 job addresses <span className="req" aria-hidden>*</span>
        </label>
        <textarea
          id="sample-addresses"
          name="addresses"
          required
          rows={5}
          maxLength={2000}
          placeholder={"One per line, e.g.\n1420 Oak Hollow Rd, Ocala, FL"}
          value={fields.addresses}
          onChange={change}
          onBlur={() => checkOne("addresses")}
          aria-invalid={!!errors.addresses}
          aria-describedby={errors.addresses ? "sample-addresses-error" : "sample-addresses-note"}
        />
        {errors.addresses ? (
          <p className="field-error" id="sample-addresses-error">
            {errors.addresses}
          </p>
        ) : (
          <p className="small field-note" id="sample-addresses-note">
            One per line. Up to five.
          </p>
        )}
      </div>
      {input("county", "County and state", true, { type: "text", maxLength: 120, placeholder: "e.g. Marion County, FL" })}
      <div className="two">
        {input("name", "Your name", true, { type: "text", autoComplete: "name", maxLength: 120 })}
        {input("email", "Email", true, { type: "email", autoComplete: "email", maxLength: 254 })}
      </div>
      <div className="two">
        {input("company", "Firm", true, { type: "text", autoComplete: "organization", maxLength: 200 })}
        {input("phone", "Phone (optional)", false, { type: "tel", autoComplete: "tel", maxLength: 40 })}
      </div>

      {state === "failed" && (
        <div className="form-failure" role="alert">
          <p>That didn&apos;t send. Nothing you typed is lost.</p>
          <a href={fallback} onClick={() => track("sample_email_fallback")}>
            Email the addresses to us instead
          </a>
        </div>
      )}

      <div style={{ marginTop: 6 }}>
        <button className="btn blue" type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending…" : "Send my addresses"} <span className="dot" />
        </button>
      </div>
      <p className="small notice">Free. No call, no card. We only use the addresses to build your packets.</p>
    </form>
  );
}
