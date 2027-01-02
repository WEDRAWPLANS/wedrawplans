import { createFaqPageSchema } from "../../lib/faqSchema";
import { getLondonAreaMetadata } from "../../data/londonAreas";
import { businessReference } from "../../data/businessSchema";
import AlersRoadShowcase from "../../components/AlersRoadShowcase";
import { AlnwickGreenwichFeature, WoolwichGreenwichFeature, GreenwichHomeownerServices, GreenwichLocalCoverage, alnwickFeaturedDrawing } from "../../components/GreenwichHomeownerShowcase";
import Link from "next/link";
import BoroughIntentCapture from "../../components/BoroughIntentCapture";
import BoroughMasterHero, { BoroughMasterHeader } from "../../components/BoroughMasterHero";
import React from "react";
import Head from "next/head";
import Image from "next/image";
import { submitBoroughLead } from "../../lib/submitBoroughLead";
import ServiceInternalLinks from "../../components/ServiceInternalLinks";
import AreaTopHeader from "../../components/AreaTopHeader";

import ApprovalEvidenceStrip from "../../components/ApprovalEvidenceStrip";
const EMAIL = "info@wedrawplans.com";
const EMAIL_LINK = "mailto:info@wedrawplans.com";
const GOOGLE_BUSINESS_PROFILE_LINK = "https://share.google/D3KId64vHtHSKPALr";
const PHONE_DISPLAY = "020 3654 8508";
const PHONE_LINK = "tel:+442036548508";
const WHATSAPP_LINK =
  "https://wa.me/442036548508?text=Hello%20WEDRAWPLANS%2C%20I%20would%20like%20a%20quote%20for%20plans%20in%20Greenwich";

const areaMetadata = getLondonAreaMetadata("Greenwich");

