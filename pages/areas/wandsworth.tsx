import { createFaqPageSchema } from "../../lib/faqSchema";
import { getLondonAreaMetadata } from "../../data/londonAreas";
import { businessReference } from "../../data/businessSchema";
import BoroughIntentCapture from "../../components/BoroughIntentCapture";
import BoroughMasterHero, { BoroughMasterHeader } from "../../components/BoroughMasterHero";
import React, { useMemo, useState } from "react";
import { caseStudies, type CaseStudy } from "../../data/caseStudies";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { submitBoroughLead } from "../../lib/submitBoroughLead";
import ServiceInternalLinks from "../../components/ServiceInternalLinks";


const PHONE_DISPLAY = "020 3654 8508";
const PHONE_LINK = "tel:+442036548508";
const EMAIL = "info@wedrawplans.com";
const EMAIL_LINK = "mailto:info@wedrawplans.com";
const WHATSAPP_LINK =
  "https://wa.me/442036548508?text=Hello%20WEDRAWPLANS%2C%20I%20would%20like%20a%20quote%20for%20plans%20in%20Wandsworth";
const GOOGLE_BUSINESS_PROFILE_LINK = "https://share.google/D3KId64vHtHSKPALr";

const LOCAL_IMAGE = "/images/wandsworth-area.jpg";
const SISTOVA_SLUG = "sistova-road-wandsworth-extension-basement";
const PENDLE_SLUG = "pendle-road-wandsworth-max-space-loft-conversion";
const SISTOVA_HERO = "/images/case-studies/sistova-road-wandsworth-extension-basement/01-before-after-3d-design-views.webp";
const SISTOVA_URL = `/case-studies/${SISTOVA_SLUG}`;
const PENDLE_URL = `/case-studies/${PENDLE_SLUG}`;
const sistova = caseStudies.find((project) => project.slug === SISTOVA_SLUG);
const pendle = caseStudies.find((project) => project.slug === PENDLE_SLUG);

const areaMetadata = getLondonAreaMetadata("Wandsworth");

const FAQ_ITEMS = [
  {
    question: "Do I need planning permission for a rear extension in Wandsworth?",
    answer:
      "Not always. Many rear extensions can be permitted development, but conservation areas and Article 4 directions can change what is allowed. We check your address and advise the best route at the start.",
  },
  {
    question: "How fast can you survey?",
    answer:
      "In many cases we can arrange the initial measured survey within 48 hours of instruction.",
  },
  {
    question: "Do you submit to Wandsworth Council?",
    answer:
      "Yes. We handle submission, monitor progress and respond to planning officer queries.",
  },
  {
    question: "Can you coordinate structural design?",
    answer:
      "Yes. We coordinate with structural engineers so beams and load paths are designed and shown correctly on the drawings.",
  },
  {
    question: "Do you cover Battersea and Balham?",
    answer:
      "Yes. We cover Wandsworth Town, Earlsfield, Southfields, Balham, Tooting, Clapham Junction, Battersea and nearby areas. Share your postcode and we will confirm survey options.",
  },
  {
    question: "Can you help with refurbishments and internal remodelling?",
    answer:
      "Yes. We prepare drawings for both and advise whether the right path is planning, lawful certificate or Building Regulations only depending on the scope.",
  },
  {
    question: "How do you help approval chances in Wandsworth?",
    answer:
      "We set out clear dimensions, neighbour relationships and a proportionate design approach. In more sensitive settings we focus on roof form, massing and materials so the proposal reads well to planners.",
  },
  {
    question: "What is the next step?",
    answer:
      "Send your postcode and a short description. We reply with fixed drawing fees and the recommended route: permitted development, lawful certificate, prior approval or full planning.",
  },
];

const faqJson = createFaqPageSchema(FAQ_ITEMS);

