import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";

export const sunburyExtension = "sunbury-avenue-mill-hill-side-rear-extension";
const councilSearch = "https://www.barnet.gov.uk/planning-and-building-control/planning-applications-and-permissions/view-search-and-comment";

const DESIGN_FLOORS = [
  { slug:"ground-floor", name:"Ground floor", description:"See the kitchen, dining and living spaces." },
  { slug:"first-floor", name:"First floor", description:"Explore the bedrooms and landing." },
  { slug:"loft", name:"Loft", description:"Explore the roof-space design study." },
];

const SUNBURY_FULL_SHEETS = [
  {heading: "Planning drawing sheets", note: "Original WEDRAWPLANS planning drawings. See the Barnet decision records for the scope of permission.", sheets: [
    ["pp04", "PP04 · Proposed ground and first-floor plans"],
    ["pp03", "PP03 · Existing elevations"],
    ["pp06", "PP06 · Proposed elevations"],
  ]},
  {heading: "Preliminary Building Regulations sheets", note: "A separate technical drawing stage, not evidence of Building Control sign-off or separate planning permission for the loft.", sheets: [
    ["br07", "BR07 · Loft services plan"],
    ["br11", "BR11 · Proposed right-side elevation"],
    ["br13", "BR13 · Proposed front elevation"],
    ["br14", "BR14 · Proposed left-side elevation"],
  ]},
];

function SunburyDrawingCarousel({group,base,onZoom}: {group:(typeof SUNBURY_FULL_SHEETS)[number];base:string;onZoom:(e:MouseEvent<HTMLAnchorElement>,src:string,caption:string)=>void}) {
  const [index,setIndex]=useState(0);
  const n=group.sheets.length;
  const [id,caption]=group.sheets[index];
  const sheet=(code:string)=>base+"sunbury-"+code;
  const move=(by:number)=>setIndex(i=>(i+by+n)%n);
  return <section className="mt-5 border-t border-[#dce7e4] pt-4" role="region" aria-roledescription="carousel" aria-label={group.heading} tabIndex={0} onKeyDown={e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();move(e.key==="ArrowLeft"?-1:1);}}}>
    <h4 className="font-bold text-[#24464a]">{group.heading}</h4>
    <p className="mt-1 text-[13px] leading-6 text-[#486268]">{group.note}</p>
    <div className="mt-3 overflow-hidden rounded-[16px] border border-[#dce7e4] bg-white">
      <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-4">
        <div><p aria-live="polite" className="text-[10px] font-bold uppercase tracking-[.13em] text-[#806b68]">Drawing {index+1} of {n}</p><h5 className="mt-1 text-[14px] font-semibold text-[#284f52]">{caption}</h5></div>
        <div className="flex shrink-0 gap-1">
          <button type="button" aria-label={"Previous drawing in "+group.heading} onClick={()=>move(-1)} className="min-h-11 min-w-11 rounded-full border border-[#bdd5ce] bg-white text-xl text-[#245b60]">‹</button>
          <button type="button" aria-label={"Next drawing in "+group.heading} onClick={()=>move(1)} className="min-h-11 min-w-11 rounded-full border border-[#bdd5ce] bg-white text-xl text-[#245b60]">›</button>
        </div>
      </div>
      <figure className="mx-2 mb-2 rounded-xl border border-[#dce7e4] bg-[#f7f8f6]">
        <a href={sheet(id)+".webp"} className="block cursor-zoom-in p-1" aria-label={"Enlarge "+caption} onClick={e=>onZoom(e,sheet(id)+".webp",caption)}>
          <Image src={sheet(id)+"-preview.webp"} alt={caption+" full WEDRAWPLANS sheet"} width={940} height={665} className="block h-auto max-h-[485px] w-full object-contain" />
        </a>
        <figcaption className="px-2 pb-2 text-[12px] text-[#486268]">Click the sheet to enlarge</figcaption>
      </figure>
      <div className="border-t border-[#e5ece8] px-3 py-2">
        <p className="mb-2 text-[11px] font-semibold text-[#426468]">Explore the original architectural drawings:</p>
        <div className="flex snap-x gap-2 overflow-x-auto pb-1">
          {group.sheets.map(([code,label],i)=><button type="button" key={code} onClick={()=>setIndex(i)} aria-current={i===index?"true":undefined} aria-label={"View drawing "+(i+1)+": "+label} className={"w-[82px] shrink-0 snap-start rounded-lg border p-1 sm:w-[104px] "+(i===index?"border-[#3e9d9c] bg-[#e9f5f1]":"border-[#dfebe6] bg-white")}>
            <Image src={sheet(code)+"-preview.webp"} alt="" width={940} height={665} className="aspect-[4/3] w-full object-contain" />
            <span className="block text-[10px] font-bold text-[#41656a]">Drawing {i+1}</span>
          </button>)}
        </div>
      </div>
    </div>
  </section>;
}

