import { BarnetProjectConnections } from "../../components/BarnetProjectConnections";
import { createFaqPageSchema } from "../../lib/faqSchema";
import { businessReference } from "../../data/businessSchema";
import GrangeRoadPromo from "../../components/GrangeRoadPromo";
import BoroughIntentCapture from "../../components/BoroughIntentCapture";
import BarnetCombinedExtensionPromo from "../../components/BarnetCombinedExtensionPromo";
import BoroughMasterHero, { BoroughMasterHeader } from "../../components/BoroughMasterHero";
import React, { useMemo } from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { submitBoroughLead } from "../../lib/submitBoroughLead";
import ServiceInternalLinks from "../../components/ServiceInternalLinks";

import BarnetApprovalSamples from "../../components/BarnetApprovalSamples";
const PHONE_DISPLAY = "020 3654 8508";
const PHONE_LINK = "tel:+442036548508";
const EMAIL = "info@wedrawplans.com";
const EMAIL_LINK = "mailto:info@wedrawplans.com";
const WHATSAPP_LINK =
  "https://wa.me/442036548508?text=Hello%20WEDRAWPLANS%2C%20I%20would%20like%20a%20quote%20for%20plans%20in%20Barnet";
const GOOGLE_BUSINESS_PROFILE_LINK = "https://share.google/D3KId64vHtHSKPALr";

const BARNET_TITLE = "House Extension & Planning Drawings in Barnet | WEDRAWPLANS";
const BARNET_DESCRIPTION = "Fixed-fee planning drawings for house extensions and loft conversions in Barnet, plus separate Building Regulations drawing packs. Request a written quote.";

const BARNET_EXTENSION_ELEVATIONS = "/images/case-studies/leicester-road-barnet-combined-extension/01-planning-existing-proposed-side-elevations.webp";
const BARNET_TECHNICAL_DRAWING = "/images/case-studies/leicester-road-barnet-combined-extension/06-building-regulations-plan-services-u-values.webp";
const BARNET_MAP_IMAGE = "/images/barnet-area-map.jpg";

const BARNET_HOMEOWNER_EXAMPLES = [
  {
    title: "Leicester Road, Barnet: rear extension",
    outcome: "Planning prior approval granted",
    href: "/case-studies/leicester-road-barnet-rear-extension-planning-building-regulations-structural",
    image: BARNET_EXTENSION_ELEVATIONS,
    alt: "Existing and proposed side elevations from the Leicester Road rear extension planning drawings",
    body: "Compare the existing and proposed elevations for a four-metre single-storey rear extension. The case study also shows a separate preliminary Building Regulations drawing pack.",
  },
  {
    title: "The Reddings, Mill Hill: completed home extension",
    outcome: "Completed project",
    href: "/case-studies/the-reddings-mill-hill-extension-basement-loft",
    image: "/images/case-studies/the-reddings/public-sheets/full-sheet-02.webp",
    alt: "Public WEDRAWPLANS proposed ground-floor drawing for The Reddings in Mill Hill",
    body: "See how the extension, basement and loft were planned, compare original architectural drawings and view the completed home.",
  },
  {
    title: "Reddings Close, Mill Hill: loft conversion",
    outcome: "Lawful Development Certificate granted",
    href: "/case-studies/reddings-close-mill-hill-lawful-loft",
    image: null,
    alt: "",
    body: "Barnet granted a certificate for a hip-to-gable roof alteration, rear dormer and three front rooflights. See why the lawful development route was used for that proposal.",
  },
] as const;

const LOCAL_PROJECTS = [
  { slug: "tithe-walk-mill-hill-loft-conversion", title: "Tithe Walk loft conversion" },
  { slug: "deans-way-edgware-lawful-loft", title: "Deans Way loft conversion" },
  { slug: "station-road-hendon-side-extension", title: "Station Road side extension" },
  { slug: "sefton-avenue-mill-hill-prior-approval", title: "Sefton Avenue rear extension" },
  { slug: "dryfield-road-edgware-conservation-extension", title: "Dryfield Road conservation area extension" },
];

