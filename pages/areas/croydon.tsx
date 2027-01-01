import { createFaqPageSchema } from "../../lib/faqSchema";
import { getLondonAreaMetadata } from "../../data/londonAreas";
import { businessReference } from "../../data/businessSchema";
import BoroughIntentCapture from "../../components/BoroughIntentCapture";
import NearbySuttonLoftCaseStudy from "../../components/NearbySuttonLoftCaseStudy";
import BoroughMasterHero, { BoroughMasterHeader } from "../../components/BoroughMasterHero";
import React, { useMemo } from "react";
import Head from "next/head";
import Image from "next/image";
import { submitBoroughLead } from "../../lib/submitBoroughLead";
import AreaTopHeader from "../../components/AreaTopHeader";
import ServiceInternalLinks from "../../components/ServiceInternalLinks";

const PHONE_DISPLAY = "020 3654 8508";
const PHONE_LINK = "tel:+442036548508";
const WHATSAPP_LINK =
  "https://wa.me/442036548508?text=Hello%20WEDRAWPLANS%2C%20I%20would%20like%20a%20quote%20for%20plans%20in%20Croydon";

const areaMetadata = getLondonAreaMetadata("Croydon");

export default function CroydonAreaPage() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    await submitBoroughLead(e, { boroughName: "Croydon" });
  }

  function scrollToForm() {
    const el = document.getElementById("croydon-quote");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const serviceJson = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://www.wedrawplans.co.uk/areas/croydon#service",
      name: "Architectural drawings in Croydon",
      provider: businessReference,
      url: "https://www.wedrawplans.co.uk/areas/croydon",
      image: "https://www.wedrawplans.co.uk/images/drawings.jpg",
      areaServed: [
        "London Borough of Croydon",
        "Croydon",
        "South Croydon",
        "East Croydon",
        "West Croydon",
        "Purley",
        "Coulsdon",
        "Kenley",
        "Sanderstead",
        "Selhurst",
        "Thornton Heath",
        "Norbury",
        "Shirley",
        "New Addington",
      ],
      serviceType: [
        "Planning drawings",
        "Permitted development drawings",
        "Lawful Development Certificate drawings",
        "Building regulation drawings",
        "Measured survey",
      ],
      description:
        "Planning and building regulation drawing packages for Croydon homes, including extensions, loft conversions, refurbishments and outbuildings.",
    }),
    []
  );

  const visibleFaq = useMemo(
    () => [
      {
        "question": "Do I need planning permission to convert my garage in Croydon?",
        "answer": "An internal conversion that stays part of the main home and does not enlarge it may not need a planning application. We check the property’s planning history, any garage or parking conditions, local restrictions, and changes to the exterior. A separate dwelling is a different proposal and may need planning permission."
      },
      {
        "question": "What does a Lawful Development Certificate cover?",
        "answer": "It confirms that the specific proposal is lawful for planning purposes. For our South Croydon example it covered an integral garage becoming a home office and shower room within the same home. It is not Building Regulations approval and does not mean the same route applies to another address."
      },
      {
        "question": "Do I need Building Regulations drawings for a garage conversion?",
        "answer": "A garage converted to habitable space normally needs Building Regulations approval. A separate technical pack can set out insulation, damp protection, ventilation, fire safety, and floor or wall details. Drainage and structural design may also be needed where a shower room or new openings are proposed."
      },
      {
        "question": "Do I need planning permission for a rear extension in Croydon?",
        "answer": "Not always. The route depends on the property type, the proposed size, past extensions, and site restrictions. We check whether the scheme may fall under permitted development, require prior approval, or need a householder planning application before agreeing the drawings."
      },
      {
        "question": "What does the fixed fee include?",
        "answer": "Your written quote lists the drawings, design work and any application support included. We confirm separately if a measured survey, council fees, Building Regulations drawings or structural calculations are needed. The advertised starting price is for qualifying straightforward extension or loft planning drawings, not a blanket price for garage conversions."
      },
      {
        "question": "Can WEDRAWPLANS submit the application to Croydon Council?",
        "answer": "Yes, when submission support is included in the agreed scope. We can prepare the drawings and forms and liaise with the planning officer. The council makes the decision and its timing depends on the application and when it is validated."
      },
      {
        "question": "What do I need to send for a quote?",
        "answer": "Start with your property postcode and a short description of the space you want to create. Tell us if it will be a home office, bedroom or shower room, and whether the exterior changes. Photos or existing plans are helpful if you already have them, but you do not need drawings to enquire."
      }
    ],
    []
  );
  const faqJson = createFaqPageSchema(visibleFaq);

  return (
    <>
      <Head>
        <title>{areaMetadata.title}</title>
        <meta name="description" content={areaMetadata.description} />
        <link rel="canonical" href="https://www.wedrawplans.co.uk/areas/croydon" />
        <meta property="og:title" content="Architectural Drawings Croydon | WEDRAWPLANS" />
        <meta
          property="og:description"
          content="Extensions, loft conversions, refurbishments and building regulation drawings in Croydon. Survey within 48 hours and full planning support."
        />
        <meta property="og:url" content="https://www.wedrawplans.co.uk/areas/croydon" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="https://www.wedrawplans.co.uk/images/drawings.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Architectural Drawings Croydon | WEDRAWPLANS" />
        <meta
          name="twitter:description"
          content="Planning and building regulation drawing packages in Croydon. Survey within 48 hours, fixed quote, and full submission support."
        />
        <meta name="twitter:image" content="https://www.wedrawplans.co.uk/images/drawings.jpg" />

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
        <BoroughMasterHeader boroughName={"Croydon"} />
        <main>
          <BoroughMasterHero
            boroughName="Croydon"
            formId="croydon-quote"
            headline="Plans for extensions, lofts and building regs in Croydon"
            featuredDrawing={{
              src: "/images/case-studies/south-croydon-garage-conversion/existing-and-proposed-front-views.webp",
              alt: "Original WEDRAWPLANS 3D drawings showing the South Croydon garage door on the left and proposed window on the right",
              href: "/croydon-garage-conversion.html",
              title: "Garage conversion: before and proposed after",
            }}
          />

          <section aria-labelledby="croydon-garage-case-heading" className="border-b border-slate-200 bg-white py-8">
            <div className="mx-auto max-w-5xl px-4 lg:px-6">
              <article className="rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-800">South Croydon project</p>
                <h2 id="croydon-garage-case-heading" className="mt-2 text-xl font-semibold">
                  Garage conversion for a home office and shower room
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  WEDRAWPLANS prepared drawings to convert an existing integral garage. Croydon Council granted a Lawful Development Certificate for the proposed works.
                </p>
                <a href="/croydon-garage-conversion.html" className="mt-3 inline-flex min-h-[44px] items-center font-semibold text-teal-800 underline underline-offset-4">
                  View the South Croydon garage conversion case study
                </a>
              </article>
            </div>
          </section>

          <ServiceInternalLinks boroughName="Croydon" />

          <section className="border-b border-slate-200 bg-white py-10">
            <div className="mx-auto max-w-5xl space-y-10 px-4 lg:px-6">
              <div className="grid items-start gap-10 md:grid-cols-[1.7fr,1.3fr]">
                <div className="space-y-4">
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                    Architectural drawing services in Croydon
                  </h2>
                  <p className="text-[13px] text-slate-700">
                    WEDRAWPLANS prepare full drawing packages for rear and side extensions, loft conversions, refurbishments,
                    internal alterations, outbuildings and small residential development projects across Croydon. Our drawings
                    are set out clearly for planning review and for builders to price accurately.
                  </p>
                  <p className="text-[13px] text-slate-700">
                    We cover Croydon, South Croydon, Purley, Coulsdon, Kenley, Sanderstead, Selhurst, Thornton Heath, Norbury,
                    Shirley, New Addington and nearby streets.
                  </p>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={scrollToForm}
                      className="rounded-full bg-[#64b7c4] px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.18em] text-white hover:bg-[#4da4b4]"
                    >
                      Get a quick quote
                    </button>
                    <a
                      href={WHATSAPP_LINK}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2 text-[13px] text-slate-800 hover:bg-slate-900 hover:text-white"
                    >
                      💬 Chat on WhatsApp
                    </a>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 pt-2">
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-900">What you get</div>
                      <ul className="mt-3 list-disc pl-5 space-y-1 text-[13px] text-slate-700">
                        <li>Measured survey and existing drawings</li>
                        <li>Proposed plans, elevations and sections</li>
                        <li>Planning submission support if required</li>
                        <li>Building regs drawings when needed</li>
                        <li>Structural coordination and key details</li>
                        <li>Fast revisions and clear scope control</li>
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                      <div className="text-[12px] font-semibold uppercase tracking-[0.16em] text-slate-900">Built for certainty</div>
                      <ul className="mt-3 list-disc pl-5 space-y-1 text-[13px] text-slate-700">
                        <li>Fixed fee quote with deliverables listed</li>
                        <li>Survey within 48 hours where possible</li>
                        <li>Croydon route advice early</li>
                        <li>WhatsApp updates if you prefer</li>
                        <li>Clear next steps after every stage</li>
                        <li>Support through submission</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-md">
                  <a href="/croydon-garage-conversion.html" aria-label="View the South Croydon showcase and technical drawing" className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#236f7b]">
                    <Image
                      src="/images/case-studies/south-croydon-garage-conversion/proposed-technical-plan.webp"
                      alt="Original WEDRAWPLANS proposed Building Regulations ground-floor plan for the South Croydon garage conversion"
                      width={1286}
                      height={738}
                      className="block h-auto w-full"
                    />
                  </a>
                  <div className="space-y-2 p-5">
                    <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                      Technical drawings builders can price from
                    </h3>
                    <p className="text-[13px] text-slate-700">
                      Clear plans, elevations, sections and notes, coordinated with structural design so builders and inspectors have what they need.
                    </p>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={scrollToForm}
                        className="w-full rounded-full bg-slate-900 px-5 py-2.5 text-white text-[12px] font-semibold uppercase tracking-[0.16em] hover:bg-slate-800"
                      >
                        Get a fixed fee quote
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid gap-10 md:grid-cols-2">
                <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Croydon areas we cover
                  </h3>
                  <p className="text-[13px] text-slate-700">Drawings for the whole borough of Croydon, including:</p>
                  <div className="grid grid-cols-2 gap-2 text-[13px] text-slate-700">
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Croydon</li>
                      <li>South Croydon</li>
                      <li>Purley</li>
                      <li>Coulsdon</li>
                      <li>Kenley</li>
                      <li>Sanderstead</li>
                    </ul>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Thornton Heath</li>
                      <li>Norbury</li>
                      <li>Shirley</li>
                      <li>New Addington</li>
                      <li>Selhurst</li>
                      <li>Surrounding streets and estates</li>
                    </ul>
                  </div>
                </div>

                <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Popular projects in Croydon
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-[13px] text-slate-700">
                    <ul className="list-disc space-y-1 pl-4">
                      <li>3 m and larger rear extensions</li>
                      <li>Wraparound and L shaped extensions</li>
                      <li>Side extensions and infill extensions</li>
                      <li>Hip to gable loft conversions</li>
                      <li>Rear dormers with ensuite</li>
                    </ul>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Garage conversions</li>
                      <li>Internal reconfiguration</li>
                      <li>Outbuildings and studios</li>
                      <li>Flats, HMOs and change of use</li>
                      <li>Small new build schemes</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                  Permitted development limits in Croydon
                </h2>
                <p className="text-[13px] text-slate-700">
                  This is a simplified guide to common permitted development limits. Final confirmation depends on your house type, location and any Article 4 directions.
                </p>

                <div className="grid gap-8 text-[13px] text-slate-700 md:grid-cols-3">
                  <div>
                    <h3 className="mb-2 font-semibold uppercase tracking-[0.14em] text-slate-900">Rear extensions</h3>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Where permitted development rights apply: up to 3 m beyond the original rear wall for terraced and semi-detached houses</li>
                      <li>Up to 4 m beyond the original rear wall for detached houses</li>
                      <li>Eligible larger extensions: up to 6 m (terraced or semi-detached) or 8 m (detached), subject to prior approval and site restrictions</li>
                      <li>Maximum 4 m high for single storey</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold uppercase tracking-[0.14em] text-slate-900">Loft conversions</h3>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Up to 40 to 50 cubic metres volume</li>
                      <li>No extensions on the front roof slope</li>
                      <li>Side windows obscure glazed and fixed</li>
                      <li>External materials to be similar</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="mb-2 font-semibold uppercase tracking-[0.14em] text-slate-900">Outbuildings</h3>
                    <ul className="list-disc space-y-1 pl-4">
                      <li>Maximum 2.5 m high near boundaries</li>
                      <li>Cannot be used as a separate dwelling</li>
                      <li>Use must be incidental to the house</li>
                      <li>Not more than 50 percent of garden area</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid gap-10 md:grid-cols-2">
                <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Planning drawings for Croydon
                  </h3>
                  <ul className="list-disc space-y-1 pl-4 text-[13px] text-slate-700">
                    <li>Existing and proposed floor plans</li>
                    <li>Existing and proposed elevations</li>
                    <li>Roof plans and key sections</li>
                    <li>Block plans and location plans</li>
                    <li>Drainage and construction notes</li>
                    <li>Design statements where required</li>
                  </ul>
                </div>

                <div className="space-y-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Building regulation drawings for Croydon
                  </h3>
                  <ul className="list-disc space-y-1 pl-4 text-[13px] text-slate-700">
                    <li>Structural layouts and coordination with engineer</li>
                    <li>Foundation, beam and bearing information</li>
                    <li>Fire safety and escape routes</li>
                    <li>Thermal build ups and insulation specs</li>
                    <li>Ventilation and extract positions</li>
                    <li>Drainage runs and manhole information</li>
                  </ul>
                </div>
              </div>

              <section className="rounded-2xl bg-white border border-slate-200 p-6 md:p-8">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                  Frequently asked questions in Croydon
                </h2>

                <div className="mt-6 space-y-5">
                  {visibleFaq.map((item) => (
                    <div key={item.question} className="border-b border-slate-200 pb-5 last:border-b-0 last:pb-0">
                      <h3 className="text-[13px] font-semibold text-slate-900">{item.question}</h3>
                      <p className="mt-2 text-[13px] text-slate-700">{item.answer}</p>
                    </div>
                  ))}
                </div>
                <p className="mt-5 text-sm text-slate-600">
                  See the Planning Portal guidance on{" "}
                  <a href="https://www.planningportal.co.uk/permission/common-projects/garage-conversion/planning-permission/" className="font-semibold text-teal-800 underline">garage conversion planning permission</a>{" "}
                  and{" "}
                  <a href="https://www.planningportal.co.uk/permission/common-projects/garage-conversion/building-regulations/" className="font-semibold text-teal-800 underline">Building Regulations</a>.
                </p>
              </section>

              <div className="space-y-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-6">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-emerald-900">
                  Local planning knowledge for Croydon projects
                </h2>
                <p className="text-[13px] text-emerald-900">
                  Croydon includes conservation areas, mixed housing stock and many family homes with scope for larger extensions and loft conversions. We shape each scheme to suit local character and neighbour amenity so approval chances are as strong as possible.
                </p>
                <div className="flex flex-wrap gap-3 items-center pt-2">
                  <button
                    type="button"
                    onClick={scrollToForm}
                    className="rounded-full bg-emerald-900 px-5 py-2.5 text-white text-[12px] font-semibold uppercase tracking-[0.16em] hover:bg-emerald-800"
                  >
                    Request a fixed fee quote
                  </button>
                  <a href={PHONE_LINK} className="text-[12px] underline text-emerald-900 font-semibold">
                    Call {PHONE_DISPLAY}
                  </a>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-4 rounded-2xl bg-slate-900 p-6 text-white md:flex-row md:items-center md:p-8">
                <div>
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">Ready to start your project</h2>
                  <p className="mt-2 text-[13px] text-slate-300">
                    Send your postcode and a short description. We review and reply with a fixed fee and recommended next steps.
                  </p>
                  <p className="mt-2 text-[13px] text-slate-300">Prefer to speak? Call 020 3654 8508</p>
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

              <div className="pt-2 text-[12px] text-slate-600">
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

          <NearbySuttonLoftCaseStudy area="Croydon" />
          <BoroughIntentCapture slug="croydon" />
        </main>
      </div>
    </>
  );
}
