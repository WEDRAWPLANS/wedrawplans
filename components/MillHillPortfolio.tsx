import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

const media = "/videos/mill-hill-showcase";
const sunburyPath = "/case-studies/sunbury-avenue-mill-hill-side-rear-extension";
const reddingsPath = "/case-studies/the-reddings-mill-hill-extension-basement-loft";

export function MillHillVideo({ clip, title, note }: {
  clip: "combined" | "reddings" | "ground-floor" | "first-floor" | "loft";
  title: string;
  note: string;
}) {
  return <figure className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#dce7e4] bg-white">
    <video controls playsInline preload="none" width={640} height={360}
      className="block aspect-video w-full bg-[#13282c] object-contain"
      poster={media + "/" + clip + ".webp"} aria-label={title + " animation"}>
      <source src={media + "/" + clip + ".mp4"} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
    <figcaption className="p-2.5 sm:p-3">
      <span className="block text-[13px] font-bold leading-snug text-[#24464a] sm:text-base">{title}</span>
      <span className="mt-1 block text-[12px] leading-snug text-[#486268] sm:text-sm">{note}</span>
    </figcaption>
  </figure>;
}

const sunburySheets = [
  ["sunbury-pp04", "Proposed ground and first-floor plans"],
  ["sunbury-pp06", "Proposed elevations"],
  ["sunbury-pp03", "Existing elevations"],
  ["sunbury-br07", "Loft layout · preliminary technical drawing"],
].map(([file, label]) => ({
  file: "/images/case-studies/sunbury-avenue-extension/full-sheets/" + file + ".webp",
  preview: "/images/case-studies/sunbury-avenue-extension/full-sheets/" + file + "-preview.webp",
  label,
}));
const reddingsSheets = [
  ["02", "Proposed ground-floor plans"],
  ["07", "Proposed elevations"],
  ["06", "Roof plan and section"],
  ["04", "Proposed loft floor plans"],
].map(([ref, label]) => ({
  file: "/images/case-studies/the-reddings/public-sheets/full-sheet-" + ref + ".webp",
  label,
}));

