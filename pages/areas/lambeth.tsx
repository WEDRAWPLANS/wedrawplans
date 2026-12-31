import { createFaqPageSchema } from "../../lib/faqSchema";
import { getLondonAreaMetadata } from "../../data/londonAreas";
import { businessReference } from "../../data/businessSchema";
import BoroughIntentCapture from "../../components/BoroughIntentCapture";
import BoroughMasterHero, { BoroughMasterHeader } from "../../components/BoroughMasterHero";
import React from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { submitBoroughLead } from "../../lib/submitBoroughLead";
import ServiceInternalLinks from "../../components/ServiceInternalLinks";

import ApprovalEvidenceStrip from "../../components/ApprovalEvidenceStrip";
import LambethGaudenShowcase, { gaudenFeaturedDrawing } from "../../components/LambethGaudenShowcase";
import { caseStudies } from "../../data/caseStudies";
const gauden = caseStudies.find(project => project.slug === "gauden-road-clapham-conservation-extension");
const EMAIL = "info@wedrawplans.com";
const EMAIL_LINK = "mailto:info@wedrawplans.com";
const GOOGLE_BUSINESS_PROFILE_LINK = "https://share.google/D3KId64vHtHSKPALr";
const PHONE_DISPLAY = "020 3654 8508";
const PHONE_LINK = "tel:+442036548508";
const WHATSAPP_LINK =
  "https://wa.me/442036548508?text=Hello%20WEDRAWPLANS%2C%20I%20would%20like%20a%20quote%20for%20plans%20in%20Lambeth";

const areaMetadata = getLondonAreaMetadata("Lambeth");

const FAQ_ITEMS = [
  {
    question: "Do I need planning permission for a rear extension in Lambeth?",
    answer:
      "Not always. Many rear extensions in Lambeth can be carried out under permitted development. We confirm the correct route once we review your address and house type.",
  },
  {
    question: "Is Lambeth strict with loft conversions and extensions?",
    answer:
      "Lambeth can be stricter in conservation areas and on character streets, including parts of Clapham, Brixton and riverside locations. Clear drawings and a strong planning case help.",
  },
  {
    question: "How long does Lambeth Council take to decide?",
    answer:
      "Householder planning applications usually take around eight weeks after validation. Lawful Development Certificates are often around six to eight weeks, subject to workload and validation.",
  },
  {
    question: "Do you manage the full application to Lambeth Council?",
    answer:
      "Yes. We prepare drawings, complete forms, upload documents, submit to Lambeth Council and respond to planning officer queries.",
  },
  { question: "Can I extend or alter a flat or maisonette in Lambeth?", answer: "Flats and maisonettes do not have the same householder permitted development rights as houses. We check the property, planning history and proposal, and explain whether a full application and separate leaseholder or freeholder consent may be needed." },
  { question: "What drawings do I need for a Lambeth house extension?", answer: "The drawing pack normally includes existing and proposed floor plans, elevations, roof plans and sections where required, plus location and site information. We agree the drawings, supporting documents and submission scope for your property in writing." },
  { question: "Can you help if a planning application has previously been refused?", answer: "Yes. We review the refusal reasons, officer report, drawings and planning history before suggesting revisions. Gauden Road shows why matching materials, architectural detailing and neighbouring amenity matter. A new approval is not guaranteed." },
  { question: "What if my home is in a conservation area or subject to an Article 4 direction?", answer: "We check the specific address, designation, local guidance and planning history. Conservation areas can limit permitted development, and Article 4 directions can remove particular rights. We identify the appropriate route and supporting drawings before you instruct us." },
  { question: "Can I have a dormer loft conversion in Clapham, Brixton or Streatham?", answer: "It depends on whether the property is a house or flat, its existing roof, previous alterations and planning restrictions. We review the layout, roof form, appearance and neighbour considerations, and advise on the planning or certificate route." },
  { question: "Do I need separate Building Regulations drawings and structural calculations?", answer: "Planning permission and Building Regulations approval are different. After the planning stage we can prepare a technical drawing package and coordinate structural engineering where required, with separate scopes and fees agreed before instruction." },
  { question: "How much do architectural drawings cost in Lambeth?", answer: "Planning drawings start from £750 for suitable straightforward house extensions and loft conversions. Surveys, application fees, technical drawings and structural calculations are separate where required. Your written quotation confirms the actual scope." },
  { question: "What should I send for a fixed-fee quote?", answer: "Your property postcode and a short description of the proposed work are enough to get started. We can clarify the address, property type, planning route and survey requirements before setting out the next steps." },
];

