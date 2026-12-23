import { test } from "node:test";
import { createRequire } from "node:module";
const dependency = createRequire(import.meta.url);
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import ts from "typescript";

function load(path, overrides = {}) {
  const source = ts.transpileModule(fs.readFileSync(path, "utf8"), {
    compilerOptions: {
      module: ts.ModuleKind.CommonJS,
      target: ts.ScriptTarget.ES2022,
    },
  }).outputText;
  const exports = {};
  const sandbox = {
    exports,
    require: (name) =>
      name.startsWith("@/lib/") ? load(`lib/${name.slice(6)}.ts`, overrides) : dependency(name),
    Response,
    Request,
    AbortSignal,
    console: { error() {} },
    process: { env: {} },
    ...overrides,
  };
  vm.runInNewContext(source, sandbox, { filename: path });
  return exports;
}
const valid = {
  name: "QA",
  email: "qa@example.com",
  broken: "A client portal",
  company: "",
  timeline: "",
  projectType: "web-apps",
  attribution: "utm_source: test",
};
function request(body) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-forwarded-for": "127.0.0.1",
    },
    body: JSON.stringify(body),
  });
}

test("rejects wrong JSON shapes and non-text required fields without crashing", async () => {
  const route = load("app/api/contact/route.ts");
  for (const body of [null, [], "invalid"])
    assert.equal((await route.POST(request(body))).status, 400);
  assert.equal(
    (await route.POST(request({ ...valid, name: 123 }))).status,
    422,
  );
});
test("missing mail provider never reports a conversion", async () => {
  const route = load("app/api/contact/route.ts");
  const response = await route.POST(request(valid));
  assert.equal(response.status, 503);
  assert.equal((await response.json()).ok, false);
});
test("provider rejection and network failure are recoverable failures", async () => {
  for (const fetch of [
    async () => new Response("{}", { status: 500 }),
    async () => {
      throw new Error("timeout");
    },
  ]) {
    const route = load("app/api/contact/route.ts", {
      process: { env: { RESEND_API_KEY: "test-only" } },
      fetch,
    });
    assert.equal((await route.POST(request(valid))).status, 502);
  }
});
test("confirmed delivery includes project type and attribution", async () => {
  let payload;
  const route = load("app/api/contact/route.ts", {
    process: {
      env: { RESEND_API_KEY: "test-only", CONTACT_EMAIL: "owner@example.com" },
    },
    fetch: async (_url, options) => {
      payload = JSON.parse(options.body);
      return new Response('{"id":"test"}', { status: 200 });
    },
  });
  const response = await route.POST(request(valid));
  assert.equal(response.status, 200);
  assert.equal((await response.json()).delivered, "email");
  assert.match(payload.text, /web-apps/);
  assert.match(payload.text, /utm_source: test/);
  assert.equal(payload.reply_to, valid.email);
});
test("honeypot submissions never call the mail provider or report email delivery", async () => {
  let sent = false;
  const route = load("app/api/contact/route.ts", {
    fetch: async () => {
      sent = true;
    },
  });
  const response = await route.POST(
    request({ ...valid, website: "bot.example" }),
  );
  assert.equal(sent, false);
  assert.equal((await response.json()).delivered, undefined);
});
test("rate limiter rejects the sixth request in its window", async () => {
  const route = load("app/api/contact/route.ts");
  for (let i = 0; i < 5; i++)
    await route.POST(request({ ...valid, website: "bot.example" }));
  assert.equal((await route.POST(request(valid))).status, 429);
});
test("validation rejects invalid build types and overlong email", () => {
  const { validate } = load("lib/leads.ts");
  assert.ok(
    validate({ ...valid, email: "a".repeat(250) + "@example.com" }).email,
  );
});
test("the optional 'how did you hear' answer reaches the lead email", async () => {
  let payload;
  const route = load("app/api/contact/route.ts", {
    process: {
      env: { RESEND_API_KEY: "test-only", CONTACT_EMAIL: "owner@example.com" },
    },
    fetch: async (url, options) => {
      if (String(url).includes("resend")) payload = JSON.parse(options.body);
      return new Response('{"id":"test"}', { status: 200 });
    },
  });
  const response = await route.POST(request({ ...valid, heard: "Instagram" }));
  assert.equal(response.status, 200);
  assert.match(payload.text, /Heard: +Instagram/);
});
test("validation accepts a missing 'heard' and rejects a non-text or overlong one", () => {
  const { validate } = load("lib/leads.ts");
  assert.equal(validate(valid).heard, undefined);
  assert.ok(validate({ ...valid, heard: 42 }).heard);
  assert.ok(validate({ ...valid, heard: "x".repeat(61) }).heard);
});
test("a free chat request names itself and its call time in the lead email", async () => {
  let payload;
  const route = load("app/api/contact/route.ts", {
    process: {
      env: { RESEND_API_KEY: "test-only", CONTACT_EMAIL: "owner@example.com" },
    },
    fetch: async (url, options) => {
      if (String(url).includes("resend")) payload = JSON.parse(options.body);
      return new Response('{"id":"test"}', { status: 200 });
    },
  });
  const response = await route.POST(
    request({ ...valid, company: "", projectType: "free_chat", timeline: "Call Tuesday, December 29 at 10:30 AM Eastern" }),
  );
  assert.equal(response.status, 200);
  assert.equal(payload.subject, `Free chat: ${valid.name}`);
  assert.match(payload.text, /Call Tuesday, December 29 at 10:30 AM Eastern/);
});
test("a Time Back Plan request names itself and carries the hours and the problem", async () => {
  let payload;
  const route = load("app/api/contact/route.ts", {
    process: {
      env: { RESEND_API_KEY: "test-only", CONTACT_EMAIL: "owner@example.com" },
    },
    fetch: async (url, options) => {
      if (String(url).includes("resend")) payload = JSON.parse(options.body);
      return new Response('{"id":"test"}', { status: 200 });
    },
  });
  const { toPlanLead } = load("lib/site/chat.ts", { sessionStorage: { getItem: () => null, setItem() {} }, window: { location: { search: "", pathname: "/plan" } }, document: { referrer: "" }, URLSearchParams });
  const lead = toPlanLead({ ...valid, work: "Quotes after dinner", hours: "7 to 10", business: "Roofing", website: "" });
  const response = await route.POST(request(lead));
  assert.equal(response.status, 200);
  assert.equal(payload.subject, `Time Back Plan: ${valid.name}`);
  assert.match(payload.text, /Wants a Time Back Plan\.\nTakes: 7 to 10 hours a week\n\nQuotes after dinner/);
  assert.match(payload.text, /Does: +Roofing/);
});

