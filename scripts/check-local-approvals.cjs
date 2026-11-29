"use strict";
// Run the same TypeScript registry that Next.js uses, using the repository's
// existing TypeScript dev dependency. Do not duplicate the route allowlist.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const Module = require("node:module");
const ts = require("typescript");
const root = path.resolve(__dirname,"..");
const oldLoader = Module._extensions[".ts"];
Module._extensions[".ts"] = (mod, filename) => {
  if (!filename.startsWith(path.join(root,"data")+path.sep)) throw new Error("Unexpected TS import "+filename);
  const source = fs.readFileSync(filename,"utf8");
  const result = ts.transpileModule(source,{fileName:filename,compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}});
  mod._compile(result.outputText,filename);
};
let register, cases, areas;
try {
  register = require("../data/localPlanningApprovals.ts");
  cases = require("../data/caseStudies.ts");
  areas = require("../data/londonAreas.ts");
} finally {
  if (oldLoader) Module._extensions[".ts"]=oldLoader;
  else delete Module._extensions[".ts"];
}
const {approvals, approvalsFor, activePostcodePages, publicLocation} = register;
const historic = approvals.filter(a=>a.evidenceSource==="owner-supplied historic record");
assert.equal(historic.length,23,"All supplied decisions must be retained");
assert.equal(historic.filter(a=>a.existingCaseStudySlug).length,9,"Nine supplied decisions match pre-existing case studies");
assert.equal(new Set(approvals.map(a=>a.id)).size,approvals.length,"Duplicate authority/reference");
assert.equal(new Set(cases.caseStudies.map(c=>c.slug)).size,cases.caseStudies.length,"Duplicate existing case-study slug");
assert.equal(activePostcodePages.length,10,"Wave 1 must have ten evidence-backed routes");
const boroughs=new Set(areas.LONDON_AREAS.map(([,p])=>p));
const routes=activePostcodePages.map(p=>"/areas/"+p.borough+"/"+p.path);
assert.equal(new Set(routes).size,routes.length,"Duplicate district route");
for (const row of approvals) {
  assert(boroughs.has("/areas/"+row.boroughSlug),"Unknown borough");
  assert(/^[A-Z]{1,2}[0-9][A-Z0-9]?$/.test(row.outwardPostcode),"Invalid outward postcode");
  assert(!/^\d/.test(row.street),"Street contains leading property number");
  assert(/^\d{4}-\d{2}-\d{2}$/.test(row.decisionDate) && !Number.isNaN(Date.parse(row.decisionDate)),"Missing decision date");
  assert(!/\b[A-Z]{1,2}\d[A-Z\d]?\s+\d[A-Z]{2}\b/.test(publicLocation(row)),"Inward postcode leak");
  if (row.existingCaseStudySlug) {
    const item=cases.caseStudyBySlug[row.existingCaseStudySlug];
    assert(item && item.approved && item.relatedArea==="/areas/"+row.boroughSlug && item.authority===row.boroughName,"Cross-borough case-study link");
  }
  assert(row.hasFullDrawingsGallery ? row.existingCaseStudySlug : row.councilUrl,"Missing gallery or council search URL: "+row.id);
}
for(const p of activePostcodePages) {
  const local=approvalsFor(p.borough,p.postcode);
  assert(local.length>0 && local.every(a=>a.boroughSlug===p.borough && a.outwardPostcode===p.postcode),"Wrong district evidence");
}
assert(approvalsFor("barnet","HA8").every(a=>a.boroughSlug==="barnet"));
assert(approvalsFor("harrow","HA8").every(a=>a.boroughSlug==="harrow"));
const sitemapFile=path.join(root,"public","sitemap.xml");
const xml=fs.readFileSync(sitemapFile,"utf8");
assert(xml.includes("</urlset>"),"Invalid existing sitemap");
const missing=routes.filter(route=>!xml.includes("<loc>https://www.wedrawplans.co.uk"+route+"</loc>"));
if(process.argv.includes("--write-sitemap") && missing.length){
  const additions=missing.map(route=>"  <url>\n    <loc>https://www.wedrawplans.co.uk"+route+"</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>").join("\n");
  fs.writeFileSync(sitemapFile,xml.replace("</urlset>",additions+"\n</urlset>"),"utf8");
}
console.log("Local SEO checks: "+approvals.length+" decisions, "+historic.length+" historic, "+historic.filter(a=>a.existingCaseStudySlug).length+" deduplicated, "+routes.length+" evidence-backed district routes; "+missing.length+" sitemap entries missing before sync.");