const FAQ_ITEMS = [
  {
    question: "Do I need planning permission for a house extension or loft conversion in Barnet?",
    answer:
      "It depends on your property, the design and any restrictions. Some houses have permitted development rights, but those rights can be limited by an earlier planning condition or an Article 4 direction. Flats and maisonettes do not have the same householder rights. Start with your postcode and project idea so we can check the planning history and local constraints before recommending a route.",
  },
  {
    question: "What is the difference between planning permission, a Lawful Development Certificate and prior approval?",
    answer:
      "Planning permission is a decision on a proposal that needs permission. A Lawful Development Certificate is formal confirmation that the specific proposal or existing work is lawful; it is not planning permission. Some larger rear extensions to houses may follow a separate prior approval process under permitted development. The right route depends on the property and design, and the decision on a nearby property does not settle yours.",
  },
  {
    question: "Can I extend a property in a Barnet conservation area or an Article 4 area?",
    answer:
      "Possibly, but the limits can be different. We check the property's designation, any relevant Article 4 direction and earlier planning conditions. Extensions or roof changes on a sensitive site can need more detail on the effect on the street, roof shape, materials and neighbours. Listed buildings can also need listed building consent, which is separate from planning permission.",
  },
  {
    question: "What does the £750 starting price include?",
    answer:
      "From £750 includes a measured site survey and planning drawings for qualifying straightforward single-storey extensions and loft conversions in Barnet. Your written quote sets out the plans, elevations and any submission support included. Council application fees, structural calculations and technical Building Regulations drawings are separate where required.",
  },
  {
    question: "Do I need existing drawings or a measured survey before asking for a quote?",
    answer:
      "No drawings are needed to ask for a quote. Send your postcode and a short description of what you want to build or change. Existing plans or photos are helpful but optional. If your project qualifies for the £750 starting package, the measured site survey is included.",
  },
  {
    question: "Do I still need Building Regulations drawings after planning permission or a lawful development certificate?",
    answer:
      "Planning and Building Regulations are separate. A planning decision or certificate does not confirm that the design meets Building Regulations. A separate technical drawing pack can cover matters such as drainage, insulation, fire safety, structure and construction details. If structural calculations or a Building Control application are needed, we explain what is separately required.",
  },
  {
    question: "Can you submit my drawings to Barnet Council?",
    answer:
      "We can quote for preparing the chosen planning submission as well as the drawings. If submission and liaison are in the scope, we set that out in writing so you know who submits and handles queries. Barnet Council decides the application; preparing or submitting the drawings does not guarantee permission.",
  },
  {
    question: "What usually affects the design of a rear extension or loft conversion?",
    answer:
      "For a rear extension we look at the existing layout, boundaries, height, roof form and the relationship to neighbouring homes. For a loft conversion we also look at headroom, stair position, roof shape and the position of dormers or rooflights. Checking these early helps distinguish a workable layout from a proposal that may need a different design or planning route.",
  },
  {
    question: "Which parts of Barnet do you cover?",
    answer:
      "We prepare drawings across the borough, including Finchley, Hendon, Mill Hill, Edgware and High Barnet. Send the postcode because the property's planning history and local restrictions matter more than the area name alone.",
  },
];

const faqJson = createFaqPageSchema(FAQ_ITEMS);