export default function WandsworthAreaPage() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    await submitBoroughLead(e, { boroughName: "Wandsworth" });
  }

  function scrollToForm() {
    const el = document.getElementById("wandsworth-quote");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const serviceJson = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Architectural drawings in Wandsworth",
      provider: businessReference,
      url: "https://www.wedrawplans.co.uk/areas/wandsworth",
      image: `https://www.wedrawplans.co.uk${SISTOVA_HERO}`,
      areaServed: [
        "Wandsworth",
        "Wandsworth Town",
        "Earlsfield",
        "Southfields",
        "Balham",
        "Tooting",
        "Furzedown",
        "Clapham Junction",
        "Battersea",
        "Nine Elms",
        "Putney",
      ],
      description:
        "Architectural drawing services in Wandsworth for extensions, loft conversions, planning applications, refurbishments, outbuildings and building regulation packs. Fixed fees, clear scope, initial survey within 48 hours and fast communication.",
    }),
    []
  );

  return (
    <>
      <Head>
        <title>{areaMetadata.title}</title>
        <meta name="description" content={areaMetadata.description} />
        <meta
          name="keywords"
          content="architectural drawings Wandsworth, extension drawings Wandsworth, loft conversion drawings Wandsworth, planning drawings Wandsworth, building regulation drawings Wandsworth, Battersea architectural plans, Balham drawings, Earlsfield extension plans"
        />
        <link rel="canonical" href="https://www.wedrawplans.co.uk/areas/wandsworth" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content="Architectural Drawings in Wandsworth | WEDRAWPLANS" />
        <meta
          property="og:description"
          content="Extensions, loft conversions, refurbishments and building regulation drawings in Wandsworth. Fixed fees, initial survey within 48 hours and full planning support."
        />
        <meta property="og:url" content="https://www.wedrawplans.co.uk/areas/wandsworth" />
        <meta property="og:image" content={`https://www.wedrawplans.co.uk${SISTOVA_HERO}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Architectural Drawings in Wandsworth | WEDRAWPLANS" />
        <meta
          name="twitter:description"
          content="Extensions, lofts, refurbishments and building regs drawings in Wandsworth. Initial survey within 48 hours."
        />
        <meta name="twitter:image" content={`https://www.wedrawplans.co.uk${SISTOVA_HERO}`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }}
        />
      </Head>

      <div className="min-h-screen w-full min-w-0 overflow-x-clip bg-[#f8f4f0] text-slate-900">
        <BoroughMasterHeader boroughName={"Wandsworth"} />

        <main>
          <BoroughMasterHero boroughName={"Wandsworth"} formId={"wandsworth-quote"} headline={"Architectural Drawings in Wandsworth for Extensions, Lofts and Building Regs"} featuredDrawing={{ src: SISTOVA_HERO, alt: "Original WEDRAWPLANS proposed rear extension design at Sistova Road, Balham SW12 — enlarged drawing extract", href: SISTOVA_URL, title: "Sistova Road, Balham — side and rear extension with basement lightwell", label: "Wandsworth Council · Planning permission granted", width: 2480, height: 1752, crop: { x: 1858, y: 1152, width: 527, height: 347 } }} />

          <section id="wandsworth-project-showcase" aria-labelledby="wandsworth-showcase-heading" className="border-b border-slate-200 bg-white py-10 sm:py-14">
            <div className="mx-auto max-w-5xl px-4 lg:px-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#236f7b]">Original WEDRAWPLANS architectural drawings</p>
              <h2 id="wandsworth-showcase-heading" className="mt-2 text-2xl font-bold tracking-tight text-[#172b39] sm:text-3xl">Real Wandsworth house extensions &amp; loft conversion projects</h2>
              <p className="mt-3 max-w-3xl text-[14px] leading-7 text-slate-700">Explore original design drawings and council-recorded planning outcomes from Balham and Furzedown. See how we set out layouts, roof forms, levels, and neighbouring relationships to support property-specific planning applications and lawful development certificates.</p>
              <div className="mt-5 flex flex-wrap gap-3 text-sm font-semibold">
                <a href="#sistova-road-showcase" className="text-[#236f7b] underline underline-offset-4">Sistova Road · house extension</a>
                <a href="#pendle-road-showcase" className="text-[#236f7b] underline underline-offset-4">Pendle Road · loft conversion</a>
                <a href="#local-approvals-wandsworth" className="text-[#236f7b] underline underline-offset-4">More Wandsworth projects</a>
              </div>
              <div className="mt-7 space-y-8">
                {sistova && <WandsworthProjectShowcase project={sistova} id="sistova-road-showcase" heading="Sistova Road, Balham SW12 — side & rear extension with basement" status="Planning permission granted" detail="Single-storey side and rear extension, basement enlargement and rear lightwell. Our drawings communicate the additional space, neighbouring relationships and revised design information considered by Wandsworth Council." serviceLabel="Explore house extension drawings" initialIndex={1} />}
                {pendle && <WandsworthProjectShowcase project={pendle} id="pendle-road-showcase" heading="Pendle Road, Furzedown SW16 — maximum practical roof space" status="Lawful Development Certificate granted" detail="Rear dormer loft conversion with three front rooflights, two proposed bedrooms and a bathroom. The recorded scheme includes 33.42 m³ of additional roof volume, as set out in the project calculation drawings." serviceLabel="Explore loft conversion drawings" initialIndex={0} />}
              </div>
              <div className="mt-8 rounded-2xl border border-[#cbded9] bg-[#f4f8f7] p-5 sm:flex sm:items-center sm:justify-between sm:gap-6">
                <div>
                  <h3 className="text-lg font-bold text-[#172b39]">Planning a similar project in Wandsworth?</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-700">Tell us your postcode and proposal. We will identify the appropriate route and agree a fixed drawing quote. Every property is assessed individually.</p>
                </div>
                <a href="#borough-quote" className="mt-4 inline-flex shrink-0 rounded-full bg-[#236f7b] px-5 py-3 text-sm font-bold text-white hover:bg-[#194e5b] sm:mt-0">Get a fixed-fee quote</a>
              </div>
            </div>
          </section>

          <ServiceInternalLinks boroughName="Wandsworth" />



          <section className="border-b border-slate-200 bg-white py-10">
            <div className="mx-auto max-w-5xl space-y-10 px-4 lg:px-6">
              <div className="grid items-start gap-10 md:grid-cols-[1.25fr,0.95fr]">
                <div className="space-y-4">
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                    Architectural drawing services in Wandsworth
                  </h2>

                  <p className="text-[13px] leading-7 text-slate-700">
                    WEDRAWPLANS deliver planning drawings and technical packs for Wandsworth homeowners and property
                    developers. We design and draw single storey and double storey house extensions, side return and
                    wraparound extensions, loft conversions, garage conversions, internal reconfiguration,
                    refurbishments, outbuildings and small residential schemes. Every package is structured to
                    reduce delays, improve approval confidence, and give builders clear information to price and
                    build accurately.
                  </p>

                  <p className="text-[13px] leading-7 text-slate-700">
                    We work throughout Wandsworth Town, Earlsfield, Southfields, Balham, Tooting, Furzedown,
                    Clapham Junction, Battersea, Nine Elms and nearby areas. If you are in SW11, SW12, SW17 or SW18,
                    we can advise quickly.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={scrollToForm}
                      className="rounded-full bg-[#64b7c4] px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-[#4da4b4]"
                    >
                      Request drawing fees instantly
                    </button>
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-[13px] text-slate-800 hover:bg-slate-900 hover:text-white"
                    >
                      💬 Chat on WhatsApp
                    </a>
                    <a
                      href={GOOGLE_BUSINESS_PROFILE_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-[13px] text-slate-800 hover:bg-slate-900 hover:text-white"
                    >
                      ⭐ Google Profile
                    </a>
                  </div>

                  <div className="grid gap-4 pt-2 sm:grid-cols-2">
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                        What you get
                      </div>
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-[13px] text-slate-700">
                        <li>Measured survey and existing drawings</li>
                        <li>Proposed plans, elevations and sections</li>
                        <li>Planning submission support if required</li>
                        <li>Building regs drawings when needed</li>
                        <li>Structural coordination and details</li>
                        <li>Fast revisions and clear scope control</li>
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                        Built for Wandsworth homeowners
                      </div>
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-[13px] text-slate-700">
                        <li>Fixed fee quote with deliverables listed</li>
                        <li>Survey within 48 hours where possible</li>
                        <li>Wandsworth specific planning route guidance</li>
                        <li>WhatsApp updates if you prefer</li>
                        <li>Clear next steps after every stage</li>
                        <li>Support until submission is complete</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md">
                    <Link href={SISTOVA_URL} className="block border-b border-slate-100 bg-[#f4f8f7] p-4 text-sm font-semibold text-[#236f7b] underline underline-offset-4">See Sistova Road's actual plans, elevations and sections →</Link>
                    <div className="space-y-2 p-5">
                      <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                        Technical drawings builders can price from
                      </h3>
                      <p className="text-[13px] leading-7 text-slate-700">
                        Clear floor plans, elevations, sections and notes, coordinated with structural design
                        so builders, Building Control and inspectors have what they need for accurate pricing
                        and site delivery.
                      </p>
                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={scrollToForm}
                          className="w-full rounded-full bg-slate-900 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-slate-800"
                        >
                          Get fixed drawing fees
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md">
                    <Image
                      src={LOCAL_IMAGE}
                      alt="Wandsworth area coverage image showing local streets and housing"
                      width={800}
                      height={500}
                      className="h-56 w-full object-cover"
                    />
                    <div className="space-y-2 p-5">
                      <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                        Real local coverage across the borough
                      </h3>
                      <p className="text-[13px] leading-7 text-slate-700">
                        We support homeowners across Wandsworth with measured surveys, design development and
                        planning or building regulation drawing packs tailored to the property and proposal.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-10 md:grid-cols-2">
                <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Wandsworth areas we cover
                  </h3>

                  <p className="text-[13px] text-slate-700">
                    Drawings for the whole borough of Wandsworth, including:
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-[13px] text-slate-700">
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Wandsworth Town</li>
                      <li>Earlsfield</li>
                      <li>Southfields</li>
                      <li>Balham</li>
                      <li>Tooting</li>
                      <li>Furzedown</li>
                    </ul>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Clapham Junction</li>
                      <li>Battersea</li>
                      <li>Nine Elms</li>
                      <li>Putney borders</li>
                      <li>Riverside streets</li>
                      <li>Parkside streets</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Popular projects in Wandsworth
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-[13px] text-slate-700">
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Rear and wraparound extensions</li>
                      <li>Side and side return extensions</li>
                      <li>Loft conversions and dormers</li>
                      <li>Hip to gable loft conversions</li>
                      <li>Internal reconfiguration</li>
                    </ul>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Refurbishments</li>
                      <li>Garden rooms and studios</li>
                      <li>Garage conversions</li>
                      <li>High specification upgrades</li>
                      <li>Small infill schemes</li>
                    </ul>
                  </div>
                  <Link href={PENDLE_URL} className="block rounded-xl border border-[#cbded9] bg-[#f4f8f7] p-4 text-sm font-semibold text-[#236f7b] underline underline-offset-4">See the Pendle Road original loft drawings →</Link>
                </div>
              </div>

              <div className="space-y-5">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                  Before and after project showcase
                </h2>

                <p className="text-[13px] text-slate-700">
                  Wandsworth homeowners often want more than drawings. They want clarity on what changes are achievable,
                  how the proposal will look, and whether it can move smoothly through planning and into construction.
                  Our clear 3D visuals and detailed plans help you visualise the finished space and give builders everything needed for accurate pricing.
                </p>

                <div className="grid gap-4 md:grid-cols-2">
                  <Link href={SISTOVA_URL} className="rounded-xl border border-[#cbded9] bg-white p-5 shadow-sm hover:border-[#236f7b]">
                    <h3 className="text-sm font-semibold text-[#172b39]">Exterior and planning transformation — Sistova Road</h3>
                    <p className="mt-2 text-[13px] leading-7 text-slate-700">See the existing and proposed 3D design, massing, openings and external proportions in the original drawings.</p>
                    <p className="mt-2 text-sm font-semibold text-[#236f7b]">View the approved project →</p>
                  </Link>
                  <Link href={PENDLE_URL} className="rounded-xl border border-[#cbded9] bg-white p-5 shadow-sm hover:border-[#236f7b]">
                    <h3 className="text-sm font-semibold text-[#172b39]">Interior and roof-space design — Pendle Road</h3>
                    <p className="mt-2 text-[13px] leading-7 text-slate-700">Explore the proposed bedrooms, bathroom, stair arrangement and roof-volume calculation in the original drawing set.</p>
                    <p className="mt-2 text-sm font-semibold text-[#236f7b]">View the lawful development project →</p>
                  </Link>
                </div>
              </div>

              <div className="space-y-5">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                  Planning and permitted development in Wandsworth
                </h2>

                <p className="text-[13px] text-slate-700">
                  This is a simplified guide. Final confirmation depends on your house type, location and any
                  restrictions, including conservation areas, Article 4 directions and sensitive heritage settings.
                </p>

                <div className="grid gap-8 text-[13px] text-slate-700 md:grid-cols-3">
                  <div>
                    <h3 className="mb-2 font-semibold uppercase tracking-[0.14em] text-slate-900">
                      Rear extensions
                    </h3>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Depth and height checked carefully against neighbours</li>
                      <li>Daylight and overshadowing reviewed early</li>
                      <li>Street context and local precedents checked</li>
                      <li>Party wall considerations discussed where relevant</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-2 font-semibold uppercase tracking-[0.14em] text-slate-900">
                      Loft conversions
                    </h3>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Dormer size guided by roof form and character</li>
                      <li>Front roof changes are tightly controlled</li>
                      <li>Roof terraces often need a stronger planning case</li>
                      <li>Stair headroom and fire safety must be designed properly</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-2 font-semibold uppercase tracking-[0.14em] text-slate-900">
                      Refurbishment and remodelling
                    </h3>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Improved layouts for family living and flow</li>
                      <li>Better light, storage and circulation</li>
                      <li>Energy and insulation upgrades where needed</li>
                      <li>Structural openings coordinated from the start</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid gap-10 md:grid-cols-2">
                <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Planning drawings for Wandsworth
                  </h3>
                  <p className="text-[13px] leading-7 text-slate-700">
                    Our Wandsworth planning drawings are set out for smooth validation and clear review. We make sure
                    key heights, depths, roof form and neighbour relationships are communicated properly to reduce
                    unnecessary planning queries and help the application read clearly first time.
                  </p>
                  <ul className="list-disc space-y-1 pl-4 text-[13px] text-slate-700">
                    <li>Existing and proposed floor plans</li>
                    <li>Existing and proposed elevations</li>
                    <li>Roof plans and key sections</li>
                    <li>Block plan and site location plan</li>
                    <li>Key notes to support clarity and validation</li>
                    <li>Design statement or supporting text where needed</li>
                  </ul>
                </div>

                <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Building regulation drawings for Wandsworth
                  </h3>
                  <p className="text-[13px] leading-7 text-slate-700">
                    Our Wandsworth building regs packs focus on buildability and compliance. They reduce site questions,
                    help builders price accurately, and give Building Control the technical information they need for
                    structure, fire safety, insulation, ventilation and key junction details.
                  </p>
                  <ul className="list-disc space-y-1 pl-4 text-[13px] text-slate-700">
                    <li>Structural layout coordination and key details</li>
                    <li>Foundation strategy notes and critical junctions</li>
                    <li>Fire safety approach and escape routes where required</li>
                    <li>Thermal build ups and insulation specification</li>
                    <li>Ventilation and extract positions</li>
                    <li>Drainage strategy and basic layouts where required</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-emerald-900">
                  Local planning knowledge for Wandsworth projects
                </h2>
                <p className="text-[13px] leading-7 text-emerald-900">
                  Wandsworth includes high value terraces, family houses and streets where design quality, neighbour
                  impact and detailing are reviewed closely. We shape each scheme to suit local character so approval
                  confidence is as strong as possible while keeping the layout practical for build cost, natural light
                  and space gain.
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="rounded-full bg-emerald-900 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.16em] text-white hover:bg-emerald-800"
                  >
                    Request fixed drawing fees
                  </button>
                  <a href={PHONE_LINK} className="text-[12px] font-semibold text-emerald-900 underline">
                    Call {PHONE_DISPLAY}
                  </a>
                  <a
                    href={GOOGLE_BUSINESS_PROFILE_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[12px] font-semibold text-emerald-900 underline"
                  >
                    Google Profile
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                  Frequently asked questions
                </h2>

                <div className="grid gap-6 text-[13px] text-slate-700 md:grid-cols-2">
                  {FAQ_ITEMS.map(({ question, answer }) => (
                    <div key={question} className="space-y-2 rounded-xl border border-slate-100 bg-white p-4">
                      <h3 className="font-semibold text-slate-900">{question}</h3>
                      <p>{answer}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white md:flex-row md:items-center md:p-8">
                <div>
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                    Ready to start your project
                  </h2>
                  <p className="mt-2 text-[13px] text-slate-300">
                    Send your postcode and a short description. We review and reply with fixed drawing fees and
                    recommended next steps.
                  </p>
                </div>

                <div className="flex flex-col space-y-2 text-[13px]">
                  <a href={PHONE_LINK} className="font-semibold text-emerald-300 underline">
                    {PHONE_DISPLAY}
                  </a>
                  <a href={EMAIL_LINK} className="font-semibold text-emerald-300 underline">
                    {EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-[13px] font-semibold text-slate-900 shadow hover:bg-emerald-100"
                  >
                    Request drawing fees instantly
                  </button>
                </div>
              </div>

              <div className="pt-2 text-[12px] text-slate-600">
                See also{" "}
                <Link href="/extension-plans" className="underline">
                  extension drawings
                </Link>
                ,{" "}
                <Link href="/loft-conversion-plans" className="underline">
                  loft drawings
                </Link>
                ,{" "}
                <Link href="/new-build-plans" className="underline">
                  new build drawings
                </Link>
                ,{" "}
                <Link href="/building-regulation-drawings" className="underline">
                  building regulation drawings
                </Link>
                .
              </div>
            </div>
          </section>

          <section className="bg-[#f8f4f0] py-10">
            <div className="mx-auto max-w-5xl px-4 text-center lg:px-6">
              <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                Ready to move your Wandsworth project forward
              </h2>

              <p className="mt-3 text-[13px] text-slate-700">
                Share a few details and WEDRAWPLANS will reply with a clear fixed fee and suggested next steps for
                your Wandsworth extension, loft conversion, refurbishment, garage conversion or small development project.
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="rounded-full bg-[#64b7c4] px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm hover:bg-[#4da4b4]"
                >
                  Request drawing fees instantly
                </button>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-[13px] text-slate-800 shadow-sm hover:bg-slate-900 hover:text-white"
                >
                  <span>💬</span>
                  <span>Chat on WhatsApp</span>
                </a>

                <a
                  href={GOOGLE_BUSINESS_PROFILE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-[13px] text-slate-800 shadow-sm hover:bg-slate-900 hover:text-white"
                >
                  <span>⭐</span>
                  <span>Google Profile</span>
                </a>
              </div>

              <p className="mt-5 text-[13px] font-medium text-slate-800">Prefer to speak? Call {PHONE_DISPLAY}</p>
            </div>
          </section>

          <BoroughIntentCapture slug="wandsworth" />
        </main>

        <footer className="border-t border-[#2a3050] bg-[#20243b]">
          <div className="mx-auto max-w-6xl px-4 py-10 lg:px-6">
            <div className="flex flex-col items-center text-center">
              <Link href="/" className="inline-flex items-center justify-center">
                <img
                  src="/images/wedrawplans-logo.png"
                  alt="WEDRAWPLANS"
                  loading="lazy"
                  className="h-20 w-auto object-contain"
                />
              </Link>

              <div className="mt-3 text-[11px] uppercase tracking-[0.18em] text-white/70">
                Architectural Drawing Consultants
              </div>

              <p className="mt-4 max-w-2xl text-[13px] leading-7 text-white/80">
                WEDRAWPLANS provide architectural drawings for house extensions, loft conversions, planning applications,
                Building Regulations and small residential development projects across Wandsworth, Battersea, Balham,
                Earlsfield, Tooting and surrounding areas.
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={PHONE_LINK}
                  className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-[#20243b] shadow-sm hover:bg-slate-100"
                >
                  Call {PHONE_DISPLAY}
                </a>

                <a
                  href={WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#25D366] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white shadow-sm hover:bg-[#1ebe57]"
                >
                  WhatsApp us
                </a>

                <a
                  href={EMAIL_LINK}
                  className="inline-flex items-center justify-center rounded-full border border-white/35 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-white hover:text-[#20243b]"
                >
                  Email us
                </a>

                <a
                  href={GOOGLE_BUSINESS_PROFILE_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full border border-white/35 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-white hover:bg-white hover:text-[#20243b]"
                >
                  Google Profile
                </a>
              </div>

              <div className="mt-8 grid w-full max-w-4xl gap-6 border-t border-white/10 pt-8 text-center md:grid-cols-3">
                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85">Phone</div>
                  <div className="mt-2 text-[12px] text-white/65">
                    <a href={PHONE_LINK} className="hover:text-white">
                      {PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85">Email</div>
                  <div className="mt-2 text-[12px] text-white/65">
                    <a href={EMAIL_LINK} className="hover:text-white">
                      {EMAIL}
                    </a>
                  </div>
                </div>

                <div>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85">Studio</div>
                  <div className="mt-2 text-[12px] leading-6 text-white/65">
                    201 Borough High Street
                    <br />
                    London SE1 1JA
                    <br />
                    United Kingdom
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap justify-center gap-x-5 gap-y-2 text-[12px] text-white/65">
                <Link href="/" className="hover:text-white">
                  Home
                </Link>
                <Link href="/areas" className="hover:text-white">
                  Areas We Cover
                </Link>
                <Link href="/extension-plans" className="hover:text-white">
                  Extension Drawings
                </Link>
                <Link href="/loft-conversion-plans" className="hover:text-white">
                  Loft Drawings
                </Link>
                <Link href="/new-build-plans" className="hover:text-white">
                  New Build
                </Link>
                <Link href="/building-regulation-drawings" className="hover:text-white">
                  Building Regulations
                </Link>
              </div>

              <div className="mt-6 text-[11px] text-white/45">
                Copyright {new Date().getFullYear()} WEDRAWPLANS. All rights reserved.
              </div>
            </div>
          </div>
        </footer>

      </div>
    </>
  );
}

function TrustPill({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-slate-900">{title}</div>
      <div className="mt-2 text-[12px] leading-6 text-slate-600">{body}</div>
    </div>
  );
}

function WandsworthProjectShowcase({ project, id, heading, status, detail, serviceLabel, initialIndex }: { project: CaseStudy; id: string; heading: string; status: string; detail: string; serviceLabel: string; initialIndex: number }) {
  const gallery = project.galleryImages ?? [];
  const [index, setIndex] = useState(Math.min(initialIndex, Math.max(gallery.length - 1, 0)));
  const active = gallery[index];
  const href = `/case-studies/${project.slug}`;
  return (
    <article id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-16 overflow-hidden rounded-2xl border border-[#cbded9] bg-white shadow-sm">
      <div className="border-b border-[#e0e8e4] bg-[#f4f8f7] p-5 sm:p-6">
        <p className="text-xs font-bold text-emerald-800">{status} · {project.decisionDate}</p>
        <h3 id={`${id}-heading`} className="mt-2 text-xl font-bold text-[#172b39] sm:text-2xl">{heading}</h3>
        <p className="mt-2 text-sm leading-6 text-slate-700">{detail}</p>
        <div className="mt-4 rounded-xl border border-[#cbded9] bg-white p-4">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#236f7b]">Independent planning evidence</p>
          <p className="mt-1 text-sm font-semibold text-[#172b39]">{project.authority} · {project.reference}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.councilApplicationUrl && <a href={project.councilApplicationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-lg bg-[#236f7b] px-4 py-3 text-sm font-bold text-white hover:bg-[#194e5b]">View council planning documents ↗</a>}
            <Link href={href} className="inline-flex items-center rounded-lg border border-[#236f7b] bg-white px-4 py-3 text-sm font-bold text-[#236f7b]">Open full WEDRAWPLANS case study →</Link>
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-600">Opens the specific council application record in a new tab. Select Documents to see the decision notice and submitted plans.</p>
        </div>
      </div>
      {project.slug === SISTOVA_SLUG && <div className="px-4 pt-5 sm:px-6">
        <h4 className="text-base font-bold text-[#172b39]">Before &amp; after — original 3D architectural design</h4>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <SistovaDrawingExtract x={96} y={77} width={1102} height={881} alt="Existing house before the Sistova Road side and rear extension" />
            <figcaption className="px-3 py-2 text-sm font-semibold text-slate-700">Existing house</figcaption>
          </figure>
          <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <SistovaDrawingExtract x={1283} y={77} width={1101} height={881} alt="Approved proposed side and rear extension at Sistova Road showing new rooflights and glazing" />
            <figcaption className="px-3 py-2 text-sm font-bold text-[#236f7b]">Approved proposed design</figcaption>
          </figure>
        </div>
        <p className="mt-2 text-xs text-slate-600">Enlarged extracts from the original WEDRAWPLANS drawing sheet, not photographs of a completed build.</p>
      </div>}
      {active && <div className="p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p aria-live="polite" className="text-sm font-semibold text-[#172b39]">{index + 1} of {gallery.length} · {active.caption}</p>
          <div className="flex gap-2">
            <button type="button" onClick={() => setIndex((index + gallery.length - 1) % gallery.length)} aria-label="Previous drawing" className="rounded-full border border-[#cbded9] px-4 py-2 font-semibold text-[#236f7b]">‹</button>
            <button type="button" onClick={() => setIndex((index + 1) % gallery.length)} aria-label="Next drawing" className="rounded-full border border-[#cbded9] px-4 py-2 font-semibold text-[#236f7b]">›</button>
          </div>
        </div>
        <a href={active.src} target="_blank" rel="noopener noreferrer" className="mt-3 block overflow-hidden rounded-xl border border-slate-200 bg-white">
          <Image src={active.src} alt={active.alt} width={1440} height={1018} sizes="(max-width: 768px) 100vw, 960px" className="block h-auto w-full object-contain" loading="lazy" />
        </a>
        <p className="mt-2 text-xs text-slate-600">Original architectural drawing. Select to enlarge; proposed design, not a completed building.</p>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-2" aria-label="Select drawing">
          {gallery.map((drawing, i) => <button key={drawing.src} type="button" aria-label={drawing.caption} aria-pressed={i === index} onClick={() => setIndex(i)} className={`w-28 shrink-0 rounded-lg border p-1 text-left text-xs ${i === index ? "border-[#236f7b] bg-[#f4f8f7] font-bold" : "border-slate-200 bg-white"}`}>
            <Image src={drawing.src} alt="" width={180} height={127} sizes="110px" loading="lazy" className="h-16 w-full rounded object-contain" />
            <span className="block px-1 py-1">Drawing {i + 1}</span>
          </button>)}
        </div>
      </div>}
      <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 p-5 sm:p-6">
        <Link href={href} className="rounded-full bg-[#236f7b] px-5 py-3 text-sm font-bold text-white hover:bg-[#194e5b]">View full case study &amp; all drawings →</Link>
        {project.councilApplicationUrl && <a href={project.councilApplicationUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#236f7b] underline underline-offset-4">View official council record</a>}
        <Link href={project.relatedService} className="text-sm font-semibold text-[#236f7b] underline underline-offset-4">{serviceLabel}</Link>
        <p className="w-full text-xs leading-5 text-slate-600">The recorded planning outcome applies to this proposal only. Building Regulations approval and construction are separate.</p>
      </div>
    </article>
  );
}

function SistovaDrawingExtract({ x, y, width, height, alt }: { x: number; y: number; width: number; height: number; alt: string }) {
  return <div className="relative w-full overflow-hidden bg-white" style={{ aspectRatio: `${width}/${height}` }}>
    <Image src={SISTOVA_HERO} alt={alt} width={2480} height={1752} unoptimized loading="lazy" style={{ position: "absolute", maxWidth: "none", width: `${2480 / width * 100}%`, height: "auto", left: `${-x / width * 100}%`, top: `${-y / height * 100}%` }} />
  </div>;
}