function DrawingSlides({ id, title, drawings, href }: {
  id: string; title: string; drawings: { file: string; preview?: string; label: string }[]; href: string;
}) {
  const [current, setCurrent] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(100);
  const active = drawings[current];
  const count = drawings.length;
  const step = (direction: number) => setCurrent((n) => (n + direction + count) % count);

  return <section aria-labelledby={id} className="min-w-0 rounded-2xl border border-[#dce7e4] bg-white p-3 sm:p-5">
    <div className="flex flex-wrap items-baseline justify-between gap-2">
      <h3 id={id} className="text-lg font-semibold text-[#24464a]">{title} drawings</h3>
      <Link href={href} className="text-sm font-semibold text-[#246d77] underline underline-offset-4">Open full case study</Link>
    </div>
    <div aria-roledescription="carousel" role="region" aria-label={title + " original drawing slides"} tabIndex={0}
      onKeyDown={(event) => {
        if (dialog.current?.open || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
      }}>
      <div className="mt-2 flex items-center justify-between gap-2">
        <p aria-live="polite" className="min-w-0 text-sm leading-snug text-[#345a5e]"><strong>{active.label}</strong><br /><span className="text-xs">Drawing {current + 1} of {count}</span></p>
        <div className="flex shrink-0 gap-1">
          <button type="button" aria-label={"Previous " + title + " drawing"} onClick={() => step(-1)} className="h-11 w-11 rounded-full border border-[#bdd5ce] text-2xl text-[#245b60]">‹</button>
          <button type="button" aria-label={"Next " + title + " drawing"} onClick={() => step(1)} className="h-11 w-11 rounded-full border border-[#bdd5ce] text-2xl text-[#245b60]">›</button>
        </div>
      </div>
      <a href={active.file} onClick={(event) => {
        if (!dialog.current?.showModal || event.ctrlKey || event.metaKey) return;
        event.preventDefault();
        setZoom(100);
        dialog.current.showModal();
      }} className="relative mt-2 block aspect-[1.65] max-h-[315px] cursor-zoom-in rounded-xl border border-[#e4ece8] bg-[#f7faf8]">
        <Image src={active.preview ?? active.file} fill sizes="(max-width: 768px) 92vw, 650px" alt={title + ": " + active.label + ". Click to enlarge."} className="object-contain p-1" />
      </a>
      <div className="mt-2 flex gap-2 overflow-x-auto" aria-label={title + " drawing thumbnails"}>
        {drawings.map(({file, preview, label}, index) => <button key={file} type="button" aria-label={"Show " + title + ": " + label}
          aria-current={current === index ? "true" : undefined} onClick={() => setCurrent(index)}
          className={"relative h-12 w-16 shrink-0 rounded-md border sm:h-14 sm:w-[80px] " + (current === index ? "border-2 border-[#27817f]" : "border-[#dce7e4]")}>
          <Image src={preview ?? file} fill sizes="80px" alt="" className="object-contain" />
        </button>)}
      </div>
    </div>
    <dialog ref={dialog} aria-labelledby={id + "-zoom"} className="m-auto max-h-[90vh] w-[96vw] max-w-[1150px] rounded-xl bg-white p-0 text-[#24464a] backdrop:bg-[#172f32]/75">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b p-3">
        <p id={id + "-zoom"} className="font-bold">{active.label}</p>
        <div className="flex gap-1">
          <button type="button" aria-label="Zoom out" className="h-11 min-w-11 rounded border" onClick={() => setZoom((v) => Math.max(100, v - 50))}>−</button>
          <button type="button" aria-label="Zoom in" className="h-11 min-w-11 rounded border" onClick={() => setZoom((v) => Math.min(300, v + 50))}>+</button>
          <button type="button" className="h-11 rounded border px-2" onClick={() => dialog.current?.close()}>Close</button>
        </div>
      </div>
      <div className="max-h-[73vh] overflow-auto bg-[#f1f5f3] p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={active.file} alt={active.label} loading="lazy" className="block h-auto max-w-none bg-white" style={{width: zoom + "%"}} />
      </div>
    </dialog>
  </section>;
}

export default function MillHillPortfolio() {
  return <section id="barnet-mill-hill-portfolio" aria-labelledby="barnet-portfolio-title" className="scroll-mt-24 border-y border-[#d8e5df] bg-[#f3f8f5] py-8 sm:py-10">
    <div className="mx-auto max-w-4xl px-4 sm:px-6">
      <p className="text-xs font-bold uppercase tracking-widest text-[#27716d]">Samples of our approved work · Mill Hill, NW7</p>
      <h2 id="barnet-portfolio-title" className="mt-2 text-2xl font-semibold tracking-tight text-[#24464a] sm:text-3xl">Two Mill Hill homes, transformed floor by floor</h2>
      <div className="mx-auto mt-4 grid max-w-[40rem] grid-cols-2 gap-2 sm:gap-4" aria-label="Side-by-side Mill Hill design animations">
        <MillHillVideo clip="combined" title="Sunbury Avenue" note="Two-storey side and rear extension designs and a substantial loft and roof redesign. Under construction." />
        <MillHillVideo clip="reddings" title="The Reddings" note="Front, side and rear extensions, basement and loft. Completed project." />
      </div>
      <div className="mx-auto mt-5 grid max-w-[43rem] gap-4">
        <DrawingSlides id="barnet-sunbury-drawings" title="Sunbury Avenue" drawings={sunburySheets} href={sunburyPath + "#mill-hill-drawing-sheets"} />
        <DrawingSlides id="barnet-reddings-drawings" title="The Reddings" drawings={reddingsSheets} href={reddingsPath + "#project-drawings"} />
      </div>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <article className="rounded-xl border border-[#dce7e4] bg-white p-4">
          <h3 className="text-lg font-semibold text-[#24464a]">Sunbury Avenue: from a small detached house to a much larger family home</h3>
          <p className="mt-2 text-sm leading-6 text-[#486268]">We explored how to gain space on three levels, with two-storey side and rear additions and a substantial loft and roof redesign. Barnet granted a combined side and rear scheme under 22/3075/HSE, following earlier separate permissions. The animation shows the wider design, including the loft; it is not a record of separate loft permission or a finished build.</p>
          <Link href={sunburyPath} className="mt-3 inline-flex min-h-11 items-center font-semibold text-[#246d77] underline underline-offset-4">See the Sunbury case study and council decisions</Link>
        </article>
        <article className="rounded-xl border border-[#dce7e4] bg-white p-4">
          <h3 className="text-lg font-semibold text-[#24464a]">The Reddings: a completed extension, basement and loft</h3>
          <p className="mt-2 text-sm leading-6 text-[#486268]">Barnet granted planning permission for front, side and rear extensions and a new basement (18/7533/HSE). A separate Lawful Development Certificate covers the hip-to-gable roof enlargement and rear dormer (18/4693/192). See which changes needed planning permission and how the original plans translate into the completed home.</p>
          <Link href={reddingsPath} className="mt-3 inline-flex min-h-11 items-center font-semibold text-[#246d77] underline underline-offset-4">See The Reddings case study and council decisions</Link>
        </article>
      </div>
      <Link href="#barnet-quote" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#246d77] px-5 text-sm font-bold text-white">Get a fixed-fee quote for your home</Link>
    </div>
  </section>;
}
