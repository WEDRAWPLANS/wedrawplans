// Offline-only regression test. No live URLs are contacted.
const assert = require("node:assert/strict");
const { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { dirname, join, resolve } = require("node:path");
const ts = require("typescript");
const root = resolve(__dirname, "..");
const compiled = mkdtempSync(join(tmpdir(), "wdp-hygiene-test-"));

async function main() {
  for (const file of ["lib/ukOutwardCode.ts", "lib/submitBoroughLead.ts", "pages/api/contact-resend.ts"]) {
    const out = join(compiled, file.replace(/\.ts$/, ".js"));
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, ts.transpileModule(readFileSync(join(root, file), "utf8"), {
      compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
    }).outputText);
  }
  const helper = require(join(compiled, "lib/submitBoroughLead.js"));
  const handler = require(join(compiled, "pages/api/contact-resend.js")).default;
  const leads = [], sent = [], events = [];
  process.env.RESEND_API_KEY = "offline-test-key";
  global.window = { location: { pathname: "/extension-plans" }, gtag: (...args) => events.push(args) };
  Object.defineProperty(globalThis, "navigator", { configurable: true, value: { userAgent: "Offline test browser" } });
  global.FormData = class {
    constructor(form) { this.fields = new Map(Object.entries(form.fields)); }
    get(name) { return this.fields.get(name) ?? null; }
    entries() { return this.fields.entries(); }
  };
  global.fetch = async (url, opts) => {
    if (url === "/api/contact-resend") {
      leads.push(JSON.parse(opts.body));
      return { ok: true, text: async () => '{"success":true}' };
    }
    assert.equal(url, "https://api.resend.com/emails");
    assert.equal(opts.headers.Authorization, "Bearer offline-test-key");
    sent.push(JSON.parse(opts.body));
    return { ok: true };
  };
  const form = {
    dataset: {},
    fields: { name: "Sample Homeowner", email: "homeowner@example.com", postcode: "SM6 8JQ",
      extensionType: "Rear extension", company: "" },
    querySelector() { return null; },
    reset() { this.fields.company = ""; },
  };
  helper.markLeadFormStarted(form);
  assert.ok(Number(form.dataset.wdpFormStartedAt) > 0);
  form.dataset.wdpFormStartedAt = String(Date.now() - 15000);
  helper.markLeadFormStarted(form);
  assert.ok(Date.now() - helper.getLeadFormMeta(form).formStartedAt >= 15000);
  assert.equal(await helper.submitBoroughLead({ currentTarget: form, preventDefault() {} }, { showFormAlerts: false }), true);
  assert.equal(leads[0].service, "Rear extension");
  assert.ok(leads[0].formStartedAt > 0 && leads[0].timeTakenMs >= 15000);
  assert.equal(leads[0].hp, "");
  assert.ok(Date.now() - Number(form.dataset.wdpFormStartedAt) < 5000);
  form.fields.company = "filled by automation";
  assert.equal(helper.getLeadFormMeta(form).hp, "filled by automation");
  form.dataset.wdpFormStartedAt = String(Date.now() - 10000);
  assert.equal(await helper.submitBoroughLead({ email: "homeowner@example.com", raw: { extensionType: "Side extension" }, ...helper.getLeadFormMeta(form) }), true);
  assert.equal(leads[1].service, "Side extension");
  assert.equal(leads[1].hp, "filled by automation");
  assert.ok(leads[1].timeTakenMs >= 10000);
  assert.equal(events.filter(e => e[1] === "generate_lead").length, 2);

  const synthetic = { name: "Sample Homeowner", email: "homeowner@example.com", phone: "", postcode: "SM6 8JQ",
    message: "Please quote for our rear extension.", pagePath: "/extension-plans", timeTakenMs: 25000 };
  async function submit(body, ip) {
    const req = { method: "POST", body: { ...synthetic, ...body }, headers: {
      origin: "https://www.wedrawplans.co.uk", referer: "https://www.wedrawplans.co.uk/",
      "user-agent": "Offline test browser", "x-forwarded-for": ip,
    } };
    const res = { code: 0, result: null, status(n) { this.code = n; return this; }, json(v) { this.result = v; } };
    await handler(req, res);
    return res;
  }
  let res = await submit({ raw: { extensionType: "Rear extension" }, borough: "Extension Plans" }, "192.0.2.1");
  assert.equal(res.code, 200);
  assert.match(sent.at(-1).text, /Detected borough: Sutton/);
  assert.match(sent.at(-1).text, /House extension drawings|Rear extension/i);
  // Shared IP and an autofill false positive must not block a genuine homeowner.
  for (let i = 0; i < 7; i++) {
    res = await submit({ hp: "autofill" }, "192.0.2.2");
    assert.equal(res.code, 200);
  }
  // A repeated, corroborated machine-rubbish burst receives an explicit error.
  const bot = { name: "123456", message: "BCDFGHJKLMNPQRST", postcode: "ZZZZZZZZZZZZZZ", hp: "filled" };
  for (let i = 0; i < 5; i++) assert.equal((await submit(bot, "192.0.2.3")).code, 200);
  const before = sent.length;
  res = await submit(bot, "192.0.2.3");
  assert.equal(res.code, 429);
  assert.equal(res.result.success, false);
  assert.equal(sent.length, before);
  assert.equal((await submit({}, "192.0.2.3")).code, 200);
  console.log("PASS: form timing, extension mapping, Sutton routing, shared-IP delivery, corroborated bot throttling. No network.");
}
main().finally(() => rmSync(compiled, { recursive: true, force: true })).catch(err => { console.error(err); process.exitCode = 1; });
