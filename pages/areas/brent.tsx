import { createFaqPageSchema } from "../../lib/faqSchema";
import { getLondonAreaMetadata } from "../../data/londonAreas";
import { businessReference } from "../../data/businessSchema";
import BoroughIntentCapture from "../../components/BoroughIntentCapture";
import BoroughMasterHero, { BoroughMasterHeader } from "../../components/BoroughMasterHero";
import React from "react";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import BouverieBrentFeature from "../../components/BouverieBrentFeature";
import { submitBoroughLead } from "../../lib/submitBoroughLead";
import AreaTopHeader from "../../components/AreaTopHeader";
import ServiceInternalLinks from "../../components/ServiceInternalLinks";
import VerneyBrentFeature from "../../components/VerneyBrentFeature";

const EMAIL = "info@wedrawplans.com";
const EMAIL_LINK = "mailto:info@wedrawplans.com";
const GOOGLE_BUSINESS_PROFILE_LINK = "https://share.google/D3KId64vHtHSKPALr";
const VERNEY_URL = "/case-studies/verney-street-neasden-brent-extension-outbuilding";
const BOUVERIE_URL = "/case-studies/bouverie-gardens-brent-solar-panel-planning";

const PHONE_DISPLAY = "020 3654 8508";
const PHONE_LINK = "tel:+442036548508";
const WHATSAPP_LINK =
  "https://wa.me/442036548508?text=Hello%20WEDRAWPLANS%2C%20I%20would%20like%20a%20quote%20for%20plans%20in%20Brent";

const areaMetadata = getLondonAreaMetadata("Brent");

const FAQ_ITEMS = [
  {
    "question": "Do I need planning permission for a rear extension in Brent?",
    "answer": "Not always. Many rear extensions in Brent can proceed under permitted development where the property and proposal qualify. We confirm the recommended route after reviewing your address, house type and local constraints."
  },
  {
    "question": "Is Brent strict with loft conversions and extensions?",
    "answer": "Brent assesses extensions and lofts against applicable national and local planning rules. Conservation areas, Article 4 directions, visibility and neighbour amenity may affect what is acceptable. We identify issues before preparing drawings."
  },
  {
    "question": "How long does Brent Council take to decide?",
    "answer": "Times vary by application type, validation, consultation and complexity. Many householder applications have an eight-week target after validation, but the council may agree an extension. We discuss realistic next steps."
  },
  {
    "question": "Do you manage the full application to Brent Council?",
    "answer": "Yes, where submission support is part of your agreed scope. We prepare all drawings, complete the application information, upload documents and assist with planning officer queries."
  },
  {
    "question": "Can I install solar panels in a Brent conservation area?",
    "answer": "A solar proposal may be possible, but applicable restrictions, siting and heritage impact are property-specific. Our Bouverie Gardens case study shows a roof-parallel side and rear array with the front roof kept clear. Planning remains under consideration."
  },
  {
    "question": "Do I need planning drawings for solar panels on my roof?",
    "answer": "It depends on the roof and planning route. We can prepare existing and proposed roof plans, elevations, PV layout, dimensions, projection information and supporting heritage information where needed."
  },
  {
    "question": "What is an Article 4 Direction?",
    "answer": "An Article 4 Direction can restrict specified permitted development rights. We review which restrictions apply to your property and establish whether an application is required."
  },
  {
    "question": "Can you help with a retrospective outbuilding or extension?",
    "answer": "We assess existing works and prepare plans, elevations and supporting planning information. Verney Street in Neasden demonstrates an approved retrospective outbuilding alongside a proposed extension. Approval is never automatic."
  },
  {
    "question": "What is the difference between planning and Building Regulations drawings?",
    "answer": "Planning drawings illustrate the proposal for planning assessment. Building Regulations drawings describe the technical construction requirements, fire safety, structure, thermal performance and other compliance considerations. They are separate services."
  },
  {
    "question": "Can WEDRAWPLANS coordinate structural calculations?",
    "answer": "Yes, structural engineering and technical coordination can be included as a separately agreed scope. We identify where calculations or design information may be required before construction."
  },
  {
    "question": "Do you cover Wembley, Willesden, Harlesden and Kingsbury?",
    "answer": "Yes. We cover Brent including Neasden, Dollis Hill, Wembley, Willesden, Harlesden, Kingsbury, Kenton, Queensbury and Kilburn. Send the postcode for property-specific advice."
  },
  {
    "question": "How much do planning drawings cost in Brent?",
    "answer": "Planning drawing packages start from £750 for suitable straightforward projects. The exact fixed fee depends on scope, survey requirements, planning constraints and supporting documents. Council fees, Building Regulations and specialist services are separate where required."
  },
  {
    "question": "Do I need drawings before asking for a quote?",
    "answer": "No. Tell us your postcode and briefly describe the project. We will advise on the appropriate drawing package, the need for a survey and next steps."
  }
];

