import { createFaqPageSchema } from "../../lib/faqSchema";
import { getLondonAreaMetadata } from "../../data/londonAreas";
import { businessReference } from "../../data/businessSchema";
import BoroughIntentCapture from "../../components/BoroughIntentCapture";
import BoroughMasterHero, { BoroughMasterHeader } from "../../components/BoroughMasterHero";
import React from "react";
import Head from "next/head";
import Image from "next/image";
import { submitBoroughLead } from "../../lib/submitBoroughLead";
import AreaTopHeader from "../../components/AreaTopHeader";
import ServiceInternalLinks from "../../components/ServiceInternalLinks";

const PHONE_DISPLAY = "020 3654 8508";
const PHONE_LINK = "tel:+442036548508";
const WHATSAPP_LINK =
  "https://wa.me/442036548508?text=Hello%20WEDRAWPLANS%2C%20I%20would%20like%20a%20quote%20for%20plans%20in%20Southwark";

const areaMetadata = getLondonAreaMetadata("Southwark");

const FAQ_ITEMS = [
  {
    question: "Do I need planning permission for a rear extension in Southwark?",
    answer:
      "Not always. Many householder rear extensions can be permitted development, but conservation areas and Article 4 Directions can change what is allowed. We confirm the correct route once we review your address and house type.",
  },
  {
    question: "Is Southwark strict with loft conversions and dormers?",
    answer:
      "Southwark can be stricter in conservation areas and on streets with strong character, especially where roof alterations affect the street scene. Strong drawings and a clear design approach usually help the process.",
  },
  {
    question: "How long does Southwark Council take to decide?",
    answer:
      "Householder planning applications usually take six to eight weeks after validation. Lawful Development Certificates are often around four to six weeks, depending on workload and the completeness of the submission.",
  },
  {
    question: "Do you manage the full application to Southwark Council?",
    answer:
      "Yes. We prepare drawings, complete forms, upload documents, submit to Southwark Council and respond to planning officer queries until a decision is issued.",
  },
];

const faqJson = createFaqPageSchema(FAQ_ITEMS);

