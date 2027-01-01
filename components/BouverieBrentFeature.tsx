import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { caseStudyBySlug } from "../data/caseStudies";

const slug = "bouverie-gardens-brent-solar-panel-planning";
const href = "/case-studies/" + slug;

export default function BouverieBrentFeature() {
  const project = caseStudyBySlug[slug];
  const [index, setIndex] = useState(0);
  const slides = project.galleryImages || [];
  const current = slides[index];
  if (!current) return null;
  return (
    <section aria-labelledby="bouverie-brent-heading" className="border-y border-[#dce9e4] bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 lg:px-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.17em] text-[#26747a]">WEDRAWPLANS · Brent solar panel project</p>
        <h2 id="bouverie-brent-heading" className="mt-3 scroll-mt-5 max-w-4xl text-2xl font-semibold tracking-tight text-[#203d42] sm:text-3xl">Bouverie Gardens, HA3 — Solar panel planning in Mount Stewart Conservation Area</h2>
        <p className="mt-3 text-sm font-semibold text-amber-800">Planning under consideration · Brent Council</p>
        <div className="mt-6 grid min-w-0 grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)]">
          <div className="min-w-0 overflow-hidden rounded-2xl border border-[#dce5e2] bg-white">
            <div className="relative bg-[#f9faf9]">
              <Link href={href+"#drawings"} aria-label={"Open Bouverie Gardens case study: "+current.caption} className="relative block aspect-[1.414/1] sm:aspect-auto sm:h-[400px]">
                <Image src={current.src} alt={current.alt} fill sizes="(max-width: 1024px) 90vw, 55vw" className="object-contain p-5 sm:p-8" />
              </Link>
              <button type="button" aria-label="Previous Bouverie Gardens drawing" onClick={() => setIndex(i => (i+slides.length-1)%slides.length)} className="absolute left-2 top-[45%] min-h-[44px] min-w-[44px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-xl font-bold text-[#246d76]">‹</button>
              <button type="button" aria-label="Next Bouverie Gardens drawing" onClick={() => setIndex(i => (i+1)%slides.length)} className="absolute right-2 top-[45%] min-h-[44px] min-w-[44px] rounded-lg border border-slate-200 bg-white px-3 py-2 text-xl font-bold text-[#246d76]">›</button>
            </div>
            <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-t border-[#e1e9e5] p-4">
              <p className="min-w-0 text-sm font-semibold text-[#263d43]" aria-live="polite">{current.caption}</p>
              <span className="shrink-0 text-xs text-[#5c7278]">{index+1} / {slides.length}</span>
              <a href={current.src} target="_blank" rel="noopener noreferrer" className="w-full text-xs font-semibold text-[#236f7b] underline">Enlarge original drawing ↗</a>
            </div>
            <div className="flex w-full min-w-0 max-w-full gap-2 overflow-x-auto overscroll-x-contain px-4 pb-4">
              {slides.map((slide,i) => <button key={slide.src} type="button" aria-pressed={i===index} aria-label={slide.caption} onClick={()=>setIndex(i)} className={"relative h-16 w-24 shrink-0 overflow-hidden rounded-lg border bg-white "+(i===index?"border-[#246d76] ring-1 ring-[#246d76]":"border-slate-200")}><Image src={slide.src} alt={slide.alt} fill sizes="96px" className="object-contain p-1" /></button>)}
            </div>
          </div>
          <div className="rounded-2xl border border-[#dce5e2] bg-white p-6">
            <h3 className="text-lg font-semibold text-[#203d42]">Heritage-sensitive solar panel design</h3>
            <p className="mt-3 text-sm leading-7 text-slate-700">WEDRAWPLANS prepared the original rooftop plans, elevations, 3D design and supporting Design and Access Statement for a proposed 16-panel, 8.32 kWp solar PV installation. The side and rear roof array keeps the principal front roof clear and responds to the conservation area setting.</p>
            <ul className="mt-4 space-y-2 text-[13px] text-slate-700">
              <li>✓ Mount Stewart Conservation Area · Heritage-sensitive roof design</li>
              <li>✓ Five original WEDRAWPLANS architectural drawing sheets</li>
              <li>✓ Design and Access Statement prepared and submitted, not displayed</li>
              <li>✓ 10 side and six rear roof modules; front roof remains clear</li>
            </ul>
            <Link href={href} className="mt-5 inline-flex rounded-full bg-[#246d76] px-5 py-3 text-sm font-semibold text-white hover:bg-[#185762]">Explore the Bouverie Gardens case study →</Link>
            <p className="mt-4 text-xs leading-5 text-slate-600">Application remains under consideration. These are proposed drawings, not a completed installation or an approval. No site plan or private property identifiers are displayed.</p>
            <p className="mt-5 border-t border-slate-200 pt-4 text-[13px] leading-6 text-slate-700">Planning solar panels for a sensitive roof or conservation area? Explore our <Link href="/solar-panel-planning-drawings" className="font-semibold text-[#246d76] underline">solar panel planning drawing service</Link>, or <Link href="#brent-quote" className="font-semibold text-[#246d76] underline">request your fixed-fee quote</Link>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
