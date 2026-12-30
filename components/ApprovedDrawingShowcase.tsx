import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "../data/caseStudies";

type ProjectKind = "sefton" | "sistova" | "cromwell" | "bernhart" | "hornby" | "pendle";

function SistovaFaintWatermark({ small = false }: { small?: boolean }) {
  return (
    <span aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
      <span className={"-rotate-[24deg] whitespace-nowrap font-extrabold tracking-[.10em] text-slate-500/5 " + (small ? "text-[9px]" : "text-[clamp(24px,5vw,67px)]")}>WEDRAWPLANS</span>
    </span>
  );
}

const PROJECTS: Record<ProjectKind, {
  eyebrow: string;
  heading: string;
  visualIntro: string;
  drawingIntro: string;
  methodHeading: string;
  method: { title: string; body: string }[];
  outcome: string;
  planning: string;
  localLink: string;
  localText: string;
}> = {
  sefton: {
    eyebrow: "Mill Hill · Single-storey rear extension",
    heading: "A new kitchen facing the garden",
    visualIntro: "The cutaway shows how the proposed kitchen opens onto the dining area. Outside, a sloping tiled roof sits below the first-floor windows, with two rooflights above the kitchen.",
    drawingIntro: "Use the arrows or select a drawing to compare the original house with the proposal. Drawing 4 shows both sections at the same scale.",
    methodHeading: "How the extension changes the ground floor",
    method: [
      { title: "1 · The original layout", body: "The kitchen and dining area shared the back of the house. A separate living room faced the street." },
      { title: "2 · Moving the kitchen towards the garden", body: "The new kitchen would extend five metres beyond the rear wall. The dining table would sit between the kitchen and the living room, with double doors from the kitchen to the patio." },
      { title: "3 · Showing the roof and boundary", body: "The ground-floor plan sets the proposal alongside the neighbouring extension. The side elevation shows the fall of the roof towards the garden, while the front remains unchanged." },
    ],
    outcome: "Prior approval not required · June 2015",
    planning: "London Borough of Barnet · 15/03011/PNH",
    localLink: "/areas/barnet",
    localText: "Architectural drawings in Barnet",
  },
  sistova: {
    eyebrow: "Wandsworth · Approved house extension and basement",
    heading: "A coordinated design for a side and rear extension",
    visualIntro: "See how WEDRAWPLANS used existing and proposed 3D architectural design to explain the extension's proportions, additional living space and relationship to neighbouring homes. These views illustrate the approved design, not a completed build.",
    drawingIntro: "For this approved Wandsworth side and rear extension with basement works, WEDRAWPLANS coordinated floor and roof plans, proposed elevations and sections to communicate the rear lightwell, layout and neighbouring relationships clearly to the planning authority.",
    methodHeading: "How the Wandsworth proposal was developed",
    method: [
      { title: "1 · Working with the existing house", body: "Existing floor and roof plans, elevations and 3D views establish the original building, its side passage and its relationship with neighbouring properties." },
      { title: "2 · Coordinating the new accommodation", body: "The planning drawings illustrate the single-storey side/rear additions, basement enlargement and rear lightwell together with access, rooflights and adjoining boundaries." },
      { title: "3 · Securing the planning outcome", body: "WEDRAWPLANS prepared revised architectural information and a planning-stage fire-safety statement. The Wandsworth decision records approved drawings and conditions concerning exterior finishes and privacy glazing." },
    ],
    outcome: "Planning permission granted · 15 October 2026",
    planning: "London Borough of Wandsworth · 2026/1748",
    localLink: "/areas/wandsworth",
    localText: "Architectural drawing services in Wandsworth",
  },
  cromwell: {
    eyebrow: "Hounslow · Approved side-return and rear infill",
    heading: "Turning an underused side return into better living space",
    visualIntro: "See how WEDRAWPLANS developed an architectural design for improved kitchen and living accommodation, with a rooflight, glazed rear doors and a considered relationship to the existing house. These are proposed design views, not completed-build photographs.",
    drawingIntro: "WEDRAWPLANS brought existing and proposed layouts, rooflight design, rear glazing, elevations and key sections together into a coordinated drawing package, helping Hounslow assess the extension as one clear planning proposal.",
    methodHeading: "How the Hounslow proposal was presented",
    method: [
      { title: "1 · Understanding the existing building", body: "Architectural views and existing elevations document the original rear projection and the side-return space alongside the house." },
      { title: "2 · Developing the rear infill", body: "The proposed drawings describe a single-storey side-return/rear extension with a rooflight and glazed rear doors, designed to improve kitchen and living accommodation while retaining a side passage." },
      { title: "3 · Preparing a coordinated application", body: "The submitted architectural package combined floor plans, elevations, sections and 3D design views with planning-stage fire-safety information. Hounslow's permission was issued subject to the relevant approved drawings and conditions." },
    ],
    outcome: "Planning permission granted · 1 October 2026",
    planning: "London Borough of Hounslow · P/2026/2306",
    localLink: "/areas/hounslow",
    localText: "Architectural drawing services in Hounslow",
  },
  bernhart: {
    eyebrow: "Barnet · Watling Estate Conservation Area · Two approved 2018 applications",
    heading: "One Edgware home · Two distinct planning permissions",
    visualIntro: "Explore original existing and proposed architectural drawings for a garage conversion and a separate single-storey rear extension. These are design drawings, not completed construction photographs.",
    drawingIntro: "Select an original drawing thumbnail to explore the garage-to-habitable-room conversion and the separately approved rear extension. Barnet issued two distinct planning permissions in 2018; the garage delegated report is evidence for the garage application only.",
    methodHeading: "How two proposals were presented to Barnet",
    method: [
      { title: "1 · Garage conversion · Existing and proposed drawings", body: "The proposal replaces the original garage door with a front window to create a habitable room, retaining off-street parking and addressing the conservation-area streetscape." },
      { title: "2 · Rear extension · Plans and elevations", body: "A separate single-storey rear extension was supported by proposed ground-floor, rear-elevation and side-elevation drawings." },
      { title: "3 · Two independent Barnet decisions", body: "Garage conversion 18/0452/HSE granted on 5 April 2018. Rear extension 18/2968/HSE granted on 5 July 2018. These are planning decisions, not Building Regulations approval." },
    ],
    outcome: "Two separate planning permissions granted · April & July 2018",
    planning: "London Borough of Barnet · 18/0452/HSE and 18/2968/HSE",
    localLink: "/areas/barnet",
    localText: "Architectural drawings in Barnet",
  },
  pendle: {
    eyebrow: "Wandsworth · Furzedown SW16 · Certificate of Lawfulness GRANTED",
    heading: "Maximising the roof space · Rear dormer loft conversion",
    visualIntro: "This original WEDRAWPLANS sample drawing set shows how a large rear dormer and three front rooflights can make maximum practical use of an existing roof. All nine original A1 drawing sheets retain their detailed layouts, scales and company title blocks.",
    drawingIntro: "Explore all nine original WEDRAWPLANS drawing sheets, from before-and-after 3D roof views to existing and proposed floor plans, new loft rooms, elevations, sections, site plans and roof-volume calculations. Select a thumbnail or use the arrows to view the full original sheet.",
    methodHeading: "How the Wandsworth loft was designed for maximum use",
    method: [
      { title: "1 · Unlock the usable attic volume", body: "The proposed rear dormer increases useful headroom within the roof and the sample plans show two loft bedrooms and a bathroom." },
      { title: "2 · Introduce daylight through three front rooflights", body: "Three rooflights to the front slope complement rear dormer glazing, while the sections explain how the new stairs and arrangement work within the existing house." },
      { title: "3 · Obtain a lawful-development certificate", body: "Wandsworth granted a proposed Certificate of Lawfulness on 25 November 2026 (PA2026/0478/CLP). The original calculations show 33.42m³ of additional roof volume within the stated 40m³ allowance. This is distinct from Building Regulations approval and does not confirm the work is built." },
    ],
    outcome: "LAWFUL DEVELOPMENT CERTIFICATE GRANTED · 25 November 2026",
    planning: "London Borough of Wandsworth · PA2026/0478/CLP",
    localLink: "/areas/wandsworth",
    localText: "Loft conversion drawings in Wandsworth",
  },
  hornby: {
    eyebrow: "Camden · Garage conversion planning permission GRANTED · June 2026",
    heading: "From garage door to wide glazed frontage",
    visualIntro: "Compare the original garage frontage with the approved wide glazed window in Camden. The architectural images show the approved proposal—not photographs of finished construction.",
    drawingIntro: "Browse five selected close-up views from Camden's approved sheets PP01, PP02, PP03 and PP05: before-and-after front elevations, the proposed glazed opening, floor plans, sections and window details. Select a thumbnail or use the arrows to compare the design.",
    methodHeading: "How the approved Camden garage conversion was developed",
    method: [
      { title: "1 · Make better use of the existing garage", body: "The existing storage/garage layout was adapted to provide an additional habitable room within the existing footprint. No forward extension was required." },
      { title: "2 · Replace the garage door with sympathetic glazing", body: "The approved proposal uses a wide white uPVC glazed window with a fixed lower glass section and top-hung fanlight, with matching brickwork below and proportions related to the existing dwelling." },
      { title: "3 · Secure permission with clear planning drawings", body: "Camden approved the householder application on 11 June 2026, referencing PP01, PP02, PP03 and PP05. Officers considered the streetscape, matching materials and neighbouring amenity. Building Regulations are a separate approval process." },
    ],
    outcome: "PLANNING PERMISSION GRANTED · 11 June 2026",
    planning: "London Borough of Camden · 2026/1634/P",
    localLink: "/areas/camden",
    localText: "Garage conversion and planning-drawing services in Camden",
  },
};

