import Image from "next/image";
import Link from "next/link";

const base="/images/case-studies/gauden-road-clapham-conservation-extension/";
const path="/case-studies/gauden-road-clapham-conservation-extension";
const COPY = {
  lambeth: ["Approved residential conservation-area extension in Clapham, SW4","A Victorian flat extension in the Sibella Road Conservation Area. Explore the council decision, original full-sheet architectural and technical drawings and construction-stage photographs.","construction-steel-brickwork.webp"],
  extension: ["Approved sample extension in a London conservation area","Gauden Road shows how a challenging second-floor residential extension was assessed against character, matching materials and neighbouring amenity.","03-proposed-rear-elevation.webp"],
  planning: ["Planning drawings for a conservation-area extension","Explore revised architectural elevations and the documented Lambeth planning history, culminating in permission on 27 June 2022.","03-proposed-rear-elevation.webp"],
  technical: ["Technical architectural drawings for a conservation-area extension","The Gauden Road drawing package includes floor and roof joist layouts, sections, window junctions and construction-stage photographs.","06-wall-floor-window-details.webp"],
  evidence: ["Lambeth Council planning approval: Gauden Road","Sibella Road Conservation Area · Planning permission granted 27 June 2022 · Ref. 21/04897/FUL.","04-proposed-side-elevations.webp"],
} as const;
export default function GaudenProjectPromo({context}:{context:keyof typeof COPY}) {
  const [title,description,file]=COPY[context];
  return <section className="mx-auto my-6 max-w-6xl px-4 lg:px-6" aria-labelledby={"gauden-"+context}>
    <article className="grid items-center gap-5 overflow-hidden rounded-2xl border border-[#dce7e2] bg-white p-4 sm:p-6 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
      <Link href={path} className="relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#e1e9e4] bg-[#f7faf8]"><Image src={base+file} alt={"Original Gauden Road WEDRAWPLANS project "+(context==="lambeth"?"construction-stage photograph":"architectural drawing")} fill sizes="(max-width:768px) 90vw, 37vw" className="object-contain" loading="lazy"/></Link>
      <div><p className="text-[11px] font-semibold uppercase tracking-[.13em] text-[#27757e]">Gauden Road · Lambeth Council</p><h2 id={"gauden-"+context} className="mt-2 text-xl font-semibold leading-tight text-[#264a4d] sm:text-2xl">{title}</h2><p className="mt-2 text-[14px] leading-7 text-[#526d70]">{description}</p><div className="mt-4 flex flex-wrap gap-4"><Link href={path} className="text-sm font-semibold text-[#207681] underline underline-offset-4">Explore the case study →</Link>{context==="evidence" || context==="lambeth" ? <a href="https://planning.lambeth.gov.uk/online-applications/applicationDetails.do?activeTab=documents&amp;keyVal=R49TIMBOMUS00" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#207681] underline underline-offset-4">Council documents ↗</a> : null}</div></div>
    </article>
  </section>;
}