const faqJson = createFaqPageSchema(FAQ_ITEMS);

export default function LambethAreaPage() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    await submitBoroughLead(e, { boroughName: "Lambeth" });
  }

  function scrollToForm() {
    const el = document.getElementById("lambeth-quote");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const serviceJson = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Architectural drawings in Lambeth",
    provider: businessReference,
    url: "https://www.wedrawplans.co.uk/areas/lambeth",
    image: "https://www.wedrawplans.co.uk/images/case-studies/gauden-road-clapham-conservation-extension/01-floor-plan-section.webp",
    areaServed: [
      "Lambeth",
      "Clapham",
      "Brixton",
      "Streatham",
      "Norwood",
      "Vauxhall",
      "Waterloo",
      "Kennington borders",
      "Herne Hill",
      "Stockwell",
      "Tulse Hill",
      "West Norwood",
    ],
    description:
      "Architectural drawing services in Lambeth for extensions, loft conversions, flat conversions, outbuildings and building regulation packs.",
  };

  return (
    <>
      <Head>
        <title>{areaMetadata.title}</title>
        <meta name="description" content={areaMetadata.description} />
        <link rel="canonical" href="https://www.wedrawplans.co.uk/areas/lambeth" />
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
        <BoroughMasterHeader boroughName={"Lambeth"} />

        <main>
          <BoroughMasterHero boroughName={"Lambeth"} formId={"lambeth-quote"} headline={"Loft conversion and house extension drawings in Lambeth"} featuredDrawing={gaudenFeaturedDrawing} />
          {gauden && <LambethGaudenShowcase project={gauden} />}

          <ServiceInternalLinks boroughName="Lambeth" />

<ApprovalEvidenceStrip
  slugs={["electric-avenue-brixton-shopfront"]}
  title="Approved conservation-area shopfront in Brixton"
  intro="The Electric Avenue project involved the reinstatement of a timber shopfront in the Brixton Conservation Area."
/>

          <section className="bg-white border-b border-slate-200 py-10">
            <div className="mx-auto max-w-5xl px-4 lg:px-6 space-y-10">
              <div className="grid md:grid-cols-[1.7fr,1.3fr] gap-10 items-start">
                <div className="space-y-4">
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                    Architectural drawing services in Lambeth
                  </h2>
                  <p className="text-[13px] text-slate-700">
                    WEDRAWPLANS provide full drawing packages for extensions, loft conversions, internal alterations, outbuildings and flat conversion projects across Lambeth.
                  </p>
                  <p className="text-[13px] text-slate-700">
                    We work throughout Clapham, Brixton, Streatham, Stockwell, Tulse Hill, West Norwood, Vauxhall, Waterloo and nearby streets.
                  </p>

                  <div className="flex flex-wrap gap-3 items-center">
                    <button
                      type="button"
                      onClick={scrollToForm}
                      className="rounded-full bg-[#64b7c4] px-5 py-2.5 text-white text-[13px] font-semibold uppercase tracking-[0.18em] hover:bg-[#4da4b4]"
                    >
                      Get a quick quote
                    </button>
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-slate-300 bg-white text-[13px] text-slate-800 hover:bg-slate-900 hover:text-white"
                    >
                      💬 Chat on WhatsApp
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-white shadow-md border border-slate-100 overflow-hidden">
                  <Image
                    src="/images/case-studies/gauden-road-clapham-conservation-extension/02-floor-roof-joist-plans.webp"
                    alt="Original WEDRAWPLANS Gauden Road floor plan and joist layouts"
                    width={800}
                    height={500}
                    className="object-contain w-full h-48 md:h-56 bg-[#f7f9f6]"
                  />
                  <div className="p-5 space-y-2">
                    <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                      Technical drawings builders can price from
                    </h3>
                    <p className="text-[13px] text-slate-700">
                      Clear floor plans, elevations, sections and notes, coordinated with structural design so builders and inspectors have what they need.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="rounded-2xl bg-white shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Lambeth areas we cover
                  </h3>
                  <Image
                    src="/images/lambeth-area.jpg"
                    alt="Lambeth brick houses with sash windows and front gardens"
                    width={800}
                    height={500}
                    className="rounded-xl object-cover mb-3"
                  />
                  <p className="text-[13px] text-slate-700">Drawings for the whole borough of Lambeth, including:</p>
                  <div className="grid grid-cols-2 gap-2 text-[13px] text-slate-700">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Clapham</li>
                      <li>Brixton</li>
                      <li>Stockwell</li>
                      <li>Herne Hill</li>
                      <li>Tulse Hill</li>
                      <li>Streatham</li>
                    </ul>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>West Norwood</li>
                      <li>Norwood</li>
                      <li>Vauxhall</li>
                      <li>Waterloo</li>
                      <li>Kennington borders</li>
                      <li>Riverside locations</li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl bg-white shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Popular projects in Lambeth
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-[13px] text-slate-700">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Rear and side return extensions</li>
                      <li>Wrap around and L shaped extensions</li>
                      <li>Loft conversions and dormers</li>
                      <li>Mansards in sensitive streets</li>
                      <li>Internal remodelling and knock throughs</li>
                    </ul>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Flat and maisonette conversions</li>
                      <li>Garden studios and outbuildings</li>
                      <li>Basement layouts and refurbishments</li>
                      <li>Change of use layouts</li>
                      <li>Small infill schemes</li>
                    </ul>
                  </div>
                  <Image
                    src="/images/case-studies/gauden-road-clapham-conservation-extension/03-proposed-rear-elevation.webp"
                    alt="Gauden Road original proposed rear elevation drawing"
                    width={800}
                    height={500}
                    className="rounded-xl object-contain mt-2 max-h-56 w-full bg-[#f7f9f6]"
                  />
                </div>
              </div>

              <div className="space-y-5">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                  Permitted development limits in Lambeth
                </h2>
                <p className="text-[13px] text-slate-700">
                  This is a simplified guide to common permitted development limits for houses, not flats or maisonettes. Final confirmation depends on your house type, location, previous development, conservation constraints and any Article 4 directions. See the <a href="https://www.lambeth.gov.uk/planning-building-control/planning-applications/find-out-if-you-need-planning-permission/permitted-development-rights-restrictions" target="_blank" rel="noopener noreferrer" className="font-semibold underline">Lambeth Council permitted development guidance</a>.
                </p>

                <div className="grid md:grid-cols-3 gap-8 text-[13px] text-slate-700">
                  <div>
                    <h3 className="font-semibold mb-2 uppercase tracking-[0.14em] text-slate-900">Rear extensions</h3>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Up to 3 m deep on attached houses</li>
                      <li>Up to 4 m on detached houses</li>
                      <li>Larger rear extensions up to 6 m (other houses) or 8 m (detached houses) may require prior approval if eligible</li>
                      <li>Maximum 4 m high for single storey</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 uppercase tracking-[0.14em] text-slate-900">Loft conversions</h3>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Up to 40 m³ additional roof space for terraced houses or 50 m³ for other houses, including previous roof enlargements</li>
                      <li>No enlargement beyond the principal roof slope facing a highway</li>
                      <li>Upper-floor side windows must meet obscure glazing and opening-height conditions</li>
                      <li>External materials to be similar</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 uppercase tracking-[0.14em] text-slate-900">Outbuildings</h3>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Maximum 2.5 m high within 2 m of a boundary</li>
                      <li>Cannot be used as a separate dwelling</li>
                      <li>Use must be incidental to the house</li>
                      <li>Qualifying additions must satisfy the 50% land coverage rule</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="rounded-2xl bg-white shadow-sm p-6 border border-slate-100 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Planning drawings for Lambeth
                  </h3>
                  <ul className="list-disc pl-4 space-y-1 text-[13px] text-slate-700">
                    <li>Existing and proposed floor plans</li>
                    <li>Existing and proposed elevations</li>
                    <li>Roof plans and key sections</li>
                    <li>Block plans and location plans</li>
                    <li>Drainage and construction notes</li>
                    <li>Design and access or heritage statements where needed</li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-white shadow-sm p-6 border border-slate-100 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Building regulation drawings for Lambeth
                  </h3>
                  <ul className="list-disc pl-4 space-y-1 text-[13px] text-slate-700">
                    <li>Structural layouts and coordination</li>
                    <li>Foundation and beam information</li>
                    <li>Fire safety and escape routes</li>
                    <li>Thermal build ups and insulation specs</li>
                    <li>Ventilation and extract positions</li>
                    <li>Drainage runs and manhole information</li>
                  </ul>
                </div>
              </div>

              <section aria-labelledby="lambeth-homeowner-drawings" className="rounded-2xl bg-emerald-50 border border-emerald-100 p-6 space-y-3">
                <h2 id="lambeth-homeowner-drawings" className="text-[18px] font-semibold leading-7 text-emerald-900">
                  Loft conversion and extension drawings for Lambeth homes
                </h2>
                <p className="text-[13px] leading-6 text-emerald-900">
                  For loft conversions in Brixton, Clapham and Streatham, the first step is to review the existing roof, house type and any local planning constraints. Existing and proposed roof plans, elevations and sections can explain a dormer, rooflights and the proposed changes clearly.
                </p>
                <p className="text-[13px] leading-6 text-emerald-900">
                  For rear and side extensions in Stockwell, Tulse Hill and West Norwood, drawings need to show the proposed depth, height, roof form and relationship to neighbouring buildings. We check whether a planning application or Lawful Development Certificate may be appropriate; permitted-development rights should not be assumed.
                </p>
                <p className="text-[13px] leading-6 text-emerald-900">
                  Explore our <a href="/loft-conversion-plans" className="font-semibold underline underline-offset-4">loft conversion drawing packages</a> or <a href="/extension-plans" className="font-semibold underline underline-offset-4">house extension plans</a>. Technical Building Regulations drawings and structural calculations are agreed separately where required.
                </p>
                <p className="text-[12px] leading-5 text-emerald-900">
                  Gauden Road is an approved residential extension in the Sibella Road Conservation Area. Electric Avenue is a separate Brixton conservation-area shopfront approval, not a residential loft or house extension.
                </p>
              </section>

              <section aria-labelledby="lambeth-local-projects" className="space-y-5">
                <h2 id="lambeth-local-projects" className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">House extension and loft conversion drawings across Lambeth</h2>
                <p className="text-[13px] leading-6 text-slate-700">Our approach starts with the actual house or flat, not just its postcode. For homeowners considering a larger kitchen, extra bedroom, new roof space or a better internal layout, we agree a property-specific drawing package and the appropriate consent route.</p>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {[["Clapham & Stockwell · SW4, SW8","Victorian terraces, townhouses and flats: side-return, rear extensions, internal remodelling and careful assessment of conservation constraints."],["Brixton & Brixton Hill · SW9, SW2","Rear additions, loft conversions and refurbishment of existing homes; conservation areas and shopfront projects are assessed separately."],["Streatham & Balham fringe · SW16, SW12","House extensions, dormers and layout upgrades. Postal boundaries cross into Wandsworth, so confirm the council using the exact address."],["Kennington, Vauxhall & Waterloo · SE11, SW8, SE1","Alterations to houses and flats, including properties in sensitive streets; planning requirements depend on the building and scope."],["Herne Hill, Tulse Hill & West Norwood · SE24, SE27","Side and rear extensions, garden studios and loft layouts with attention to neighbouring properties and existing roof form."],["Upper Norwood, West Dulwich & Camberwell fringe · SE19, SE21, SE5","Residential drawing services in the parts of these districts within Lambeth, with planning authority and restrictions confirmed for each property."]].map(([title,copy])=><article key={title} className="rounded-xl border border-slate-200 bg-[#fdf8f3] p-4"><h3 className="text-[14px] font-bold text-slate-900">{title}</h3><p className="mt-2 text-[13px] leading-6 text-slate-700">{copy}</p></article>)}
                </div>
                <p className="text-[12px] leading-6 text-slate-600">The postcode coverage guide below includes other localities. Postcodes can cross borough boundaries; we confirm the planning authority for your specific property.</p>
              </section>

              <section className="rounded-2xl border border-[#cbded9] bg-[#f4f8f7] p-5 sm:p-7" aria-labelledby="lambeth-conservation-guidance">
                <h2 id="lambeth-conservation-guidance" className="text-xl font-semibold text-[#173e46]">Planning in Lambeth conservation areas and sensitive streets</h2>
                <p className="mt-3 text-[13px] leading-7 text-slate-700">Gauden Road in the Sibella Road Conservation Area illustrates how a proposal can be developed around the building's character, matching materials, roof form, handrail details and the relationship with adjoining homes. We apply the same property-specific approach to house extensions, lofts and alterations in Clapham, Brixton, Stockwell and other Lambeth neighbourhoods.</p>
                <p className="mt-3 text-[13px] leading-7 text-slate-700">We review previous decisions, the exact conservation designation and any Article 4 direction. Flats and maisonettes do not benefit from householder permitted development rights, and listed buildings can require separate consent. We identify the correct route before agreeing the plans or supporting statements. Every property is different.</p>
                <div className="mt-4 flex flex-wrap gap-3 text-[12px] font-semibold text-[#246d76]">
                  <a href="https://www.lambeth.gov.uk/planning-and-building-control/conservation-and-listed-buildings/conservation-area-profiles" target="_blank" rel="noopener noreferrer" className="underline">Lambeth conservation area profiles ↗</a>
                  <a href="https://www.lambeth.gov.uk/planning-building-control/planning-policy-guidance/article-4-directions" target="_blank" rel="noopener noreferrer" className="underline">Article 4 directions ↗</a>
                  <a href="https://www.lambeth.gov.uk/planning-building-control/planning-applications/find-out-if-you-need-planning-permission/permitted-development-rights-restrictions" target="_blank" rel="noopener noreferrer" className="underline">Permitted development restrictions ↗</a>
                </div>
              </section>

              <section aria-labelledby="lambeth-process" className="space-y-4">
                <h2 id="lambeth-process" className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">From your first enquiry to the drawing package</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  {[["Tell us your postcode and project","No drawings needed initially. We identify the planning authority and ask about the property and intended work."],["Review the property and agree scope","We assess the planning history, property type and constraints, then set out a fixed fee for the agreed drawings and any survey."],["Prepare and coordinate the drawings","We develop existing and proposed plans, elevations and the supporting information required for the relevant route."],["Submission and technical stages","Where agreed we assist with the planning application and council queries, then coordinate separately scoped Building Regulations drawings and structural input."]].map(([title,copy],i)=><article key={title} className="rounded-xl border border-slate-200 bg-white p-4"><p className="text-[11px] font-bold text-[#246d76]">Step {i+1}</p><h3 className="mt-1 text-[14px] font-bold text-slate-900">{title}</h3><p className="mt-2 text-[13px] leading-6 text-slate-700">{copy}</p></article>)}
                </div>
                <div className="flex flex-wrap gap-3"><a href="#borough-quote" className="rounded-full bg-[#246d76] px-5 py-3 text-[13px] font-bold text-white">Get your fixed-fee quote →</a><a href={GOOGLE_BUSINESS_PROFILE_LINK} target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-300 bg-white px-5 py-3 text-[13px] font-semibold text-slate-800">⭐ Google Profile &amp; reviews</a></div>
              </section>

              <div className="space-y-4">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                  Frequently asked questions
                </h2>
                <div className="grid md:grid-cols-2 gap-6 text-[13px] text-slate-700">
                  {FAQ_ITEMS.map(({ question, answer }) => (
                    <div key={question} className="space-y-2 rounded-xl bg-white border border-slate-100 p-4">
                      <h3 className="font-semibold text-slate-900">{question}</h3>
                      <p>{answer}</p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-[13px] font-semibold text-slate-800">
                  Prefer to speak? Call{" "}
                  <a href={PHONE_LINK} className="underline">
                    {PHONE_DISPLAY}
                  </a>
                </p>
              </div>

              <div className="rounded-2xl bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                    Ready to start your project
                  </h2>
                  <p className="text-[13px] text-slate-300 mt-2">
                    Send your postcode and a short description. We review and reply with a fixed fee and recommended next steps.
                  </p>
                </div>
                <div className="flex flex-col space-y-2 text-[13px]">
                  <a href={PHONE_LINK} className="font-semibold text-emerald-300 underline">
                    {PHONE_DISPLAY}
                  </a>
                  <a href="mailto:info@wedrawplans.com" className="font-semibold text-emerald-300 underline">
                    info@wedrawplans.com
                  </a>
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="mt-2 inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-[13px] font-semibold text-slate-900 shadow hover:bg-emerald-100"
                  >
                    Get a quick quote
                  </button>
                </div>
              </div>

              <div className="text-[12px] text-slate-600 pt-2">
                See also{" "}
                <a href="/extension-plans" className="underline">
                  extension plans
                </a>
                ,{" "}
                <a href="/loft-conversion-plans" className="underline">
                  loft plans
                </a>{" "}
                and{" "}
                <a href="/new-build-plans" className="underline">
                  new build plans
                </a>
                .
              </div>
            </div>
          </section>
<section className="bg-[#f8f4f0] py-10">
            <div className="mx-auto max-w-5xl px-4 text-center lg:px-6">
              <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-slate-900">
                Ready to move your Lambeth project forward
              </h2>

              <p className="mt-3 text-[13px] text-slate-700">
                Share a few details and WEDRAWPLANS will reply with a clear fixed fee and suggested next steps for your Lambeth extension, loft conversion, refurbishment or small new build scheme.
              </p>

              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="rounded-full bg-[#64b7c4] px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.16em] text-white shadow-sm hover:bg-[#4da4b4] focus:outline-none focus:ring-2 focus:ring-[#64b7c4]"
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
                    <BoroughIntentCapture slug="lambeth" />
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
                WEDRAWPLANS provide architectural drawings for house extensions, loft conversions, planning applications, Building Regulations and small new build projects across Lambeth, Clapham, Brixton, Stockwell, Streatham and surrounding areas.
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