const SERVICES = [
  [
    "House extension drawings",
    "Rear, side, side-return, wraparound and double-storey extensions; existing and proposed plans, elevations and sections tailored to your home.",
    "/extension-plans"
  ],
  [
    "Loft conversion drawings",
    "Dormer and hip-to-gable loft layouts, roof form, stairs, volume and external appearance.",
    "/loft-conversion-plans"
  ],
  [
    "Solar panel planning drawings",
    "Roof plans, panel array layouts, elevations, projection and heritage-sensitive design for conservation areas and other sensitive properties.",
    "/solar-panel-planning-drawings"
  ],
  [
    "Garden room and outbuilding drawings",
    "Garden studios, incidental domestic use, retrospective planning and designs for boundary heights and neighbouring amenity.",
    "/garden-room-outbuilding-plans"
  ],
  [
    "Planning applications and lawful certificates",
    "Property-specific advice on householder planning applications, permitted development, lawful development certificates and prior approval.",
    "/planning-drawings"
  ],
  [
    "Building Regulations drawings",
    "Technical plans, fire safety, thermal performance, ventilation, drainage and structural coordination for Building Control.",
    "/building-regulation-drawings"
  ],
  [
    "Garage conversions",
    "Floor plans, elevations and technical details for converting an existing garage into useful domestic space.",
    "/garage-conversion-plans"
  ],
  [
    "New build and residential development",
    "New homes, flat conversions and small development proposals, with site constraints and scope assessed before instruction.",
    "/new-build-plans"
  ]
];
const POSTCODES = [
  [
    "NW10",
    "Neasden, Harlesden, Stonebridge, Kensal Green, Willesden and Park Royal"
  ],
  [
    "NW2",
    "Dollis Hill, Cricklewood and Mapesbury"
  ],
  [
    "NW6",
    "Kilburn, Queen’s Park, Brondesbury and Brondesbury Park"
  ],
  [
    "NW9",
    "Kingsbury and Welsh Harp"
  ],
  [
    "HA0",
    "Alperton, Sudbury and Wembley"
  ],
  [
    "HA9",
    "Wembley, Wembley Park and North Wembley"
  ],
  [
    "HA3",
    "Kenton, Queensbury and Mount Stewart"
  ],
  [
    "W10",
    "Kensal Green and southern borough-edge streets"
  ],
  [
    "HA1 · HA8",
    "Northwick Park and northern borough-edge areas"
  ]
];
const NEARBY = [
  [
    "Harrow",
    "harrow"
  ],
  [
    "Barnet",
    "barnet"
  ],
  [
    "Camden",
    "camden"
  ],
  [
    "Ealing",
    "ealing"
  ],
  [
    "Hammersmith & Fulham",
    "hammersmith-and-fulham"
  ],
  [
    "Kensington & Chelsea",
    "kensington-and-chelsea"
  ],
  [
    "Westminster",
    "westminster"
  ]
];

const faqJson = createFaqPageSchema(FAQ_ITEMS);