function SunburyFullSheetGallery() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLAnchorElement | null>(null);
  const [selected, setSelected] = useState<{src: string; caption: string} | null>(null);
  const [zoom, setZoom] = useState(1);
  const base = "/images/case-studies/sunbury-avenue-extension/full-sheets/";
  return <section id="mill-hill-drawing-sheets" aria-labelledby="mill-hill-original-sheets" className="rounded-[18px] border border-[#dce7e4] bg-white p-4 sm:p-6">
    <h3 id="mill-hill-original-sheets" className="text-[21px] font-semibold text-[#24464a]">Original WEDRAWPLANS drawing sheets</h3>
    <p className="mt-2 text-[13px] leading-6 text-[#486268]">The original sheet layout and WEDRAWPLANS title block are preserved. Private identifying details are removed. Select a sheet to enlarge and zoom.</p>
    {SUNBURY_FULL_SHEETS.map(g => <SunburyDrawingCarousel key={g.heading} group={g} base={base} onZoom={(e, src, caption) => {
      if (!dialog.current?.showModal || e.ctrlKey || e.metaKey) return;
      e.preventDefault(); opener.current=e.currentTarget;
      setSelected({src,caption}); setZoom(1); dialog.current.showModal();
    }} />)}
    <dialog ref={dialog} onClose={() => opener.current?.focus()} aria-labelledby="sunbury-sheet-modal-title" className="m-auto max-h-[90vh] w-[96vw] max-w-[1280px] rounded-xl border border-[#c6ddd3] bg-[#eef3f0] p-0 text-[#24464a] backdrop:bg-[#172f32]/75">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-2">
        <h4 id="sunbury-sheet-modal-title" className="font-bold">{selected?.caption}</h4>
        <div className="flex flex-wrap gap-1 text-sm">
          <button type="button" onClick={() => setZoom(z => Math.max(1,z-.45))} className="min-h-11 rounded-md border px-3" aria-label="Zoom out">−</button>
          <button type="button" onClick={() => setZoom(1)} className="min-h-11 rounded-md border px-3">Fit sheet</button>
          <button type="button" onClick={() => setZoom(z => Math.min(3.25,z+.45))} className="min-h-11 rounded-md border px-3" aria-label="Zoom in">+</button>
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 rounded-md border px-3">Close</button>
        </div>
      </div>
      <div className="h-[68vh] overflow-auto p-2">
        {selected && <Image src={selected.src} alt={selected.caption} width={2442} height={1727} unoptimized className="h-auto max-w-none bg-white" style={{width:`${zoom * 100}%`}} />}
      </div>
    </dialog>
  </section>;
}

function SunburyComparisonPhoto({ file, label, description }: { file: string; label: string; description: string }) {
  return <figure className="overflow-hidden rounded-xl border border-[#dce7e4] bg-[#f6faf8]">
    <div className="relative aspect-[4/3]"><Image fill sizes="(max-width: 680px) 45vw, 300px" className="object-contain" src={`/assets/sunbury-combined/${file}.webp`} alt={description} /></div>
    <figcaption className="p-2 text-[12px]"><strong>{label}</strong><br />{description}</figcaption>
  </figure>;
}