export default function GreenwichAreaPage() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    await submitBoroughLead(e, { boroughName: "Greenwich" });
  }

  function scrollToForm() {
    const el = document.getElementById("greenwich-quote");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const serviceJson = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.wedrawplans.co.uk/areas/greenwich#service",
    name: "Architectural drawings in Greenwich",
    provider: businessReference,
    url: "https://www.wedrawplans.co.uk/areas/greenwich",
    image: "https://www.wedrawplans.co.uk/images/case-studies/alnwick-road-eltham-lawful-loft/04.webp",
    areaServed: [
      "Greenwich",
      "West Greenwich",
      "East Greenwich",
      "Blackheath borders",
      "Eltham",
      "Kidbrooke",
      "Charlton",
      "Woolwich",
      "Plumstead",
      "Abbey Wood",
      "Thamesmead",
    ],
    description:
      "Architectural drawing services in Greenwich for extensions, loft conversions, refurbishments, outbuildings and building regulation plans. Survey within 48 hours and full planning submission support.",
  };

  const visibleFaq = [
    {
        "question": "Do I need planning permission for a rear extension in Greenwich?",
        "answer": "Not always. Many rear extensions in Greenwich can be carried out under permitted development. We confirm the correct route once we review your address and house type."
    },
    {
        "question": "Is Greenwich strict with loft conversions and extensions?",
        "answer": "Greenwich can be strict in conservation areas and on streets with strong character, especially around central Greenwich and Blackheath borders. Careful design and clear drawings are important."
    },
    {
        "question": "How long does Greenwich Council take to decide?",
        "answer": "Many householder applications have an eight-week decision target after validation, but times vary by application type, complexity, consultation and any agreed extension. We discuss the likely next steps."
    },
    {
        "question": "Do you manage the full application to Greenwich Council?",
        "answer": "Yes. We prepare drawings, complete forms, upload documents, submit to Greenwich Council and respond to planning officer queries."
    },
    {
        "question": "What is a Lawful Development Certificate?",
        "answer": "A certificate confirms the lawfulness of the specific proposal or existing use described in it. Alnwick Road is a historic proposed-development certificate, distinct from householder planning permission."
    },
    {
        "question": "Can I add a rear dormer or change a hip to a gable?",
        "answer": "It depends on the existing property, roof design, development limits and planning restrictions. We review the proposal before advising on the appropriate drawings and application."
    },
    {
        "question": "Can I extend a home in a conservation area?",
        "answer": "A conservation area designation may affect permitted development rights and the design approach. We check the site and discuss appropriate materials, appearance and scope."
    },
    {
        "question": "How much are planning drawings in Greenwich?",
        "answer": "Packages start from £750 for qualifying straightforward extension or loft planning drawings. Survey, council fees, technical work and specialist costs are separately scoped unless expressly included."
    },
    {
        "question": "Do I need Building Regulations drawings after a lawful certificate?",
        "answer": "A lawful certificate does not provide Building Regulations approval. The technical scope and structural design requirements are assessed separately before construction."
    },
    {
        "question": "Do you cover Eltham, Charlton, Plumstead and Abbey Wood?",
        "answer": "Yes. We cover Greenwich and surrounding areas, including Kidbrooke, Woolwich, Thamesmead and the borough boundaries. Send your postcode for property-specific advice."
    },
    {
        "question": "Do I need to send drawings before a quote?",
        "answer": "No. Your postcode and a short description are enough to start. We will explain survey requirements and the agreed fixed fee."
    }
];
  const faqJson = createFaqPageSchema(visibleFaq);

  return (
    <>
      <Head>
        <title>{areaMetadata.title}</title>
        <meta name="description" content={areaMetadata.description} />
        <link
          rel="canonical"
          href="https://www.wedrawplans.co.uk/areas/greenwich"
        />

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
        <BoroughMasterHeader boroughName={"Greenwich"} />
        <main>
          <BoroughMasterHero boroughName={"Greenwich"} formId={"greenwich-quote"} headline={"Plans for extensions, lofts and refurbishments in Greenwich"} featuredDrawing={alnwickFeaturedDrawing} />

          <nav aria-label="Greenwich page sections" className="border-b border-[#dce9e4] bg-white"><div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-5 gap-y-2 px-4 py-4 text-sm font-semibold text-[#236f7b]"><a href="#alnwick-project">Alnwick Road</a><a href="#alers-project">Alers Road</a><a href="#woolwich-project">Woolwich Road</a><a href="#greenwich-services">Drawing services</a><a href="#greenwich-postcodes">Local areas</a><a href="#greenwich-faqs">FAQs</a><a href="#borough-quote" className="underline">Get a quote</a></div></nav>
          <AlnwickGreenwichFeature />
          <AlersRoadShowcase borough="Greenwich" />
          <WoolwichGreenwichFeature />
          <GreenwichHomeownerServices />
          <GreenwichLocalCoverage />

          <ServiceInternalLinks boroughName="Greenwich" />

<ApprovalEvidenceStrip
  slugs={["alnwick-road-eltham-lawful-loft","700-woolwich-road-greenwich-two-new-flats","chestnut-rise-plumstead-greenwich-ten-flats-lawfulness"]}
  title="Greenwich planning evidence: lawful loft, additional flats and established residential use"
  intro="Compare the distinct outcomes: a lawful loft certificate in Eltham, permission for two additional flats in Charlton, and a historic existing-use certificate for ten established flats in Plumstead."
/>

          <section aria-labelledby="greenwich-tenflats-feature-heading" className="border-y border-[#d8e6df] bg-[#f2f8f4] py-9 sm:py-12">
            <div className="mx-auto grid max-w-6xl items-center gap-6 px-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:px-6">
              <a href="/case-studies/chestnut-rise-plumstead-greenwich-ten-flats-lawfulness" className="block overflow-hidden rounded-[17px] border border-[#d7e5de] bg-white shadow-sm" aria-label="Explore the Greenwich ten flats existing-use certificate project">
                <div className="relative aspect-[1240/770] bg-[#fcfdfb]">
                  <Image src="/images/case-studies/greenwich-plumstead-ten-flats-lawfulness/existing-floor-plans-detail.webp" alt="WEDRAWPLANS original ground- and first-floor plans for the Plumstead ten-flat lawfulness case" fill sizes="(max-width: 768px) 100vw, 47vw" className="pointer-events-none object-contain" draggable={false}/>
                </div>
              </a>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.15em] text-[#26755b]">Greenwich Certificate of Lawfulness · granted March 2020</p>
                <h2 id="greenwich-tenflats-feature-heading" className="mt-2 text-[23px] font-semibold leading-tight text-[#274b50] sm:text-[28px]">Ten self-contained flats: an established use successfully certified</h2>
                <p className="mt-3 text-[13px] leading-7 text-[#5b7476]">
                  A previous application was refused because the evidence was not sufficient. The later case combined
                  detailed existing-layout drawings with occupancy histories, council-tax correspondence and inspection findings.
                  Greenwich accepted that the ten-flat use had been continuous for the historic period relevant to the application,
                  and issued a Section 191 certificate. This is a lawful-existing-use result, not permission for ten new flats.
                </p>
                <a href="/case-studies/chestnut-rise-plumstead-greenwich-ten-flats-lawfulness" className="mt-5 inline-flex rounded-full bg-[#246e74] px-5 py-3 text-[12px] font-bold text-white hover:bg-[#1b5960]">Explore the ten-flat project and drawing</a>
              </div>
            </div>
          </section>

          <section aria-label="Related approved conversion in neighbouring Lewisham" className="border-b border-[#dce7e0] bg-[#f2f8f4] py-7">
            <div className="mx-auto max-w-6xl px-4 lg:px-6">
              <p className="text-[10px] font-extrabold uppercase tracking-[.16em] text-[#99685f]">Nearby project · Lewisham Council approval</p>
              <h2 className="mt-2 text-[20px] font-semibold text-[#284b4f]">Approved two-flat conversion in Brockley</h2>
              <p className="mt-2 max-w-4xl text-[13px] leading-6 text-[#587175]">Explore a neighbouring Lewisham approval for two self-contained upper-floor flats, with selected original WEDRAWPLANS architectural and technical design drawings. This is a Lewisham case study, not a Greenwich planning permission.</p>
              <a href="/case-studies/brockley-road-lewisham-two-flat-conversion" className="mt-3 inline-flex text-[12px] font-bold text-[#226d76] underline underline-offset-4">View Brockley Road approval and drawings →</a>
            </div>
          </section>

          <section className="bg-white border-b border-slate-200 py-10">
            <div className="mx-auto max-w-5xl px-4 lg:px-6 space-y-10">
              <div className="grid md:grid-cols-[1.7fr,1.3fr] gap-10 items-start">
                <div className="space-y-4">
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                    Architectural drawing services in Greenwich
                  </h2>

                  <p className="text-[13px] text-slate-700">
                    WEDRAWPLANS prepares planning and building regulation
                    drawings for rear and side extensions, loft conversions,
                    refurbishments, internal reconfiguration and outbuildings
                    across the Royal Borough of Greenwich. We help homeowners
                    and small developers get clear drawings that support smooth
                    approvals and accurate builder pricing.
                  </p>

                  <div className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                    <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                      How it works
                    </h3>
                    <ol className="mt-2 list-decimal pl-5 space-y-1 text-[13px] text-slate-700">
                      <li>Send your address, postcode and a short brief</li>
                      <li>
                        We confirm the safest route: permitted development, LDC
                        or planning
                      </li>
                      <li>Measured survey, then existing and proposed drawings</li>
                      <li>Submission support and revisions where needed</li>
                      <li>Upgrade to building regulations pack when ready to build</li>
                    </ol>
                  </div>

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
                    src="/images/case-studies/alnwick-road-eltham-lawful-loft/03.webp"
                    alt="Original Alnwick Road proposed first-floor, loft and roof plans"
                    width={800}
                    height={500}
                    className="object-contain w-full h-48 md:h-56 bg-white"
                  />
                  <div className="p-5 space-y-2">
                    <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                      Clear drawings that reduce builder guesswork
                    </h3>
                    <p className="text-[13px] text-slate-700">
                      Plans, elevations and sections presented clearly, with
                      coordination notes for structure and building regulations
                      so the quote stage is smoother and the build stage has
                      fewer surprises.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="rounded-2xl bg-white shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Greenwich areas we cover
                  </h3>
                  <Image
                    src="/images/greenwich-area.jpg"
                    alt="Historic brick building in Greenwich with decorative stonework and a walled garden"
                    width={800}
                    height={500}
                    className="rounded-xl object-cover mb-3"
                  />
                  <p className="text-[13px] text-slate-700">
                    Architectural drawings across the whole borough, including:
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-[13px] text-slate-700">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Greenwich and West Greenwich</li>
                      <li>East Greenwich</li>
                      <li>Blackheath borders</li>
                      <li>Eltham</li>
                      <li>Kidbrooke</li>
                      <li>Charlton</li>
                    </ul>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Woolwich</li>
                      <li>Plumstead</li>
                      <li>Abbey Wood</li>
                      <li>Thamesmead</li>
                      <li>River front settings</li>
                      <li>Local estates and streets</li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl bg-white shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Popular projects in Greenwich
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-[13px] text-slate-700">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Rear and wrap around extensions</li>
                      <li>Side return kitchen extensions</li>
                      <li>Loft conversions and dormers</li>
                      <li>Hip to gable loft conversions</li>
                      <li>Knock through layouts</li>
                    </ul>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Refurbishments and upgrades</li>
                      <li>Garden rooms and studios</li>
                      <li>Garage conversions</li>
                      <li>Small infill schemes</li>
                      <li>Light, access and storage improvements</li>
                    </ul>
                  </div>
                </div>
              </div>

              <section id="greenwich-faqs" className="scroll-mt-5 rounded-2xl bg-white border border-slate-200 p-6 md:p-8">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                  Frequently asked questions in Greenwich
                </h2>

                <div className="mt-6 space-y-5">
                  {visibleFaq.map((item) => (
                    <div
                      key={item.question}
                      className="border-b border-slate-200 pb-5 last:border-b-0 last:pb-0"
                    >
                      <h3 className="text-[13px] font-semibold text-slate-900">
                        {item.question}
                      </h3>
                      <p className="mt-2 text-[13px] text-slate-700">
                        {item.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              <div className="rounded-2xl bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                    Ready to start your Greenwich project
                  </h2>
                  <p className="text-[13px] text-slate-300 mt-2">
                    Send your postcode and a short brief. We will review it and
                    reply with a fixed fee and recommended route.
                  </p>
                  <p className="text-[13px] text-slate-300 mt-2">
                    Prefer to speak? Call 020 3654 8508
                  </p>
                </div>
                <div className="flex flex-col space-y-2 text-[13px]">
                  <a
                    href={PHONE_LINK}
                    className="font-semibold text-emerald-300 underline"
                  >
                    {PHONE_DISPLAY}
                  </a>
                  <a
                    href="mailto:info@wedrawplans.com"
                    className="font-semibold text-emerald-300 underline"
                  >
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
                  loft conversion plans
                </a>{" "}
                and{" "}
                <a href="/" className="underline">
                  WEDRAWPLANS home page
                </a>
                .
              </div>
            </div>
          </section>
          <BoroughIntentCapture slug="greenwich" />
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
                Building Regulations and small residential development projects across Greenwich, Eltham, Kidbrooke, Charlton, Woolwich, Plumstead, Abbey Wood and surrounding areas.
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

