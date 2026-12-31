import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "../data/caseStudies";

const BASE = "/images/case-studies/gauden-road-clapham-conservation-extension/";
const PHOTOS = [
  { src: BASE + "construction-steel-brickwork.webp", caption: "Conservation-sensitive brickwork, steel and timber framing", alt: "Gauden Road construction-stage stock-style brickwork, steel beam and timber framing" },
  { src: BASE + "construction-brickwork.webp", caption: "Brickwork and window opening", alt: "Gauden Road yellow brickwork and detailed window opening" },
  { src: BASE + "construction-timber-insulation.webp", caption: "Timber framing and insulation", alt: "Gauden Road exposed timber joists and rigid insulation" },
  { src: BASE + "construction-roof-ventilation.webp", caption: "Flat roof surface and ventilation features", alt: "Gauden Road flat roof with visible ventilation features during construction" },
];
type Media = { src: string; caption: string; alt: string };

export default function GaudenRoadShowcase({project}: {project: CaseStudy}) {
  const images = project.galleryImages || [];
  const [index,setIndex] = useState(0);
  const [zoom,setZoom] = useState<Media|null>(null);
  const [large,setLarge] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const selected = images[index];
  const change = (delta:number) => setIndex(i => (i + delta + images.length) % images.length);
  const open = (media:Media) => {setZoom(media);setLarge(false);dialog.current?.showModal();};
  return (
    <div className="space-y-7">
      <section aria-label="Original architectural drawing slideshow" className="overflow-hidden rounded-[19px] border border-[#d9e6df] bg-white shadow-[0_14px_40px_rgba(24,64,68,.055)]">
        <div className="border-b border-[#dfe9e3] bg-[#edf5f1] px-4 py-5 sm:px-6">
          <h3 className="text-[23px] font-semibold leading-tight text-[#23474b]">Architectural drawings &amp; design details</h3>
          <p className="mt-2 text-[13px] leading-6 text-[#5d7478]">Original WEDRAWPLANS drawing sheets with full company templates. Use the arrows or select a thumbnail; click the main sheet to enlarge.</p>
        </div>
        {selected && <>
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-2 pt-4 sm:px-6">
            <div><p aria-live="polite" className="text-[11px] font-bold uppercase tracking-[.12em] text-[#8a7470]">Drawing {index+1} of {images.length}</p><h4 className="mt-1 font-semibold text-[#284f52]">{selected.caption}</h4></div>
            <div className="flex gap-2">
              <button type="button" aria-label="Previous drawing" onClick={()=>change(-1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#bdd5ce] bg-white text-xl text-[#245b60] hover:bg-[#eff7f3]">‹</button>
              <button type="button" aria-label="Next drawing" onClick={()=>change(1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#bdd5ce] bg-white text-xl text-[#245b60] hover:bg-[#eff7f3]">›</button>
            </div>
          </div>
          <button type="button" onClick={()=>open(selected)} aria-label={"Enlarge "+selected.caption} className="relative mx-3 mb-2 block h-[260px] w-[calc(100%_-_1.5rem)] cursor-zoom-in overflow-hidden rounded-[12px] border border-[#dce7e2] bg-[#f7f8f6] sm:mx-5 sm:h-[420px] sm:w-[calc(100%_-_2.5rem)] lg:h-[450px]">
            <Image src={selected.src} alt={selected.alt} fill sizes="(max-width: 1024px) 96vw, 62vw" className="object-contain p-2" />
          </button>
          <div className="flex justify-end px-5 pb-3"><button type="button" onClick={()=>open(selected)} className="text-[13px] font-semibold text-[#246d76] underline underline-offset-4">Enlarge drawing ↗</button></div>
          <div className="border-t border-[#e5ece8] p-3 sm:p-5">
            <div className="flex snap-x gap-2.5 overflow-x-auto pb-2" aria-label="Select architectural drawing">
              {images.map((m,i)=><button key={m.src} type="button" onClick={()=>setIndex(i)} aria-label={"View drawing "+(i+1)+": "+m.caption} aria-pressed={i===index} className={"w-[102px] shrink-0 snap-start rounded-xl border p-1.5 transition sm:w-[117px] "+(i===index?"border-[#3e9d9c] bg-[#e9f5f1]":"border-[#dfebe6] bg-white hover:border-[#9bc6bc]")}><div className="relative h-[82px] rounded-md bg-[#f3f5f3] sm:h-[92px]"><Image src={m.src} alt="" fill sizes="117px" className="object-contain" loading="lazy"/></div><span className="mt-1 block text-center text-[10px] font-bold leading-4 text-[#41656a]">{m.caption}</span></button>)}
            </div>
            <p className="mt-2 text-[11px] leading-5 text-[#526d70]">Original planning and technical drawings; the council's approved drawing schedule is separate. Client name and precise address identifiers concealed.</p>
          </div>
        </>}
      </section>
      <section className="rounded-[17px] border border-[#dce7e2] bg-white p-5 sm:p-6">
        <h3 className="text-[22px] font-semibold text-[#294b50]">Extending a Victorian home in a conservation area</h3>
        <p className="mt-3 text-[14px] leading-7 text-[#587378]">Gauden Road forms part of a group of substantial Victorian townhouses in the Sibella Road Conservation Area. The proposed extension to a flat called for careful consideration of historic character, proportions and the amenity of the adjoining flat.</p>
        <div className="mt-5 space-y-4">
          {[
            ["29 January 2019 · Earlier proposal refused","Ref. 18/05072/FUL. The officer's report records concerns about timber cladding, scale and the relationship with the neighbouring flat."],
            ["6 November 2019 · Revised permission","Ref. 19/03375/FUL. An earlier revised extension received planning permission."],
            ["23 June 2022 · Revised elevations","The WEDRAWPLANS elevations show matching metal handrail detailing after conservation officer comments. The design specified London stock brick, with traditional coping required by condition."],
            ["27 June 2022 · Further planning permission granted","Lambeth's decision 21/04897/FUL accepted the single-storey rear extension at second-floor level and new metal handrail, subject to conditions. The officer considered daylight, outlook and privacy; 20 neighbours were consulted and no objections were recorded."],
          ].map(([title,body])=><div key={title} className="border-l-[3px] border-[#94c8b9] pl-4"><h4 className="text-[14px] font-bold text-[#315e61]">{title}</h4><p className="mt-1 text-[13px] leading-6 text-[#587378]">{body}</p></div>)}
        </div>
        <div className="mt-5 flex flex-wrap gap-3"><a className="rounded-full bg-[#246d76] px-5 py-3 text-[13px] font-bold text-white" href={project.councilApplicationUrl} target="_blank" rel="noopener noreferrer">View official planning documents ↗</a><a className="rounded-full border border-[#bdd5ce] px-5 py-3 text-[13px] font-bold text-[#246d76]" href="https://planning.lambeth.gov.uk/online-applications/files/087BD2262603A52D5C581B64A649284E/pdf/21_04897_FUL--2883282.pdf" target="_blank" rel="noopener noreferrer">Decision notice ↗</a></div>
      </section>
      <section className="rounded-[17px] border border-[#dce7e2] bg-white p-5 sm:p-6">
        <h3 className="text-[22px] font-semibold text-[#294b50]">Building Regulations drawings and construction detailing</h3>
        <p className="mt-3 text-[14px] leading-7 text-[#587378]">WEDRAWPLANS also prepared a separate technical drawing package: floor plans, sections, floor and roof joist layouts, material and structural interfaces, window head and cill details and alternative roof junctions. This information supports building control review and construction coordination. Planning approval is distinct from Building Regulations approval.</p>
        <Link href="/building-regulation-drawings" className="mt-3 inline-block text-[13px] font-semibold text-[#246d76] underline underline-offset-4">Explore our Building Regulations drawing services →</Link>
      </section>
      <section className="rounded-[17px] border border-[#dce7e2] bg-white p-5 sm:p-6">
        <h3 className="text-[22px] font-semibold text-[#294b50]">Original construction-stage photographs</h3>
        <p className="mt-3 text-[13px] leading-6 text-[#587378]">Genuine photographs illustrate the stock-style brickwork, steel and timber framing, insulation and roof features. Select an image to enlarge.</p>
        <div className="mt-4 grid grid-cols-2 gap-3">{PHOTOS.map(m=><figure key={m.src} className="overflow-hidden rounded-xl border border-[#dce7e2]"><button type="button" className="relative block aspect-[4/3] w-full cursor-zoom-in bg-[#f3f5f3]" onClick={()=>open(m)} aria-label={"Enlarge "+m.caption}><Image src={m.src} alt={m.alt} fill sizes="(max-width: 768px) 48vw, 29vw" className="object-contain" loading="lazy"/></button><figcaption className="p-3 text-[12px] font-semibold leading-5 text-[#345f5b]">{m.caption}</figcaption></figure>)}</div>
        <p className="mt-3 text-[11px] leading-5 text-[#526d70]">Some photograph filenames are dated February 2022, before the June decision. The site had an earlier 2019 permission. These photographs do not establish which permission was implemented or constitute completion or Building Control certification.</p>
      </section>
      <section className="rounded-[17px] border border-[#dce7e2] bg-white p-5 sm:p-6">
        <h3 className="text-[22px] font-semibold text-[#294b50]">Planning an extension in a conservation area?</h3>
        <p className="mt-3 text-[14px] leading-7 text-[#587378]">Whether you want to extend a Victorian home in Clapham, alter a flat in Stockwell or adapt a home in Brixton, we can review your planning history and advise on a suitable architectural drawing package. Each project is assessed on its own merits; approval cannot be guaranteed.</p>
        <div className="mt-5 flex flex-wrap gap-4"><Link href="#case-study-quote" className="rounded-full bg-[#246d76] px-5 py-3 text-[13px] font-bold text-white">Get your fixed-fee quote →</Link><Link href="/areas/lambeth" className="self-center text-[13px] font-semibold text-[#246d76] underline">Planning drawing services in Lambeth</Link></div>
      </section>
      <dialog ref={dialog} onClose={()=>{setZoom(null);setLarge(false)}} className="m-auto max-h-[94vh] w-[95vw] max-w-6xl rounded-xl bg-white p-3 backdrop:bg-black/75">
        {zoom && <><div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h4 className="font-semibold text-[#294b50]">{zoom.caption}</h4><div className="flex gap-3"><button type="button" onClick={()=>setLarge(v=>!v)} className="rounded-lg border px-3 py-2 text-sm">{large?"Fit image":"Zoom in"}</button><button type="button" onClick={()=>dialog.current?.close()} className="rounded-lg bg-[#246d76] px-3 py-2 text-sm font-semibold text-white">Close</button></div></div><div className="max-h-[80vh] overflow-auto"><Image src={zoom.src} alt={zoom.alt} unoptimized width={3000} height={2122} className={large?"h-auto w-[150%] max-w-none":"mx-auto h-auto max-h-[76vh] w-auto max-w-full object-contain"}/></div></>}
      </dialog>
    </div>
  );
}
