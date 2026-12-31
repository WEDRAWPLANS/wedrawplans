import { createFaqPageSchema } from "../../lib/faqSchema";
import { getLondonAreaMetadata } from "../../data/londonAreas";
import { businessReference } from "../../data/businessSchema";
import BoroughIntentCapture from "../../components/BoroughIntentCapture";
import BoroughMasterHero, { BoroughMasterHeader } from "../../components/BoroughMasterHero";
import React from "react";
import Head from "next/head";
import Image from "next/image";
import { submitBoroughLead } from "../../lib/submitBoroughLead";
import ServiceInternalLinks from "../../components/ServiceInternalLinks";

import ApprovalEvidenceStrip from "../../components/ApprovalEvidenceStrip";
import LambethGaudenShowcase, { gaudenFeaturedDrawing } from "../../components/LambethGaudenShowcase";
import { caseStudies } from "../../data/caseStudies";
const gauden = caseStudies.find(project => project.slug === "gauden-road-clapham-conservation-extension");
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
                  This is a simplified guide to common permitted development limits. Final confirmation depends on your house type, location, conservation constraints and any Article 4 directions.
                </p>

                <div className="grid md:grid-cols-3 gap-8 text-[13px] text-slate-700">
                  <div>
                    <h3 className="font-semibold mb-2 uppercase tracking-[0.14em] text-slate-900">Rear extensions</h3>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Up to 3 m deep on terrace houses</li>
                      <li>Up to 4 m on semi detached houses</li>
                      <li>Up to 6 to 8 m with Prior Approval</li>
                      <li>Maximum 4 m high for single storey</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 uppercase tracking-[0.14em] text-slate-900">Loft conversions</h3>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Up to 40 to 50 cubic metres volume</li>
                      <li>No extensions on the front roof slope</li>
                      <li>Side windows obscure glazed and fixed</li>
                      <li>External materials to be similar</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 uppercase tracking-[0.14em] text-slate-900">Outbuildings</h3>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Maximum 2.5 m high near boundaries</li>
                      <li>Cannot be used as a separate dwelling</li>
                      <li>Use must be incidental to the house</li>
                      <li>Not more than 50 percent of garden area</li>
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
                  The Electric Avenue approval displayed above is for a Brixton conservation-area shopfront, not a residential loft or house extension.
                </p>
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
          <BoroughIntentCapture slug="lambeth" />
        </main>
      </div>
    </>
  );
}
