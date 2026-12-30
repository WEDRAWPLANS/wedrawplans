const assert = require("node:assert/strict");
const { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } = require("node:fs");
const { tmpdir } = require("node:os");
const { dirname, join, resolve } = require("node:path");
const ts = require("typescript");

const root = resolve(__dirname, "..");
const compiled = mkdtempSync(join(tmpdir(), "wdp-supplier-test-"));
const synthetic = {
  name: "Sample Homeowner", email: "homeowner@example.com", phone: "",
  postcode: "N1 1AA", service: "House extension drawings", message: "",
  pagePath: "/", timeTakenMs: 25000,
};

async function main() {
  for (const file of ["lib/ukOutwardCode.ts", "lib/supplierOutreachReview.ts", "pages/api/contact-resend.ts"]) {
    const out = join(compiled, file.replace(/\.ts$/, ".js"));
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, ts.transpileModule(readFileSync(join(root, file), "utf8"), {
      compilerOptions: { target: ts.ScriptTarget.ES2020, module: ts.ModuleKind.CommonJS, esModuleInterop: true },
    }).outputText);
  }
  const { getSupplierOutreach } = require(join(compiled, "lib/supplierOutreachReview.js"));
  const handler = require(join(compiled, "pages/api/contact-resend.js")).default;
  let ip = 0, outcome = true;
  const sent = [];
  // Never use live credentials or the network in this process.
  process.env.RESEND_API_KEY = "offline-test-key";
  global.fetch = async (url, opts) => {
    assert.equal(url, "https://api.resend.com/emails");
    assert.equal(opts.method, "POST");
    assert.equal(opts.headers.Authorization, "Bearer offline-test-key");
    sent.push(JSON.parse(opts.body));
    return outcome ? { ok: true } : { ok: false, status: 502, text: async () => "Offline simulated failure" };
  };
  async function submit(body) {
    const req = { method: "POST", body: { ...synthetic, ...body }, headers: {
      origin: "https://www.wedrawplans.co.uk", referer: "https://www.wedrawplans.co.uk/",
      "user-agent": "Offline test browser", "x-forwarded-for": `192.0.2.${++ip}`,
    } };
    const res = { code: 0, result: null, status(n) { this.code = n; return this; }, json(v) { this.result = v; } };
    await handler(req, res);
    return res;
  }
  const examples = [
    ["website automation pitch", "We build new websites and AI phone assistants for trades. Here is a sample: https://agency.example.com/demo. Reply Unsubscribe or Stop if not interested.", "sales@example.com", true],
    ["staff perk with opt-out link", "We'd like to give your staff unlimited greeting cards. Your business pays a monthly fee. https://cards.example.com/team. https://cards.example.com/outreach-optout?business=example", "noreply@example.com", true],
    ["supplier with external link and no-reply address", "We offer website design; see https://agency.example.com/demo", "no-reply+campaign@example.com", true],
    ["homeowner with a planning link", "We need planning drawings for our extension. https://planning.example.com/application", "homeowner@example.com", false],
    ["homeowner attaching property photos", "Photos of rear wall at https://photos.example.com/album. Please quote.", "homeowner@example.com", false],
    ["brief genuine message", "Rear extension. Can you give me a quote?", "homeowner@example.com", false],
    ["sparse enquiry", "", "homeowner@example.com", false],
    ["ordinary link plus relayed address", "Please look at https://property.example.com/floorplan before calling.", "noreply@example.com", false],
    ["genuine commercial conversion", "We need a quote for a planning application for a commercial change of use. https://operator.example.com/units", "contact@example.com", false],
    ["opt-out language quoted for a different purpose", "Can you help with my loft? The council email says reply stop to unsubscribe.", "homeowner@example.com", false],
    ["faint marketing wording and an ordinary link only", "We offer website design; see https://agency.example.com/demo", "name@example.com", false],
    ["internal link and automated mailbox alone", "We offer website design; see https://www.wedrawplans.co.uk/case-studies", "noreply@example.com", false],
  ];

  for (const [label, message, email, expected] of examples) {
    assert.equal(Boolean(getSupplierOutreach(message, email)), expected, label);
    const before = sent.length;
    const res = await submit({ message, email });
    assert.equal(res.code, 200, label);
    assert.deepEqual(res.result, { success: true }, label);
    assert.equal(sent.length, before + 1, label);
    assert.equal(sent.at(-1).reply_to, email, label);
    assert.equal(sent.at(-1).text.includes("Supplier outreach review:"), expected, label);
    if (expected) {
      assert.match(sent.at(-1).text, /Needs review: Yes/, label);
      assert.match(sent.at(-1).subject, /^🟠/, label);
    }
  }
  const scoreCases = [
    ["missing postcode pitch", { postcode: "", phone: "07700900123", message: "We offer website design. Reply unsubscribe if not interested.", email: "sales@example.com" }],
    ["nonsense postcode", { postcode: "not a postcode", message: "Please send information." }],
    ["genuine incomplete postcode enquiry", { postcode: "", message: "We need a quote for a rear extension." }],
    ["supplier with valid postcode", { postcode: "N1 1AA", message: "We offer website design. Reply unsubscribe if not interested.", email: "sales@example.com" }],
  ];
  for (const [label, body] of scoreCases) {
    const before = sent.length;
    const res = await submit(body);
    assert.equal(res.code, 200, label);
    assert.equal(sent.length, before + 1, label);
    assert.match(sent.at(-1).text, /Lead score: (?:[0-9]|1[0-9]|2[0-9])\/100/, label);
    assert.match(sent.at(-1).text, /Needs review: Yes/, label);
  }
  const genuine = await submit({ message: "We need planning drawings for our rear extension.", postcode: "N1 1AA" });
  assert.equal(genuine.code, 200);
  assert.match(sent.at(-1).text, /Lead score: (?:[6-9][0-9]|100)\/100/);
  const repeat = await submit({ message: "Rear extension. Can you give me a quote?" });
  assert.equal(repeat.code, 200);
  assert.match(sent.at(-1).text, /Possible duplicate enquiry; delivered for review/);
  const before = sent.length;
  outcome = false;
  const originalError = console.error;
  console.error = () => {};
  let failure;
  try { failure = await submit({ message: "Genuine loft conversion enquiry, please call." }); }
  finally { console.error = originalError; }
  assert.equal(sent.length, before + 1);
  assert.equal(failure.code, 500);
  assert.equal(failure.result.success, false);
  console.log("PASS: 12 classified and delivered by mock, repeat still delivered, simulated delivery failure still reported. No network.");
}

main().finally(() => rmSync(compiled, { recursive: true, force: true })).catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
