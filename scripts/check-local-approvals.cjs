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
let register, cases, areas, coverage;
try {
  register = require("../data/localPlanningApprovals.ts");
  cases = require("../data/caseStudies.ts");
  areas = require("../data/londonAreas.ts");
  coverage = require("../data/londonBoroughPostcodes.ts").londonBoroughPostcodes;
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
const knownBoroughs=new Set(areas.LONDON_AREAS.map(([,p])=>p.slice("/areas/".length)));
assert.equal(knownBoroughs.size,33);
assert.equal(Object.keys(coverage).length,33);
const slugPaths=new Set(areas.LONDON_AREAS.map(([,p])=>p));
for(const [slug,area] of Object.entries(coverage)){
  assert(knownBoroughs.has(slug) && area.boroughSlug===slug,"Invalid coverage borough");
  const page=path.join(root,"pages","areas",slug+".tsx");
  assert(fs.existsSync(page),"Missing borough route "+slug);
  assert(fs.readFileSync(page,"utf8").includes("<BoroughIntentCapture"),"Missing shared borough component "+slug);
  assert(area.primaryPostcodes.length>0 && area.localPlanningNotes.length>=2,"Missing coverage or notes "+slug);
  assert.equal(new Set(area.primaryPostcodes.map(p=>p.postcode)).size,area.primaryPostcodes.length,"Duplicate postcode "+slug);
  for(const neighbour of area.adjacentBoroughSlugs) assert(knownBoroughs.has(neighbour)&&neighbour!==slug,"Invalid adjacent borough "+slug);
  for(const p of [...area.primaryPostcodes,...area.borderingPostcodes]) assert(/^[A-Z]{1,2}[0-9][A-Z0-9]?$/.test(p.postcode)&&p.district,"Invalid coverage postcode "+slug);
}
const shared=fs.readFileSync(path.join(root,"components","BoroughIntentCapture.tsx"),"utf8");
assert(shared.includes("<BoroughPostcodeMatrix")&&shared.includes("<LocalApprovalEvidence"),"Missing shared components");
const routes=activePostcodePages.map(p=>"/areas/"+p.borough+"/"+p.path);
assert.equal(new Set(routes).size,routes.length,"Duplicate district route");
const titlePattern=/\b(?:Mr|Mrs|Ms|Miss|Dr)\b/;
const fullPostcode=/\b[A-Z]{1,2}\d[A-Z\d]?\s+\d[A-Z]{2}\b/;
const propertyNumber=/^\s*\d+[A-Za-z]?\b/;
const forbiddenBrand="WEDRAWPLANS"+" LTD";
const scanText=(value,label)=>{
  if(typeof value!=="string")return;
  assert(!titlePattern.test(value),"Personal title pattern in "+label);
  assert(!fullPostcode.test(value),"Full postcode in "+label);
  assert(!value.includes(forbiddenBrand),"Incorrect public brand in "+label);
};
for(const item of cases.caseStudies){
  assert(!propertyNumber.test(item.location),"Numbered case study location "+item.slug);
  for(const [key,value] of Object.entries(item)){
    if(["slug","heroImage","secondaryImage","relatedArea","relatedService","councilApplicationUrl","projectVideoUrl"].includes(key))continue;
    if(typeof value==="string")scanText(value,item.slug+"."+key);
    else if(Array.isArray(value))for(const entry of value){
      if(typeof entry==="string")scanText(entry,item.slug+"."+key);
      else if(entry&&typeof entry==="object")for(const [k,v] of Object.entries(entry))if(!["src","url","href","reference"].includes(k))scanText(v,item.slug+"."+key+"."+k);
    }
  }
}
for (const row of approvals) {
  for(const field of ["street","district","summary","outcome","conservationArea","boroughName"])scanText(row[field],row.id+"."+field);
  assert(coverage[row.boroughSlug].primaryPostcodes.some(p=>p.postcode===row.outwardPostcode),"Approval postcode missing from coverage "+row.id);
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
const missing=[...slugPaths,...routes].filter(route=>!xml.includes("<loc>https://www.wedrawplans.co.uk"+route+"</loc>"));
if(process.argv.includes("--write-sitemap") && missing.length){
  const additions=missing.map(route=>"  <url>\n    <loc>https://www.wedrawplans.co.uk"+route+"</loc>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>").join("\n");
  fs.writeFileSync(sitemapFile,xml.replace("</urlset>",additions+"\n</urlset>"),"utf8");
}
console.log("Local SEO checks: "+approvals.length+" decisions, "+historic.length+" historic, "+historic.filter(a=>a.existingCaseStudySlug).length+" deduplicated, "+routes.length+" evidence-backed district routes; "+missing.length+" sitemap entries missing before sync.");

const modifiedSources=["data/localPlanningApprovals.ts","data/caseStudies.ts","data/londonBoroughPostcodes.ts","data/londonAreas.ts","data/businessSchema.ts","components/LocalApprovalEvidence.tsx","components/BoroughPostcodeMatrix.tsx","components/BoroughIntentCapture.tsx","components/FixedFeePackageStrip.tsx","components/BoroughMasterHero.tsx","components/BoroughQuoteForm.tsx","components/ServiceInternalLinks.tsx","components/WarbeckFlagshipPage.tsx","pages/areas/ealing.tsx","pages/areas/[borough]/[districtPostcode].tsx","pages/case-studies/[slug].tsx","pages/_app.tsx"];
for(const file of modifiedSources)assert(!fs.readFileSync(path.join(root,file),"utf8").includes(forbiddenBrand),"Incorrect brand in "+file);
console.log("Local source privacy checks passed: 0 numbered street/location fields, 0 personal-title pattern matches, 0 invalid borough/adjacency slugs; 33 coverage matrices.");
if(process.argv.includes("--check-built")){
 const allRoutes=[...slugPaths,...routes];
 const output=path.join(root,".next","server","pages");
 const sitemap=fs.readFileSync(sitemapFile,"utf8");
 let checked=0;
 for(const route of allRoutes){
  const file=path.join(output,route.slice(1)+".html");
  assert(fs.existsSync(file),"Missing generated HTML "+route);
  const html=fs.readFileSync(file,"utf8");
  assert(html.includes("https://www.wedrawplans.co.uk"+route),"Missing expected canonical "+route);
  const canonicalTags=[...html.matchAll(/<link\b[^>]*\brel="canonical"[^>]*>/gi)].map(m=>m[0]);
  assert(canonicalTags.some(t=>t.includes('href="https://www.wedrawplans.co.uk'+route+'"')),"Wrong canonical "+route);
  assert(sitemap.includes("<loc>https://www.wedrawplans.co.uk"+route+"</loc>"),"Missing sitemap route "+route);
  const scripts=[...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)].map(m=>JSON.parse(m[1]));
  const nodes=scripts.flatMap(s=>Array.isArray(s["@graph"])?s["@graph"]:[s]);
  const orgTypes=new Set(["Organization","LocalBusiness","ProfessionalService","HomeAndConstructionBusiness","ArchitecturalService","Corporation"]);
  const orgs=nodes.filter(n=>[n["@type"]].flat().some(t=>orgTypes.has(t))||n["@id"]==="https://www.wedrawplans.co.uk/#organization");
  assert.equal(orgs.length,1,"Duplicate or missing organisation schema "+route);
  assert.equal(orgs[0]["@id"],"https://www.wedrawplans.co.uk/#organization","Unexpected organisation identity "+route);
  const graph=scripts.find(s=>Array.isArray(s["@graph"])&&s["@graph"].some(n=>n["@id"]==="https://www.wedrawplans.co.uk"+route+"#service"));
  assert(graph,"Missing local service graph "+route);
  const svc=graph["@graph"].find(n=>n["@type"]==="Service");
  assert.equal(svc.provider["@id"],"https://www.wedrawplans.co.uk/#organization");
  assert(graph["@graph"].some(n=>n["@type"]==="BreadcrumbList"),"Missing breadcrumb "+route);
  const list=graph["@graph"].find(n=>n["@type"]==="ItemList");
  assert(list&&list.numberOfItems===list.itemListElement.length,"Invalid item list "+route);
  const [, , borough,child]=route.split("/");
  const page=activePostcodePages.find(p=>p.borough===borough&&p.path===child);
  const expected=approvalsFor(borough,page?.postcode);
  assert.equal(list.numberOfItems,expected.length,"Wrong decision count "+route);
  for(const a of expected){
    assert(list.itemListElement.some(e=>e.item.identifier===a.applicationRef),"Missing schema approval "+route);
    assert(html.includes(a.applicationRef),"Missing visible decision reference "+route);
    const entry=list.itemListElement.find(e=>e.item.identifier===a.applicationRef);
    assert(!entry.item.url || entry.item.url.startsWith("https://www.wedrawplans.co.uk/case-studies/"),"Unsafe outbound council item URL "+route);
  }
  for(const n of graph["@graph"]){if(n["@type"]==="ItemList")for(const e of n.itemListElement){scanText(e.item.name,route+" item name");scanText(e.item.description,route+" item description");}}
  for(const tag of html.matchAll(/<title[^>]*>([\s\S]*?)<\/title>|<meta\b[^>]*\b(?:name|property)="(?:description|og:title|og:description)"[^>]*>/gi))scanText(tag[1]||tag[0],route+" metadata");
  assert(html.includes('id="borough-quote"'),"Missing enquiry form anchor "+route);
  if(!child)assert(html.includes("coverage-"+borough),"Missing rendered coverage "+route);
  else assert(html.includes('value="'+page.postcode+'"'),"Missing postcode prefill "+route);
  checked++;
 }
 console.log("Generated HTML checks passed: "+checked+" local URLs, canonical tags, sitemap, local service/item/breadcrumb JSON-LD, decision references, safe evidence links, single organisation node and enquiry anchors.");
}
