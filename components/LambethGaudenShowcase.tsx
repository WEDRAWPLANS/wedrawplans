import { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "../data/caseStudies";

const BASE = "/images/case-studies/gauden-road-clapham-conservation-extension/";
const CASE_URL = "/case-studies/gauden-road-clapham-conservation-extension";
export const gaudenFeaturedDrawing = {
  src: BASE + "01-floor-plan-section.webp", alt: "Original WEDRAWPLANS Gauden Road floor plan, services and section with complete drawing title block",
  href: "#gauden-project", title: "Gauden Road, Clapham SW4 – approved conservation-area residential extension",
  label: "Featured Lambeth homeowner project · Planning permission granted", width: 3000, height: 2122, compact: true,
};
type Media = { src: string; caption: string; alt: string };
export default function LambethGaudenShowcase({project}: {project: CaseStudy}) {
  const images = project.galleryImages || [];
  const [index,setIndex] = useState(0);
  const [zoom,setZoom] = useState<Media|null>(null);
  const [large,setLarge] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const selected = images[index];
  const change = (delta:number) => setIndex(i => (i + delta + images.length) % images.length);
  const open = (media:Media) => {setZoom(media);setLarge(false);dialog.current?.showModal();};
  return (
    <section id="gauden-project" aria-labelledby="gauden-project-heading" className="scroll-mt-5 border-y border-[#e3e9e6] bg-[#f4f8f7]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-11">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div><p className="text-[12px] font-semibold uppercase tracking-[.16em] text-[#a76d63]">WEDRAWPLANS architectural drawings</p>
          <h2 id="gauden-project-heading" className="mt-2 text-2xl font-semibold tracking-tight text-[#284549] sm:text-3xl">Featured Lambeth project – Gauden Road, Clapham</h2>
          <p className="mt-3 max-w-3xl text-[14px] leading-7 text-[#61777b]">Planning an extension or loft conversion in Clapham, Brixton, Stockwell or Streatham? Explore original WEDRAWPLANS drawings for an approved residential extension in the Sibella Road Conservation Area.</p></div>
          <a href="#borough-quote" className="rounded-full bg-[#246d76] px-5 py-3 text-center text-[13px] font-bold text-white hover:bg-[#195860]">Get your fixed-fee quote →</a>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(330px,.7fr)] lg:gap-7">
        <div className="min-w-0 space-y-6">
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
          <button type="button" onClick={()=>open(selected)} aria-label={"Enlarge "+selected.caption} className="relative mx-3 mb-2 block h-[260px] w-[calc(100%_-_1.5rem)] cursor-zoom-in overflow-hidden rounded-[12px] border border-[#dce7e2] bg-[#f7f8f6] sm:mx-5 sm:h-[420px] sm:w-[calc(100%_-_2.5rem)] lg:h-[400px]">
            <Image src={selected.src} alt={selected.alt} fill sizes="(max-width: 1024px) 96vw, 62vw" className="object-contain p-2" />
          </button>
          <div className="flex justify-end px-5 pb-3"><button type="button" onClick={()=>open(selected)} className="text-[13px] font-semibold text-[#246d76] underline underline-offset-4">Enlarge drawing ↗</button></div>
          <div className="border-t border-[#e5ece8] p-3 sm:p-5">
            <div className="flex snap-x gap-2.5 overflow-x-auto pb-2" aria-label="Select architectural drawing">
              {images.map((m,i)=><button key={m.src} type="button" onClick={()=>setIndex(i)} aria-label={"View drawing "+(i+1)+": "+m.caption} aria-pressed={i===index} className={"w-[102px] shrink-0 snap-start rounded-xl border p-1.5 transition sm:w-[117px] "+(i===index?"border-[#3e9d9c] bg-[#e9f5f1]":"border-[#dfebe6] bg-white hover:border-[#9bc6bc]")}><div className="relative h-[82px] rounded-md bg-[#f3f5f3] sm:h-[92px]"><Image src={m.src} alt="" fill sizes="117px" className="object-contain" loading="lazy"/></div><span className="mt-1 block text-center text-[10px] font-bold leading-4 text-[#41656a]">{m.caption}</span></button>)}
            </div>
            <p className="mt-2 text-[11px] leading-5 text-[#526d70]">Original WEDRAWPLANS drawing sheets; refer to the official council record for the approved drawing schedule. Client details concealed.</p>
          </div>
        </>}
      </section>

          <section className="rounded-[17px] border border-[#dce7e2] bg-white p-5 sm:p-6">
            <h3 className="text-[22px] font-semibold text-[#294b50]">Conservation-sensitive residential design</h3>
            <p className="mt-3 text-[14px] leading-7 text-[#587378]">A previous proposal was refused in 2019; an earlier revised scheme was then granted permission. The later WEDRAWPLANS elevations addressed matching materials and handrail detailing. Lambeth granted permission for the second-floor rear extension on 27 June 2022, subject to conditions.</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {[["construction-steel-brickwork.webp","Original construction-stage steel and brickwork"],["construction-timber-insulation.webp","Original construction-stage timber framing and insulation"]].map(([file,alt])=><a href={CASE_URL} key={file} className="relative block aspect-[4/3] overflow-hidden rounded-xl border border-[#dce7e2] bg-[#f3f5f3]"><Image src={BASE+file} alt={alt} fill sizes="(max-width: 768px) 46vw, 28vw" className="object-contain" loading="lazy"/></a>)}
            </div>
            <p className="mt-3 text-[12px] leading-5 text-[#526d70]">Construction-stage photographs are original project records, not evidence of completion or implementation of the 2022 permission.</p>
            <Link href={CASE_URL} className="mt-4 inline-block text-[13px] font-semibold text-[#246d76] underline underline-offset-4">Explore the complete Gauden Road case study →</Link>
          </section>
        </div>
        <aside className="self-start rounded-[17px] border border-[#dbe7e2] bg-white p-5 sm:p-6" aria-label="Gauden Road planning evidence">
          <p className="text-[11px] font-bold uppercase tracking-[.12em] text-[#28674f]">Planning permission granted</p>
          <h3 className="mt-2 text-xl font-semibold text-[#284549]">Approved conservation-area extension</h3>
          <dl className="mt-4 grid gap-x-5 sm:grid-cols-2">{[["Location","Gauden Road, Clapham SW4"],["Planning authority","London Borough of Lambeth"],["Application reference","21/04897/FUL"],["Decision date","27 June 2022"],["Conservation area","Sibella Road (CA58)"],["Proposal","Single-storey rear extension at second-floor level"]].map(([label,value])=><div key={label} className="border-t border-[#e4ebe7] py-3.5"><dt className="text-[11px] font-medium uppercase tracking-[.1em] text-[#66797b]">{label}</dt><dd className="mt-1 text-[13px] font-semibold leading-6 text-[#253f41]">{value}</dd></div>)}</dl>
          <a href={project.councilApplicationUrl} target="_blank" rel="noopener noreferrer" className="mt-4 block rounded-xl border border-[#bddbd4] bg-[#f1f8f3] px-4 py-3 text-[13px] font-bold text-[#246d76]">View official council planning documents ↗</a>
          <a href="https://planning.lambeth.gov.uk/online-applications/files/087BD2262603A52D5C581B64A649284E/pdf/21_04897_FUL--2883282.pdf" target="_blank" rel="noopener noreferrer" className="mt-3 block text-[13px] font-semibold text-[#246d76] underline">Read the decision notice ↗</a>
          <hr className="my-5 border-[#dce7e2]"/>
          <h3 className="text-lg font-semibold text-[#294b50]">Planning a project of your own?</h3>
          <p className="mt-2 text-[13px] leading-6 text-[#587378]">Tell us your postcode and your idea. We can assess the planning route, including conservation-area constraints, and provide a written fixed-fee quote.</p>
          <a href="#borough-quote" className="mt-4 flex justify-center rounded-full bg-[#246d76] px-5 py-3 text-center text-[13px] font-bold text-white hover:bg-[#195860]">Get your fixed-fee quote →</a>
          <Link href="/extension-plans" className="mt-4 block text-[12px] font-semibold text-[#25737b] underline">Explore house extension drawing services →</Link>
        </aside>
        </div>
      </div>
      <dialog ref={dialog} onClose={()=>{setZoom(null);setLarge(false)}} className="m-auto max-h-[94vh] w-[95vw] max-w-6xl rounded-xl bg-white p-3 backdrop:bg-black/75">
        {zoom && <><div className="mb-3 flex flex-wrap items-center justify-between gap-3"><h4 className="font-semibold text-[#294b50]">{zoom.caption}</h4><div className="flex gap-3"><button type="button" onClick={()=>setLarge(v=>!v)} className="rounded-lg border px-3 py-2 text-sm">{large?"Fit image":"Zoom in"}</button><button type="button" onClick={()=>dialog.current?.close()} className="rounded-lg bg-[#246d76] px-3 py-2 text-sm font-semibold text-white">Close</button></div></div><div className="max-h-[80vh] overflow-auto"><Image src={zoom.src} alt={zoom.alt} unoptimized width={3000} height={2122} className={large?"h-auto w-[150%] max-w-none":"mx-auto h-auto max-h-[76vh] w-auto max-w-full object-contain"}/></div></>}
      </dialog>

    </section>
  );
}