export default function BrentAreaPage() {
  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    await submitBoroughLead(e, { boroughName: "Brent" });
  }

  function scrollToForm() {
    const el = document.getElementById("brent-quote");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const serviceJson = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Architectural drawings in Brent",
    provider: businessReference,
    url: "https://www.wedrawplans.co.uk/areas/brent",
    image: "https://www.wedrawplans.co.uk/images/case-studies/verney-street-brent/hero-verney-proposed-3d.webp",
    areaServed: [
      "Brent",
      "Willesden",
      "Willesden Green",
      "Dollis Hill",
      "Neasden",
      "Harlesden",
      "Stonebridge",
      "Wembley",
      "Wembley Park",
      "Kingsbury",
      "Queensbury",
      "Kilburn (Brent side)",
      "Cricklewood",
      "Kenton",
    ],
    description:
      "Architectural drawing services in Brent for extensions, loft conversions, outbuildings, refurbishments and building regulations.",
  };

  return (
    <>
      <Head>
        <title>{areaMetadata.title}</title>
        <meta name="description" content={areaMetadata.description} />
        <link rel="canonical" href="https://www.wedrawplans.co.uk/areas/brent" />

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
        <BoroughMasterHeader boroughName={"Brent"} />
        <main>
          <BoroughMasterHero boroughName={"Brent"} formId={"brent-quote"} headline={"Plans for extensions, lofts and conversions in Brent"} featuredDrawing={{src:"/images/case-studies/verney-street-brent/hero-verney-proposed-3d.webp",alt:"Original WEDRAWPLANS 3D design for the approved Verney Street rear extension and garden outbuilding in Brent",href:"/case-studies/verney-street-neasden-brent-extension-outbuilding",title:"Verney Street, Neasden — approved rear extension and garden outbuilding",label:"Approved Brent project · 26/2350",width:1601,height:1513,compact:false}} />

          <nav aria-label="Brent page sections" className="border-b border-[#dce9e4] bg-white"><div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-5 gap-y-2 px-4 py-4 text-sm font-semibold text-[#236f7b]"><a href="#verney-brent-heading">Approved project</a><a href="#bouverie-brent-heading">Solar panel project</a><a href="#brent-services">Drawing services</a><a href="#brent-postcodes">Areas &amp; postcodes</a><a href="#brent-faqs">FAQs</a><a href="#brent-quote" className="underline">Get a quote</a></div></nav>
          <VerneyBrentFeature />
          <BouverieBrentFeature />

          <section id="brent-services" className="scroll-mt-5 border-b border-[#dce9e4] bg-[#f1f7f5] py-10 sm:py-14">
            <div className="mx-auto max-w-6xl px-4 lg:px-6">
              <h2 className="text-2xl font-semibold tracking-tight text-[#203d42] sm:text-3xl">Architectural drawing services in Brent for every stage of your project</h2>
              <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-700">Planning permission drawings, loft and extension designs, solar panel planning and technical Building Regulations packs. Choose the service you need or tell us your postcode and proposal for a clear fixed-fee quotation.</p>
              <div className="mt-6 grid min-w-0 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {SERVICES.map(([title,description,href]) => <Link key={href} href={href} className="flex min-w-0 flex-col rounded-xl border border-[#dce5e2] bg-white p-5 shadow-sm transition hover:border-[#236f7b]"><h3 className="text-base font-bold text-[#203d42]">{title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-slate-700">{description}</p><span className="mt-4 text-sm font-semibold text-[#236f7b]">Explore service →</span></Link>)}
              </div>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#cbded9] bg-white p-5"><div><h3 className="font-semibold text-[#203d42]">Not sure which drawings you need?</h3><p className="mt-1 text-sm text-slate-700">Tell us what you want to achieve and we will advise on the next step.</p></div><a href="#brent-quote" className="rounded-full bg-[#236f7b] px-5 py-3 text-sm font-bold text-white">Get your fixed-fee quote</a></div>
            </div>
          </section>
          <ServiceInternalLinks boroughName="Brent" />
          <section className="border-b border-[#dce9e4] bg-white py-10">
            <div className="mx-auto max-w-6xl px-4 lg:px-6"><h2 className="text-2xl font-semibold text-[#203d42]">Brent planning project evidence</h2><p className="mt-2 text-sm leading-7 text-slate-700">Explore our original project drawings and distinguish granted planning permission from applications still being considered.</p>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <article className="rounded-xl border border-[#cbded9] bg-[#f4f8f7] p-5"><p className="text-xs font-bold text-emerald-800">Planning permission granted · 7 December 2026</p><h3 className="mt-2 font-bold text-[#203d42]">Verney Street, Neasden NW10 · 26/2350</h3><p className="mt-2 text-sm leading-6 text-slate-700">Rear infill extension, retrospective garden outbuilding and canopy removal in Neasden Village Conservation Area. View the original drawings and the council's decision.</p><div className="mt-4 flex flex-wrap gap-3"><Link href={VERNEY_URL} className="text-sm font-bold text-[#236f7b] underline">Full case study</Link><a href="https://pa.brent.gov.uk/online-applications/applicationDetails.do?activeTab=documents&amp;keyVal=DCAPR_178842" target="_blank" rel="noopener noreferrer" className="text-sm font-bold text-[#236f7b] underline">Official council documents ↗</a></div></article>
                <article className="rounded-xl border border-[#dce5e2] bg-white p-5"><p className="text-xs font-bold text-amber-800">Planning under consideration</p><h3 className="mt-2 font-bold text-[#203d42]">Bouverie Gardens, HA3 · Solar panels</h3><p className="mt-2 text-sm leading-6 text-slate-700">Proposed rooftop solar PV in Mount Stewart Conservation Area. View our privacy-safe plans, elevation drawings and 3D design. No approval is claimed.</p><Link href={BOUVERIE_URL} className="mt-4 inline-block text-sm font-bold text-[#236f7b] underline">Full solar panel case study</Link></article>
              </div><Link href="/verified-planning-approvals" className="mt-5 inline-block text-sm font-semibold text-[#236f7b] underline">View our verified planning approvals across London →</Link>
            </div>
          </section>

          <section className="bg-white border-b border-slate-200 py-10">
            <div className="mx-auto max-w-5xl px-4 lg:px-6 space-y-10">
              <div className="grid min-w-0 gap-10 items-start md:grid-cols-[minmax(0,1.7fr)_minmax(0,1.3fr)]">
                <div className="space-y-4">
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                    Architectural drawing services in Brent
                  </h2>
                  <p className="text-[13px] text-slate-700">
                    WEDRAWPLANS provides full drawing packages for rear and side extensions, double storey additions,
                    loft conversions, internal alterations, garage conversions, flat conversions and small new
                    developments across Brent.
                  </p>
                  <p className="text-[13px] text-slate-700">
                    We work throughout Willesden, Willesden Green, Dollis Hill, Neasden, Harlesden, Stonebridge,
                    Wembley, Wembley Park, Kingsbury, Queensbury, Cricklewood, Kilburn (Brent side) and Kenton.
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
                  <Link href={VERNEY_URL+"#drawings"} className="block"><Image
                    src="/images/case-studies/verney-street-brent/drawing-02-id-05-proposed-floor-and-roof-plans.webp"
                    alt="Original WEDRAWPLANS approved planning floor and roof plans for Verney Street, Brent"
                    width={800}
                    height={500}
                    className="object-contain w-full h-48 md:h-56 bg-slate-50"
                  /></Link>
                  <div className="p-5 space-y-2">
                    <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                      Technical drawings builders can price from
                    </h3>
                    <p className="text-[13px] text-slate-700">
                      Clear floor plans, elevations, sections and notes, coordinated with structural design so
                      builders and inspectors have what they need. The drawing above is the approved Verney Street planning design; technical construction drawings are a separate stage.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="rounded-2xl bg-white shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Brent areas we cover
                  </h3>
                  <p className="text-[13px] text-slate-700">Drawings for the whole borough of Brent, including:</p>
                  <div className="grid grid-cols-2 gap-2 text-[13px] text-slate-700">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Willesden and Willesden Green</li>
                      <li>Dollis Hill</li>
                      <li>Neasden</li>
                      <li>Harlesden</li>
                      <li>Stonebridge</li>
                      <li>Cricklewood</li>
                    </ul>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Wembley and Wembley Park</li>
                      <li>Kingsbury</li>
                      <li>Queensbury</li>
                      <li>Kenton</li>
                      <li>Kilburn (Brent side)</li>
                      <li>Surrounding streets and estates</li>
                    </ul>
                  </div>
                </div>

                <div className="rounded-2xl bg-white shadow-sm border border-slate-100 p-6 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Popular projects in Brent
                  </h3>
                  <div className="grid grid-cols-2 gap-3 text-[13px] text-slate-700">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>3 m and larger rear extensions</li>
                      <li>Wrap around and L shaped extensions</li>
                      <li>Side and side return extensions</li>
                      <li>Hip to gable loft conversions</li>
                      <li>Dormer lofts with ensuite</li>
                    </ul>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Garden rooms and studios</li>
                      <li>Garage conversions</li>
                      <li>Internal reconfiguration</li>
                      <li>Flats, HMOs and change of use</li>
                      <li>Small new build schemes</li>
                    </ul>
                  </div>
                  <Link href={BOUVERIE_URL} className="block overflow-hidden rounded-xl border border-[#dce5e2] bg-white">
                    <Image src="/images/case-studies/bouverie-gardens-brent-solar/hero-bouverie-solar-3d.webp" alt="WEDRAWPLANS original proposed rooftop solar panel 3D design at Bouverie Gardens, Brent HA3" width={1501} height={842} sizes="(max-width: 768px) 100vw, 480px" className="block h-auto w-full object-contain" />
                    <div className="p-3 text-sm"><span className="font-semibold text-[#236f7b]">Bouverie Gardens · Solar panel design</span><p className="mt-1 text-xs text-slate-600">Original proposed architectural 3D illustration · Planning under consideration. View the full project →</p></div>
                  </Link>
                </div>
              </div>

              <section id="brent-postcodes" className="scroll-mt-5 space-y-4">
                <h2 className="text-xl font-semibold text-[#203d42]">Architectural drawings in Wembley, Willesden, Neasden and throughout Brent</h2>
                <p className="text-sm leading-7 text-slate-700">We cover NW and HA postcodes across the borough, including streets that straddle council boundaries. Send your postcode so we can identify the responsible local planning authority and advise on your property.</p>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{POSTCODES.map(([code,area]) => <div key={code} className="min-w-0 rounded-xl border border-[#dce5e2] bg-[#f4f8f7] p-4"><strong className="text-base text-[#236f7b]">{code}</strong><p className="mt-2 text-sm leading-6 text-slate-700">{area}</p></div>)}</div>
                <h3 className="text-base font-semibold text-[#203d42]">Neighbouring boroughs and nearby areas</h3>
                <div className="flex flex-wrap gap-2">{NEARBY.map(([name,slug]) => <Link key={slug} href={"/areas/"+slug} className="rounded-lg border border-[#cbded9] px-3 py-2 text-sm font-semibold text-[#236f7b] hover:bg-[#f1f7f5]">{name} →</Link>)}</div>
              </section>

              <div className="space-y-5">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">
                  Permitted development limits in Brent
                </h2>
                <p className="text-[13px] text-slate-700">
                  This is a simplified guide to common permitted development limits. Final confirmation depends on
                  your house type, location and any Article 4 directions or conservation area status in Brent.
                </p>

                <div className="grid md:grid-cols-3 gap-8 text-[13px] text-slate-700">
                  <div>
                    <h3 className="font-semibold mb-2 uppercase tracking-[0.14em] text-slate-900">Rear extensions</h3>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Usually up to 3 m for terraced and semi-detached houses</li>
                      <li>Usually up to 4 m for detached houses</li>
                      <li>Potentially 6 m or 8 m under eligible larger-home-extension prior approval rules; not available on designated land</li>
                      <li>Single-storey height and boundary/eaves restrictions apply</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 uppercase tracking-[0.14em] text-slate-900">Loft conversions</h3>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Up to 40 m³ for terraces or 50 m³ for other qualifying houses, including previous roof additions</li>
                      <li>Roof extensions facing the highway on the principal elevation are restricted</li>
                      <li>Side glazing and opening restrictions apply</li>
                      <li>External materials to be similar</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 uppercase tracking-[0.14em] text-slate-900">Outbuildings</h3>
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Maximum 2.5 m high near boundaries</li>
                      <li>Cannot be used as a separate dwelling</li>
                      <li>Use must be incidental to the house</li>
                      <li>Coverage limits include other extensions and buildings around the original house</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-10">
                <div className="rounded-2xl bg-white shadow-sm p-6 border border-slate-100 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Planning drawings for Brent
                  </h3>
                  <ul className="list-disc pl-4 space-y-1 text-[13px] text-slate-700">
                    <li>Existing and proposed floor plans</li>
                    <li>Existing and proposed elevations</li>
                    <li>Roof plans and key sections</li>
                    <li>Block plans and location plans</li>
                    <li>Drainage and construction notes</li>
                    <li>Design statements where required</li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-white shadow-sm p-6 border border-slate-100 space-y-4">
                  <h3 className="text-[14px] font-semibold uppercase tracking-[0.14em] text-slate-900">
                    Building regulation drawings for Brent
                  </h3>
                  <ul className="list-disc pl-4 space-y-1 text-[13px] text-slate-700">
                    <li>Structural layouts and coordination with engineer</li>
                    <li>Foundation, beam and bearing information</li>
                    <li>Fire safety and escape routes</li>
                    <li>Thermal build ups and insulation specs</li>
                    <li>Ventilation and extract positions</li>
                    <li>Drainage runs and manhole information</li>
                  </ul>
                </div>
              </div>

              <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-6 space-y-3">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-emerald-900">
                  Local planning knowledge for Brent projects
                </h2>
                <p className="text-[13px] text-emerald-900">
                  Brent includes conservation areas, dense terraces, busy corridors around Wembley and a mix of post
                  war housing and period streets. We shape each scheme to suit local character and neighbour amenity so
                  approval chances are as strong as possible.
                </p>
              </div>

              <section className="rounded-2xl border border-[#cbded9] bg-[#f1f7f5] p-5 sm:p-7">
                <h2 className="text-xl font-semibold text-[#203d42]">Solar panel planning and conservation-area design in Brent</h2><p className="mt-3 text-sm leading-7 text-slate-700">Our solar panel planning drawing service helps homeowners and installers communicate the proposed PV array, roof slopes, dimensions, appearance and heritage sensitivity. We prepare clear existing and proposed roof plans, elevations and visual information and support the appropriate application where needed. Bouverie Gardens illustrates our approach in the Mount Stewart Conservation Area; Verney Street illustrates our approved extension and outbuilding work in Neasden Village Conservation Area.</p><p className="mt-3 text-sm leading-7 text-slate-700">Where Article 4 directions, listed buildings or other constraints apply, we check the property and relevant planning route before progressing. Permission is not guaranteed.</p><div className="mt-4 flex flex-wrap gap-3"><Link href={BOUVERIE_URL} className="font-bold text-sm text-[#236f7b] underline">Explore the solar panel case study</Link><Link href="/solar-panel-planning-drawings" className="font-bold text-sm text-[#236f7b] underline">Solar panel planning drawing service</Link><a href="#brent-quote" className="font-bold text-sm text-[#236f7b] underline">Request solar drawing fees</a></div>
              </section>
              <section className="space-y-4"><h2 className="text-xl font-semibold text-[#203d42]">How we work with Brent homeowners</h2><div className="grid gap-3 sm:grid-cols-3">
                {[
                  ["Tell us your postcode and proposal","We review your project type and local constraints and explain the appropriate drawing package and fixed fee."],
                  ["Survey and design","We agree the scope, arrange any required measured survey and prepare existing and proposed drawings for your review."],
                  ["Application and technical stage","Where agreed, we submit the planning package and respond to queries. Building Regulations and structural coordination are separate stages where required."]
                ].map(([title,body],i)=><div key={title} className="rounded-xl border border-[#dce5e2] bg-white p-5"><h3 className="font-semibold text-[#203d42]">{i+1}. {title}</h3><p className="mt-2 text-sm leading-6 text-slate-700">{body}</p></div>)}
              </div></section>
              <section id="brent-faqs" className="scroll-mt-5 space-y-4">
                <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">Frequently asked questions about architectural drawings and planning permission in Brent</h2>
                <div className="grid md:grid-cols-2 gap-6 text-[13px] text-slate-700">
                  {FAQ_ITEMS.map(({ question, answer }) => (
                    <div key={question} className="space-y-2 rounded-xl bg-white border border-slate-100 p-4">
                      <h3 className="font-semibold text-slate-900">{question}</h3>
                      <p>{answer}</p>
                    </div>
                  ))}
                </div>
              </section>

              <div className="rounded-2xl bg-slate-900 text-white p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em]">Ready to start your project</h2>
                  <p className="text-[13px] text-slate-300 mt-2">
                    Send your postcode and a short description. We review and reply with a fixed fee and recommended next steps.
                  </p>
                  <p className="mt-3 text-[13px] font-medium text-white">Prefer to speak? Call 020 3654 8508</p>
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
          <section aria-labelledby="brent-google-feedback" className="border-t border-[#e6eae8] bg-[#f8f4f0] py-10">
            <div className="mx-auto max-w-5xl px-4 text-center lg:px-6">
              <h2 id="brent-google-feedback" className="text-xl font-semibold text-slate-900 sm:text-2xl">Customer feedback on Google</h2>
              <div className="mt-4 text-3xl tracking-widest text-[#e8a628]" role="img" aria-label="Five-star customer feedback">★★★★★</div>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-700">WEDRAWPLANS has received five-star customer feedback. Read our published reviews on Google Business Profile.</p>
              <a href={GOOGLE_BUSINESS_PROFILE_LINK} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800">View WEDRAWPLANS on Google</a>
            </div>
          </section>
          <BoroughIntentCapture slug="brent" />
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
                Building Regulations and small residential development projects across Brent, Neasden, Willesden, Wembley, Kingsbury, Harlesden and surrounding areas.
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
