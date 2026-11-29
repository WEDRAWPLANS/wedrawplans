import Link from "next/link";
import Head from "next/head";
import {useState} from "react";
import {approvals,activePostcodePages,publicLocation,formatDecisionDate,boroughDisplayName} from "../data/localPlanningApprovals";
import {londonBoroughPostcodes} from "../data/londonBoroughPostcodes";
import FixedFeePackageStrip from "./FixedFeePackageStrip";

export type CoreKind="home"|"extension"|"loft"|"building"|"new-build";
const site="https://www.wedrawplans.co.uk";
const services=[
 {kind:"extension",path:"/extension-plans",name:"House extension drawings"},
 {kind:"loft",path:"/loft-conversion-plans",name:"Loft conversion drawings"},
 {kind:"building",path:"/building-regulation-drawings",name:"Building Regulations drawings"},
 {kind:"new-build",path:"/new-build-plans",name:"New build and flat conversion drawings"}
] as const;
const flags=["barnet","wandsworth","lambeth","greenwich","camden","hammersmith-and-fulham"];
const evidenceRefs:Record<CoreKind,string[]>={
 home:["barnet:16/3273/PNH","wandsworth:PA2026/0478/CLP","lambeth:17/04958/SPF","greenwich:20/0899/F"],
 extension:["barnet:16/3273/PNH","barnet:17/2373/HSE","barnet:16/6446/PNH","barnet:17/0872/HSE","barnet:17/4639/HSE","wandsworth:2026/1748","hounslow:P/2026/2306"],
 loft:["barnet:16/2210/192","barnet:16/7026/192","barnet:16/5322/HSE","barnet:15/04875/192","greenwich:17/0035/CP","wandsworth:2000/3259","wandsworth:PA2026/0478/CLP"],
 building:["barnet:16/2012/192","barnet:20/1467/PNH","hammersmith-and-fulham:2019/01824/CLP"],
 "new-build":["barnet:15/03734/FUL","barnet:16/5827/FUL","barnet:17/3700/FUL","wandsworth:2000/4517","lambeth:17/04958/SPF","greenwich:20/0899/F","harrow:P/0076/21"]
};
const faqs:Record<CoreKind,[string,string][]>={
 home:[
 ["What does a fixed-fee architectural drawing quote include?","We set out the exact drawing scope, survey requirements, application support and third-party costs in writing before instruction. Qualifying straightforward extension or loft planning drawings start from £750."],
 ["Can you help me choose the planning route?","Yes. We review your property and proposal to distinguish a planning application, lawful development certificate or prior approval where appropriate."],
 ["Do I need drawings before asking for a quote?","No. Tell us the project type, property postcode and a short description; we will explain the next steps."],
 ["Do you cover my London borough?","We serve all 33 London areas and surrounding M25 locations. We confirm the authority from your actual property address."],
 ["Are planning and Building Regulations the same?","No. Planning addresses development and land use; Building Regulations address technical compliance. We can quote each stage separately."]
 ],
 extension:[
 ["Do London rear extensions need full planning permission or a lawful development certificate?","Some houses have permitted development rights; others need planning permission or prior approval. We check the property, restrictions and design before recommending the route."],
 ["What does a £750 extension drawing package cover?","The starting fee applies to qualifying straightforward single-storey planning or LDC drawings. Survey, council fees, technical drawings and structural calculations are scoped separately unless included in writing."],
 ["Can I extend six metres at the rear?","Larger-home prior approval may be relevant for qualifying houses. Depth alone does not establish eligibility; existing extensions, site limits and restrictions must be checked."],
 ["Do side-return and wraparound extensions need different drawings?","We assess the existing plan, boundaries, roof and neighbouring amenity and prepare the drawings appropriate to the proposed scheme."],
 ["When do I need Party Wall advice?","Work to a shared wall, near a boundary or certain excavations may engage the Party Wall etc. Act 1996. Separate notices and surveyor advice may be needed."],
 ["Can you prepare Building Regulations drawings after planning?","Yes. We can quote technical drawings and structural engineer coordination separately once the design and scope are clear."]
 ],
 loft:[
 ["Can a hip-to-gable loft be permitted development in London?","Possibly for an eligible house, subject to roof volume, design and site restrictions. Flats and restricted properties require different checks."],
 ["Do dormer and mansard lofts follow the same planning route?","No. Roof form, permitted development limits, conservation restrictions and the property type determine the appropriate route."],
 ["How much do loft planning drawings cost?","Qualifying straightforward loft planning or LDC drawings start from £750. Survey, technical drawings, engineering and authority fees are separately scoped unless expressly included."],
 ["Do you check stairs and usable headroom?","Yes, the proposed stair arrangement and usable roof space are considered during design, with technical compliance assessed in the Building Regulations stage."],
 ["Will I need structural calculations for a loft?","Structural alterations typically need specialist engineer input. We coordinate the architectural drawings with separately agreed structural design."],
 ["Can you advise on Party Wall matters for a dormer?","Where relevant we identify potential interfaces with shared walls; formal notices and specialist surveyor services are separate."]
 ],
 building:[
 ["Do I need Building Regulations drawings after planning permission?","Planning permission does not establish technical compliance. Depending on the work, a separate Building Control application and detailed construction information may be required."],
 ["Can you prepare technical drawings from another designer's approved plans?","Yes, subject to reviewing the available drawings and obtaining any necessary measurements or additional information."],
 ["How much are Building Regulations drawings for a loft or extension?","We issue an individual fixed quote based on complexity, required construction details and coordination. The £750 planning starting fee does not include technical drawings."],
 ["What technical information is included?","The written scope can cover construction sections, fire safety, insulation, ventilation, drainage and relevant structural interfaces; requirements vary by project."],
 ["Can you coordinate structural engineer calculations and foundations?","Yes. Specialist calculations and design are separately scoped unless expressly included; we coordinate interfaces with the architectural technical drawings."],
 ["How long does Building Control approval take?","The programme depends on the application route, complexity and Building Control review. We agree the drawing programme and avoid guaranteeing a decision date."]
 ],
 "new-build":[
 ["Can you assess an infill or corner plot for a new dwelling?","Yes. We review site access, layout, planning constraints and development potential before agreeing the design scope."],
 ["Do you prepare planning drawings for new flats and conversions?","Yes. We assess the existing use, proposed dwelling layouts, amenity, access and applicable planning route."],
 ["Does the £750 starting price apply to a new house or flat conversion?","No. New build and flat conversion design packages are individually quoted based on site and project complexity."],
 ["Is a pre-application enquiry useful for a new build?","It may help identify council concerns before a full application. We explain the potential benefits, fees and limitations for the site."],
 ["Can you coordinate technical design for new dwellings?","Yes. Building Regulations information and specialist engineering are separately scoped; other consultants may be required."],
 ["Do commercial or mixed-use conversions need extra consents?","They may require planning, change-of-use, heritage, leasehold or Building Control approvals. We identify the relevant routes rather than assuming a previous decision applies."]
 ]
};
const label=(kind:CoreKind)=>services.find(s=>s.kind===kind)?.name||"Architectural drawings";
const pathFor=(kind:CoreKind)=>services.find(s=>s.kind===kind)?.path||"/";
export function CoreServiceSchema({kind}:{kind:CoreKind}){
 const url=site+pathFor(kind);
 const data={"@context":"https://schema.org","@graph":[
 {"@type":"Service","@id":url+"#service",name:label(kind)+" in London and M25",url,provider:{"@id":site+"/#organization"},areaServed:{"@type":"AdministrativeArea",name:"Greater London and surrounding M25 areas"},...(["home","extension","loft"].includes(kind)?{offers:{"@type":"Offer",name:"Qualifying straightforward extension or loft planning/LDC drawings",priceSpecification:{"@type":"PriceSpecification",minPrice:750,priceCurrency:"GBP"},url:site+"/price-guide"}}:{})},
 {"@type":"FAQPage","@id":url+"#faq",mainEntity:faqs[kind].map(([q,a])=>({"@type":"Question",name:q,acceptedAnswer:{"@type":"Answer",text:a}}))}
 ]};
 return <Head><script key="core-service-graph" type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,"\\u003c")}}/></Head>;
}
export function CoreFaq({kind}:{kind:CoreKind}){
 return <section id="faq" className="border-t border-slate-200 bg-white px-4 py-10"><div className="mx-auto max-w-6xl"><h2 className="text-2xl font-bold text-[#193f48]">{label(kind)} — frequently asked questions</h2><div className="mt-4 grid gap-3 md:grid-cols-2">{faqs[kind].map(([q,a])=><details key={q} className="rounded-xl border border-slate-200 p-4"><summary className="cursor-pointer font-semibold">{q}</summary><p className="mt-2 text-sm leading-6">{a}</p></details>)}</div></div></section>;
}
export function CoreServiceLinks(){
 return <nav aria-label="Core architectural services" className="mt-6 flex flex-wrap gap-3 text-sm font-semibold text-teal-800">{services.map(s=><Link key={s.path} href={s.path} className="underline underline-offset-4">{s.name}</Link>)}</nav>;
}
export function CoreProofBar({kind,anchor}:{kind:CoreKind;anchor:string}){
 const rows=evidenceRefs[kind].map(id=>approvals.find(a=>a.id===id)).filter(Boolean);
 return <section aria-label="Planning evidence and homeowner journey" className="border-b border-slate-200 bg-white px-4 py-6">
 <div className="mx-auto max-w-6xl">
 <p className="text-lg font-semibold text-[#193f48]">Selected examples of our projects</p>
 <p className="mt-1 text-xs text-slate-700">Explore a selection of our planning, lawful development and prior-approval project outcomes. Each property is assessed individually.</p>
 <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium text-teal-800">{(kind==="home"?flags:Array.from(new Set(rows.map(a=>a.boroughSlug)))).map(b=><Link key={b} className="underline" href={"/areas/"+b}>{boroughDisplayName(b)}</Link>)}</div>
 <div className="mt-5 grid gap-3 sm:grid-cols-3 text-sm"><p><strong>1. Free initial enquiry &amp; fixed quote</strong></p><p><strong>2. Agreed survey &amp; CAD drawings</strong></p><p><strong>3. Council submission support, as agreed</strong></p></div>
 <a href={anchor} className="mt-3 inline-block font-semibold text-teal-800 underline">Request your fixed-fee quote →</a>
 </div></section>;
}
function Finder(){
 const [borough,setBorough]=useState("");
 const area=londonBoroughPostcodes[borough];
 return <section aria-label="Find your London borough" className="mt-6"><h3 className="text-lg font-bold">Find architectural drawings in your area</h3><label htmlFor="core-borough-finder" className="mt-2 block text-sm">Select your London borough</label><select id="core-borough-finder" className="mt-1 w-full max-w-md rounded-lg border border-slate-300 bg-white p-3" value={borough} onChange={e=>setBorough(e.target.value)}><option value="">Choose borough</option>{Object.values(londonBoroughPostcodes).map(a=><option key={a.boroughSlug} value={a.boroughSlug}>{a.boroughName}</option>)}</select>
 {area&&<div className="mt-2 flex flex-wrap gap-3 text-sm font-semibold text-teal-800"><Link className="underline" href={"/areas/"+borough}>View {area.boroughName}</Link>{activePostcodePages.filter(p=>p.borough===borough).map(p=><Link key={p.path} className="underline" href={"/areas/"+borough+"/"+p.path}>{p.name} {p.postcode}</Link>)}</div>}
 <details className="mt-3"><summary className="cursor-pointer font-semibold text-sm">Browse all 33 London areas</summary><div className="mt-2 grid gap-2 sm:grid-cols-3 text-sm">{Object.values(londonBoroughPostcodes).map(a=><Link key={a.boroughSlug} className="text-teal-800 underline" href={"/areas/"+a.boroughSlug}>{a.boroughName}</Link>)}</div></details></section>;
}
const deliverables=[
 ["Location / block plans (typically 1:1250 / 1:500)","As required","Reference / as required"],
 ["Existing & proposed floor plans (typically 1:50 / 1:100)","Included as agreed","Technical layouts"],
 ["Elevations & cross-sections","As required","Construction sections & details"],
 ["Roof plan & neighbour amenity / daylight checks","Where applicable","Roof construction & interfaces"],
 ["Fire safety (Part B), insulation / U-values (Part L), ventilation","Not a technical pack","Where applicable"],
 ["Overheating (Part O), foundations, steelwork & engineering interfaces","Not a technical pack","Where applicable; specialist design separately scoped"]
];
const focus:Record<CoreKind,string>={home:"Extensions, lofts, technical packs and new homes.",extension:"Rear, side-return, wraparound and two-storey extensions.",loft:"Hip-to-gable, rear dormer, rooflight and mansard lofts.",building:"Construction details, Parts A/B/L/O as applicable and structural coordination.", "new-build":"Infill homes, new dwellings, flat conversions and mixed-use projects; individually quoted."};
export function CoreConversion({kind,anchor}:{kind:CoreKind;anchor:string}){
 const rows=evidenceRefs[kind].map(id=>approvals.find(a=>a.id===id)).filter(Boolean);
 return <section id="core-conversion" className="border-b border-slate-200 bg-[#f8faf9] px-4 py-8"><div className="mx-auto max-w-6xl">
 <h2 className="text-2xl font-bold text-[#193f48]">Clear drawing scope and fixed fees</h2><p className="mt-2 text-sm">{focus[kind]}</p><FixedFeePackageStrip kind={kind}/>
 {kind==="home"?<Finder/>:<section className="mt-8"><h3 className="text-xl font-bold">What's included in your architectural drawing pack?</h3><p className="mt-2 text-sm text-slate-700">Typical scope, confirmed in your written quotation. Exact drawings and specialist requirements depend on the site.</p><div className="mt-3 overflow-x-auto"><table className="w-full table-fixed text-left text-xs sm:text-sm"><thead><tr className="bg-[#e6f1ee]"><th className="p-2 w-2/5">Deliverable</th><th className="p-2">Planning / LDC</th><th className="p-2">Building Regulations</th></tr></thead><tbody>{deliverables.map(d=><tr key={d[0]} className="border-b border-slate-200">{d.map((v,i)=><td key={i} className="break-words p-2 align-top">{v}</td>)}</tr>)}</tbody></table></div></section>}
 <section className="mt-8"><h3 className="text-xl font-bold">{kind==="building"?"Selected examples of our technical drawing work":"Selected examples of our successful projects"}</h3><p className="mt-2 text-sm text-slate-700">{kind==="building"?"These projects include technical design examples. The council planning references below do not establish Building Control approval.":kind==="new-build"?"The examples include flat creation and related commercial or mixed-use changes; not every scheme is a new dwelling.":"Selected project outcomes are examples of our experience; each proposal is assessed on its own merits."}</p><div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{rows.map(a=><article key={a.id} className="rounded-xl border border-slate-200 bg-white p-4"><h4 className="font-semibold">{publicLocation(a)}</h4><p className="mt-2 text-sm">{a.summary}</p><p className="mt-2 text-xs">{a.boroughName} · {a.applicationRef} · {formatDecisionDate(a.decisionDate)} · {a.outcome}</p><div className="mt-2 flex flex-wrap gap-2 text-xs font-semibold text-teal-800">{a.existingCaseStudySlug&&<Link className="underline" href={"/case-studies/"+a.existingCaseStudySlug}>Project record</Link>}<Link className="underline" href={"/areas/"+a.boroughSlug}>Borough guide</Link>{activePostcodePages.filter(p=>p.borough===a.boroughSlug&&p.postcode===a.outwardPostcode).map(p=><Link key={p.path} className="underline" href={"/areas/"+p.borough+"/"+p.path}>{p.postcode} local guide</Link>)}</div></article>)}</div></section>
 <a href={anchor} className="mt-5 inline-flex min-h-12 items-center rounded-full bg-[#236f7b] px-6 py-3 font-bold text-white">Get a fixed-fee quote</a><CoreServiceLinks/>
 </div></section>;
}
