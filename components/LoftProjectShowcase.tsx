import Link from "next/link";
import ProjectMediaSlider from "./ProjectMediaSlider";
import WarbeckLoftAnimation from "./WarbeckLoftAnimation";
import { caseStudyBySlug, type CaseStudy } from "../data/caseStudies";
import barnetApprovals from "../data/barnetApprovalSamples.json";

type Drawing = NonNullable<CaseStudy["galleryImages"]>[number];

function select(project: CaseStudy, filenames: string[]): Drawing[] {
  const drawings = project.galleryImages || [];
  return filenames.flatMap(file => drawings.filter(drawing => drawing.src.endsWith("/" + file))).map(drawing => ({...drawing, caption: drawing.caption.replace(/^Drawing \d+\s*·\s*/, "")}));
}

const pendle = caseStudyBySlug["pendle-road-wandsworth-max-space-loft-conversion"];
const wallington = caseStudyBySlug["sutton-loft-conversion-planning-permission-wallington"];
const alnwick = caseStudyBySlug["alnwick-road-eltham-lawful-loft"];
const reddings = caseStudyBySlug["the-reddings-mill-hill-extension-basement-loft"];
const warbeck = caseStudyBySlug["warbeck-road-hammersmith-fulham-loft-certificate"];
const sunbury = caseStudyBySlug["sunbury-avenue-mill-hill-side-rear-extension"];
const deansWay = caseStudyBySlug["deans-way-edgware-lawful-loft"];
const sunburyBase = "/images/case-studies/sunbury-avenue-extension/full-sheets/";
const sunburySheets: Drawing[] = [
  {src: sunburyBase + "sunbury-br07.webp", alt: "Original WEDRAWPLANS Sunbury Avenue loft services drawing", caption: "BR07 · Preliminary loft services plan"},
  {src: sunburyBase + "sunbury-br13.webp", alt: "Original WEDRAWPLANS Sunbury Avenue proposed front elevation", caption: "BR13 · Proposed front elevation"},
  {src: sunburyBase + "sunbury-br11.webp", alt: "Original WEDRAWPLANS Sunbury Avenue proposed right-side elevation", caption: "BR11 · Proposed right-side elevation"},
  {src: sunburyBase + "sunbury-br14.webp", alt: "Original WEDRAWPLANS Sunbury Avenue proposed left-side elevation", caption: "BR14 · Proposed left-side elevation"},
];

type Feature = {
  id: string;
  project: CaseStudy;
  heading: string;
  type: string;
  intro: string;
  design: string[];
  evidence: string;
  takeaway: string;
  areaLabel: string;
  drawings: Drawing[];
  outcome?: string;
  councilRefs?: string[];
};