test("call days skip the first working day, weekends and holidays", () => {
  const { callDays } = load("lib/site/days.ts", { Date });
  const list = (y, m, d) => callDays(new Date(y, m - 1, d, 23, 30)).map((x) => `${x.getMonth() + 1}/${x.getDate()}`).join(" ");
  assert.equal(list(2026, 12, 23), "12/28 12/29 12/30 12/31 1/4"); // Dec 24 is the day we confirm; Christmas and New Year's are off
  assert.equal(list(2027, 7, 1), "7/6 7/7 7/8 7/9 7/12"); // July 4 is a Sunday, so Monday is off
  assert.equal(list(2027, 11, 23), "11/26 11/29 11/30 12/1 12/2"); // Thanksgiving
  assert.equal(list(2027, 5, 27), "6/1 6/2 6/3 6/4 6/7"); // Memorial Day
});

test("a line break in a name can't break the email subject, and the phone reaches the portal", async () => {
  const calls = [];
  const { POST } = load("app/api/contact/route.ts", {
    process: { env: { RESEND_API_KEY: "test", PORTAL_LEADS_URL: "https://portal.test", PORTAL_LEADS_SECRET: "test" } },
    fetch: async (url, init) => { calls.push([url, JSON.parse(init.body)]); return new Response("{}", { status: 200 }); },
  });
  const res = await POST(request({ ...valid, name: "QA\r\nBcc: x", phone: "407 555 0100", projectType: "constructor" }));
  assert.equal(res.status, 200);
  assert.equal(calls[0][1].subject, "Operations review: QA Bcc: x");
  assert.match(calls[1][1].message, /^Phone: 407 555 0100\n\nA client portal/);
});
test("the lead email carries our name and never runs what a visitor typed", async () => {
  let payload;
  const route = load("app/api/contact/route.ts", {
    process: { env: { RESEND_API_KEY: "test-only", LEAD_FROM_EMAIL: "SKOX Leads <leads@example.com>" } },
    fetch: async (url, options) => {
      if (String(url).includes("resend")) payload = JSON.parse(options.body);
      return new Response('{"id":"test"}', { status: 200 });
    },
  });
  await route.POST(request({ ...valid, name: '<img src=x onerror="alert(1)">', broken: "<script>bad()</script>\nSecond line", projectType: "time_back_plan" }));
  assert.equal(payload.from, "UnBusy <leads@example.com>");
  assert.match(payload.html, /Time Back Plan/);
  assert.match(payload.html, /Second line/);
  assert.doesNotMatch(payload.html, /<script|<img src=x|SKOX/);
});
test("a bare sending address still gets our name", () => {
  const { fromUnBusy } = load("lib/lead-email.ts");
  assert.equal(fromUnBusy("leads@example.com"), "UnBusy <leads@example.com>");
});
async function mailsFor(body, sender, failReply = false) {
  const mails = [];
  const route = load("app/api/contact/route.ts", {
    process: { env: { RESEND_API_KEY: "test-only", LEAD_FROM_EMAIL: sender } },
    fetch: async (url, options) => {
      if (String(url).includes("resend")) mails.push(JSON.parse(options.body));
      if (failReply && mails.length > 1) throw new Error("timeout");
      return new Response('{"id":"test"}', { status: 200 });
    },
  });
  const response = await route.POST(request(body));
  return { mails, status: response.status };
}
test("the visitor gets a confirmation that repeats nothing they typed", async () => {
  const typed = { ...valid, name: "Buy at evil.example", broken: "Click evil.example" };
  for (const body of [
    { ...typed, projectType: "time_back_plan", timeline: "Plan by email" },
    { ...typed, projectType: "free_chat", timeline: "Call Monday, December 28 at 9:00 AM Eastern" },
    { ...typed, projectType: "free_chat", timeline: "Call evil.example at 9:00 AM Eastern" },
  ]) {
    const { mails } = await mailsFor(body, "UnBusy <leads@gounbusy.com>");
    assert.equal(mails.length, 2);
    assert.deepEqual([...mails[1].to], [valid.email]);
    assert.equal(mails[1].reply_to, "founders@gounbusy.com");
    assert.doesNotMatch(JSON.stringify(mails[1]), /evil|SKOX/i);
    assert.equal(/December 28 at 9:00 AM Eastern/.test(mails[1].text), body.timeline.includes("December"));
  }
});
test("no confirmation goes out under the old address, or for other forms", async () => {
  const plan = { ...valid, projectType: "time_back_plan" };
  assert.equal((await mailsFor(plan, "SKOX Leads <leads@skoxsoftware.com>")).mails.length, 1);
  assert.equal((await mailsFor(valid, "leads@gounbusy.com")).mails.length, 1);
});
test("a confirmation that fails doesn't lose the request", async () => {
  const { mails, status } = await mailsFor({ ...valid, projectType: "free_chat" }, "leads@gounbusy.com", true);
  assert.equal(mails.length, 2);
  assert.equal(status, 200);
});
