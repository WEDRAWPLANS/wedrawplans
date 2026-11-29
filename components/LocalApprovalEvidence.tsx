import Head from "next/head";
import Link from "next/link";
import type { CaseStudy } from "../data/caseStudies";
import { LONDON_AREAS } from "../data/londonAreas";
import { londonBoroughPostcodes } from "../data/londonBoroughPostcodes";
import { approvalsFor, publicLocation, formatDecisionDate, postcodePageFor, boroughDisplayName, activePostcodePages, type Approval } from "../data/localPlanningApprovals";

const site = "https://www.wedrawplans.co.uk";
const isBorough = (slug: string) => LONDON_AREAS.some(([,path]) => path === "/areas/" + slug);
const href = (a: Approval) => a.hasFullDrawingsGallery && a.existingCaseStudySlug ? "/case-studies/" + a.existingCaseStudySlug : a.councilUrl || (a.existingCaseStudySlug ? "/case-studies/" + a.existingCaseStudySlug : "");
export function ApprovalCards({ rows }: { rows: Approval[] }) {
  return <div className="grid gap-3 md:grid-cols-2">
    {rows.map(a => <article key={a.id} className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-xs font-semibold text-teal-800">{a.outcome}</p>
      <h4 className="mt-2 text-base font-bold text-[#193f48]">{publicLocation(a)}</h4>
      <p className="mt-2 text-sm leading-6 text-slate-700">{a.summary}</p>
      <dl className="mt-3 grid gap-1 text-xs leading-5 text-slate-700">
        <div><dt className="inline font-semibold">Authority: </dt><dd className="inline">{a.boroughName}</dd></div>
        <div><dt className="inline font-semibold">Reference: </dt><dd className="inline">{a.applicationRef}</dd></div>
        <div><dt className="inline font-semibold">Decision: </dt><dd className="inline">{formatDecisionDate(a.decisionDate)}</dd></div>
        <div><dt className="inline font-semibold">Planning route: </dt><dd className="inline">{a.applicationType}</dd></div>
        {a.conservationArea && <div><dt className="inline font-semibold">Conservation area: </dt><dd className="inline">{a.conservationArea}</dd></div>}
      </dl>
      {!a.hasFullDrawingsGallery && <p className="mt-3 text-xs text-slate-600">Council decision record · {a.evidenceSource === "owner-supplied historic record" ? "historic archive" : "project archive"}</p>}
      {href(a) && <Link href={href(a)} className="mt-3 inline-block text-sm font-semibold text-teal-800 underline underline-offset-4">{a.hasFullDrawingsGallery ? "View project drawings" : "Search official council record"} →</Link>}
      {!a.hasFullDrawingsGallery && a.existingCaseStudySlug && <Link href={"/case-studies/" + a.existingCaseStudySlug} className="ml-3 mt-3 inline-block text-sm font-semibold text-teal-800 underline underline-offset-4">Existing case study →</Link>}
    </article>)}
  </div>;
}
export function localSchema(borough: string, rows: Approval[], pathname: string, district?: string) {
  const name = boroughDisplayName(borough);
  const postcodes = district ? Array.from(new Set(rows.map(a => a.outwardPostcode))) : (londonBoroughPostcodes[borough]?.primaryPostcodes || []).map(p=>p.postcode);
  const crumbs = [{name:"Home",item:site},{name:"Areas We Cover",item:site+"/areas"},{name,item:site+"/areas/"+borough},...(district ? [{name:district,item:site+pathname}] : [])];
  return {"@context":"https://schema.org","@graph":[
    {"@type":"ProfessionalService","@id":site+"/#organization",name:"WEDRAWPLANS",url:site,telephone:"+442036548508"},
    {"@type":"Service","@id":site+pathname+"#service",name:"Architectural drawings in "+(district || name),serviceType:"Planning and Building Regulations drawings",url:site+pathname,provider:{"@id":site+"/#organization"},areaServed:[{"@type":"AdministrativeArea",name},...postcodes.map(p=>({"@type":"Place",name:p+" (within "+name+")",address:{"@type":"PostalAddress",postalCode:p,addressRegion:name,addressCountry:"GB"}}))],offers:{"@type":"Offer",name:"Qualifying architectural planning drawings",priceSpecification:{"@type":"PriceSpecification",minPrice:750,priceCurrency:"GBP"},description:"Straightforward single-storey extension or loft conversion planning or LDC drawings; scope and fees confirmed in writing.",url:site+"/price-guide"}},
    {"@type":"ItemList",name:"Council planning decisions in "+(district || name),numberOfItems:rows.length,itemListElement:rows.map((a,i)=>({"@type":"ListItem",position:i+1,item:{"@type":"CreativeWork",name:publicLocation(a)+" · "+a.applicationRef,description:a.summary,datePublished:a.decisionDate,identifier:a.applicationRef,...(href(a)?{url:href(a).startsWith("/")?site+href(a):href(a)}:{})}}))},
    {"@type":"BreadcrumbList",itemListElement:crumbs.map((c,i)=>({"@type":"ListItem",position:i+1,...c}))}
  ]};
}
export default function LocalApprovalEvidence({ slug }: {slug:string}) {
  if (!isBorough(slug)) return null;
  const rows = approvalsFor(slug);
  const nearby = rows.length < 2 ? (londonBoroughPostcodes[slug]?.adjacentBoroughSlugs || []).flatMap(b => approvalsFor(b)).sort((a,b)=>b.decisionDate.localeCompare(a.decisionDate)).slice(0,4) : [];
  const groups = Array.from(new Set(rows.map(a=>a.outwardPostcode))).sort();
  const name = boroughDisplayName(slug);
  const nearbyCodes = Array.from(new Set(nearby.map(a=>a.boroughName+" · "+a.outwardPostcode)));
  return <section aria-labelledby={"local-approvals-"+slug} className="mt-8 border-t border-slate-200 pt-8">
    <Head><script key={"local-evidence-"+slug} type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(localSchema(slug,rows,"/areas/"+slug)).replace(/</g,"\\u003c")}}/></Head>
    <h3 id={"local-approvals-"+slug} className="text-xl font-bold text-[#193f48]">Approved planning &amp; permitted development projects in {name}</h3>
    <p className="mt-2 text-sm leading-6 text-slate-700">Council decisions are matched by planning authority, not postcode alone. A previous permission or certificate is not a guarantee for another property.</p>
    {groups.length ? <>
      <h4 className="mt-6 font-semibold">Browse local council decisions by postcode</h4>
      <p className="mt-1 text-xs text-slate-600">Select a postcode to jump to its council decision records.</p>
      <div className="mt-3 flex flex-wrap gap-2">{groups.map(p=>{
        const matches=rows.filter(a=>a.outwardPostcode===p);
        return <a key={p} className="rounded-full border border-teal-300 bg-white px-3 py-2 text-sm font-semibold text-teal-800" href={"#postcode-"+p}>{p} · {matches.length}</a>;
      })}</div>
      {groups.map(p=><div className="mt-6 scroll-mt-24" id={"postcode-"+p} key={p}><h4 className="mb-3 text-lg font-semibold">{p} approvals in {name}</h4><ApprovalCards rows={rows.filter(a=>a.outwardPostcode===p)}/></div>)}
    </> : <p className="mt-4 text-sm text-slate-700">No dated local decision records are currently listed in this register. We assess each property independently.</p>}
    {nearby.length>0 && <div className="mt-8 border-t border-slate-200 pt-6">
      <h4 className="text-lg font-bold text-[#193f48]">WEDRAWPLANS approvals in neighbouring boroughs</h4>
      <p className="mt-2 text-sm text-slate-700">These examples are outside {name}, not local council approvals. Nearby evidence locations: {nearbyCodes.join("; ")}.</p>
      <div className="mt-4"><ApprovalCards rows={nearby}/></div>
    </div>}
  </section>;
}
export function LocalCaseStudyLinks({ item }: {item:CaseStudy}) {
  const borough = item.relatedArea.replace(/^\/areas\//,"");
  const postcode = item.location.match(/\b(?:[A-Z]{1,2}\d[A-Z\d]?)\b(?=\s*(?:\d[A-Z]{2})?\s*$)/)?.[0];
  const page = postcode ? activePostcodePages.find(p=>p.borough===borough && p.postcode===postcode) : undefined;
  if (!isBorough(borough)) return <Link href={item.relatedArea}>See local drawing services →</Link>;
  return <div className="flex flex-col gap-2 text-sm font-semibold text-teal-800">
    <Link className="underline underline-offset-4" href={item.relatedArea}>Architectural Drawings in {boroughDisplayName(borough)}</Link>
    {page && <Link className="underline underline-offset-4" href={item.relatedArea+"/"+page.path}>Planning Drawings in {page.name} {page.postcode}</Link>}
  </div>;
}
