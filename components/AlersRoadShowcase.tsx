import { useState } from "react";
import Image from "next/image";

const councilDocuments = "https://pa.bexley.gov.uk/online-applications/applicationDetails.do?activeTab=documents&keyVal=TOEGO0BEGZQ00";
const directory = "/images/case-studies/alers-road-bexleyheath";
const names = [
  "Existing and proposed 3D design views",
  "Cover page – proposed 3D perspective",
  "Existing floor plans",
  "Existing elevations",
  "Existing section",
  "Proposed floor plans",
  "Proposed elevations",
  "Proposed section",
  "Proposed 3D interior and architectural details",
  "Existing and proposed block plans",
];
const drawings = names.map((caption, index) => ({
  src: directory + "/" + String(index + 1).padStart(2, "0") + ".webp",
  alt: caption + " – Alers Road, Bexleyheath",
  caption,
}));

export const alersRoadFeaturedDrawing = {
  src: drawings[0].src, alt: drawings[0].alt, width: 3100, height: 2190,
  href: "#alers-project",
  title: "Alers Road, Bexleyheath – a single-storey house extension",
  label: "Featured Bexley homeowner project · Planning under consideration",
};

export const alersRoadNearbyFeaturedDrawing = {
  src: directory + "/existing-proposed-3d-views.webp",
  alt: "Existing and proposed 3D views of the Alers Road house extension in neighbouring Bexleyheath",
  width: 1996, height: 777, compact: true, href: "#alers-project",
  title: "Alers Road, Bexleyheath – house extension",
  label: "Neighbouring Bexley project · Planning under consideration",
};

function Watermark({ small = false }: { small?: boolean }) {
  return <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"><span className={"-rotate-[24deg] whitespace-nowrap font-extrabold tracking-[.10em] text-slate-500/5 " + (small ? "text-[9px]" : "text-[clamp(24px,5vw,67px)]")}>WEDRAWPLANS</span></span>;
}

