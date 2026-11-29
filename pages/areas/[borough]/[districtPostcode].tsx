import Head from "next/head";
import BoroughQuoteForm from "../../../components/BoroughQuoteForm";
import FixedFeePackageStrip from "../../../components/FixedFeePackageStrip";
import Link from "next/link";
import type { GetStaticPaths, GetStaticProps } from "next";
import { CaseStudyHeader, CaseStudyFooter } from "../../../components/CaseStudyChrome";
import { ApprovalCards, localSchema } from "../../../components/LocalApprovalEvidence";
import { activePostcodePages, approvalsFor, boroughDisplayName } from "../../../data/localPlanningApprovals";

type Props = {borough: string; districtPostcode: string; indexable: boolean};
export default function DistrictPostcodePage({borough,districtPostcode,indexable}:Props) {
  const page = activePostcodePages.find(p=>p.borough===borough && p.path===districtPostcode);
  if (!page) return null;
  const rows = approvalsFor(borough,page.postcode);
  const name = boroughDisplayName(borough);
  const pathname = "/areas/"+borough+"/"+page.path;
  const canonical = "https://www.wedrawplans.co.uk"+pathname;
  const title = "Planning Drawings "+page.name+" "+page.postcode+" | Extension & Loft Plans From £750 — WEDRAWPLANS";
  const description = "House extension and loft conversion drawings in "+page.name+" "+page.postcode+". Explore "+name+" council decisions, local property guidance and fixed-fee quotes from £750 for suitable planning work.";
  const faq = [
    {q:"Does a previous approval in "+page.postcode+" guarantee my planning permission?",a:"No. "+page.guidance+" Each site must be assessed on its own circumstances."},
    {q:"How much do planning drawings cost in "+page.name+"?",a:"Straightforward single-storey extension or loft conversion planning or Lawful Development Certificate drawing packages start from £750. Exact scope and fixed fee are confirmed in writing before instruction. Measured surveys, structural calculations, Building Regulations work, council fees and third-party costs are separately scoped unless included in your quotation."},
    {q:"What should I check before commissioning drawings in "+page.name+" "+page.postcode+"?",a:page.guidance+" We review the existing house and agree any separate technical design scope in writing."},
  ];
  const graph=localSchema(borough,rows,pathname,page.name+" "+page.postcode);
  const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:faq.map(f=>({"@type":"Question",name:f.q,acceptedAnswer:{"@type":"Answer",text:f.a}}))};
  return <>
    <Head>
      <title>{title}</title><meta name="description" content={description}/>
      <link rel="canonical" href={canonical}/>
      <meta name="robots" content={indexable?"index,follow":"noindex,nofollow"}/>
      <meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:url" content={canonical}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(graph).replace(/</g,"\\u003c")}}/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema).replace(/</g,"\\u003c")}}/>
    </Head>
    <main className="min-h-screen bg-[#fafbf9] text-[#23383d]">
      <CaseStudyHeader/>
      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap gap-2 text-sm text-teal-800">
          <Link href="/">Home</Link><span>/</span><Link href="/areas">Areas We Cover</Link><span>/</span><Link href={"/areas/"+borough}>{name}</Link><span>/</span><span aria-current="page">{page.name} {page.postcode}</span>
        </nav>
        <div className="grid gap-8 lg:grid-cols-[1.4fr_.6fr]">
          <div><p className="text-xs font-bold uppercase tracking-wider text-teal-800">WEDRAWPLANS · {name}</p>
            <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-5xl">Planning &amp; Building Regulations Drawings in {page.name} ({page.postcode})</h1>
            <p className="mt-5 max-w-3xl text-base leading-7 text-slate-700">Architectural drawings for home extensions, loft conversions and Building Regulations, with property-specific planning advice for the {name} part of {page.postcode}. Postal districts can cross council boundaries.</p>
            <h2 className="mt-6 text-xl font-bold">Local property and planning considerations</h2><p className="mt-3 leading-7 text-slate-700">{page.guidance}</p>
          </div>
          <aside className="rounded-2xl border border-teal-200 bg-white p-6">
            <p className="font-semibold">Straightforward planning / LDC drawing packages</p>
            <p className="mt-2 text-3xl font-bold text-[#236f7b]">From £750</p>
            <p className="mt-3 text-sm leading-6 text-slate-700">{faq[1].a}</p>
            <Link className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[#236f7b] px-6 py-3 font-semibold text-white" href="#borough-quote">Request a fixed-fee quote →</Link>
            <Link className="mt-4 block text-sm font-semibold text-teal-800 underline" href="/price-guide">See our price guide</Link>
          </aside>
        </div>
        <div className="mt-8"><FixedFeePackageStrip /></div>
        <div className="mt-8 max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
          <BoroughQuoteForm key={page.path} boroughName={name} formId={"district-"+page.path} outwardPostcode={page.postcode} />
        </div>
        <section id={"postcode-"+page.postcode} className="mt-12 scroll-mt-24">
          <h2 className="text-2xl font-bold">Council decisions in {name} · {page.postcode}</h2>
          <p className="my-3 text-sm leading-6 text-slate-700">These are recorded WEDRAWPLANS project outcomes for the same council and outward postcode, not a guarantee of permission elsewhere.</p>
          <ApprovalCards rows={rows}/>
        </section>
        <section className="mt-12"><h2 className="text-2xl font-bold">Common homeowner questions</h2>
          {faq.map(f=><details key={f.q} className="mt-3 rounded-xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-semibold">{f.q}</summary><p className="mt-3 text-sm leading-6">{f.a}</p></details>)}
        </section>
        <section className="mt-12"><h2 className="text-xl font-bold">More local drawing services</h2>
          <div className="mt-4 flex flex-wrap gap-4 text-sm font-semibold text-teal-800">
            <Link className="underline" href={"/areas/"+borough}>Architectural drawings in {name}</Link>
            {activePostcodePages.filter(p=>p.borough===borough && p.path!==page.path).map(p=><Link key={p.path} className="underline" href={"/areas/"+borough+"/"+p.path}>Planning drawings in {p.name} {p.postcode}</Link>)}
            <Link className="underline" href="/extension-plans">Extension plans</Link><Link className="underline" href="/loft-conversion-plans">Loft conversion drawings</Link><Link className="underline" href="/building-regulation-drawings">Building Regulations drawings</Link>
          </div>
        </section>
      </div>
      <CaseStudyFooter/>
    </main>
  </>;
}
export const getStaticPaths:GetStaticPaths=async()=>({paths:activePostcodePages.map(p=>({params:{borough:p.borough,districtPostcode:p.path}})),fallback:false});
export const getStaticProps:GetStaticProps<Props>=async({params})=>{
  const borough=String(params?.borough||""); const districtPostcode=String(params?.districtPostcode||"");
  if(!activePostcodePages.some(p=>p.borough===borough && p.path===districtPostcode)) return {notFound:true};
  return {props:{borough,districtPostcode,indexable:process.env.VERCEL_ENV==="production"}};
};