const features: Feature[] = [
  {
    id: "pendle",
    project: pendle,
    heading: "Pendle Road, Wandsworth SW16 – maximum roof-space dormer loft",
    type: "Rear dormer · Two loft bedrooms and bathroom",
    intro: "How much useful living space can a rear dormer create? Our Pendle Road architectural design shows a new loft arrangement with two bedrooms, a bathroom and three front-slope rooflights, designed to make practical use of the existing roof.",
    design: ["Existing and proposed 3D roof views explain the external change.", "Proposed floor plans coordinate room layouts, daylight and stair access.", "The original roof-volume drawing records 33.42 m³ against the 40 m³ allowance stated for this property."],
    evidence: "Wandsworth issued the proposed Lawful Development Certificate on 25 November 2026 (PA2026/0478/CLP). It relates to the certified design and conditions, not Building Regulations approval or proof of construction.",
    takeaway: "A dormer can make otherwise awkward sloping roof space usable. The appropriate volume calculation and planning route depend on the individual property and its planning history.",
    areaLabel: "Loft drawings in Wandsworth",
    drawings: select(pendle, ["drawing-01.webp","drawing-00.webp","drawing-06.webp","drawing-04.webp","drawing-05.webp","drawing-08.webp","drawing-02.webp","drawing-03.webp","drawing-07.webp"])
  },
  {
    id: "blenheim",
    project: wallington,
    heading: "Blenheim Gardens, Wallington SM6 – approved rear dormer loft conversion",
    type: "Rear dormer · Side rooflights · Bedroom and en-suite",
    intro: "This recently approved Sutton project shows how an underused loft above an existing upper-floor flat can provide a new bedroom, en-suite and eaves storage. The property lies within an Area of Special Local Character, so the roof changes had to be considered in the context of the existing building and surrounding street.",
    design: ["The original existing and proposed 3D views illustrate the rear dormer and side rooflights.", "The approved loft plan shows the bedroom, en-suite, retained eaves storage and stair access.", "Existing and proposed elevations and sections explain the roof alteration and its relationship to the building."],
    evidence: "Sutton Council granted full planning permission on 3 November 2026 (DM2026/00755). The delegated report found the dormer and rooflights sympathetic to the roof form and acceptable within the Area of Special Local Character. The permission is subject to its approved-plan, external-materials and fire-safety conditions; Building Regulations remain separate.",
    takeaway: "An upper-floor flat may require planning permission for a roof enlargement even where a similar dwellinghouse might qualify for permitted development. Clear existing and proposed drawings help establish the relationship with the building and surrounding area.",
    areaLabel: "Loft planning drawings in Sutton and Wallington",
    drawings: select(wallington, ["drawing-01-3d-before-after.webp","drawing-02-proposed-loft-and-roof.webp","drawing-03-proposed-elevations.webp","drawing-04-existing-proposed-sections.webp","drawing-05-proposed-floor-plans.webp","drawing-06-existing-loft-and-roof.webp","drawing-07-existing-floor-plans.webp","drawing-08-existing-elevations.webp"])
  },
  {
    id: "alnwick",
    project: alnwick,
    heading: "Alnwick Road, Eltham SE12 – gable-end and rear dormer loft",
    type: "Gable-end roof alteration · Rear dormer · Three front rooflights",
    intro: "This Eltham homeowner project shows how a windowed gable end, rear dormer and three front rooflights can be coordinated in one roof-conversion drawing package. Compare the existing roof profile with the proposed elevations and internal arrangement.",
    design: ["Proposed and existing elevations show the relationship between the gable and dormer.", "The proposed first-floor, loft and roof plans show the arrangement across levels.", "The original historic roof-volume sheet explains the assessment made for the submitted scheme."],
    evidence: "Royal Borough of Greenwich granted a Lawful Development Certificate on 28 February 2017 (17/0035/CP). This is confirmation of that specific proposal's lawfulness, not a general approval for neighbouring homes.",
    takeaway: "A similar house may benefit from a gable-end or rear dormer design, but existing roof geometry, prior alterations and local planning constraints need to be reviewed before relying on permitted development.",
    areaLabel: "Loft drawings in Greenwich",
    drawings: select(alnwick, ["04.webp","03.webp","01.webp","02.webp","05.webp","06.webp"])
  },
  {
    id: "the-reddings",
    project: reddings,
    heading: "The Reddings, Mill Hill NW7 – hip-to-gable loft and complete home transformation",
    type: "Hip-to-gable · Rear dormer · Juliette balcony",
    intro: "A completed Mill Hill home transformation demonstrates how a loft conversion can be integrated with a more extensive renovation. The separate roof enlargement included a hip-to-gable alteration, rear dormer and three front rooflights, coordinated with extensions and basement accommodation.",
    design: ["Original 3D roof and building views explain the combined architectural design.", "Proposed loft plans, rafter and joist plans, roof sections and elevations show how the roof-space design was developed.", "Completed-home photography shows the wider home-improvement project."],
    evidence: "Barnet granted householder planning permission for the extension and basement works (18/7533/HSE). The associated roof enlargement was separately certified under 18/4693/192.",
    takeaway: "When extending multiple floors, coordinating stairs, roof layout, structural design and the different consent routes early can avoid conflicting design information.",
    areaLabel: "Loft drawings in Barnet",
    councilRefs: ["18/7533/HSE", "18/4693/192"],
    drawings: select(reddings, ["3d-aerial.jpg","3d-rear.jpg","full-sheet-04.webp","full-sheet-05.webp","full-sheet-06.webp","full-sheet-07.webp","full-sheet-11.webp","after.jpg","before-20261102.jpg"])
  },
  {
    id: "warbeck",
    project: warbeck,
    heading: "Warbeck Road, Shepherd’s Bush W12 – rear dormer loft conversion and total refurbishment",
    type: "Rear dormer · Three front rooflights · Complete home refurbishment",
    intro: "This West London project demonstrates how a rear dormer and three front rooflights can create a master loft suite with an en-suite, walk-in wardrobe and storage as part of a coordinated whole-home refurbishment. The original architectural visualisations, roof elevations, technical drawings and construction photographs show the design from proposal to work in progress.",
    design: ["P05 Rev A shows a 15.5 m³ rear dormer and three front rooflights.", "The loft plan and technical section explain the new accommodation, staircase, roof and floor construction.", "Separate technical plans coordinate ground-floor open-plan alterations, structural interfaces and building services."],
    evidence: "Hammersmith & Fulham granted a Certificate of Lawfulness on 12 August 2019 (2019/01824/CLP) for the rear roof extension and three front rooflights. The certificate does not cover the separate internal refurbishment or constitute Building Regulations sign-off.",
    takeaway: "If you are considering a loft conversion alongside a home renovation in Shepherd’s Bush, Hammersmith, Fulham, Chiswick or West London, we can assess the planning route and coordinate the separate technical drawing stages. The historic technical details are project evidence, not generic specifications for a new build.",
    areaLabel: "Loft conversion drawings in Hammersmith, Fulham and Shepherd’s Bush",
    drawings: [
    {
        "src": "/images/case-studies/warbeck-road/3d-loft-suite-visual.webp",
        "alt": "Warbeck Road architectural 3D visual of the proposed loft bedroom and en-suite",
        "caption": "Original architectural loft-suite 3D study"
    },
    {
        "src": "/images/case-studies/warbeck-road/p05-proposed-elevations-cad.webp",
        "alt": "Original P05 Rev A Warbeck Road planning elevations showing rear dormer and three front rooflights",
        "caption": "P05 Rev A · Certified roof elevations and volume calculation"
    },
    {
        "src": "/images/case-studies/warbeck-road/br-05-loft-floor.webp",
        "alt": "Original Warbeck Road loft plan showing bedroom, en-suite and walk-in wardrobe",
        "caption": "BR-05 · Loft floor plan"
    },
    {
        "src": "/images/case-studies/warbeck-road/br-16-section-aa.webp",
        "alt": "Original Warbeck Road technical section showing roof and floor construction",
        "caption": "BR-16 · Roof and floor section A–A"
    },
    {
        "src": "/images/case-studies/warbeck-road/br-02-ground-floor.webp",
        "alt": "Original Warbeck Road ground floor refurbishment technical plan",
        "caption": "BR-02 · Ground-floor refurbishment"
    },
    {
        "src": "/images/case-studies/warbeck-road/br-07-ground-first-plans.webp",
        "alt": "Original Warbeck Road ground and first floor arrangement drawings",
        "caption": "BR-07 · Ground and first-floor plans"
    },
    {
        "src": "/images/case-studies/warbeck-road/3d-loft-suite-reverse.webp",
        "alt": "Warbeck Road proposed loft suite reverse perspective",
        "caption": "Alternative 3D loft interior view"
    },
    {
        "src": "/images/case-studies/warbeck-road/construction-loft-framing-01.webp",
        "alt": "Warbeck Road site photograph showing loft framing during construction",
        "caption": "Original site photograph · Loft framing"
    },
    {
        "src": "/images/case-studies/warbeck-road/construction-stairwell-02.webp",
        "alt": "Warbeck Road site photograph showing stairwell and roof works in progress",
        "caption": "Original site photograph · Stairwell and roof works"
    }
]
  },
  {
    id: "sunbury",
    project: sunbury,
    heading: "Sunbury Avenue, Mill Hill NW7 – a substantial loft and roof redesign",
    type: "Loft and roof redesign · Coordinated whole-house improvement",
    intro: "Sunbury Avenue illustrates how the roof can be considered as part of a larger family-home redesign. The loft and roof drawings sit alongside successive side and rear extension proposals, allowing the accommodation, staircase and building form to be considered together.",
    design: ["The original loft and roof design sheet illustrates the proposed roof arrangement.", "Preliminary technical sheets show loft services and the relationship with the proposed external elevations.", "The full case study includes the original 3D walkthroughs and planning history."],
    evidence: "Barnet granted the combined side and rear extension under 22/3075/HSE on 3 August 2022. The wider roof and loft design is a design study, not evidence of separate loft planning consent or Building Control sign-off.",
    takeaway: "For a larger renovation, assess the scope of the roof extension separately and agree the planning and Building Regulations drawing stages before construction.",
    areaLabel: "Architectural drawings in Mill Hill and Barnet",
    councilRefs: ["22/3075/HSE"],
    outcome: "Side and rear extension permission granted · Loft design study",
    drawings: [...select(sunbury, ["design-loft-roof.webp"]), ...sunburySheets, ...select(sunbury, ["proposed-elevations.webp","existing-elevations.webp","existing-plans.webp"])]
  },
  {
    id: "deans-way",
    project: deansWay,
    heading: "Deans Way, Edgware HA8 – lawful hip-to-gable and rear dormer",
    type: "Hip-to-gable roof enlargement · Rear dormer · Side window",
    intro: "This Edgware homeowner project demonstrates a roof-extension approach for a hipped roof: convert the hip to a gable, add a rear dormer and introduce a side window to facilitate the loft conversion. WEDRAWPLANS prepared the existing and proposed roof and elevation drawings and supported the lawful-development application.",
    design: ["Hip-to-gable alteration changes the sloping end of the roof to increase useful roof space.", "The rear dormer forms part of the certified roof extension.", "The side window was shown in the proposal; the arrangement is specific to this property."],
    evidence: "Barnet granted a proposed Lawful Development Certificate on 28 December 2016 (16/7026/192). It certifies the recorded proposal, rather than granting full planning permission or confirming construction.",
    takeaway: "A hip-to-gable and dormer combination can be a useful design route for a suitable house. Have the actual roof form, previous roof enlargements, permitted-development restrictions and window positions assessed before proceeding.",
    areaLabel: "Loft conversion drawings in Edgware and Barnet",
    councilRefs: ["16/7026/192"],
    drawings: []
  }
];