export default function ApprovedDrawingShowcase({
  project,
  kind,
}: {
  project: CaseStudy;
  kind: ProjectKind;
}) {
  const [drawingIndex, setDrawingIndex] = useState(kind === "cromwell" ? 1 : 0);
  const isSefton = kind === "sefton";
  const showWatermark = isSefton || kind === "sistova";
  const content = PROJECTS[kind];
  const isBernhart = kind === "bernhart";
  const isHornby = kind === "hornby";
  const isPendle = kind === "pendle";
  const drawings = project.galleryImages || [];
  const leadDrawing = isSefton ? drawings.find(sheet => sheet.src === project.heroImage) : drawings[0];
  const selected = drawings[Math.min(drawingIndex, drawings.length - 1)];
  const changeDrawing = (delta: number) =>
    setDrawingIndex((current) => (current + delta + drawings.length) % drawings.length);

  return (
    <div className="space-y-8 select-none sm:space-y-9" onContextMenu={(event) => event.preventDefault()} onDragStart={(event) => event.preventDefault()}>
      <section aria-label="Existing and proposed architectural design" className="overflow-hidden rounded-[19px] border border-[#d9e6df] bg-white shadow-[0_14px_40px_rgba(24,64,68,.055)]">
        <div className="border-b border-[#e0eae5] bg-[#eff7f2] px-4 py-5 sm:px-6">
          <p className="text-[11px] font-bold uppercase tracking-[.15em] text-[#a9695f]">{content.eyebrow}</p>
          <h3 className="mt-2 text-[22px] font-semibold leading-snug text-[#24494c] sm:text-[27px]">{content.heading}</h3>
          <p className="mt-2 text-[12px] leading-6 text-[#597276] sm:text-[13px]">{content.visualIntro}</p>
        </div>
        {leadDrawing ? (
          <figure>
            <div className="relative mx-auto aspect-[1.414/1] w-full bg-[#f7f9f6]">
              <Image
                src={leadDrawing.src}
                alt={leadDrawing.alt}
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 96vw, 62vw"
                className="pointer-events-none object-contain"
                draggable={false}
              />
              {showWatermark ? <SistovaFaintWatermark /> : null}
            </div>
            <figcaption className="flex flex-wrap justify-between gap-2 border-t border-[#e5ece8] px-4 py-3 text-[11px] font-semibold leading-5 text-[#43666b] sm:px-6 sm:text-[12px]">
              <span>{isSefton ? "Proposed 3D views and cutaway" : isPendle ? "Original WEDRAWPLANS full-sheet loft drawing" : isHornby ? "Before & after · approved garage conversion frontage" : isBernhart ? "Original architectural drawing · garage conversion" : "Existing & proposed 3D architectural drawings"}</span>
              <span>Architectural design by WEDRAWPLANS</span>
            </figcaption>
          </figure>
        ) : null}
      </section>

      <section aria-labelledby="approved-drawing-gallery" className="overflow-hidden rounded-[19px] border border-[#d9e6df] bg-white shadow-[0_14px_40px_rgba(24,64,68,.055)]">
        <div className="border-b border-[#dfe9e3] bg-[#edf5f1] px-4 py-5 sm:px-6">
          <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#a66b62]">WEDRAWPLANS · {isSefton ? "Original project drawings" : "Original approved project drawings"}</p>
          <h3 id="approved-drawing-gallery" className="mt-1.5 text-[24px] font-semibold text-[#23474b] sm:text-[29px]">Planning Drawings &amp; Design</h3>
          <p className="mt-2 text-[12px] leading-6 text-[#5d7478] sm:text-[13px]">{content.drawingIntro}</p>
        </div>
        {selected ? (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 pb-2 pt-4 sm:px-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.13em] text-[#8a7470]">Drawing {drawingIndex + 1} of {drawings.length}</p>
                <h4 className="mt-1 text-[14px] font-semibold leading-5 text-[#284f52] sm:text-[16px]">{selected.caption}</h4>
              </div>
              <div className="flex shrink-0 gap-2">
                <button type="button" aria-label="Previous drawing" onClick={() => changeDrawing(-1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#bdd5ce] bg-white text-[#245b60] hover:bg-[#eff7f3] focus-visible:ring-2 focus-visible:ring-[#2e9eaa]">‹</button>
                <button type="button" aria-label="Next drawing" onClick={() => changeDrawing(1)} className="flex h-10 w-10 items-center justify-center rounded-full border border-[#bdd5ce] bg-white text-[#245b60] hover:bg-[#eff7f3] focus-visible:ring-2 focus-visible:ring-[#2e9eaa]">›</button>
              </div>
            </div>
            <figure className="mx-3 mb-4 rounded-[12px] border border-[#dce7e2] bg-[#f7f8f6] p-2 sm:mx-5 sm:p-4">
              <div className="relative mx-auto h-[320px] w-full sm:h-[440px] lg:h-[485px]">
                <Image
                  key={selected.src}
                  src={selected.src}
                  alt={selected.alt}
                  fill
                  sizes="(max-width: 1024px) 96vw, 62vw"
                  className="pointer-events-none object-contain"
                  draggable={false}
                />
                {showWatermark ? <SistovaFaintWatermark /> : null}
              </div>
            </figure>
            <div className="border-t border-[#e5ece8] px-3 py-4 sm:px-5">
              <p className="mb-3 text-[11px] font-semibold text-[#426468]">Explore the original architectural drawings:</p>
              <div className="flex snap-x snap-mandatory gap-2.5 overflow-x-auto pb-2" aria-label="Select architectural drawing">
                {drawings.map((drawing, i) => (
                  <button
                    key={drawing.src}
                    type="button"
                    onClick={() => setDrawingIndex(i)}
                    aria-label={"View Drawing " + (i + 1) + ": " + drawing.caption}
                    aria-current={drawingIndex === i ? "true" : undefined}
                    className={"w-[102px] shrink-0 snap-start rounded-xl border p-1.5 transition sm:w-[117px] " + (drawingIndex === i ? "border-[#3e9d9c] bg-[#e9f5f1]" : "border-[#dfebe6] bg-white hover:border-[#9bc6bc]")}
                  >
                    <div className="relative h-[82px] rounded-md bg-[#f3f5f3] sm:h-[92px]">
                      <Image src={drawing.src} alt={drawing.alt} fill sizes="117px" className="pointer-events-none object-contain" draggable={false} loading="lazy" />
                      {showWatermark ? <SistovaFaintWatermark small /> : null}
                    </div>
                    <span className="mt-1.5 block text-center text-[10px] font-bold text-[#41656a]">Drawing {i + 1}</span>
                  </button>
                ))}
              </div>
            </div>
          </>
        ) : null}
        <div className="border-t border-[#d9e8e1] bg-[#f1f8f3] px-4 py-5 sm:px-6">
          <p className="text-[11px] font-bold uppercase tracking-[.15em] text-[#28674f]">{content.outcome}</p>
          <p className="mt-2 text-[12px] font-semibold leading-6 text-[#345f5b]">{content.planning}</p>
          {isBernhart ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <article className="rounded-xl border border-[#c8ded5] bg-white p-4">
                <h4 className="text-[13px] font-bold text-[#22565d]">Garage conversion · APPROVED</h4>
                <p className="mt-1 text-[12px] text-[#4c6c6d]">18/0452/HSE · 5 April 2018</p>
                <p className="mt-1 text-[12px] leading-5 text-[#5b7472]">Garage door replaced by front window.</p>
              </article>
              <article className="rounded-xl border border-[#c8ded5] bg-white p-4">
                <h4 className="text-[13px] font-bold text-[#22565d]">Single-storey rear extension · APPROVED</h4>
                <p className="mt-1 text-[12px] text-[#4c6c6d]">18/2968/HSE · 5 July 2018</p>
                <p className="mt-1 text-[12px] leading-5 text-[#5b7472]">Separate householder permission for rear addition.</p>
              </article>
            </div>
          ) : null}
          <p className="mt-2 text-[12px] leading-6 text-[#4b6b67]">{isSefton ? "Barnet’s decision concerns the larger home extension notification. Building Regulations approval is separate. The drawings illustrate the proposal." : isPendle ? "A proposed Certificate of Lawfulness confirms the specified loft development would be lawful in the certified circumstances. It is not a planning permission, Building Regulations approval or evidence of completed works." : "This portfolio displays WEDRAWPLANS' original design drawings. Planning permission relates to the recorded application and approved documents, not to any separate Building Regulations approval."}</p>
        </div>
      </section>

      <section aria-labelledby="approval-project-story" className="rounded-[17px] border border-[#dce7e2] bg-white p-5 shadow-[0_10px_28px_rgba(22,68,70,.045)] sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#a76d63]">From survey and design to planning decision</p>
        <h3 id="approval-project-story" className="mt-2 text-[21px] font-semibold leading-tight text-[#294b50] sm:text-[24px]">{content.methodHeading}</h3>
        <div className="mt-5 space-y-4">
          {content.method.map((stage) => (
            <div key={stage.title} className="border-l-[3px] border-[#94c8b9] pl-4">
              <h4 className="text-[13px] font-bold text-[#315e61]">{stage.title}</h4>
              <p className="mt-1 text-[12px] leading-6 text-[#587378] sm:text-[13px]">{stage.body}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link href="#case-study-quote" className="rounded-full bg-[#246d76] px-5 py-3 text-center text-[12px] font-bold text-white hover:bg-[#195860]">Get your fixed-fee drawing quote →</Link>
          <Link href={content.localLink} className="text-[12px] font-semibold text-[#25737b] underline underline-offset-4">{content.localText}</Link>
        </div>
      </section>
    </div>
  );
}