export function MillHillOriginalMedia() {
  return <div className="min-w-0 space-y-6">
    <section aria-labelledby="sunbury-walkthroughs" className="rounded-[18px] border border-[#dce7e4] bg-white p-4 sm:p-6">
      <p className="text-[11px] font-bold uppercase tracking-[.15em] text-[#27716d]">Original WEDRAWPLANS 3D animations</p>
      <h3 id="sunbury-walkthroughs" className="mt-2 text-[22px] font-semibold text-[#24464a]">From the original house to the proposed design</h3>
      <p className="mt-3 inline-flex rounded-full bg-[#e5f3eb] px-3 py-1 text-[12px] font-bold text-[#235e45]">Construction in progress</p>
      <p className="mt-2 text-[13px] leading-6 text-[#486268]">Compare the rear of the original house with a real site photo taken during construction. The front design visualisation and animations show the proposal, not a finished building.</p>
      <section id="sunbury-rear-comparison" aria-labelledby="sunbury-rear-comparison-heading" className="mt-5">
        <h4 id="sunbury-rear-comparison-heading" className="font-bold text-[#24464a]">From the garden: before and during construction</h4>
        <div className="mx-auto mt-3 grid max-w-[39rem] grid-cols-2 gap-3">
          <SunburyComparisonPhoto file="before-rear" label="Before" description="Original rear of the house" />
          <SunburyComparisonPhoto file="now-rear" label="Now · Under construction" description="Rear site photograph" />
        </div>
      </section>
      <details className="mt-4 rounded-xl border border-[#dce7e4] bg-white p-3">
        <summary className="cursor-pointer font-semibold text-[#246d77]">See the original front and proposed design</summary>
        <div className="mx-auto mt-3 grid max-w-[39rem] grid-cols-2 gap-3">
          <SunburyComparisonPhoto file="before-front" label="Before" description="Original front of the house" />
          <SunburyComparisonPhoto file="proposed-front" label="Proposed · 3D visualisation" description="Front view from the WEDRAWPLANS animation" />
        </div>
      </details>
      <div className="mx-auto mt-4 grid max-w-[39rem] grid-cols-2 gap-3" aria-label="Sunbury Avenue design animation gallery">
        <figure className="overflow-hidden rounded-xl border border-[#dce7e4] bg-[#f6faf8]">
          <video controls playsInline preload="none" width={640} height={360} className="block aspect-video h-auto w-full bg-[#142d2e] object-contain" poster="/assets/sunbury-combined/combined-proposed-poster.webp" aria-label="Sunbury Avenue combined proposed design animation">
            <source src="/assets/sunbury-combined/combined-proposed.mp4" type="video/mp4" />
          </video>
          <figcaption className="p-2 sm:p-3"><h4 className="text-[13px] font-bold leading-tight text-[#24464a] sm:text-base">Combined proposed scheme</h4><p className="mt-1 text-[12px] leading-snug text-[#486268] sm:text-[13px]">See the overall design from the street and garden.</p></figcaption>
        </figure>
        {DESIGN_FLOORS.map(f => <figure key={f.slug} className="overflow-hidden rounded-xl border border-[#dce7e4] bg-[#f6faf8]">
          <video controls playsInline preload="none" width={640} height={360} className="block aspect-video h-auto w-full bg-[#142d2e] object-contain" poster={`/images/case-studies/sunbury-avenue-extension/${f.slug}.webp`} aria-label={`Sunbury Avenue ${f.name.toLowerCase()} original 3D animation`}>
            <source src={`/videos/sunbury-avenue/${f.slug}.mp4`} type="video/mp4" />
          </video>
          <figcaption className="p-2 sm:p-3">
            <h4 className="text-[13px] font-bold leading-tight text-[#24464a] sm:text-base">{f.name}</h4>
            <p className="mt-1 text-[12px] leading-snug text-[#486268] sm:text-[13px]">{f.description}</p>
          </figcaption>
        </figure>)}
      </div>
      <p className="mt-4 text-[13px] leading-6 text-[#486268]">Completion photos will be added once the work is finished.</p>
    </section>
    <SunburyFullSheetGallery />
    <p className="text-[12px] leading-6 text-[#52696c]">If a council document does not open, <a href={councilSearch} className="font-semibold underline underline-offset-4">search Barnet’s planning register</a> with the reference shown.</p>
  </div>;
}