const quoteClass = "inline-flex min-h-11 items-center justify-center rounded-full bg-[#236f7b] px-5 py-3 text-center text-sm font-bold text-white hover:bg-[#195860]";
const linkClass = "inline-flex min-h-11 items-center font-semibold text-[#236f7b] underline underline-offset-4";
const deansLane = barnetApprovals.filter(record => record.location === "Deans Lane, Edgware HA8").sort((a, b) => a.date.localeCompare(b.date));
const dateLabel = (date: string) => new Date(date + "T12:00:00Z").toLocaleDateString("en-GB", {day: "numeric", month: "long", year: "numeric", timeZone: "UTC"});

export default function LoftProjectShowcase() {
  return (
    <section id="loft-projects" aria-labelledby="loft-projects-title" className="scroll-mt-[310px] sm:scroll-mt-[280px] border-y border-[#dce9e4] bg-[#f1f7f5] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl min-w-0 px-4 lg:px-6">
        <div className="max-w-4xl">
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[#26755b]">Original WEDRAWPLANS architectural drawings</p>
          <h2 id="loft-projects-title" className="mt-2 text-2xl font-extrabold tracking-tight text-[#203d42] sm:text-3xl">Real London loft conversions and roof extension case studies</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700 sm:text-base">Explore our rear dormer, gable-end and hip-to-gable loft conversion designs in Wandsworth, Sutton, Greenwich, Hammersmith &amp; Fulham and Barnet. Each case study shows how the architectural plans address space, headroom, stair access or roof form, with recorded council decisions where applicable. Compare the available original drawings and council records to help decide what could work for your own home.</p>
        </div>
        <nav aria-label="Loft case studies" className="mb-7 mt-5 flex flex-wrap gap-2">
          {[["Pendle Road","pendle"],["Blenheim Gardens","blenheim"],["Alnwick Road","alnwick"],["The Reddings","the-reddings"],["Warbeck Road","warbeck"],["Sunbury Avenue","sunbury"],["Deans Way","deans-way"],["Deans Lane roof extensions","deans-lane"]].map(([name,id]) => (
            <a key={id} href={"#loft-project-" + id} className="rounded-full border border-[#c9ded5] bg-white px-4 py-2 text-sm font-semibold text-[#286b70] hover:bg-[#e3f0e9]">{name}</a>
          ))}
        </nav>
        <div className="space-y-7 sm:space-y-9">
          {features.map(feature => (
            <article key={feature.id} id={"loft-project-" + feature.id} aria-labelledby={"loft-title-" + feature.id} className="min-w-0 scroll-mt-[310px] sm:scroll-mt-[280px] overflow-hidden rounded-[20px] border border-[#d7e5df] bg-white shadow-sm">
              <header className="border-b border-[#dce9e4] bg-[#eaf4ee] px-4 py-5 sm:px-6">
                <p className="text-xs font-bold text-[#26755b]">{feature.type}</p>
                <h3 id={"loft-title-" + feature.id} className="mt-2 text-xl font-bold leading-tight text-[#203d42] sm:text-[26px]">{feature.heading}</h3>
                <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700">{feature.intro}</p>
              </header>
              <div className="grid min-w-0 items-start gap-5 p-3 sm:p-5 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
                <div className="min-w-0">
                  {feature.drawings.length ? (
                    <ProjectMediaSlider projects={[{...feature.project, galleryImages: feature.drawings, outcome: feature.outcome ?? feature.project.outcome}]} mode="project" initialIndex={feature.id === "sunbury" ? 2 : 0} />
                  ) : (
                    <div className="flex min-h-[290px] flex-col justify-center rounded-2xl border border-[#c8ded5] bg-[#f2f8f4] p-6 sm:p-8">
                      <p className="text-sm font-bold text-[#26755b]">{feature.project.authority}</p>
                      <h4 className="mt-3 text-2xl font-bold tracking-tight text-[#203d42]">Lawful Development Certificate granted</h4>
                      <dl className="mt-5 grid gap-4 text-sm text-slate-700 sm:grid-cols-2">
                        <div><dt className="font-bold">Application reference</dt><dd>{feature.project.reference}</dd></div>
                        <div><dt className="font-bold">Decision date</dt><dd>{feature.project.decisionDate}</dd></div>
                        <div className="sm:col-span-2"><dt className="font-bold">Certified proposal</dt><dd>{feature.project.summary}</dd></div>
                      </dl>
                      <p className="mt-4 text-sm leading-6 text-slate-700">See the original submitted drawings and decision in the official council documents.</p>
                      {barnetApprovals.filter(record => feature.councilRefs?.includes(record.ref) && record.council).map(record => <a key={record.ref} href={record.council} className={"mt-2 " + linkClass} target="_blank" rel="noopener noreferrer">Official council drawings and decision ↗</a>)}
                    </div>
                  )}
                </div>
                <div className="min-w-0 space-y-4 px-1 py-1 text-sm leading-6 text-slate-700">
                  <div>
                    <h4 className="font-bold text-[#24494c]">{feature.drawings.length ? "What the drawings show" : "What the certified proposal includes"}</h4>
                    <ul className="mt-2 list-disc space-y-2 pl-5">{feature.design.map(detail => <li key={detail}>{detail}</li>)}</ul>
                  </div>
                  <div className="rounded-xl border border-[#c8ded5] bg-[#f2f8f4] p-4">
                    <h4 className="font-bold text-[#245b41]">Recorded planning outcome</h4>
                    <p className="mt-1">{feature.evidence}</p>
                    {feature.project.councilApplicationUrl && <a href={feature.project.councilApplicationUrl} className={linkClass} target="_blank" rel="noopener noreferrer">{feature.id === "pendle" ? "Search Wandsworth Council for PA2026/0478/CLP ↗" : "View official council record ↗"}</a>}
                    {feature.id === "pendle" && <a href="https://www.wandsworth.gov.uk/media/i4ul11fm/decisions_week_ending_29_november_2026.pdf#page=5" className={linkClass} target="_blank" rel="noopener noreferrer">Official decision register · 25 November 2026 ↗</a>}
                    {!!feature.drawings.length && barnetApprovals.filter(record => feature.councilRefs?.includes(record.ref) && record.council).map(record => <a key={record.ref} href={record.council} className={"mr-3 " + linkClass} target="_blank" rel="noopener noreferrer">Council record {record.ref} ↗</a>)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#24494c]">What it means for your home</h4>
                    <p className="mt-1">{feature.takeaway}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                    <Link href={"/case-studies/" + feature.project.slug} className={linkClass}>Explore the full case study →</Link>
                    <Link href={feature.project.relatedArea} className={linkClass}>{feature.areaLabel}</Link>
                  </div>
                  <a href="#loft-quote" className={quoteClass}>Get your fixed-fee loft drawing quote</a>
                </div>
                {feature.id === "warbeck" && <div className="lg:col-span-2"><WarbeckLoftAnimation wide /></div>}
              </div>
            </article>
          ))}
          <article id="loft-project-deans-lane" aria-labelledby="deans-lane-title" className="scroll-mt-[310px] sm:scroll-mt-[280px] overflow-hidden rounded-[20px] border border-[#d7e5df] bg-white shadow-sm">
            <header className="border-b border-[#dce9e4] bg-[#eaf4ee] px-4 py-5 sm:px-6">
              <p className="text-xs font-bold text-[#26755b]">Roof enlargement and development experience · Edgware HA8</p>
              <h3 id="deans-lane-title" className="mt-2 text-xl font-bold text-[#203d42] sm:text-[26px]">Deans Lane, Barnet – four roof extension planning permissions</h3>
              <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-700">Our recorded Deans Lane planning portfolio illustrates a different type of roof-space development: first-floor additions and mansard roof extensions creating self-contained flats. Unlike an ordinary domestic loft conversion, such proposals need an assessment of the wider building, access, roof form and planning requirements. Explore the four recorded decisions below.</p>
            </header>
            <div className="p-4 sm:p-6">
              <div className="grid gap-3 sm:grid-cols-2">
                {deansLane.map(record => (
                  <article key={record.ref} className="rounded-xl border border-[#dce7e4] p-4">
                    <p className="text-xs font-bold text-[#26755b]">{record.outcome} · {dateLabel(record.date)}</p>
                    <h4 className="mt-2 font-semibold text-[#24494c]">{record.scope}</h4>
                    <p className="mt-2 text-sm text-slate-600">Barnet Council · {record.ref}</p>
                    <a href={record.council} target="_blank" rel="noopener noreferrer" className={linkClass}>Council application documents ↗</a>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">These are four historic planning decisions, not evidence of completed construction. Each permission relates to its own recorded scheme.</p>
              <div className="mt-3 flex flex-wrap items-center gap-4">
                <a href="#loft-quote" className={quoteClass}>Discuss your roof extension</a>
                <Link href="/areas/barnet" className={linkClass}>Explore our Barnet architectural services</Link>
              </div>
            </div>
          </article>
        </div>
        <div className="mt-7 rounded-2xl border border-[#c8ded5] bg-white p-5 sm:p-6">
          <h3 className="text-lg font-bold text-[#203d42]">From initial loft design to planning and technical drawings</h3>
          <p className="mt-2 max-w-4xl text-sm leading-7 text-slate-700">Whether you are considering a rear dormer, hip-to-gable conversion, mansard or a larger roof extension, share your property address and brief so we can assess the appropriate route. We will agree the scope of your <Link href="/planning-drawings" className="font-semibold text-[#236f7b] underline">planning drawings</Link> or <Link href="/lawful-development-certificate-drawings" className="font-semibold text-[#236f7b] underline">Lawful Development Certificate drawings</Link>, and the separate <Link href="/building-regulation-drawings" className="font-semibold text-[#236f7b] underline">Building Regulations drawings</Link> and structural engineering coordination where needed.</p>
          <a href="#loft-quote" className={"mt-4 " + quoteClass}>Get a fixed-fee quote for your own loft conversion</a>
        </div>
      </div>
    </section>
  );
}