export default function AlersRoadShowcase({ borough }: { borough: "Bexley" | "Greenwich" }) {
  const local = borough === "Bexley";
  const [drawingIndex, setDrawingIndex] = useState(0);
  const selected = drawings[drawingIndex];
  const change = (delta: number) => setDrawingIndex(i => (i + delta + drawings.length) % drawings.length);
  return (
    <section id="alers-project" aria-labelledby="alers-project-heading" className="border-y border-[#e3e9e6] bg-[#f4f8f7] scroll-mt-5">
      <div className="mx-auto max-w-7xl px-5 py-8 pb-8 sm:px-8 sm:py-11 lg:pb-12">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#a76d63]">WEDRAWPLANS architectural drawings</p>
            <h2 id="alers-project-heading" className="mt-2 text-2xl font-semibold tracking-tight text-[#284549] sm:text-3xl">{local ? "Featured Bexleyheath house extension – Alers Road" : "House extension design near Greenwich – Alers Road"}</h2>
            <p className="mt-3 max-w-3xl text-[14px] leading-7 text-[#61777b]">{local ? "Planning an extension in Bexleyheath, Welling or Sidcup? See how our architectural drawings turn the ideas for a larger kitchen and family space into a coordinated planning submission." : "Homeowners in Eltham, Plumstead and Abbey Wood can explore this neighbouring Bexley project to see how a rear and side extension could improve space and garden access."}</p>
          </div>
          <a href="#borough-quote" className="rounded-full bg-[#246d76] px-5 py-3 text-center text-[13px] font-bold text-white hover:bg-[#195860]">Get your fixed-fee quote →</a>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.3fr)_minmax(330px,.7fr)] lg:gap-7">
          <div className="min-w-0 space-y-8 select-none sm:space-y-9">
            <section aria-label="Existing and proposed architectural design" className="overflow-hidden rounded-[19px] border border-[#d9e6df] bg-white shadow-[0_14px_40px_rgba(24,64,68,.055)]">
              <div className="border-b border-[#e0eae5] bg-[#eff7f2] px-4 py-5 sm:px-6">
                <p className="text-[11px] font-bold uppercase tracking-[.15em] text-[#a9695f]">{local ? "Bexleyheath · House extension" : "Neighbouring borough project · Bexleyheath, DA6"}</p>
                <h3 className="mt-2 text-[22px] font-semibold leading-snug text-[#24494c] sm:text-[27px]">A single-storey side and rear wraparound extension</h3>
                <p className="mt-2 text-[12px] leading-6 text-[#597276] sm:text-[13px]">Explore the proposed kitchen and family living space, rooflights and garden-facing glazing in the architectural design.</p>
              </div>
              <figure>
                <div className="relative mx-auto aspect-[1.414/1] w-full bg-[#f7f9f6]">
                  <Image src={drawings[0].src} alt={drawings[0].alt} fill sizes="(max-width: 1024px) 96vw, 62vw" className="object-contain" loading="lazy" />
                  <Watermark />
                </div>
                <figcaption className="flex flex-wrap justify-between gap-2 border-t border-[#e5ece8] px-4 py-3 text-[11px] font-semibold leading-5 text-[#43666b] sm:px-6"><span>Existing &amp; proposed 3D architectural drawings</span><span>Architectural design by WEDRAWPLANS</span></figcaption>
              </figure>
            </section>
            <section aria-labelledby="alers-drawing-gallery" className="overflow-hidden rounded-[19px] border border-[#d9e6df] bg-white shadow-[0_14px_40px_rgba(24,64,68,.055)]">
              <div className="border-b border-[#dfe9e3] bg-[#edf5f1] px-4 py-5 sm:px-6">
                <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#a66b62]">WEDRAWPLANS · Original submitted project drawings</p>
                <h3 id="alers-drawing-gallery" className="mt-1.5 text-[24px] font-semibold text-[#23474b] sm:text-[29px]">Planning Drawings &amp; Design</h3>
                <p className="mt-2 text-[12px] leading-6 text-[#5d7478] sm:text-[13px]">Ten coordinated architectural drawing sheets explain the layout, roof design, appearance and relationship to neighbouring homes.</p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-2 pt-4 sm:px-6">
                <div aria-live="polite">
                  <p className="text-[10px] font-bold uppercase tracking-[.13em] text-[#8a7470]">Drawing {drawingIndex + 1} of {drawings.length}</p>
                  <h4 className="mt-1 text-[14px] font-semibold leading-5 text-[#284f52] sm:text-[16px]">{selected.caption}</h4>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button type="button" aria-label="Previous drawing" onClick={() => change(-1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#bdd5ce] bg-white text-[#245b60] hover:bg-[#eff7f3] focus-visible:ring-2 focus-visible:ring-[#2e9eaa]">‹</button>
                  <button type="button" aria-label="Next drawing" onClick={() => change(1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#bdd5ce] bg-white text-[#245b60] hover:bg-[#eff7f3] focus-visible:ring-2 focus-visible:ring-[#2e9eaa]">›</button>
                </div>
              </div>
              <figure className="mx-3 mb-4 rounded-[12px] border border-[#dce7e2] bg-[#f7f8f6] p-2 sm:mx-5 sm:p-4">
                <a href={selected.src} target="_blank" rel="noopener noreferrer" aria-label="Open full drawing sheet in a new tab" className="relative mx-auto block h-[320px] w-full cursor-zoom-in sm:h-[440px] lg:h-[485px]">
                  <Image key={selected.src} src={selected.src} alt={selected.alt} fill sizes="(max-width: 1024px) 96vw, 62vw" className="pointer-events-none object-contain" draggable={false} />
                  <Watermark />
                  <span className="absolute bottom-2 right-2 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#2f6970] shadow-sm">Enlarge drawing ↗</span>
                </a>
              </figure>
              <div className="border-t border-[#e5ece8] px-3 py-4 sm:px-5">
                <p className="mb-3 text-[11px] font-semibold text-[#426468]">Explore the original architectural drawings:</p>
                <div className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2" aria-label="Select architectural drawing">
                  {drawings.map((drawing, i) => <button key={drawing.src} type="button" onClick={() => setDrawingIndex(i)} aria-label={"View Drawing " + (i+1) + ": " + drawing.caption} aria-current={drawingIndex===i ? "true":undefined} className={"w-[102px] shrink-0 snap-start rounded-xl border p-1.5 transition sm:w-[117px] "+(i===drawingIndex?"border-[#3e9d9c] bg-[#e9f5f1]":"border-[#dfebe6] bg-white hover:border-[#9bc6bc]")}>
                    <div className="relative h-[82px] rounded-md bg-[#f3f5f3] sm:h-[92px]"><Image src={drawing.src} alt={drawing.alt} fill sizes="117px" className="pointer-events-none object-contain" draggable={false} loading="lazy"/><Watermark small/></div>
                    <span className="mt-1.5 block text-center text-[10px] font-bold text-[#41656a]">Drawing {i+1}</span>
                  </button>)}
                </div>
              </div>
              <div className="border-t border-[#d9e8e1] bg-[#f1f8f3] px-4 py-5 sm:px-6">
                <p className="text-[11px] font-bold uppercase tracking-[.15em] text-[#28674f]">Planning under consideration</p>
                <p className="mt-2 text-[12px] font-semibold leading-6 text-[#345f5b]">London Borough of Bexley · 26/02110/FUL</p>
              </div>
            </section>
            <section className="rounded-[17px] border border-[#dce7e2] bg-white p-5 sm:p-6">
              <h3 className="text-[21px] font-semibold leading-tight text-[#294b50] sm:text-[24px]">Planning a similar house extension?</h3>
              <p className="mt-3 text-[13px] leading-6 text-[#587378]">{local ? "Whether you want a larger kitchen, a side return or a ground-floor layout redesign, we can assess your home in Bexley and advise on the planning drawings, council submission and technical drawing stages." : "For a rear or side extension in Greenwich, we can assess your property and explain the appropriate planning route, including the drawings needed for your proposal."}</p>
              <a href="#borough-quote" className="mt-4 inline-flex rounded-full bg-[#246d76] px-5 py-3 text-[12px] font-bold text-white hover:bg-[#195860]">Get your fixed-fee drawing quote →</a>
              <a href="/extension-plans" className="mt-4 block text-[12px] font-semibold text-[#25737b] underline">Explore house extension drawing services →</a>
            </section>
          </div>
          <aside className="self-start rounded-[17px] border border-[#dbe7e2] bg-[#f5f9f7] px-5 py-5 sm:px-6" aria-label="Project information">
            <h3 className="text-lg font-semibold text-[#284549]">Project information</h3>
            <dl className="mt-3 grid gap-x-5 sm:grid-cols-2">
              {[
                ["Location","Alers Road, Bexleyheath, DA6"],
                ["Planning authority","London Borough of Bexley"],
                ["Application reference","26/02110/FUL"],
                ["Application validated","12 November 2026"],
                ["Council proposal","Single-storey rear extension"],
                ["Status","Planning under consideration"],
              ].map(([label,value])=><div key={label} className="border-t border-[#e4ebe7] py-3.5"><dt className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#66797b]">{label}</dt><dd className="mt-1 text-[14px] font-semibold leading-6 text-[#253f41]">{value}</dd></div>)}
            </dl>
            <div className="mt-5 rounded-[16px] border border-[#bddbd4] bg-white p-4 sm:p-5">
              <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#2b756d]">Independent planning evidence</p>
              <h3 className="mt-1 text-[15px] font-semibold leading-6 text-[#24464a]">Official council application record</h3>
              <a href={councilDocuments} target="_blank" rel="noopener noreferrer" className="mt-4 flex min-h-11 w-full items-center justify-between rounded-xl bg-[#266f78] px-4 py-3 text-[13px] font-bold text-white hover:bg-[#19545c]">View council planning documents ↗</a>
            </div>
            <a href="#borough-quote" className="mt-5 flex justify-center rounded-full bg-[#246d76] px-5 py-3 text-center text-[13px] font-bold text-white hover:bg-[#195860]">Get your fixed-fee quote →</a>
            {!local && <a href="/areas/bexley#alers-project" className="mt-4 block text-[12px] font-semibold text-[#25737b] underline">View architectural drawing services in Bexley →</a>}
          </aside>
        </div>
      </div>
    </section>
  );
}