export default function SouthwarkAreaPage() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    await submitBoroughLead(e, { boroughName: "Southwark" });
  }

  function scrollToForm() {
    const el = document.getElementById("southwark-quote");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const serviceJson = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Architectural drawings in Southwark",
    provider: businessReference,
    url: "https://www.wedrawplans.co.uk/areas/southwark",
    image: "https://www.wedrawplans.co.uk/images/hero.jpg",
    areaServed: [
      "Southwark",
      "Camberwell",
      "Peckham",
      "Dulwich",
      "East Dulwich",
      "Nunhead",
      "Borough",
      "Elephant and Castle",
      "Walworth",
      "Denmark Hill",
      "Surrey Quays",
      "Rotherhithe",
      "Bermondsey",
    ],
    description:
      "Architectural drawing services in Southwark for extensions, loft conversions, flat conversions, outbuildings, refurbishments and building regulations.",
  };

  return (
    <>
      <Head>
        <title>{areaMetadata.title}</title>
        <meta name="description" content={areaMetadata.description} />
        <link rel="canonical" href="https://www.wedrawplans.co.uk/areas/southwark" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJson) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJson) }}
        />
      </Head>

      <AreaTopHeader />

      <div className="min-h-screen w-full min-w-0 overflow-x-clip bg-[#f8f4f0] text-slate-900">
        <BoroughMasterHeader boroughName={"Southwark"} />
        <main>
          <BoroughMasterHero boroughName={"Southwark"} formId={"southwark-quote"} headline={"Rear extension, side-return and loft drawings in Southwark"} />

          <ServiceInternalLinks boroughName="Southwark" />

          <section aria-labelledby="southwark-nearby-conversion" className="border-b border-[#dce7e0] bg-[#f2f8f4] py-7">
            <div className="mx-auto max-w-6xl px-4 lg:px-6">
              <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#97675c]">Nearby approved project · London Borough of Lewisham</p>
              <h2 id="southwark-nearby-conversion" className="mt-2 text-[20px] font-semibold leading-snug text-[#23484b]">Two-flat conversion in nearby Brockley</h2>
              <p className="mt-2 max-w-4xl text-[13px] leading-6 text-[#567176]">Our Lewisham case study shows the planning approval and selected architectural drawings for converting upper floors into two self-contained flats. It is a Lewisham planning permission, not a Southwark approval, and offers a useful example for South East London property owners.</p>
              <a href="/case-studies/brockley-road-lewisham-two-flat-conversion" className="mt-3 inline-flex text-[12px] font-bold text-[#226e77] underline underline-offset-4">Explore the approved Lewisham conversion →</a>
            </div>
          </section>

          <section className="bg-white border-b border-slate-200 py-10">
            <div className="mx-auto max-w-5xl px-4 lg:px-6 space-y-10">
              <div className="grid md:grid-cols-[1.7fr,1.3fr] gap-10 items-start">
                <div className="space-y-4">
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                    Architectural drawing services in Southwark
                  </h2>
                  <p className="text-[13px] text-slate-700">
                    WEDRAWPLANS provide full drawing packages for single and double storey extensions, loft conversions,
                    internal alterations, outbuildings, flat conversions and small new developments across the borough of Southwark.
                  </p>
                  <p className="text-[13px] text-slate-700">
                    We work throughout Camberwell, Peckham, Nunhead, East Dulwich, Dulwich, Borough, Elephant and Castle,
                    Walworth, Bermondsey, Surrey Quays and Rotherhithe.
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
                    src="/images/drawings.jpg"
                    alt="House extension planning drawing sheet with proposed floor plans, elevations and 3D views"
                    width={800}
                    height={500}
                    className="object-cover w-full h-48 md:h-56"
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
                    Southwark areas we cover
                  </h3>
                  <Image
                    src="/images/southwark-area.jpg"
                    alt="Southwark street with historic buildings and the Shard in the background"
                    width={800}
                    height={500}
                    className="rounded-xl object-cover mb-3"
                  />
                  <p className="text-[13px] text-slate-700">Drawings for the whole borough of Southwark, including:</p>
                  <div className="grid grid-cols-2 gap-2 text-[13px] text-slate-700">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Camberwell and Denmark Hill</li>
                      <li>Peckham and Nunhead</li>
                      <li>Dulwich and East Dulwich</li>
                      <li>Borough and Walworth</li>
                      <li>Elephant and Castle</li>
                      <li>Bermondsey</li>
                    </ul>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Surrey Quays and Canada Water</li>
                      <li>Rotherhithe</li>
                      <li>Local estates and streets</li>
                      <li>Corner plots and side access</li>
                      <li>Mixed use and shop units</li>
                      <li>Small backland schemes</li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl bg-white shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Popular projects in Southwark
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-[13px] text-slate-700">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Rear and side extensions</li>
                      <li>Wrap around and L shaped extensions</li>
                      <li>Loft conversions and dormers</li>
                      <li>Hip to gable loft conversions</li>
                      <li>Kitchen and open plan layouts</li>
                    </ul>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Garden rooms and studios</li>
                      <li>Internal reconfiguration</li>
                      <li>Flats and conversion layouts</li>
                      <li>Change of use where suitable</li>
                      <li>Small new build schemes</li>
                    </ul>
                  </div>

                  <Image
                    src="/images/hero.jpg"
                    alt="Glazed rear house extension and dormer loft conversion viewed from the garden"
                    width={800}
                    height={500}
                    className="rounded-xl object-cover mt-2"
                  />
                </div>
              </div>

              <div className="space-y-5">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                  Permitted development limits in Southwark
                </h2>
                <p className="text-[13px] text-slate-700">
                  This is a simplified guide to common permitted development limits. Final confirmation depends on your house type, location and any Article 4 directions or conservation area constraints.
                </p>

                <div className="grid md:grid-cols-3 gap-8 text-[13px] text-slate-700">
                  <div>
                    <h3 className="font-semibold mb-2 uppercase tracking-[0.14em] text-slate-900">Rear extensions</h3>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Where permitted development rights apply: up to 3 m beyond the original rear wall for terraced and semi-detached houses</li>
                      <li>Up to 4 m beyond the original rear wall for detached houses</li>
                      <li>Eligible larger extensions: up to 6 m (terraced or semi-detached) or 8 m (detached), subject to prior approval and site restrictions</li>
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
                    Planning drawings for Southwark
                  </h3>
                  <ul className="list-disc pl-4 space-y-1 text-[13px] text-slate-700">
                    <li>Existing and proposed floor plans</li>
                    <li>Existing and proposed elevations</li>
                    <li>Roof plans and key sections</li>
                    <li>Block plans and location plans</li>
                    <li>Drainage and construction notes</li>
                    <li>Design and access statements where needed</li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-white shadow-sm p-6 border border-slate-100 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Building regulation drawings for Southwark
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

              <section aria-labelledby="southwark-homeowner-drawings" className="rounded-2xl bg-emerald-50 border border-emerald-100 p-6 space-y-3">
                <h2 id="southwark-homeowner-drawings" className="text-[18px] font-semibold leading-7 text-emerald-900">
                  Side-return and rear extension drawings for Southwark terraces
                </h2>
                <p className="text-[13px] leading-6 text-emerald-900">
                  For a terraced home in Peckham, Camberwell or East Dulwich, a side-return or wraparound proposal needs clear existing and proposed floor plans, elevations and sections. These show the new roof, boundary relationship and changes beside neighbouring windows before a planning route is selected.
                </p>
                <p className="text-[13px] leading-6 text-emerald-900">
                  We review the property type, conservation-area constraints and the proposal before advising whether planning permission, prior approval or a Lawful Development Certificate is relevant. An approval for a different property does not establish what can be built at yours.
                </p>
                <p className="text-[13px] leading-6 text-emerald-900">
                  See <a href="/extension-plans" className="font-semibold underline underline-offset-4">rear and side-return extension drawing packages</a>, <a href="/planning-drawings" className="font-semibold underline underline-offset-4">planning application drawings</a> and <a href="/building-regulation-drawings" className="font-semibold underline underline-offset-4">technical Building Regulations drawings</a>.
                </p>
                <p className="text-[12px] leading-5 text-emerald-900">
                  The Brockley conversion featured above is a Lewisham approval, not a Southwark house-extension approval.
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
          <BoroughIntentCapture slug="southwark" />
        </main>
      </div>
    </>
  );
}