export default function BarnetAreaPage() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    await submitBoroughLead(e, { boroughName: "Barnet" });
  }

  function scrollToForm() {
    const el = document.getElementById("barnet-quote");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const serviceJson = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Architectural drawings in Barnet",
      provider: businessReference,
      url: "https://www.wedrawplans.co.uk/areas/barnet",
      image: "https://www.wedrawplans.co.uk" + BARNET_EXTENSION_ELEVATIONS,
      areaServed: [
        "Barnet",
        "Finchley",
        "Hendon",
        "Golders Green",
        "Mill Hill",
        "Colindale",
        "Burnt Oak",
        "Whetstone",
        "Totteridge",
        "High Barnet",
        "New Barnet",
        "East Barnet",
        "Friern Barnet",
        "Chipping Barnet",
      ],
      description: BARNET_DESCRIPTION,
    }),
    []
  );

  return (
    <>
      <Head>
        <title>{BARNET_TITLE}</title>
        <meta name="description" content={BARNET_DESCRIPTION} />
        <meta
          name="keywords"
          content="architectural drawings Barnet, extension drawings Barnet, loft conversion drawings Barnet, planning drawings Barnet, building regulation drawings Barnet, Barnet side extension drawings, Finchley extension drawings, Hendon loft drawings, Mill Hill planning drawings, Barnet HMO drawings, Barnet new build drawings"
        />
        <link rel="canonical" href="https://www.wedrawplans.co.uk/areas/barnet" />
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
        <BoroughMasterHeader boroughName={"Barnet"} />

        <main>
          <BoroughMasterHero includesMeasuredSurvey boroughName="Barnet" formId="barnet-quote" headline="Architectural Drawings in Barnet for Extensions, Lofts, Outbuildings, HMOs and Building Regs" featuredDrawing={{
            src: "/assets/sunbury-combined/combined-proposed-poster.webp",
            alt: "WEDRAWPLANS proposed rear design for the Sunbury Avenue extension in Mill Hill, Barnet",
            href: "/case-studies/sunbury-avenue-mill-hill-side-rear-extension",
            title: "See the proposed design · Sunbury Avenue, Mill Hill",
            label: "Featured Barnet case study",
            width: 1152,
            height: 648,
          }} />

          <nav aria-label="Barnet project showcase" className="border-b border-[#dbe8e1] bg-white">
            <div className="mx-auto flex max-w-5xl flex-wrap gap-x-5 gap-y-2 px-4 py-3 text-[13px] font-semibold text-[#236b74] lg:px-6">
              <a href="#barnet-reddings-feature" className="underline underline-offset-4">See the featured home transformation</a>
              <a href="#barnet-approved-schemes" className="underline underline-offset-4">See approved schemes and council evidence</a>
            </div>
          </nav>

          <BarnetProjectConnections boroughPage />

          <section id="barnet-reddings-feature" aria-labelledby="barnet-reddings-heading" className="scroll-mt-24 border-y border-[#d8e5df] bg-[#f3f8f5] py-10 sm:py-14">
            <div className="mx-auto max-w-6xl px-4 lg:px-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ab655b]">
                  WEDRAWPLANS · Real completed project in Barnet
                </p>
                <span className="rounded-full border border-[#bddac8] bg-[#e4f4e9] px-3 py-1.5 text-[11px] font-bold text-[#236447]">
                  ✓ Planning permission &amp; lawful-development certificate secured
                </span>
              </div>
              <h2 id="barnet-reddings-heading" className="mt-3 max-w-4xl text-[26px] font-semibold leading-tight tracking-tight text-[#203f44] sm:text-[34px]">
                The Reddings, Mill Hill — a real house transformation
              </h2>
              <p className="mt-3 max-w-4xl text-[14px] leading-7 text-[#506a6f] sm:text-[15px]">
                A major Barnet home-improvement project combining front, side and rear extensions with basement accommodation,
                alongside a separately certified hip-to-gable roof enlargement and rear dormer.
                Explore the original WEDRAWPLANS animation, before-and-after photography and architectural drawing examples.
              </p>

              <div className="mt-7 grid items-stretch gap-4 lg:grid-cols-[minmax(0,1.13fr)_minmax(0,.87fr)] lg:gap-6">
                <div className="overflow-hidden rounded-[18px] border border-[#d9e4df] bg-white shadow-[0_12px_30px_rgba(31,68,71,.06)]">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e8eeea] px-4 py-3">
                    <h3 className="text-[13px] font-semibold text-[#2b5359]">Original architectural design animation</h3>
                    <span className="text-[10px] font-semibold uppercase tracking-[.12em] text-[#718386]">The Reddings · NW7</span>
                  </div>
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    controlsList="nodownload noremoteplayback"
                    disablePictureInPicture
                    poster="/images/case-studies/the-reddings/3d-aerial.jpg"
                    onContextMenu={(event) => event.preventDefault()}
                    className="aspect-video w-full bg-[#13282c] object-contain"
                    aria-label="Original WEDRAWPLANS design animation for The Reddings, Mill Hill"
                  >
                    <source src="/videos/barnet-planning-project.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                  <p className="px-4 py-3 text-[12px] leading-6 text-[#60777b]">
                    A visual introduction to this Barnet project, followed by the real completed photographs and architectural drawings below.
                  </p>
                </div>

                <div className="flex flex-col justify-between rounded-[18px] border border-[#d9e4df] bg-white p-5 shadow-[0_12px_30px_rgba(31,68,71,.06)] sm:p-6">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[.15em] text-[#a36e61]">Approved project · 2019</p>
                    <h3 className="mt-2 text-[22px] font-semibold leading-snug text-[#25464a]">
                      From an existing home to a multi-level extension scheme
                    </h3>
                    <p className="mt-3 text-[13px] leading-7 text-[#536d72]">
                      Barnet granted permission for part single- and part two-storey front, side and rear extensions,
                      replacement of the existing garage and creation of a basement level. The separate lawful-development
                      certificate covers the loft and roof alterations, including a rear dormer and Juliette balcony.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 text-[11px] font-semibold text-[#345f64]">
                      {["House extensions", "Basement", "Loft enlargement", "Real drawing examples"].map((label) => (
                        <span key={label} className="rounded-full border border-[#dceae2] bg-[#f3f8f5] px-3 py-1.5">{label}</span>
                      ))}
                    </div>
                    <p className="mt-4 text-[11px] leading-5 text-[#6b7c80]">
                      London Borough of Barnet · 18/7533/HSE · 18/4693/192
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link href="/case-studies/the-reddings-mill-hill-extension-basement-loft" className="rounded-full bg-[#246b76] px-5 py-3 text-center text-[13px] font-bold text-white transition hover:bg-[#18515a]">
                      Explore the complete project →
                    </Link>
                    <button type="button" onClick={scrollToForm} className="rounded-full border border-[#a9cbc8] bg-white px-5 py-3 text-center text-[13px] font-bold text-[#286c74] hover:bg-[#f0f7f4]">
                      Get your fixed-fee quote
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#a16d62]">The completed transformation</p>
                    <h3 className="mt-1 text-[22px] font-semibold text-[#274b4f] sm:text-[26px]">Before &amp; after — The Reddings</h3>
                  </div>
                  <span className="text-[11px] font-medium text-[#638084]">Real project photography · Mill Hill</span>
                </div>
                <div className="grid grid-cols-2 gap-3 sm:gap-5">
                  {[
                    { label: "BEFORE", title: "The original house", src: "/images/case-studies/the-reddings/before-20261102.jpg", alt: "The Reddings in Mill Hill before the extension and alterations" },
                    { label: "AFTER", title: "The completed transformation", src: "/images/case-studies/the-reddings/after.jpg", alt: "The Reddings completed house project in Mill Hill" },
                  ].map((photo) => (
                    <figure key={photo.label} className="overflow-hidden rounded-[17px] border border-[#d9e5e0] bg-white shadow-[0_10px_25px_rgba(26,64,66,.055)]">
                      <div className="flex items-center justify-between gap-2 border-b border-[#e7eeeb] px-3 py-2.5 sm:px-5">
                        <span className={"rounded-md px-2.5 py-1 text-[10px] font-extrabold tracking-[.13em] " + (photo.label === "AFTER" ? "bg-[#dcf0e5] text-[#206c4a]" : "bg-[#e7edef] text-[#42646d]")}>{photo.label}</span>
                        <span className="hidden text-[11px] font-semibold text-[#6c8487] sm:inline">THE REDDINGS · NW7</span>
                      </div>
                      <div className="relative aspect-[4/3] bg-[#e8efeb]">
                        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 48vw, 45vw" className="pointer-events-none object-cover" draggable={false} />
                      </div>
                      <figcaption className="px-3 py-3 text-[12px] font-semibold text-[#385a5d] sm:px-5 sm:text-[14px]">{photo.title}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>

              <div className="mt-8 overflow-hidden rounded-[19px] border border-[#d9e5df] bg-white px-4 py-5 shadow-[0_10px_28px_rgba(25,64,67,.045)] sm:px-6">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#a16d62]">WEDRAWPLANS planning and technical drawing examples</p>
                    <h3 className="mt-1 text-[22px] font-semibold text-[#274b4f] sm:text-[27px]">Original plans &amp; elevations</h3>
                    <p className="mt-2 max-w-2xl text-[13px] leading-6 text-[#657a7e]">
                      Explore how WEDRAWPLANS coordinated floor plans, roof design, elevations and Building Regulations details for this substantial Mill Hill home improvement project. Review the full case study to see the architectural drawings and associated planning outcomes.
                    </p>
                  </div>
                  <Link href="/case-studies/the-reddings-mill-hill-extension-basement-loft#project-drawings" className="rounded-full border border-[#a8cdc9] px-4 py-2.5 text-[12px] font-bold text-[#2b7079] hover:bg-[#edf7f2]">
                    View all 12 drawings →
                  </Link>
                </div>
                <div className="mt-5 grid grid-cols-3 gap-2.5 sm:gap-4">
                  {[
                    { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-02.webp", title: "Drawing 1", desc: "Proposed ground floor" },
                    { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-07.webp", title: "Drawing 2", desc: "Proposed elevations" },
                    { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-06.webp", title: "Drawing 3", desc: "Roof plan & section" },
                  ].map((drawing) => (
                    <Link href="/case-studies/the-reddings-mill-hill-extension-basement-loft#project-drawings" key={drawing.src} className="group overflow-hidden rounded-[12px] border border-[#dfe9e5] bg-[#f8faf8] transition hover:border-[#91bbb5]">
                      <div className="relative aspect-[4/3] bg-white p-2">
                        <Image src={drawing.src} alt={"Complete original WEDRAWPLANS drawing: " + drawing.desc} fill sizes="(max-width: 768px) 32vw, 22vw" className="pointer-events-none object-contain p-2 sm:p-3" draggable={false} />
                      </div>
                      <div className="border-t border-[#e4ece8] px-2 py-2 sm:px-4 sm:py-3">
                        <p className="text-[11px] font-bold text-[#2a5e63] sm:text-[13px]">{drawing.title}</p>
                        <p className="mt-1 hidden text-[11px] text-[#6b8084] sm:block">{drawing.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#edf6f0] px-4 py-3">
                  <p className="text-[12px] font-semibold leading-5 text-[#376958]">
                    Planning approval and lawful-development certificate secured in Barnet.
                  </p>
                  <Link href="/case-studies/the-reddings-mill-hill-extension-basement-loft" className="text-[12px] font-bold text-[#1e7178] underline underline-offset-4">
                    Explore the Mill Hill project and drawings →
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <BarnetApprovalSamples />

          <section className="border-b border-slate-200 bg-white py-10">
            <div className="mx-auto max-w-5xl px-4 lg:px-6">
              <h2 className="text-center text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                Barnet single storey rear extension before and after
              </h2>

              <p className="mx-auto mt-3 max-w-3xl text-center text-[13px] leading-7 text-slate-700">
                A Barnet EN5 project showing the existing house and the approved proposed rear extension,
                helping homeowners clearly understand how the space transforms before construction begins.
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <HoverPreviewVideo
                  src="/videos/barnet-en5-existing.mp4"
                  title="Existing house view"
                  description="The original rear layout before extension, showing the existing condition and limitations prior to design and planning."
                />

                <HoverPreviewVideo
                  src="/videos/barnet-en5-proposed.mp4"
                  title="Proposed extension view"
                  description="The approved rear extension design, showing improved internal space, garden connection and overall layout transformation."
                />
              </div>

              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="rounded-full bg-[#64b7c4] px-6 py-2.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm hover:bg-[#4da4b4]"
                >
                  Request drawing fees instantly
                </button>
              </div>
            </div>
          </section>

          <section id="barnet-garden-care-outbuilding" aria-labelledby="barnet-garden-care-heading" className="border-y border-[#d7e7df] bg-[#f0f8f3] py-10 sm:py-14">
            <div className="mx-auto grid max-w-6xl items-center gap-7 px-4 md:grid-cols-[minmax(0,1.12fr)_minmax(0,.88fr)] lg:px-6">
              <Link href="/case-studies/sunbury-avenue-mill-hill-accessible-garden-care-outbuilding" className="block overflow-hidden rounded-[18px] border border-[#d3e3da] bg-white shadow-[0_15px_35px_rgba(28,75,73,.08)]" aria-label="Explore the Sunbury Avenue ancillary garden care outbuilding case study">
                <div className="relative aspect-[16/9] w-full bg-[#f4f8f4]">
                  <Image src="/images/case-studies/sunbury-avenue-barnet-accessible-garden-outbuilding/garden-care-visualisation.webp" alt="Architectural visualisation of an accessible single-storey garden care building in Mill Hill" fill sizes="(max-width: 768px) 100vw, 54vw" className="pointer-events-none object-contain" draggable={false} />
                </div>
              </Link>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[.16em] text-[#26745c]">Barnet Council · Certificate of Lawfulness granted · March 2026</p>
                <h2 id="barnet-garden-care-heading" className="mt-3 text-[25px] font-semibold leading-tight text-[#23494e] sm:text-[30px]">An accessible garden outbuilding designed for everyday support</h2>
                <p className="mt-4 text-[13px] leading-7 text-[#546f72]">
                  This approved Mill Hill proposal demonstrates how a rear garden building can be carefully designed around
                  wheelchair access, a treatment area and an accessible wet room while remaining ancillary to the main home.
                  WEDRAWPLANS developed the architectural drawing package and secured a Section 192 Certificate of Lawfulness
                  under Class E permitted development.
                </p>
                <p className="mt-3 text-[12px] leading-6 text-[#617b7b]">Reference 26/0062/192 · Maximum proposed height 2.5 m · A project-specific lawfulness determination, not permission for a separate dwelling.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/case-studies/sunbury-avenue-mill-hill-accessible-garden-care-outbuilding" className="inline-flex rounded-full bg-[#246e74] px-5 py-3 text-[12px] font-bold text-white hover:bg-[#195961]">View the garden outbuilding case study</Link>
                  <Link href="/garden-room-outbuilding-plans" className="inline-flex rounded-full border border-[#a9cec0] bg-white px-5 py-3 text-[12px] font-semibold text-[#246b6f]">Garden studio &amp; outbuilding services</Link>
                </div>
              </div>
            </div>
          </section>

          <section aria-labelledby="barnet-hmo-feature-heading" className="border-y border-[#d8e7de] bg-[#f0f8f3] py-10 sm:py-14">
            <div className="mx-auto grid max-w-6xl items-center gap-7 px-4 md:grid-cols-[minmax(0,1.12fr)_minmax(0,.88fr)] lg:px-6">
              <Link href="/case-studies/sevington-road-hendon-seven-bedroom-hmo-planning-approval" className="block overflow-hidden rounded-[18px] border border-[#dae5df] bg-white shadow-[0_15px_32px_rgba(24,69,64,.08)]" aria-label="View seven-bedroom HMO approval in Hendon">
                <div className="relative aspect-[3309/2339]">
                  <Image src="/images/case-studies/sevington-road-hendon-seven-bedroom-hmo/approved-proposed-p03-rev-c.webp" alt="Original approved floor plans from WEDRAWPLANS' seven-bedroom HMO conversion in Hendon" fill sizes="(max-width: 768px) 100vw, 54vw" className="pointer-events-none object-contain" draggable={false}/>
                </div>
              </Link>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.16em] text-[#26755b]">Barnet planning decision · 6 December 2018</p>
                <h2 id="barnet-hmo-feature-heading" className="mt-3 text-[25px] font-semibold leading-tight text-[#294c50] sm:text-[31px]">Seven-bedroom HMO approved in West Hendon</h2>
                <p className="mt-4 text-[13px] leading-7 text-[#557174]">
                  A former single-family home was granted full planning permission for conversion to a seven-bedroom
                  House in Multiple Occupation. The council assessed the WEDRAWPLANS layouts alongside location,
                  room standards, transport access, neighbours, parking and noise, imposing conditions including a
                  maximum of 13 occupants.
                </p>
                <p className="mt-3 text-[12px] leading-6 text-[#657d7d]">Planning reference 18/5641/FUL · Historic planning consent, distinct from HMO licensing and Building Regulations approval.</p>
                <div className="mt-5 flex flex-wrap gap-3">
                  <Link href="/case-studies/sevington-road-hendon-seven-bedroom-hmo-planning-approval" className="inline-flex rounded-full bg-[#276f76] px-5 py-3 text-[12px] font-bold text-white hover:bg-[#195961]">Explore the HMO case study</Link>
                  <Link href="/hmo-planning-drawings" className="inline-flex rounded-full border border-[#abd0c0] bg-white px-5 py-3 text-[12px] font-semibold text-[#246b6c]">HMO planning drawings &amp; quotes</Link>
                </div>
              </div>
            </div>
          </section>

          <ServiceInternalLinks boroughName="Barnet" />



          <section className="border-b border-slate-200 bg-white py-10">
            <div className="mx-auto max-w-5xl space-y-10 px-4 lg:px-6">
              <div className="grid items-start gap-10 md:grid-cols-[1.25fr,0.95fr]">
                <div className="space-y-4">
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                    Architectural drawing services in Barnet
                  </h2>

                  <p className="text-[13px] leading-7 text-slate-700">
                    WEDRAWPLANS deliver planning drawings and technical packs for Barnet homeowners and property
                    developers. We design and draw single storey and double storey house extensions, side return and
                    wraparound extensions, loft conversions, garage conversions, internal reconfiguration, outbuildings,
                    HMOs and small residential schemes. Every package is structured to reduce delays, improve approval
                    confidence, and give builders clear information to price and build accurately.
                  </p>

                  <p className="text-[13px] leading-7 text-slate-700">
                    If you are searching for architectural drawings in Barnet for a house extension, loft conversion,
                    side extension, new build or planning application, WEDRAWPLANS provide a complete service from
                    measured survey through to planning submission and Building Regulation drawings. Our work is
                    tailored to Barnet planning expectations, increasing the likelihood of approval while delivering
                    practical layouts for everyday living.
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
                        Built for Barnet homeowners
                      </div>
                      <ul className="mt-3 list-disc space-y-1 pl-5 text-[13px] text-slate-700">
                        <li>Fixed fee quote with deliverables listed</li>
                        <li>Survey within 48 hours where possible</li>
                        <li>Barnet specific planning route guidance</li>
                        <li>WhatsApp updates if you prefer</li>
                        <li>Clear next steps after every stage</li>
                        <li>Support until submission is complete</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="space-y-6">
                  <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md">
                    <Image
                      src={BARNET_TECHNICAL_DRAWING}
                      alt="Preliminary Building Regulations plan with service layouts for the Leicester Road rear extension"
                      width={1600}
                      height={1000}
                      className="h-56 w-full bg-[#f7faf8] object-contain"
                    />
                    <div className="space-y-2 p-5">
                      <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                        Technical drawings builders can price from
                      </h3>
                      <p className="text-[13px] leading-7 text-slate-700">
                        This preliminary Leicester Road sheet shows the layout, services and insulation notes for a
                        rear extension. Technical drawings are a separate stage from planning drawings, with
                        structural checks coordinated where the project requires them.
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
                      src={BARNET_EXTENSION_ELEVATIONS}
                      alt="WEDRAWPLANS rear extension planning sheet comparing existing and proposed side elevations in Barnet"
                      width={1600}
                      height={1000}
                      className="h-56 w-full object-contain"
                    />
                    <div className="space-y-2 p-5">
                      <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                        Local streets and housing context
                      </h3>
                      <p className="text-[13px] leading-7 text-slate-700">
                        WEDRAWPLANS planning sheet showing the existing and proposed side elevations for a Barnet rear extension.
                        We tailor every drawing package around Barnet&apos;s specific residential character, local streetscapes,
                        and council planning policies to give your application the strongest path to approval.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <section aria-labelledby="barnet-homeowner-projects" className="space-y-4">
                <h2 id="barnet-homeowner-projects" className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                  Barnet house extensions and lofts: drawings and decisions
                </h2>
                <p className="max-w-3xl text-[13px] leading-7 text-slate-700">
                  See what the drawings show and which route applied to each home. The same route may not suit another property.
                </p>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {BARNET_HOMEOWNER_EXAMPLES.map((project) => (
                    <Link key={project.href} href={project.href} className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm transition hover:border-[#91bbb5]">
                      {project.image ? (
                        <div className="relative h-44 w-full bg-[#f5f9f7]">
                          <Image src={project.image} alt={project.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain p-2" />
                        </div>
                      ) : null}
                      <div className="flex grow flex-col gap-2 p-5">
                        <span className="text-[11px] font-semibold uppercase tracking-wide text-[#89605a]">{project.outcome}</span>
                        <h3 className="text-[15px] font-semibold text-slate-900">{project.title}</h3>
                        <p className="text-[13px] leading-6 text-slate-700">{project.body}</p>
                        <span className="mt-auto pt-2 text-[12px] font-semibold text-[#246b76]">View the case study →</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              <div className="space-y-5">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                  Proven Planning Success Across the London Borough of Barnet
                </h2>

                <p className="text-[13px] text-slate-700">
                  Our Barnet portfolio demonstrates WEDRAWPLANS' experience preparing architectural drawings and planning submissions for house extensions, loft conversions, outbuildings, HMOs and new-build projects. Explore approved designs, locally relevant planning decisions and coordinated technical drawings for residential properties across the borough.
                </p>

                <ul className="grid gap-2 sm:grid-cols-2">
                  {LOCAL_PROJECTS.map((project) => (
                    <li key={project.slug}>
                      <Link href={`/case-studies/${project.slug}`} className="inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-[#23727b] underline-offset-4 hover:underline">
                        {project.title} <span aria-hidden="true">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <div className="grid gap-6 md:grid-cols-3">
                  <ProofCard
                    title="Full Residential &amp; Development Scope"
                    body="Proven approval track record across single and double-storey rear extensions, loft conversions, outbuildings, HMOs, and new build schemes."
                  />
                  <ProofCard
                    title="Tailored to Barnet Streetscapes"
                    body="Drawings carefully designed around Barnet's suburban character, conservation areas, and local council validation rules."
                  />
                  <ProofCard
                    title="Seamless Progression to Build"
                    body="By combining planning strategy with full Building Regulation technical packs and structural coordination, your project moves smoothly from council approval to site construction."
                  />
                </div>

                <div className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-5">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Larger residential developments and conversion schemes
                  </h3>
                  <p className="mt-2 text-[13px] leading-7 text-slate-700">
                    Alongside homeowner extensions and lofts, we support property developers and landlords across Barnet with flat conversions, HMO layouts, and multi-unit residential schemes from initial feasibility through to Building Control.
                  </p>
                  <div className="mt-4">
                    <Link
                      href="/new-build-plans"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-[13px] font-semibold text-slate-800 shadow-sm hover:bg-slate-900 hover:text-white"
                    >
                      View larger residential development work
                    </Link>
                  </div>
                </div>
              </div>

              <div className="grid gap-10 md:grid-cols-2">
                <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Barnet areas we cover
                  </h3>
                  <Image
                    src={BARNET_MAP_IMAGE}
                    alt="Map of Greater London with the borough of Barnet highlighted"
                    width={1684}
                    height={1130}
                    className="mb-3 rounded-xl object-cover"
                  />
                  <p className="text-[13px] text-slate-700">Drawings for the whole borough of Barnet, including:</p>
                  <div className="grid grid-cols-2 gap-2 text-[13px] text-slate-700">
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Finchley</li>
                      <li>Hendon</li>
                      <li>Mill Hill</li>
                      <li>Whetstone</li>
                      <li>Totteridge</li>
                      <li>High Barnet</li>
                    </ul>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Golders Green</li>
                      <li>Colindale</li>
                      <li>Burnt Oak</li>
                      <li>East Barnet</li>
                      <li>New Barnet</li>
                      <li>Friern Barnet</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Popular projects in Barnet
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-[13px] text-slate-700">
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Single storey rear extensions</li>
                      <li>Double storey rear extensions</li>
                      <li>Side and side return extensions</li>
                      <li>Loft conversions and dormers</li>
                      <li>Hip to gable loft conversions</li>
                    </ul>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Garage conversions</li>
                      <li>Outbuildings and garden rooms</li>
                      <li>Internal reconfiguration</li>
                      <li>Open plan kitchen and living spaces</li>
                      <li>Refurbishment and insulation upgrades</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                  What can affect permitted development in Barnet?
                </h2>

                <p className="text-[13px] text-slate-700">
                  The dimensions alone do not decide the planning route. We look at the original house, previous
                  additions, the proposal and any site-specific restrictions before advising which application fits.
                </p>

                <div className="grid gap-8 text-[13px] text-slate-700 md:grid-cols-3">
                  <div>
                    <h3 className="mb-2 font-semibold uppercase tracking-[0.14em] text-slate-900">
                      Rear extensions
                    </h3>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Depth, height, boundary distances and earlier additions affect eligibility</li>
                      <li>Some larger single-storey rear additions need prior approval; others need planning permission</li>
                      <li>Windows, levels and the relationship with adjoining homes influence the layout</li>
                      <li>Compare the existing and proposed footprint before confirming the design</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-2 font-semibold uppercase tracking-[0.14em] text-slate-900">
                      Loft conversions
                    </h3>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>The roof-volume allowance depends on your house type and can include earlier roof additions</li>
                      <li>Roof alterations facing a highway are subject to different limits</li>
                      <li>The position, opening height and glazing of side windows can matter</li>
                      <li>External materials should usually remain visually appropriate to the existing house</li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="mb-2 font-semibold uppercase tracking-[0.14em] text-slate-900">
                      Outbuildings
                    </h3>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>A garden room may be permitted development if the use and design qualify</li>
                      <li>Boundary distance, height, location and garden coverage all affect the assessment</li>
                      <li>An incidental garden room is not the same as a self-contained dwelling</li>
                      <li>We design around comfort, storage, natural light and realistic use</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid gap-10 md:grid-cols-2">
                <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Planning drawings for Barnet
                  </h3>
                  <p className="text-[13px] leading-7 text-slate-700">
                    Our Barnet planning drawings are set out for smooth validation and clear review. We make sure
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
                    Building regulation drawings for Barnet
                  </h3>
                  <p className="text-[13px] leading-7 text-slate-700">
                    Our Barnet building regs packs focus on buildability and compliance. They reduce site questions,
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
                  Local planning knowledge for Barnet projects
                </h2>
                <p className="text-[13px] leading-7 text-emerald-900">
                  Barnet includes family housing, established residential roads, conservation sensitivities in some
                  locations, and streets where context and proportion matter. We shape each scheme to suit local
                  character so approval confidence is as strong as possible while keeping the layout practical for
                  build cost, natural light and space gain.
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
                <p className="text-[13px] leading-7 text-slate-700">
                  Official guidance:{" "}
                  <a className="font-semibold text-[#246b76] underline" href="https://www.barnet.gov.uk/planning-and-building-control/planning-applications-and-permissions/do-i-need-planning-permission">Barnet planning rules</a>,{" "}
                  <a className="font-semibold text-[#246b76] underline" href="https://www.barnet.gov.uk/planning-and-building-control/planning-applications-and-permissions/do-i-need-planning-permission/article-4-directions-barnet">Barnet Article 4 directions</a>,{" "}
                  <a className="font-semibold text-[#246b76] underline" href="https://www.planningportal.co.uk/permission/responsibilities/planning-permission/lawful-development-certificates/">Lawful Development Certificates</a> and{" "}
                  <a className="font-semibold text-[#246b76] underline" href="https://www.barnet.gov.uk/planning-and-building-control/building-control/building-regulations-approval">Barnet Building Regulations approvals</a>.
                </p>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white md:flex-row md:items-center md:p-8">
                <div>
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                    Ready to start your project
                  </h2>
                  <p className="mt-2 text-[13px] text-slate-300">
                    Homeowners across Barnet choose WEDRAWPLANS for clear pricing, fast response and drawings that
                    are prepared with approval and construction in mind. Send your postcode and project details to
                    receive a fixed fee and the correct planning route for your property.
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
                Ready to move your Barnet project forward
              </h2>

              <p className="mt-3 text-[13px] text-slate-700">
                Share a few details and WEDRAWPLANS will reply with a clear fixed fee and suggested next steps for
                your Barnet extension, loft conversion, refurbishment, garage conversion, outbuilding, HMO or small
                development project.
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

        <BarnetCombinedExtensionPromo context="local" area="Barnet" />
        <GrangeRoadPromo context="local" />
          <BoroughIntentCapture slug="barnet" includesMeasuredSurvey />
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
                Building Regulations and small residential development projects across Barnet, Finchley, Hendon,
                Mill Hill and surrounding areas.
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

function ProofCard({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-900">{title}</div>
      <div className="mt-2 text-[13px] leading-7 text-slate-700">{body}</div>
    </div>
  );
}

function CaseMetric({ title, body }: { title: string; body: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 text-center shadow-sm">
      <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-900">{title}</div>
      <div className="mt-2 text-[12px] leading-6 text-slate-600">{body}</div>
    </div>
  );
}

function HoverPreviewVideo({
  src,
  title,
  description,
}: {
  src: string;
  title: string;
  description: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-black shadow-lg">
      <video
        controls
        muted
        playsInline
        preload="metadata"
        poster="/images/video-main-poster.jpg"
        className="h-full w-full object-cover"
        onMouseEnter={(e) => {
          e.currentTarget.play().catch(() => {});
        }}
        onMouseLeave={(e) => {
          e.currentTarget.pause();
          e.currentTarget.currentTime = 0;
        }}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="bg-white p-4">
        <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-900">
          {title}
        </h3>
        <p className="mt-2 text-[12px] leading-6 text-slate-700">{description}</p>
      </div>
    </div>
  );
}
