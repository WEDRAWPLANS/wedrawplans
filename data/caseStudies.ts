export type CaseStudy = {
  slug: string;
  title: string;
  shortTitle: string;
  seoDescription?: string;
  location: string;
  authority: string;
  reference: string;
  year: string;
  service: string;
  outcome: string;
  approved: boolean;
  summary: string;
  proof: string;
  leadAngle: string;
  relatedService: string;
  relatedArea: string;
  heroImage: string;
  galleryImages?: { src: string; alt: string; caption: string }[];
  secondaryImage: string;
  review?: string;
  featured?: boolean;
  decisionDate?: string;
  councilApplicationUrl?: string;
  approvedDrawings?: string;
  keyConditions?: string[];
  highlights?: string[];
  mediaNote?: string;
  animationSlot?: boolean;
  constructionSlot?: boolean;
  decisions?: { reference: string; description: string; outcome: string }[];
  projectNote?: string;
  wdpService?: string;
  homeownerGuidance?: string;
  projectVideoUrl?: string;
};

export const caseStudies: CaseStudy[] = [
{
  "slug": "gauden-road-clapham-conservation-extension",
  "title": "Conservation area extension approved in Clapham, Lambeth",
  "shortTitle": "Gauden Road, Clapham · Conservation area",
  "seoDescription": "Lambeth-approved conservation area extension in Clapham SW4. Explore original WEDRAWPLANS planning drawings, technical details and construction photographs.",
  "location": "Gauden Road, Clapham, Lambeth SW4",
  "authority": "London Borough of Lambeth",
  "reference": "21/04897/FUL",
  "year": "2022",
  "service": "Second-floor residential rear extension in Sibella Road Conservation Area",
  "outcome": "Planning permission granted",
  "approved": true,
  "featured": true,
  "summary": "A challenging rear extension to a Victorian property in the Sibella Road Conservation Area. An earlier proposal had been refused in January 2019, followed by a revised permission in November 2019. WEDRAWPLANS prepared revised elevations for the later scheme and a separate technical drawing package. Lambeth granted planning permission on 27 June 2022. Browse the complete original branded drawings, council evidence and genuine construction-stage photographs.",
  "proof": "Lambeth's delegated officer report considers historic character, the extension's scale and materials, the existing handrail, neighbouring daylight, outlook and privacy. The updated stock-brick proposal and matching balustrade were accepted subject to conditions. Twenty neighbours were consulted and no objections were received. The council's decision dated 27 June 2022 grants a single-storey rear extension at second-floor level with a new metal handrail (Flat F). This historical grant is not proof of construction completion, present validity or Building Control certification.",
  "leadAngle": "Planning a house or flat extension in a conservation area in Clapham, Stockwell, Brixton or elsewhere in Lambeth?",
  "relatedService": "/extension-plans",
  "relatedArea": "/areas/lambeth",
  "heroImage": "/images/case-studies/gauden-road-clapham-conservation-extension/construction-steel-brickwork.webp",
  "secondaryImage": "/images/case-studies/gauden-road-clapham-conservation-extension/03-proposed-rear-elevation.webp",
  "galleryImages": [
    {
      "src": "/images/case-studies/gauden-road-clapham-conservation-extension/01-floor-plan-section.webp",
      "alt": "WEDRAWPLANS original Gauden Road drawing sheet: Floor plan, services & section",
      "caption": "Floor plan, services & section"
    },
    {
      "src": "/images/case-studies/gauden-road-clapham-conservation-extension/02-floor-roof-joist-plans.webp",
      "alt": "WEDRAWPLANS original Gauden Road drawing sheet: Floor plan & joist layouts",
      "caption": "Floor plan & joist layouts"
    },
    {
      "src": "/images/case-studies/gauden-road-clapham-conservation-extension/03-proposed-rear-elevation.webp",
      "alt": "WEDRAWPLANS original Gauden Road drawing sheet: Proposed rear elevation",
      "caption": "Proposed rear elevation"
    },
    {
      "src": "/images/case-studies/gauden-road-clapham-conservation-extension/04-proposed-side-elevations.webp",
      "alt": "WEDRAWPLANS original Gauden Road drawing sheet: Proposed side elevations",
      "caption": "Proposed side elevations"
    },
    {
      "src": "/images/case-studies/gauden-road-clapham-conservation-extension/05-elevations-roof-window.webp",
      "alt": "WEDRAWPLANS original Gauden Road drawing sheet: Elevations & roof window detail",
      "caption": "Elevations & roof window detail"
    },
    {
      "src": "/images/case-studies/gauden-road-clapham-conservation-extension/06-wall-floor-window-details.webp",
      "alt": "WEDRAWPLANS original Gauden Road drawing sheet: Wall, floor & window details",
      "caption": "Wall, floor & window details"
    },
    {
      "src": "/images/case-studies/gauden-road-clapham-conservation-extension/07-roof-plan-ventilation.webp",
      "alt": "WEDRAWPLANS original Gauden Road drawing sheet: Roof plan, section & ventilation",
      "caption": "Roof plan, section & ventilation"
    },
    {
      "src": "/images/case-studies/gauden-road-clapham-conservation-extension/08-warm-roof-details.webp",
      "alt": "WEDRAWPLANS original Gauden Road drawing sheet: Warm-roof construction details",
      "caption": "Warm-roof construction details"
    }
  ],
  "decisionDate": "27 June 2022",
  "councilApplicationUrl": "https://planning.lambeth.gov.uk/online-applications/applicationDetails.do?activeTab=documents&keyVal=R49TIMBOMUS00",
  "approvedDrawings": "The decision lists the Design and Access Statement, Heritage Statement, existing and proposed second-floor and roof plans, rear and side elevations (revision C), section and west elevation, and location plan. Two approved elevation sheets appear in the gallery; the other six are original technical drawings, not council-approved planning sheets.",
  "keyConditions": [
    "Development must commence within three years of the decision.",
    "Development must follow the approved plans and drawings, subject to conditions.",
    "External finishes and making good must match the adjacent original work unless otherwise approved; coping must use traditional materials to match the existing.",
    "The approved extension's flat roof must not be used as a roof terrace, sitting-out area or other amenity space."
  ],
  "highlights": [
    "Sibella Road Conservation Area (CA58), Clapham",
    "Documented planning history: refusal in January 2019, approval in November 2019 and further permission in June 2022",
    "Revised elevations show a matching handrail and London stock brick",
    "Officer assessed the adjoining flat's daylight, privacy and outlook",
    "20 neighbours consulted; zero objections recorded",
    "Eight original architectural drawing sheets and four construction photographs"
  ],
  "wdpService": "WEDRAWPLANS prepared the revised architectural elevations and a dedicated Building Regulations drawing package including floor and roof layouts, joist layouts, sections, roof and window details. The technical sheets reflect different design revisions and should not be taken as proof that every detail was constructed or certified.",
  "homeownerGuidance": "Conservation-area extensions need a site-specific design approach, particularly where flats, roof forms, materials and neighbouring amenity are involved. Discuss your property, planning history and drawing requirements with WEDRAWPLANS. Separate Building Regulations drawing services can be agreed where needed.",
  "projectNote": "The construction-stage photographs include February 2022 files, before the June 2022 decision. Earlier permission existed in 2019. Photographs do not establish which permission was implemented or whether the completed works were certified.",
  "mediaNote": "Full-sheet WEDRAWPLANS drawings with original title blocks. Client name and precise address identifiers concealed; planning and technical sheets are distinct.",
  "constructionSlot": false
},

  {
    "slug": "bernhart-close-barnet-garage-conversion-rear-extension",
    "title": "Bernhart Close, Edgware — Conservation Area Garage Conversion & Rear Extension",
    "shortTitle": "Bernhart Close, Edgware · Conservation Area",
    "seoDescription": "Discover two 2018 Barnet planning approvals for a garage conversion and rear extension in the Watling Estate Conservation Area, with officer evidence and drawings.",
    "location": "Bernhart Close, Edgware, Barnet HA8",
    "authority": "London Borough of Barnet",
    "reference": "18/0452/HSE & 18/2968/HSE",
    "year": "2018",
    "service": "Conservation-area garage conversion into habitable accommodation and single-storey rear extension",
    "outcome": "Two householder planning permissions granted",
    "approved": true,
    "summary": "One Edgware home, two separate 2018 householder planning approvals within the Watling Estate Conservation Area. Barnet's delegated report explains why converting a garage into habitable accommodation, with a front window in place of the garage door, was compatible with the street's character. Parking, neighbour concerns, matching materials and architectural appearance were all part of the assessment. The same property also received separate consent for a single-storey rear extension. Explore the verified officer reasoning and the two independent council document records.",
    "proof": "For garage conversion reference 18/0452/HSE, Barnet's April 2018 delegated assessment identifies the Watling Estate Conservation Area, considered the proposed replacement window acceptable, cited similar garage conversions in Bernhart Close and found no significant impact on neighbour amenity or highway safety with one off-street parking space retained. Five neighbours were notified; a representation raised foundation, excavation and drainage concerns, which officers considered before recommending approval subject to conditions. This delegated report documents the officer's recommendation; the council decision record is separate. The rear extension was a distinct 2018 householder permission (18/2968/HSE), not covered by that garage report.",
    "leadAngle": "Considering a garage conversion, rear extension or conservation-area planning application in Barnet, Edgware or North London?",
    "relatedService": "/extension-plans",
    "relatedArea": "/areas/barnet",
    "heroImage": "/images/case-studies/bernhart-close-barnet-garage-conversion-rear-extension/privacy-drawing-01.webp",
    "secondaryImage": "/images/case-studies/bernhart-close-barnet-garage-conversion-rear-extension/privacy-drawing-02.webp",
    "galleryImages": [
      {
        "src": "/images/case-studies/bernhart-close-barnet-garage-conversion-rear-extension/privacy-drawing-01.webp",
        "alt": "Full WEDRAWPLANS architectural drawing 1 for Bernhart Close in Edgware: Garage conversion · Proposed ground floor and front elevation",
        "caption": "Garage conversion · Proposed ground floor and front elevation"
      },
      {
        "src": "/images/case-studies/bernhart-close-barnet-garage-conversion-rear-extension/privacy-drawing-02.webp",
        "alt": "Full WEDRAWPLANS architectural drawing 2 for Bernhart Close in Edgware: Garage conversion · Existing ground floor and elevations",
        "caption": "Garage conversion · Existing ground floor and elevations"
      },
      {
        "src": "/images/case-studies/bernhart-close-barnet-garage-conversion-rear-extension/privacy-drawing-03.webp",
        "alt": "Full WEDRAWPLANS architectural drawing 3 for Bernhart Close in Edgware: Garage conversion · Proposed floor plan and front elevation",
        "caption": "Garage conversion · Proposed floor plan and front elevation"
      },
      {
        "src": "/images/case-studies/bernhart-close-barnet-garage-conversion-rear-extension/privacy-drawing-04.webp",
        "alt": "Full WEDRAWPLANS architectural drawing 4 for Bernhart Close in Edgware: Rear extension · Proposed ground floor and rear elevation",
        "caption": "Rear extension · Proposed ground floor and rear elevation"
      },
      {
        "src": "/images/case-studies/bernhart-close-barnet-garage-conversion-rear-extension/privacy-drawing-05.webp",
        "alt": "Full WEDRAWPLANS architectural drawing 5 for Bernhart Close in Edgware: Rear extension · Existing layout and elevations",
        "caption": "Rear extension · Existing layout and elevations"
      },
      {
        "src": "/images/case-studies/bernhart-close-barnet-garage-conversion-rear-extension/privacy-drawing-06.webp",
        "alt": "Full WEDRAWPLANS architectural drawing 6 for Bernhart Close in Edgware: Rear extension · Existing side elevations and roof profiles",
        "caption": "Rear extension · Existing side elevations and roof profiles"
      }
    ],
    "decisionDate": "2018 (two separate decisions)",
    "councilApplicationUrl": "https://publicaccess.barnet.gov.uk/online-applications/applicationDetails.do?activeTab=documents&keyVal=P2YCK1JIKQK00",
    "approvedDrawings": "For the garage conversion, the delegated report lists architectural sheets P01 Rev A, P02 Rev A, P03 Rev A and P04 Rev C. The separate rear-extension drawings and decision notice should be viewed under 18/2968/HSE. Original private sheets are held off the public site until address and client identifiers are irreversibly redacted.",
    "keyConditions": [
      "The garage-conversion officer's recommended conditions required external-facing materials to match the existing dwelling.",
      "The existing off-street parking and highway access were required to be retained for vehicle parking and turning.",
      "The 2018 approvals are site-specific historic consents; they are not Building Control approvals or proof that construction was completed."
    ],
    "highlights": [
      "One conservation-area home with two separate 2018 planning permissions",
      "Garage door replaced by a front window to create habitable accommodation",
      "Officers considered streetscape character and similar local garage conversions",
      "Neighbours' foundation, drainage and excavation concerns were recorded and assessed",
      "Off-street parking retained; highways officers raised no objection",
      "Separate single-storey rear-extension approval recorded under 18/2968/HSE"
    ],
    "wdpService": "The WEDRAWPLANS project archive illustrates how well-defined existing and proposed plans can support proposals in a conservation area. In the garage conversion, the front elevation and retained parking were central to Barnet's assessment. The delegated report provides independent evidence of the officer's reasoning, rather than an unsupported claim of special treatment or guaranteed approval. The rear-extension permission is presented alongside it as a separate decision for the same property.",
    "homeownerGuidance": "Conservation-area status may affect the planning route, design detail and appearance of an alteration. The 2018 Barnet report shows why matching materials, street character, neighbouring amenity, parking provision and responses to representations matter. An identical proposal elsewhere may be assessed differently under today's policies.",
    "projectNote": "The property was explicitly identified within Watling Estate Conservation Area by Barnet's officer. The report is dated April 2018 and recommended approval subject to conditions. The public case study deliberately omits door number, applicant names and unredacted source plans.",
    "mediaNote": "Six anonymized full-sheet WEDRAWPLANS architectural drawings are displayed: three for the garage conversion and three for the separate rear extension. The exact council records remain linked.",
    "decisions": [
      {
        "reference": "18/0452/HSE",
        "description": "Garage-to-habitable-room conversion with a replacement front window. The council's delegated assessment considered conservation-area character, parking, amenity and public representations.",
        "outcome": "Planning permission granted in April 2018"
      },
      {
        "reference": "18/2968/HSE",
        "description": "Separate single-storey rear-extension householder application for the same home. The garage delegated report does not assess this second proposal.",
        "outcome": "Planning permission granted in 2018"
      }
    ]
  },
  {
    "slug": "hornby-close-camden-garage-conversion",
    "title": "Camden Garage Conversion Approved | Glazed Frontage in NW3",
    "shortTitle": "Hornby Close, Camden · Approved Garage Conversion",
    "seoDescription": "Camden garage conversion approved in NW3: see a garage door replaced with wide glazing, original planning drawings and the council's June 2026 decision.",
    "location": "Hornby Close, Camden, London NW3",
    "authority": "London Borough of Camden",
    "reference": "2026/1634/P",
    "year": "2026",
    "service": "Planning drawings for conversion of an existing garage to habitable accommodation, with a wide glazed front window",
    "outcome": "Householder planning permission GRANTED · 11 June 2026",
    "approved": true,
    "summary": "How can an unused garage become an attractive extra room without extending the front of the house? On Hornby Close in Camden, WEDRAWPLANS designed a garage-to-habitable-room conversion with a wide glazed front window replacing the former garage door. The approved proposal introduces a fixed glazed lower section and top-hung fanlight, with matching brick infill below, all within the existing opening. Camden granted householder planning permission on 11 June 2026. Compare the original frontage with the proposed glazing, explore selected plans and sections, and check the council record.",
    "proof": "Camden's householder decision notice dated 11 June 2026 grants application 2026/1634/P for replacement of the garage door with a window in connection with use of the garage as habitable space. The approved plans are the Planning Statement, Location Plan 1:1250, PP01, PP02, PP03 and PP05. The decision explains that the window and brickwork remain within the existing garage opening with no new forward extension, materials are to match the dwelling, similar conversions were considered on the street, and no neighbour objections were received. Planning permission does not by itself grant Building Regulations approval or establish that works are complete.",
    "leadAngle": "Could your garage become a bright, usable room? Ask WEDRAWPLANS for a clear fixed-fee garage conversion or planning-drawings quotation in Camden and North London.",
    "relatedService": "/planning-drawings",
    "relatedArea": "/areas/camden",
    "heroImage": "/images/case-studies/hornby-close-camden-garage-conversion/privacy-drawing-01.webp",
    "secondaryImage": "/images/case-studies/hornby-close-camden-garage-conversion/privacy-drawing-02.webp",
    "galleryImages": [
      {
        "src": "/images/case-studies/hornby-close-camden-garage-conversion/privacy-drawing-01.webp",
        "alt": "Before-and-after front elevation comparison from the approved Camden garage conversion drawings",
        "caption": "PP02 · Existing garage door and approved glazed frontage"
      },
      {
        "src": "/images/case-studies/hornby-close-camden-garage-conversion/privacy-drawing-02.webp",
        "alt": "Proposed wide white uPVC glazed garage-front window with top-opening fanlight, shown as an architectural design",
        "caption": "PP05 · Glazed frontage design close-up"
      },
      {
        "src": "/images/case-studies/hornby-close-camden-garage-conversion/privacy-drawing-03.webp",
        "alt": "Garage storage changed to habitable-room accommodation, with approved front elevation",
        "caption": "PP01 · Existing and proposed ground-floor plans"
      },
      {
        "src": "/images/case-studies/hornby-close-camden-garage-conversion/privacy-drawing-04.webp",
        "alt": "Architectural sections and design visualisation for the approved Camden garage conversion",
        "caption": "PP03 · Existing and proposed building sections"
      },
      {
        "src": "/images/case-studies/hornby-close-camden-garage-conversion/privacy-drawing-05.webp",
        "alt": "Original glazing and matching brick infill detail for approved garage conversion",
        "caption": "PP05 · Window design and material specification"
      }
    ],
    "decisionDate": "11 June 2026",
    "councilApplicationUrl": "https://camdocs.camden.gov.uk/CMWebDrawer/PlanRec?q=recContainer:%222026/1634/P%22",
    "approvedDrawings": "Camden approved the Planning Statement, Location Plan 1:1250 and drawing sheets PP01, PP02, PP03 and PP05. The five thumbnail views shown here are selected privacy-protected close-ups from those four approved drawing sheets.",
    "keyConditions": [
      "The permitted development must begin within three years of 11 June 2026.",
      "Works must follow the approved plan schedule: PP01, PP02, PP03 and PP05, with the Planning Statement and location plan.",
      "New external materials must resemble those of the existing dwelling in colour and texture, unless the approved documents specify otherwise."
    ],
    "highlights": [
      "Planning permission GRANTED by Camden on 11 June 2026",
      "Garage door replaced by a wide glazed window with top-opening fanlight",
      "Habitable-room conversion within the existing garage footprint; no forward extension",
      "Front window and brick infill designed to complement the existing façade",
      "Planning officers considered the existing street character and similar garage conversions",
      "No neighbour objections recorded in the council decision",
      "Original approved floor plans, elevations, sections and glazing detail"
    ],
    "wdpService": "WEDRAWPLANS prepared a coordinated planning-drawing package showing the original garage frontage, the new glazed window, the proposed habitable-room layout, elevations, sections and material details. The design kept the new window within the garage-door opening, maintained the relationship with the existing façade and addressed the external appearance considered by Camden. The June 2026 decision gives homeowners independently verifiable evidence of the planning outcome.",
    "homeownerGuidance": "A garage conversion can make use of existing space, but replacing a garage door with glazing alters the external elevation and may require planning permission. Camden's decision considered matching materials, the local streetscape, parking policy and neighbouring amenity. Building Regulations issues such as thermal insulation, ventilation, safety glazing, fire safety and damp protection are assessed separately; approval of this planning application is not Building Control approval.",
    "projectNote": "Planning permission granted on 11 June 2026. The images show the approved architectural proposal, not photographs of completed building work.",
    "mediaNote": "Five close-up WEDRAWPLANS drawing views show the approved before-and-after garage frontage, proposed glazing, existing and proposed floor plans, sections and the window specification."
  },
  {
    "slug": "pendle-road-wandsworth-max-space-loft-conversion",
    "title": "Wandsworth Loft Conversion | Maximum Roof Space in SW16",
    "shortTitle": "Pendle Road · Maximum Roof Space Loft Conversion",
    "seoDescription": "Explore a Wandsworth rear dormer loft conversion designed for two bedrooms and a bathroom, with three front rooflights. Lawful Development Certificate granted.",
    "location": "Pendle Road, Furzedown, Wandsworth, London SW16",
    "authority": "London Borough of Wandsworth",
    "reference": "PA2026/0478/CLP",
    "year": "2026",
    "service": "Rear dormer loft conversion with three front rooflights, two loft bedrooms, bathroom and Lawful Development Certificate",
    "outcome": "Lawful Development Certificate (Proposed) GRANTED · 25 November 2026",
    "approved": true,
    "featured": false,
    "summary": "How much extra living space can a well-planned rear dormer unlock? This Pendle Road, Wandsworth sample drawing package shows how WEDRAWPLANS designed a rear dormer loft conversion to make maximum practical use of the existing roof space. The proposed arrangement provides two loft bedrooms, a bathroom and three front-slope rooflights, with a calculated 33.42m³ additional roof volume—within the 40m³ allowance shown in the drawings. Wandsworth Council granted a Certificate of Lawfulness (Proposed) on 25 November 2026. Explore the original 3D designs, before-and-after roof views, floor plans, sections and approved volume calculations.",
    "proof": "Wandsworth Council's decision notice dated 25 November 2026 confirms that the proposed rear dormer roof extension and three front rooflights would be lawful under section 192 of the Town and Country Planning Act 1990, subject to the conditions stated in the certificate. Reference PA2026/0478/CLP. The certificate includes approved document sheets ID-00, ID-01, ID-04, ID-05, ID-06, ID-07 and ID-08, as well as the location plan. The recorded roof enlargement volume is 33.42m³ against the 40m³ terraced-house allowance in ID-08. The council separately notes Building Regulations still apply. This is a Lawful Development Certificate, not householder planning permission or evidence that construction has been completed.",
    "leadAngle": "Planning a dormer loft conversion in Wandsworth, Furzedown or Streatham? Request a fixed-fee quote for loft conversion drawings and the appropriate council application.",
    "relatedService": "/loft-conversion-plans",
    "relatedArea": "/areas/wandsworth",
    "heroImage": "/images/case-studies/pendle-road-wandsworth-max-space-loft-conversion/drawing-01.webp",
    "secondaryImage": "/images/case-studies/pendle-road-wandsworth-max-space-loft-conversion/drawing-06.webp",
    "galleryImages": [
      {
        "src": "/images/case-studies/pendle-road-wandsworth-max-space-loft-conversion/drawing-01.webp",
        "alt": "Original WEDRAWPLANS ID-01 full architectural sheet with existing and proposed 3D front and rear roof views",
        "caption": "Drawing 1 · ID-01 — Before & after roof design · 3D views"
      },
      {
        "src": "/images/case-studies/pendle-road-wandsworth-max-space-loft-conversion/drawing-06.webp",
        "alt": "Full WEDRAWPLANS ID-06 drawing sheet showing two loft bedrooms, bathroom and visualisation",
        "caption": "Drawing 2 · ID-06 — Detailed proposed loft · 3D layout"
      },
      {
        "src": "/images/case-studies/pendle-road-wandsworth-max-space-loft-conversion/drawing-00.webp",
        "alt": "Original WEDRAWPLANS ID-00 architectural cover drawing showing proposed rear dormer",
        "caption": "Drawing 3 · ID-00 — Proposed rear dormer · Cover visual"
      },
      {
        "src": "/images/case-studies/pendle-road-wandsworth-max-space-loft-conversion/drawing-04.webp",
        "alt": "Full WEDRAWPLANS ID-04 plans showing proposed loft bedrooms, bathroom, stairs and rooflights",
        "caption": "Drawing 4 · ID-04 — Proposed floor and roof plans"
      },
      {
        "src": "/images/case-studies/pendle-road-wandsworth-max-space-loft-conversion/drawing-05.webp",
        "alt": "Full WEDRAWPLANS ID-05 drawing showing front rooflights, rear dormer and architectural section",
        "caption": "Drawing 5 · ID-05 — Proposed elevations and section"
      },
      {
        "src": "/images/case-studies/pendle-road-wandsworth-max-space-loft-conversion/drawing-08.webp",
        "alt": "Full WEDRAWPLANS ID-08 calculation drawing showing proposed dormer within 40m³ allowance",
        "caption": "Drawing 6 · ID-08 — Roof volume calculation · 33.42m³"
      },
      {
        "src": "/images/case-studies/pendle-road-wandsworth-max-space-loft-conversion/drawing-02.webp",
        "alt": "Full WEDRAWPLANS ID-02 original existing house, loft and roof plans",
        "caption": "Drawing 7 · ID-02 — Existing floor and roof plans"
      },
      {
        "src": "/images/case-studies/pendle-road-wandsworth-max-space-loft-conversion/drawing-03.webp",
        "alt": "Full WEDRAWPLANS ID-03 original existing elevations and section",
        "caption": "Drawing 8 · ID-03 — Existing elevations and section"
      },
      {
        "src": "/images/case-studies/pendle-road-wandsworth-max-space-loft-conversion/drawing-07.webp",
        "alt": "Full WEDRAWPLANS ID-07 site-plan comparison for rear dormer and three rooflights",
        "caption": "Drawing 9 · ID-07 — Existing and proposed site plans"
      }
    ],
    "decisionDate": "25 November 2026",
    "councilApplicationUrl": "https://planning.wandsworth.gov.uk/wandsworth/application-details/1261233",
    "approvedDrawings": "Wandsworth's 25 November 2026 certificate lists the Location Plan, ID-00, ID-01, ID-04, ID-05, ID-06, ID-07 and ID-08. The full nine-sheet drawing gallery also provides ID-02 existing plans and ID-03 existing elevations as contextual design drawings; those two are not listed as decision plans.",
    "keyConditions": [
      "Externally visible dormer materials should be of similar appearance to the existing house, as specified by Wandsworth's certificate.",
      "Original roof eaves are to be maintained or reinstated with the dormer set back from eaves as described in the certificate.",
      "Side-facing windows, where applicable, require obscure glazing and restricted opening heights.",
      "Lawfulness depends on the physical site conditions described by the submitted drawings. Changes before construction can affect the certificate's applicability.",
      "Building Regulations and any applicable Party Wall responsibilities remain separate."
    ],
    "highlights": [
      "Lawful Development Certificate granted on 25 November 2026",
      "Substantial rear dormer designed to increase usable roof-space headroom",
      "Three front rooflights to bring daylight into the loft",
      "Two additional loft bedrooms with a bathroom shown on the proposed plans",
      "Calculated dormer volume 33.42m³ within the 40m³ terraced-house allowance",
      "6.58m³ below the stated allowable volume",
      "Original 3D roof views, loft floor plans, elevations, sections and calculation details"
    ],
    "wdpService": "WEDRAWPLANS developed and illustrated a roof-space-maximisation scheme using existing and proposed architectural plans, 3D visualisation, elevations, sections, roof-volume calculations and council-submission documentation. The drawings explain how a rear dormer can use more of the sloping roof and provide meaningful accommodation, while demonstrating how the design fits the specified permitted development framework.",
    "homeownerGuidance": "Every property needs its own assessment before assuming a dormer loft conversion qualifies as permitted development. Previous roof enlargements, Article 4 restrictions, original roof form, conservation controls, materials and site-specific conditions can alter the route. A proposed Lawful Development Certificate provides statutory confirmation on the submitted design; Building Regulations compliance and structural design are separate matters.",
    "projectNote": "The gallery presents sample architectural proposal drawings rather than completed construction photography. All nine full drawing sheets preserve their original WEDRAWPLANS template, notes and scales, with the client name and property door number omitted.",
    "mediaNote": "Nine complete original WEDRAWPLANS A1 drawing-sheet illustrations, with the full title-block format, scales, drawing labels and notes retained, show the proposed roof-space conversion and the certified 33.42m³ volume calculation."
  },
  {
    slug: "grange-road-edgware-side-extension-lawful-development-building-regulations",
    title: "Edgware Side Extension | Lawful Development Certificate, Building Regulations & Structural Coordination",
    shortTitle: "Grange Road, Edgware · Side Extension",
    seoDescription: "Barnet side extension: see a granted Lawful Development Certificate, proposed planning plans, BR01–BR07 Building Regulations drawings, construction and structural coordination in Edgware.",
    location: "Grange Road, Edgware, Barnet HA8",
    authority: "London Borough of Barnet",
    reference: "16/2012/192",
    councilApplicationUrl: "https://publicaccess.barnet.gov.uk/online-applications/applicationDetails.do?activeTab=documents&keyVal=O4U9H5JII8C00",
    year: "2016",
    decisionDate: "20 April 2016",
    service: "Single-storey side extension drawings, lawful development certificate, Building Regulations plans and structural engineering coordination",
    outcome: "Certificate of Lawfulness granted",
    approved: true,
    featured: true,
    summary: "WEDRAWPLANS coordinated planning drawings for an Edgware side extension and relocated entrance, with Barnet granting a Certificate of Lawfulness on 20 April 2016. The separately prepared Building Regulations package demonstrates the construction detailing, drainage, insulation and structural coordination that can follow the planning stage for a homeowner's extension.",
    proof: "Barnet's decision under section 192, reference 16/2012/192, dated 20 April 2016, certified the side extension and relocated entrance as lawful under the applicable permitted-development rules. The council decision lists drawings P01, P02, P03 and P04. The certificate is not a Building Regulations approval.",
    leadAngle: "Planning a side extension or a separate Building Regulations package in Barnet or Edgware?",
    relatedService: "/extension-plans",
    relatedArea: "/areas/barnet",
    heroImage: "/images/case-studies/grange-road-edgware-side-extension/planning-01-proposed-floor-and-roof.webp",
    secondaryImage: "/images/case-studies/grange-road-edgware-side-extension/br-01-ground-floor-services.webp",
    approvedDrawings: "Barnet's 2016 certificate refers to planning drawings P01, P02, P03 and P04. The separate BR01, BR02, BR03, BR04 and BR07 sheets shown here are Building Regulations technical drawings and are not described as council-approved planning drawings.",
    keyConditions: [
      "The section 192 certificate established lawfulness for the submitted 2016 proposal, not a new planning permission for other properties.",
      "The council's certificate does not establish Building Regulations approval or structural calculations sign-off.",
      "External materials and any other details must be assessed against the rules and requirements applicable to a new project.",
    ],
    highlights: [
      "Three-metre-wide, 7.19-metre-deep single-storey side extension",
      "Front entrance relocation within the proposed architectural package",
      "Barnet Certificate of Lawfulness issued on 20 April 2016",
      "Four original planning sheets with the proposed plan featured first",
      "Five original Building Regulations sheets with BR01 featured first",
      "Construction details, roof structure, drainage, services, foundations and structural engineering interfaces",
    ],
    wdpService: "WEDRAWPLANS planning drawings, lawful-development application and detailed Building Regulations architectural drawing package with structural engineering coordination where required.",
    homeownerGuidance: "A Lawful Development Certificate confirms the position of a particular development under the rules applicable to that site and date. Building Regulations and any structural engineering design remain separate technical requirements.",
    projectNote: "The original Barnet officer report identified the property as within the Watling Estate Conservation Area while finding permitted-development rights still available for this particular 2016 application. This is not a general statement that identical extensions are lawful on other conservation-area sites.",
    mediaNote: "This case study includes the Barnet Certificate of Lawfulness for the side extension and separate Building Regulations design information. Technical drawings demonstrate coordination; they do not establish a Building Control approval or completion certificate.",
  },
  {
    slug: "finchley-mixed-use-ground-floor-residential-lawfulness",
    title: "Finchley Commercial & Residential Property | Ground-Floor Dwelling Confirmed Lawful",
    shortTitle: "Finchley mixed-use conversion",
    seoDescription: "Explore a Finchley mixed-use shop and residential property where Barnet Council confirmed the established rear ground-floor dwelling as lawful under Section 191.",
    location: "Regents Park Road, Finchley, London N3",
    authority: "London Borough of Barnet",
    reference: "23/2690/191",
    councilApplicationUrl: "https://publicaccess.barnet.gov.uk/online-applications/applicationDetails.do?activeTab=documents&keyVal=RWK6CJJI09100",
    year: "2023",
    decisionDate: "8 August 2023",
    service: "Mixed-use commercial and residential ground-floor layout; existing-use certificate for self-contained dwelling",
    outcome: "Certificate of Lawfulness granted",
    approved: true,
    featured: true,
    summary: "A Finchley high-street mixed-use property with a retained commercial shop at the front and a separate self-contained dwelling at the rear of the ground floor. Following an earlier refused retrospective application and a successfully challenged enforcement notice, Barnet issued a Certificate of Lawfulness for the established residential use on 8 August 2023.",
    proof: "Barnet's Section 191 decision (23/2690/191, 8 August 2023) certifies the use of the rear ground-floor unit as a self-contained Class C3 dwelling. Its delegated report explains that earlier retrospective planning permission had been refused and an enforcement notice later quashed on appeal; the Council accepted evidence of continuous residential occupation exceeding four years under the legislation applicable to the historic case. This was not a fresh grant of planning permission for a new conversion.",
    approvedDrawings: "Existing architectural drawing P02A: ground-floor arrangement with retained shop and residential living/kitchen, bedroom, shower and access areas; also showing first-floor plan and rear elevation. The full original WEDRAWPLANS architectural sheet is displayed as supplied, retaining its title block and complete arrangement.",
    highlights: [
      "Front ground-floor shop retained alongside separate rear residential accommodation",
      "Existing self-contained Class C3 dwelling established as lawful",
      "Mixed-use plans documenting separate commercial and domestic areas",
      "Earlier retrospective planning refusal and enforcement history addressed through appeal",
      "Barnet Certificate of Lawfulness issued 8 August 2023"
    ],
    wdpService: "The project archive includes an existing floor-plan and rear-elevation sheet carrying the WEDRAWPLANS title block, illustrating the distinction between the ground-floor commercial premises and residential unit. The subsequent council certificate records the lawful status of the established dwelling; the available decision documents do not establish that WEDRAWPLANS acted as the planning appeal or certificate agent.",
    homeownerGuidance: "Changing part of a shop or mixed-use property to a flat requires a case-specific check of the current planning position, use classes, permitted-development restrictions, access, fire separation, natural light, amenity, Building Regulations and any required consents. This historic Section 191 certificate confirms an existing lawful use, not a blanket right to create a new dwelling. WEDRAWPLANS can prepare architectural survey and drawing packages for proposed mixed-use layouts and lawful-development submissions.",
    mediaNote: "The displayed image is the original WEDRAWPLANS existing plans and rear elevation sheet supplied for this case study. It documents an existing arrangement, not a newly proposed conversion. No photographs of completed construction are claimed.",
    projectNote: "Historic planning outcome: Barnet certificate 23/2690/191 granted on 8 August 2023 for existing rear ground-floor Class C3 residential use. The historical four-year evidence period must not be read as general advice on current enforcement time limits.",
    leadAngle: "Considering a shop-to-flat conversion, mixed-use property layout or lawful residential-use application in Finchley or Barnet?",
    relatedService: "/commercial/mixed-use",
    relatedArea: "/areas/barnet",
    heroImage: "/images/case-studies/finchley-mixed-use-ground-floor-lawfulness/original-existing-p02a.png",
    secondaryImage: "",
    galleryImages: [
      { src: "/images/case-studies/finchley-mixed-use-ground-floor-lawfulness/original-existing-p02a.png", alt: "Original full WEDRAWPLANS P02A architectural sheet showing existing first-floor plan, ground-floor shop and rear self-contained residence, and rear elevation", caption: "Drawing 1 · Original WEDRAWPLANS P02A — existing ground and first-floor plans and rear elevation" }
    ],
    decisions: [
      { reference: "21/6338/RCU", description: "Earlier retrospective application concerning the rear ground-floor dwelling", outcome: "Refused; subsequent planning appeal dismissed" },
      { reference: "APP/N5090/C/22/3301974", description: "Appeal against the enforcement notice relating to subdivision and residential use", outcome: "Enforcement notice quashed" },
      { reference: "23/2690/191", description: "Section 191 Certificate of Lawfulness for rear ground-floor Class C3 dwelling", outcome: "Lawful — 8 August 2023" }
    ]
  },

  {
    slug: "sistova-road-wandsworth-extension-basement",
    seoDescription: "Wandsworth granted permission for a single-storey side/rear extension, excavation to enlarge the existing basement and form a rear lightwell, and a replacement side window at Sistova Road. See the project details and request a fixed-fee drawing quote from WEDRAWPLANS.",
    wdpService: "WEDRAWPLANS surveyed and developed the existing and proposed plans, elevations and sections for the side/rear extension and basement works. The practice prepared the application drawing revisions and fire-safety information, submitted the planning material and maintained communication with Wandsworth's case officer until permission was granted.",
    homeownerGuidance: "For basement and rear extension proposals in Wandsworth, the drawings need to demonstrate existing and proposed levels, neighbour relationships, glazing and external finishes. WEDRAWPLANS can assess the site and prepare a coordinated submission.",
    highlights: ["Single-storey side and rear extension","Basement enlargement and formation of a rear lightwell","Replacement side window and associated access alterations","Revised drawings and fire-safety information referenced by the council"],
    title: "Approved Side & Rear Extension with Basement Lightwell in Wandsworth",
    shortTitle: "Sistova Road, Wandsworth",
    location: "Sistova Road, Wandsworth, SW12",
    authority: "London Borough of Wandsworth",
    reference: "2026/1748",
    councilApplicationUrl: "https://planning.wandsworth.gov.uk/wandsworth/application-details/1242434",
    year: "2026",
    service: "Side and rear extension, basement lightwell and access works",
    outcome: "Planning permission granted",
    approved: true,
    summary: "WEDRAWPLANS prepared coordinated architectural planning drawings for a single-storey side and rear extension, basement enlargement and rear lightwell at Sistova Road. Wandsworth granted planning permission on 15 October 2026. The project demonstrates how plans, elevations, sections, 3D design and case-officer liaison bring a complex house-extension proposal together.",
    proof: "The Wandsworth Council decision dated 15 October 2026 (application 2026/1748) confirms planning permission and expressly includes the WEDRAWPLANS Fire Safety Statement and revised architectural plans among the approved documents. The consent records conditions concerning matching external materials and obscure glazing to protect neighbouring privacy.",
    decisionDate: "15 October 2026",
    approvedDrawings: "Location plan dated 07/05/2026; ID-07 dated 28/09/2026; ID-04, ID-05 and ID-06 Revision R1-A; WEDRAWPLANS Fire Safety Statement; email dated 23/09/2026.",
    keyConditions: ["External materials must match the existing building.", "The rear extension window must be obscure-glazed and non-opening, subject to the approved high-level opening exception."],
    leadAngle: "Planning a side, rear or basement extension in Wandsworth or South West London?",
    relatedService: "/extension-plans",
    relatedArea: "/areas/wandsworth",
    galleryImages: [
      { src: "/images/case-studies/sistova-road-wandsworth-extension-basement/01-before-after-3d-design-views.webp", caption: "Existing and proposed 3D design views", alt: "WEDRAWPLANS full presentation sheet showing existing and proposed 3D extension views at Sistova Road" },
      { src: "/images/case-studies/sistova-road-wandsworth-extension-basement/02-proposed-floor-roof-plans.webp", caption: "Proposed floor and roof plans", alt: "Full WEDRAWPLANS architectural drawing sheet with proposed floor plans and roof plan at Sistova Road" },
      { src: "/images/case-studies/sistova-road-wandsworth-extension-basement/03-proposed-elevations-section.webp", caption: "Proposed elevations and section", alt: "WEDRAWPLANS drawings showing proposed elevations and section for the Sistova Road extension" },
      { src: "/images/case-studies/sistova-road-wandsworth-extension-basement/04-proposed-sectional-design.webp", caption: "Proposed sectional design", alt: "WEDRAWPLANS proposed building section showing the extension and basement relationship" },
    ],
    heroImage: "/images/case-studies/sistova-road-wandsworth-extension-basement/01-before-after-3d-design-views.webp",
    secondaryImage: "",
    review: "This approved Wandsworth project is also supported by genuine client feedback published following the WEDRAWPLANS service.",
    featured: true
  },
  {
    slug: "sutton-loft-conversion-planning-permission-wallington",
    title: "Approved Loft Conversion in Sutton | Wallington Rear Dormer & Rooflights",
    shortTitle: "Wallington Loft Conversion, Sutton",
    seoDescription: "Sutton loft conversion approved in Wallington: rear dormer, side rooflights and new bedroom with en-suite. See original WEDRAWPLANS drawings and the council decision.",
    location: "Wallington, Sutton SM6",
    authority: "London Borough of Sutton",
    reference: "DM2026/00755",
    councilApplicationUrl: "https://planningregister.sutton.gov.uk/online-applications/applicationDetails.do?activeTab=summary&keyVal=TH19NGKCHXM00",
    year: "2026",
    decisionDate: "3 November 2026",
    service: "Loft conversion with rear dormer, side rooflights, bedroom and en-suite",
    outcome: "Planning permission granted",
    approved: true,
    featured: true,
    summary: "WEDRAWPLANS prepared the original planning drawings and architectural design visualisations for a Wallington upper-floor flat loft conversion. The approved scheme introduces a rear dormer and side rooflights to create a loft bedroom with an en-suite and eaves storage. Sutton Council granted planning permission on 3 November 2026, despite the site's position within an Area of Special Local Character.",
    proof: "Sutton's planning decision DM2026/00755 was dated 3 November 2026, following validation on 28 September 2026. The approved description was 'Conversion of loft space involving a dormer extension at rear and rooflights to side roofslopes'. The council's delegated report concluded that the rear dormer and rooflights would be subordinate and sympathetic to the roof, would not harm the wider Area of Special Local Character, and would not unacceptably affect neighbouring outlook, privacy or light. The report recorded no representations or objections. Permission is subject to approved-plan, external-materials and Fire Safety Statement conditions and is not a Building Regulations approval.",
    approvedDrawings: "Sutton Council lists WEDRAWPLANS architectural sheets ID-00 (existing and proposed 3D visualisations), ID-01 (existing ground and first-floor plans), ID-02 (existing loft and roof plans), ID-03 (existing elevations), ID-04 (proposed ground and first-floor plans), ID-05 (proposed loft and roof plans), ID-06 (proposed elevations), and ID-07 (existing and proposed sections), plus supporting fire-safety information, location plan and site photos.",
    highlights: ["Planning permission granted by Sutton Council on 3 November 2026 (DM2026/00755)","Rear dormer loft conversion with rooflights to the side roofslopes","Bedroom, en-suite and retained eaves storage shown on the proposed loft plan","Design assessed within an Area of Special Local Character","Officer found the roof alterations subordinate and sympathetic","Neighbouring amenity and London Plan fire-safety matters assessed","Eight original full-sheet WEDRAWPLANS drawing presentations with discreet watermark"],
    keyConditions: ["Works must follow the drawings and documents listed in the planning permission.","External-facing materials and finishes must be similar to the original building unless otherwise shown on the approved drawings.","The works must follow the approved Fire Safety Statement (FSC1).","Development must begin within three years of the 3 November 2026 decision."],
    wdpService: "WEDRAWPLANS developed the existing and proposed architectural floor plans, loft and roof plans, elevations, sections and 3D design presentation. The drawings establish the existing attic arrangement, proposed loft bedroom and en-suite, rear dormer and side rooflights, together with stair access and the relationship to the rest of the upper-floor flat. Council records confirm approval of the submitted plan references; the supplied documents do not demonstrate completion of the construction works.",
    homeownerGuidance: "Loft conversions in Wallington, Sutton, Carshalton, Belmont, Cheam and nearby areas may require planning permission depending on the roof design, property type and local constraints. Flats generally do not benefit from the same householder permitted-development rights as dwellinghouses. WEDRAWPLANS can assess planning options, prepare architectural drawings and coordinate a separate Building Regulations drawing package where required.",
    mediaNote: "WEDRAWPLANS architectural 3D views show the approved loft design, not completed construction. The interior examples are design inspiration only; construction completion has not been verified.",
    projectNote: "Site: an existing upper-floor flat within Sutton's Area of Special Local Character. The application was validated on 28 September 2026 and planning permission granted 3 November 2026. This project should not be described as a completed conversion or Building Regulations approval.",
    leadAngle: "Considering a rear dormer or rooflight loft conversion in Sutton, Wallington or nearby South London?",
    relatedService: "/loft-conversion-plans",
    relatedArea: "/areas/sutton",
    heroImage: "/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-01-3d-before-after.webp",
    secondaryImage: "/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-02-proposed-loft-and-roof.webp",
    galleryImages: [{"src":"/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-01-3d-before-after.webp","alt":"Original WEDRAWPLANS 3D drawing sheet showing existing and proposed Wallington roof and loft conversion views","caption":"Drawing 1 · ID-00 · Original existing and proposed 3D architectural visuals"},{"src":"/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-02-proposed-loft-and-roof.webp","alt":"Full WEDRAWPLANS drawing ID-05 showing proposed loft bedroom, en-suite, eaves and rooflights in Sutton","caption":"Drawing 2 · ID-05 · Proposed loft and roof plans"},{"src":"/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-03-proposed-elevations.webp","alt":"Original WEDRAWPLANS proposed building elevations ID-06 for Sutton rear dormer and rooflight loft approval","caption":"Drawing 3 · ID-06 · Proposed front, rear and side elevations"},{"src":"/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-04-existing-proposed-sections.webp","alt":"Original WEDRAWPLANS existing and proposed sections ID-07 for Wallington loft, dormer and stair access","caption":"Drawing 4 · ID-07 · Existing and proposed sections"},{"src":"/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-05-proposed-floor-plans.webp","alt":"Original WEDRAWPLANS ID-04 proposed ground and first-floor plans showing access and safety features for Sutton loft scheme","caption":"Drawing 5 · ID-04 · Proposed floor plans"},{"src":"/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-06-existing-loft-and-roof.webp","alt":"Original WEDRAWPLANS ID-02 existing loft room, eaves and roof layouts before Wallington conversion","caption":"Drawing 6 · ID-02 · Existing loft and roof plans"},{"src":"/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-07-existing-floor-plans.webp","alt":"Original WEDRAWPLANS ID-01 existing ground and first-floor plans for Wallington planning application","caption":"Drawing 7 · ID-01 · Existing floor plans"},{"src":"/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-08-existing-elevations.webp","alt":"Original WEDRAWPLANS ID-03 existing elevations before Sutton loft conversion","caption":"Drawing 8 · ID-03 · Existing building elevations"},{"src":"/images/case-studies/sutton-wallington-loft-conversion-2026/interior-inspiration-visuals.webp","alt":"Client-supplied en-suite design reference photographs and conceptual loft interior visualisations, not photos of the completed Sutton loft project","caption":"Interior inspiration · En-suite and loft design references — not completed project photographs"}],
  },

  {
    slug: "leicester-road-barnet-rear-extension-planning-building-regulations-structural",
    title: "Leicester Road, Barnet | 4m Rear Extension & Building Regulations",
    shortTitle: "Leicester Road, Barnet · 4m Rear Extension",
    seoDescription: "See a 4m rear extension on Leicester Road, Barnet, with prior approval granted, original WEDRAWPLANS animation, Building Regulations plans and structural coordination.",
    location: "Leicester Road, Barnet EN5",
    authority: "London Borough of Barnet",
    reference: "20/1467/PNH",
    councilApplicationUrl: "https://publicaccess.barnet.gov.uk/online-applications/applicationDetails.do?activeTab=documents&keyVal=Q7E9EZJI0DC00",
    year: "2020",
    decisionDate: "29 April 2020",
    service: "4-metre single-storey rear extension: planning prior approval, Building Regulations drawings and structural engineering coordination",
    outcome: "Prior approval granted",
    approved: true,
    featured: false,
    summary: "WEDRAWPLANS supported a 4-metre Barnet rear extension through the larger-home-extension prior-approval process, granted on 29 April 2020, and prepared a separate preliminary Building Regulations drawing package. The project shows how coordinated architectural plans, construction details and structural engineer design interfaces can give homeowners a clearer route from planning to technical design.",
    proof: "Barnet Council decision 20/1467/PNH, dated 29 April 2020, confirms that prior approval was required and granted for a single-storey rear extension 4.00 metres deep from the original rear wall, with eaves height 3.00 metres and maximum height 3.20 metres. The notice expressly states that this is not a lawful development certificate, requires compliance with the applicable permitted development requirements, and does not provide Building Regulations approval. A separate WEDRAWPLANS technical drawing package dated 30 April 2020 is marked PRELIMINARY and includes notes for structural engineer confirmation. No Building Control completion certificate or structural sign-off has been supplied.",
    approvedDrawings: "Original planning drawings P02/P03/P05/P06 illustrate the existing and proposed floor/roof and elevations, including adjacent context. Original BR-01 to BR-06 sheets document the kitchen extension layout (approximately 16.89 m²), building services, indicative floor/wall/roof U-values, cavity construction, roof joists, drainage, window and rooflight details, damp-proofing and foundation interfaces. A preliminary 203x203UC52 steel beam indication is explicitly marked for structural engineer confirmation; the drawings do not constitute final structural calculations or approved Building Regulations plans. Full-size sheet images are privacy-redacted and discretely watermarked.",
    highlights: ["Barnet Council granted 4m larger-home-extension prior approval on 29 April 2020 (20/1467/PNH)","Proposed rear extension 4.00m deep, 3.00m eaves and 3.20m maximum height","Approximately 16.89m² rear kitchen extension illustrated on the technical plan","Original architectural animation showing street, garden and roof-level perspectives","Existing/proposed planning plans and elevations coordinated with technical drawings","Separate preliminary Building Regulations plans for services, wall/roof/floor build-ups and thermal performance","Structural opening and beam interfaces identified for checking by a structural engineer","Rooflight, drainage, foundation, window and junction details documented"],
    keyConditions: ["The prior approval is a planning-only decision under the larger-house-extension procedure, not a lawful development certificate.","The scheme must comply with all applicable Class A requirements and approved details; Barnet requested notification when completed.","The separately produced technical sheets are marked PRELIMINARY; structural engineer confirmation and Building Control requirements must be addressed independently.","Drawings and indicative 2020 U-values should not be treated as current 2026 Building Regulations specifications without an updated assessment."],
    wdpService: "For this project WEDRAWPLANS produced architectural planning drawings and an architectural animation, submitted the larger-home-extension notification to Barnet, and assembled a Building Regulations-focused technical package identifying the ground-floor extension plan, service layouts, floor construction, cavity-wall build-ups, roof construction, glazing and rooflight junctions, foundations, drainage and areas requiring structural engineer verification. This demonstrates an integrated drawing and coordination workflow, not evidence of structural engineer certification or final Building Control consent.",
    homeownerGuidance: "Planning a rear extension in Barnet, Mill Hill, Finchley, Edgware, Hendon or neighbouring North London? WEDRAWPLANS can assess the appropriate planning or prior-approval route, prepare existing and proposed drawings and coordinate Building Regulations drawings with separate structural engineering design/calculations as needed. Building Control approval, party-wall obligations and site-specific structure/drainage decisions remain separate requirements. The 2020 project details are historical examples, not standard current compliance values.",
    mediaNote: "The architectural animation illustrates the proposed extension. Barnet's 2020 decision granted planning prior approval; separately prepared Building Regulations drawings are preliminary technical design information.",
    projectNote: "This is a documented combined architectural design and coordination example. The supported public outcome is Barnet prior approval on 29 April 2020, not full planning permission nor Building Regulations approval. BR-01–BR-06 are labelled preliminary and expressly defer beam/joist/foundation verification to a structural engineer. The adjacent property's historic six-metre extension shown for context must not be confused with this four-metre proposal.",
    leadAngle: "Thinking of a 4m or 6m rear extension in Barnet? Ask for a fixed-fee planning and Building Regulations drawing package with structural coordination.",
    relatedService: "/extension-plans",
    relatedArea: "/areas/barnet",
    heroImage: "/images/case-studies/leicester-road-barnet-combined-extension/highlights-poster.webp",
    secondaryImage: "/images/case-studies/leicester-road-barnet-combined-extension/01-planning-existing-proposed-side-elevations.webp",
    galleryImages: [{"src":"/images/case-studies/leicester-road-barnet-combined-extension/01-planning-existing-proposed-side-elevations.webp","alt":"Original WEDRAWPLANS existing and proposed side elevations for four metre Barnet rear extension, with neighbouring context and dimensions","caption":"Drawing 1 · P06 · Existing and proposed side elevations showing the approved 4m projection and neighbour context"},{"src":"/images/case-studies/leicester-road-barnet-combined-extension/02-planning-proposed-floor-and-roof.webp","alt":"Original WEDRAWPLANS proposed floor and roof plan for Barnet single-storey rear extension","caption":"Drawing 2 · P03 · Proposed ground-floor and roof arrangements"},{"src":"/images/case-studies/leicester-road-barnet-combined-extension/03-planning-existing-floor-and-elevations.webp","alt":"Original WEDRAWPLANS existing ground floor and existing elevation sheet for Barnet extension","caption":"Drawing 3 · P02 · Existing floor plan and elevations"},{"src":"/images/case-studies/leicester-road-barnet-combined-extension/04-planning-proposed-side-elevation.webp","alt":"Original WEDRAWPLANS proposed side elevation drawing for single-storey Barnet rear extension","caption":"Drawing 4 · P03 · Proposed side elevation and external context"},{"src":"/images/case-studies/leicester-road-barnet-combined-extension/05-planning-front-elevation-and-photo.webp","alt":"Original WEDRAWPLANS existing front elevation and existing property photograph","caption":"Drawing 5 · P05 · Existing front elevation with original survey photograph"},{"src":"/images/case-studies/leicester-road-barnet-combined-extension/06-building-regulations-plan-services-u-values.webp","alt":"Original preliminary WEDRAWPLANS Building Regulations sheet BR-01 with extension plans, services layout, floor, wall and roof U-values","caption":"Drawing 6 · BR-01 · Preliminary ground-floor and services plans, floor/wall/roof construction build-ups and U-values"},{"src":"/images/case-studies/leicester-road-barnet-combined-extension/07-building-regulations-roof-joists.webp","alt":"Original preliminary WEDRAWPLANS BR-02 roof joist plan and flat roof detail for Barnet extension","caption":"Drawing 7 · BR-02 · Preliminary roof and joist layouts, timber and flat-roof construction details"},{"src":"/images/case-studies/leicester-road-barnet-combined-extension/08-building-regulations-proposed-elevations.webp","alt":"Original preliminary WEDRAWPLANS BR-03 proposed rear and side elevations for Barnet rear extension","caption":"Drawing 8 · BR-03 · Preliminary proposed rear and side elevations with construction notes"},{"src":"/images/case-studies/leicester-road-barnet-combined-extension/09-building-regulations-section-and-windows.webp","alt":"Original preliminary WEDRAWPLANS BR-04 section, window construction and fire-stopping details","caption":"Drawing 9 · BR-04 · Preliminary construction section, window junctions and fire-stopping details"},{"src":"/images/case-studies/leicester-road-barnet-combined-extension/10-building-regulations-foundation-and-rooflights.webp","alt":"Original preliminary WEDRAWPLANS BR-05 foundation detail, rooflight and floor-to-wall construction interfaces","caption":"Drawing 10 · BR-05 · Preliminary foundation, suspended floor and rooflight interfaces"},{"src":"/images/case-studies/leicester-road-barnet-combined-extension/11-building-regulations-technical-specifications.webp","alt":"Original preliminary WEDRAWPLANS BR-06 detailed building regulation technical specification and notes","caption":"Drawing 11 · BR-06 · Preliminary material, structural coordination and Building Regulations detail notes"},{"src":"/images/case-studies/leicester-road-barnet-combined-extension/12-prior-approval-decision-extract.webp","alt":"Redacted original Barnet Council 2020 prior approval decision confirming four-metre rear extension","caption":"Council evidence · Barnet prior approval decision 20/1467/PNH dated 29 April 2020"}],
  },
  {
    slug: "allum-lane-elstree-major-house-extension",
    seoDescription: "Explore the approved Allum Lane house-extension design in Elstree: three selected 3D views and Drawings 5, 6 and 8. The scheme combines front, side and rear alterations, pitched rooflines and contemporary glazing. See the project details and request a fixed-fee drawing quote from WEDRAWPLANS.",
    wdpService: "WEDRAWPLANS prepared the architectural drawings and 3D design presentation for a substantial house extension project in Elstree. The package coordinates existing and proposed floor plans, four building elevations, landscaped site planning, roof and glazing alterations, and a 45-degree right-of-light study to demonstrate the design and its relationship to neighbouring homes.",
    homeownerGuidance: "For major extensions in Elstree, Borehamwood and Hertsmere, clear existing and proposed drawings, coordinated rooflines, elevation details and daylight studies can help explain a complex scheme to the planning authority. The architectural 3D views show how the approved layout and façade design may appear; they do not represent photographs of construction.",
    highlights: [
      "Substantial front, side and rear additions with roof and glazing redesign",
      "Distinctive gabled elevations, brick and light-render exterior",
      "Double-height rear glazing, recessed balcony and garden terrace",
      "Reconfigured open-plan ground-floor living areas and first-floor bedrooms",
      "Three selected architectural drawing sheets and three original 3D design visuals",
    ],
    animationSlot: false,
    mediaNote: "Architectural drawings and 3D design visualisations illustrate the planning-approved house extension, not photographs of completed construction.",
    title: "Approved House Extension & 3D Architectural Design in Allum Lane, Elstree",
    shortTitle: "Allum Lane, Elstree",
    location: "Allum Lane, Elstree, Hertfordshire WD6",
    authority: "Hertsmere Borough Council",
    reference: "20/0662/HSE",
    year: "2020",
    service: "Major front, side and rear house extensions with roof and glazing alterations",
    outcome: "Planning permission granted",
    approved: true,
    summary: "WEDRAWPLANS prepared architectural planning drawings and 3D design views for substantial front, side and rear extensions to an Elstree home. Hertsmere granted planning permission under reference 20/0662/HSE. Coordinated floor plans, elevations, roof design and contemporary glazing details demonstrate how we bring complex house-improvement proposals together for the planning authority.",
    proof: "Hertsmere planning reference 20/0662/HSE records the planning approval for this WEDRAWPLANS project. The original drawing set illustrates the existing and proposed floor layouts, elevations, landscaping and a 45-degree right-of-light assessment.",
    leadAngle: "Planning a substantial house extension in Elstree, Borehamwood or Hertsmere?",
    relatedService: "/extension-plans",
    relatedArea: "/areas/hertfordshire",
    heroImage: "/images/case-studies/allum-lane/public-sheets/3d-03.webp",
    secondaryImage: "/images/case-studies/allum-lane/public-sheets/3d-02.webp",
    galleryImages: [
          {
                "src": "/images/case-studies/allum-lane/public-sheets/3d-01.webp",
                "alt": "WEDRAWPLANS original 3D architectural design of approved Allum Lane Elstree house scheme: Front perspective — access, garden and main entrance",
                "caption": "3D design 4 — Front perspective — access, garden and main entrance"
          },
          {
                "src": "/images/case-studies/allum-lane/public-sheets/3d-02.webp",
                "alt": "WEDRAWPLANS original 3D architectural design of approved Allum Lane Elstree house scheme: Rear aerial — roof form, gables, terrace and garden",
                "caption": "3D design 3 — Rear aerial — roof form, gables, terrace and garden"
          },
          {
                "src": "/images/case-studies/allum-lane/public-sheets/3d-03.webp",
                "alt": "WEDRAWPLANS original 3D architectural design of approved Allum Lane Elstree house scheme: Rear elevation — contemporary double gable façade, upper terrace, glazing and garden landscaping",
                "caption": "3D design 1 — Rear elevation — contemporary double gable façade, upper terrace, glazing and garden landscaping"
          },
          {
                "src": "/images/case-studies/allum-lane/public-sheets/full-drawing-05.webp",
                "alt": "Original Allum Lane architectural Drawing 5: Proposed ground-floor plan; complete original page and title block",
                "caption": "Drawing 5 — Proposed ground-floor plan"
          },
          {
                "src": "/images/case-studies/allum-lane/public-sheets/full-drawing-06.webp",
                "alt": "Original Allum Lane architectural Drawing 6: Proposed first-floor plan; complete original page and title block",
                "caption": "Drawing 6 — Proposed first-floor plan"
          },
          {
                "src": "/images/case-studies/allum-lane/public-sheets/full-drawing-08.webp",
                "alt": "Original Allum Lane architectural Drawing 8: Proposed front and rear elevations; complete original page and title block",
                "caption": "Drawing 8 — Proposed front and rear elevations"
          }
    ],
    decisions: [
      {
        "reference": "20/0662/HSE",
        "description": "Householder planning permission associated with the Allum Lane front, side and rear house extensions and elevation/roof design.",
        "outcome": "Planning permission granted"
      }
    ],
  },
  {
    slug: "sunbury-avenue-mill-hill-side-rear-extension",
    seoDescription: "Sunbury Avenue, Mill Hill: two-storey side and rear extension designs and a substantial loft and roof redesign. See original drawings and Barnet decisions.",
    wdpService: "WEDRAWPLANS developed successive architectural drawing packages for this Mill Hill property, preparing plans and elevations for the different side and rear extension proposals. The practice supported the associated Barnet applications and case-officer correspondence as the design and approvals evolved.",
    homeownerGuidance: "Planning a side or rear extension in Mill Hill? WEDRAWPLANS can review the planning history, develop coordinated existing and proposed drawings, and support an appropriate householder application or revision with a clearly agreed fixed fee.",
    highlights: ["Single-storey rear addition and later two-storey options","Combined side and rear design granted permission in August 2022","Original internal 3D design studies for ground floor, first floor and loft","Existing and proposed council-listed plans and elevations"],
    constructionSlot: false,
    decisions: [
      { reference: "22/3075/HSE", description: "Part single/part two-storey side and rear extension", outcome: "Planning permission granted 3 August 2022" },
      { reference: "21/2335/HSE", description: "Two-storey side extension following demolition of the garage", outcome: "Granted 17 August 2021 — historic permission" },
      { reference: "20/5460/HSE", description: "Two-storey side extension", outcome: "Granted 8 March 2021 — historic permission" },
      { reference: "20/5459/HSE", description: "Two-storey rear extension", outcome: "Granted 28 January 2021 — historic permission" },
      { reference: "20/3400/HSE", description: "Single-storey rear extension replacing the earlier kitchen", outcome: "Granted 12 October 2020 — historic permission" }
    ],
    mediaNote: "The sheets are from the council record for 22/3075/HSE, with identifying title-block details removed. Check the decision for what was granted; the separate internal walkthroughs illustrate the design, not the extent of permission.",
    title: "Sunbury Avenue, Mill Hill: Two-Storey Side and Rear Extensions and Loft Redesign",
    shortTitle: "Sunbury Avenue, Mill Hill",
    location: "Sunbury Avenue, Mill Hill, London NW7",
    authority: "London Borough of Barnet",
    reference: "22/3075/HSE and earlier approved applications",
    year: "2022",
    decisionDate: "3 August 2022",
    service: "House extension planning drawings and multiple Barnet applications",
    outcome: "Planning permission granted",
    approved: true,
    summary: "See how a small detached house in Mill Hill was redesigned as a much larger family home, with two-storey side and rear additions and a substantial loft and roof redesign. Compare the original house, the 3D design and a real construction photo. The Barnet decisions show what was granted at each stage.",
    proof: "Barnet granted planning permission for the combined part single-storey, part two-storey side and rear extension on 3 August 2022. Four earlier decisions cover different side or rear proposals at the same house. The ground, first-floor and loft animations show the design study, not three separate approvals or proof of construction. Check each council decision for its scope and conditions; a historic grant does not establish whether it was implemented or remains extant.",
    leadAngle: "Planning a two-storey extension or a loft conversion in Mill Hill?",
    relatedService: "/extension-plans",
    relatedArea: "/areas/barnet",
    heroImage: "/images/case-studies/sunbury-avenue-extension/ground-floor.webp",
    secondaryImage: "",
    galleryImages: [
      {
        "src": "/images/case-studies/sunbury-avenue-extension/proposed-floor-plans.webp",
        "caption": "Proposed ground and first-floor layout",
        "alt": "Sunbury Avenue council-listed ground and first-floor plans from the combined side and rear extension record"
      },
      {
        "src": "/images/case-studies/sunbury-avenue-extension/proposed-elevations.webp",
        "caption": "Proposed elevations",
        "alt": "Sunbury Avenue planning elevations showing the design across the building faces"
      },
      {
        "src": "/images/case-studies/sunbury-avenue-extension/existing-plans.webp",
        "caption": "Existing plans",
        "alt": "Existing ground, first and roof plans for the Sunbury Avenue extension project"
      },
      {
        "src": "/images/case-studies/sunbury-avenue-extension/existing-elevations.webp",
        "caption": "Existing elevations",
        "alt": "Existing exterior elevations of the Sunbury Avenue home"
      },
      {
        "src": "/images/case-studies/sunbury-avenue-extension/design-loft-roof.webp",
        "caption": "Loft and roof design sheet",
        "alt": "Sunbury Avenue loft and roof design shown in the planning drawing pack"
      }
    ],
  },
  {
    slug: "sevington-road-hendon-seven-bedroom-hmo-planning-approval",
    title: "Seven-Bedroom HMO Planning Approval in Hendon, Barnet",
    seoDescription: "Seven-bedroom HMO conversion granted planning permission in Hendon, Barnet. Explore WEDRAWPLANS' approved layouts and how the council assessed the key issues.",
    shortTitle: "Sevington Road, Hendon",
    location: "Sevington Road, West Hendon, London NW4",
    authority: "London Borough of Barnet",
    reference: "18/5641/FUL",
    year: "2018",
    decisionDate: "6 December 2018",
    service: "Seven-bedroom HMO residential conversion and full planning application",
    outcome: "Planning permission granted, subject to conditions",
    approved: true,
    featured: true,
    summary: "A successful full planning application for conversion of an existing family dwelling in West Hendon into a seven-bedroom House in Multiple Occupation (HMO). WEDRAWPLANS' architectural plans supported Barnet's assessment of room layouts, accessibility, transport, parking, local character and neighbouring amenity. The council granted permission on 6 December 2018, limiting the approved occupation to a maximum of 13 people and setting protective conditions.",
    proof: "Barnet Council full planning decision 18/5641/FUL dated 6 December 2018 approved conversion of an existing dwelling into a seven-bedroom HMO. The approved drawing schedule includes P01, P02 Revision A, P03 Revision C, P04, P05 and a Design and Access Statement. The delegated officer report describes the seven-bedroom proposal, six public objections, consultation with the HMO Licensing Officer, and assessment of location, room standards, access to public transport, parking, cycle storage, refuse and neighbour amenity. Officers considered the layout and 13-person maximum suitable, with requirements for sound-insulation testing, acoustic details and approved refuse storage. The planning grant does not by itself establish HMO licensing, Building Regulations compliance, actual occupation or lawful commencement within the original time limit.",
    approvedDrawings: "P01 site and location plan; P02 Revision A existing plans; P03 Revision C proposed ground, first and loft floor plans; P04 elevations; P05 sections/roof information; and Design and Access Statement, as listed in the Barnet planning decision. Selected original P02 A and P03 C sheets are displayed here.",
    highlights: [
      "Planning permission granted for conversion to a seven-bedroom House in Multiple Occupation",
      "Design assessed for up to 13 occupants, the planning condition's stated maximum",
      "Proposed ground, first and loft-level accommodation clearly illustrated",
      "Room sizes, natural light and layouts considered by the planning officer",
      "Parking, transport, cycle accommodation, refuse and neighbourhood character assessed",
      "Neighbour objections considered and protective conditions attached"
    ],
    keyConditions: [
      "The approved layout and maximum of 13 occupants must be maintained.",
      "Sound-insulation test certificates under the relevant Building Regulations requirements were required before occupation.",
      "Acoustic walls, fencing and other barriers required approval and installation prior to first use.",
      "Screened refuse and recycling storage and collection details required approval before first occupation.",
      "The 2018 consent required the development to begin within three years; implementation and current status have not been established from these documents."
    ],
    wdpService: "WEDRAWPLANS prepared the architectural drawing material supporting the application for a seven-bedroom HMO. Clear existing and proposed floor plans demonstrated how the established dwelling could be arranged across three levels. The planning assessment took into account the council's housing standards, the surrounding area's mixed residential character, public-transport accessibility, off-street parking, the potential for cycle storage and likely effects on neighbours. The decision confirms planning permission subject to appropriate conditions; HMO licensing and construction matters require separate checks.",
    homeownerGuidance: "If you own a house or investment property in Hendon, Colindale, West Hendon, Brent Cross or elsewhere in Barnet and are considering an HMO, shared house or residential conversion, WEDRAWPLANS can prepare existing and proposed architectural plans and support an appropriately scoped planning submission. A case-specific assessment is essential: permitted-development rights, Article 4 directions, HMO licensing, minimum room standards, fire safety and the current requirements must be checked separately. This historic project is an example of a granted 2018 planning decision, not a guarantee of approval.",
    leadAngle: "Planning an HMO conversion or need professional drawings for a shared house in Barnet?",
    relatedService: "/hmo-planning-drawings",
    relatedArea: "/areas/barnet",
    heroImage: "/images/case-studies/sevington-road-hendon-seven-bedroom-hmo/approved-proposed-p03-rev-c.webp",
    secondaryImage: "/images/case-studies/sevington-road-hendon-seven-bedroom-hmo/approved-existing-p02-rev-a.webp",
    galleryImages: [
      { src: "/images/case-studies/sevington-road-hendon-seven-bedroom-hmo/approved-proposed-p03-rev-c.webp", caption: "Drawing 1 · Approved proposed floor plans · P03 Revision C", alt: "Original WEDRAWPLANS approved proposed ground, first and loft floor plans for a seven-bedroom HMO in Hendon" },
      { src: "/images/case-studies/sevington-road-hendon-seven-bedroom-hmo/approved-existing-p02-rev-a.webp", caption: "Drawing 2 · Existing floor plans · P02 Revision A", alt: "Original WEDRAWPLANS existing floor plans before the seven-bedroom HMO conversion in Hendon" }
    ]
  },
  {
    slug: "sunbury-avenue-mill-hill-accessible-garden-care-outbuilding",
    title: "Accessible Garden Care Outbuilding in Barnet | Lawfulness Confirmed",
    shortTitle: "Sunbury Avenue, Mill Hill",
    seoDescription: "Barnet approved a 2026 Certificate of Lawfulness for an accessible ancillary garden outbuilding. See WEDRAWPLANS drawings, garden visual and planning outcome.",
    location: "Sunbury Avenue, Mill Hill, London NW7",
    authority: "London Borough of Barnet",
    reference: "26/0062/192",
    year: "2026",
    decisionDate: "30 March 2026",
    service: "Ancillary garden care outbuilding and Lawful Development Certificate",
    outcome: "Certificate of Lawfulness granted",
    approved: true,
    featured: true,
    summary: "WEDRAWPLANS designed a purposeful, single-storey rear garden care outbuilding with wheelchair-accessible circulation and a wet room, and secured a Certificate of Lawfulness from Barnet Council on 30 March 2026. The scheme demonstrates how careful architectural drawings can establish the appropriate Class E planning route for a building that remains ancillary to the main home.",
    proof: "Barnet Council issued a Certificate of Lawful Use or Development (Proposed), reference 26/0062/192, on 30 March 2026 for the erection of a rear outbuilding. The decision references PP01-R Plans, PP02-R Elevations, PP03-R 3D schematic view and P01 location and block plans. The council considered the proposed 2.5-metre flat-roof height, boundary relationship, garden coverage and its specific incidental ancillary care use under Schedule 2 Part 1 Class E. The certificate relates to the proposed development and the information submitted; it is not full planning permission for an independent dwelling or approval under the Building Regulations.",
    approvedDrawings: "PP01-R proposed garden care layout; PP02-R proposed elevations; PP03-R schematic architectural views; and P01 location and block plans, as identified in the council's decision notice.",
    keyConditions: [
      "The certificate concerns an outbuilding ancillary and incidental to the main dwelling, not a separate residential unit.",
      "The proposed single-storey flat-roof structure is shown at 2.5 metres maximum height where close to a garden boundary.",
      "Barnet considered the location within the residential garden and the curtilage coverage against Class E permitted-development rules.",
      "A materially different proposal, use or change in relevant circumstances needs separate consideration; Building Regulations compliance is not established by the certificate."
    ],
    highlights: [
      "2026 Barnet Council Certificate of Lawfulness for a proposed rear garden outbuilding",
      "Accessible treatment and support space, wheelchair circulation and wet-room layout",
      "Carefully coordinated 2.5-metre-high single-storey garden structure",
      "Ancillary Class E use supported by clear proposed plans and elevations",
      "Two selected complete original architectural sheets and a 3D exterior visualisation"
    ],
    wdpService: "WEDRAWPLANS developed the single-storey outbuilding concept and prepared the proposed internal plan, elevations, schematic architectural views and planning notes for a proposed Section 192 Certificate of Lawfulness. The drawing package demonstrated the intended ancillary use, accessible layout, building height, garden setting, boundary relationship and site coverage so Barnet could determine the appropriate Class E planning position.",
    homeownerGuidance: "Considering a garden studio, home office, hobby room, accessible care building or rear outbuilding in Barnet or the wider London area? A proposal may fall under householder permitted development, require a Lawful Development Certificate or need planning permission depending on its use, dimensions and site circumstances. WEDRAWPLANS can assess the correct route and provide a clear fixed-fee quotation for the architectural drawings.",
    leadAngle: "Planning a garden studio, rear outbuilding or accessible care building?",
    relatedService: "/garden-room-outbuilding-plans",
    relatedArea: "/areas/barnet",
    heroImage: "/images/case-studies/sunbury-avenue-barnet-accessible-garden-outbuilding/garden-care-visualisation.webp",
    secondaryImage: "/images/case-studies/sunbury-avenue-barnet-accessible-garden-outbuilding/approved-layout.webp",
    galleryImages: [
      { src: "/images/case-studies/sunbury-avenue-barnet-accessible-garden-outbuilding/garden-care-visualisation.webp", alt: "Architectural 3D visualisation of a proposed accessible garden care outbuilding with flat roof, step-free approach and landscaped domestic garden", caption: "Proposed garden care building · architectural 3D visual" },
      { src: "/images/case-studies/sunbury-avenue-barnet-accessible-garden-outbuilding/approved-layout.webp", alt: "Complete WEDRAWPLANS PP01-R architectural floor-plan drawing showing the approved ancillary care outbuilding layout with accessible wet room and relationship to the main home", caption: "Drawing 1 · Proposed accessible floor plan · PP01-R" },
      { src: "/images/case-studies/sunbury-avenue-barnet-accessible-garden-outbuilding/approved-elevations.webp", alt: "Complete WEDRAWPLANS PP02-R architectural elevation drawing showing the outbuilding's restrained flat-roof form and the 2.5 metre maximum height", caption: "Drawing 2 · Proposed building elevations · PP02-R" }
    ]
  },
  {
    slug: "cromwell-road-hounslow-rear-extension",
    wdpService: "WEDRAWPLANS prepared existing and proposed plans, elevations, sections and 3D design views for the side-return infill, together with supporting planning-stage fire-safety information. The drawings were lodged with Hounslow and the application was followed through to the permission issued in October 2026.",
    homeownerGuidance: "A side-return extension can make better use of the ground floor while preserving outdoor access. Accurate boundary, rooflight and glazing information helps the council assess the proposal.",
    highlights: ["Approximately 6.62m-long side-return/rear infill extension","Rooflight and glazed doors opening towards the rear garden","Side passage retained beside the extension","Existing/proposed plans, elevations, sections and 3D views","Planning-stage fire safety strategy"],
    decisionDate: "1 October 2026",
    approvedDrawings: "ID-01, ID-02, ID-03, ID-04 and ID-05, location plan and fire safety strategy; drawings received 7 August 2026.",
    keyConditions: ["The approved external materials must match the existing building unless otherwise shown on the drawings."],
    mediaNote: "The approved drawing pack includes a strong 3D before-and-after sheet, existing/proposed elevations and plans.",
    title: "Approved Rear Extension in Hounslow",
    shortTitle: "Cromwell Road, Hounslow",
    location: "Cromwell Road, Hounslow, TW3",
    authority: "London Borough of Hounslow",
    reference: "P/2026/2306",
    year: "2026",
    service: "Single-storey side-return and rear infill extension",
    outcome: "Planning permission granted",
    approved: true,
    summary: "Hounslow Council approved a single-storey side-return/rear infill extension with a rooflight and glazed rear doors, creating improved kitchen and living accommodation while retaining a side access passage.",
    proof: "Planning permission P/2026/2306 was granted on 1 October 2026. Hounslow's decision lists WEDRAWPLANS drawings ID-01 to ID-05, the location plan and the fire safety strategy. The architectural pack includes existing and proposed elevations, sections, floor plans and comparative 3D views.",
    leadAngle: "Planning a rear extension in Hounslow or nearby West London?",
    relatedService: "/extension-plans",
    relatedArea: "/areas/hounslow",
    galleryImages: [
      { src: "/images/case-studies/cromwell-road-hounslow-rear-extension/01-before-after-3d-design-views.webp", caption: "Existing and proposed 3D design views", alt: "Complete WEDRAWPLANS 3D comparison sheet showing the Cromwell Road rear and side-return extension" },
      { src: "/images/case-studies/cromwell-road-hounslow-rear-extension/02-existing-proposed-floor-plans.webp", caption: "Existing and proposed floor plans", alt: "WEDRAWPLANS sheet comparing existing and proposed floor and roof plans at Cromwell Road" },
      { src: "/images/case-studies/cromwell-road-hounslow-rear-extension/03-proposed-elevations-section.webp", caption: "Proposed elevations and section", alt: "WEDRAWPLANS proposed external elevations and architectural section for Cromwell Road" },
      { src: "/images/case-studies/cromwell-road-hounslow-rear-extension/04-existing-proposed-sections.webp", caption: "Existing and proposed sections", alt: "WEDRAWPLANS side-by-side existing and proposed architectural building sections at Cromwell Road" },
      { src: "/images/case-studies/cromwell-road-hounslow-rear-extension/05-existing-elevations-section.webp", caption: "Existing elevations and section", alt: "WEDRAWPLANS existing elevations and building section for the Hounslow property" },
    ],
    heroImage: "/images/case-studies/cromwell-road-hounslow-rear-extension/01-before-after-3d-design-views.webp",
    secondaryImage: ""
  },
  {
    slug: "the-reddings-mill-hill-extension-basement-loft",
    seoDescription: "An ambitious Mill Hill house-improvement project combining front, side and rear extensions with basement accommodation, alongside a separately certified loft and roof enlargement. See the project details and request a fixed-fee drawing quote from WEDRAWPLANS.",
    wdpService: "WEDRAWPLANS prepared architectural design drawings for the house extensions, basement and roof enlargement. The practice coordinated the householder application and separate lawful-development certificate, working with Barnet's planning officers to secure the recorded outcomes.",
    homeownerGuidance: "Front, side, rear, basement and loft alterations may call for different consent routes. A combined design strategy can reduce contradictory details across drawings while preserving the distinct approval requirements.",
    title: "Approved House Extension, Basement and Loft Scheme in Mill Hill",
    shortTitle: "The Reddings, Mill Hill",
    location: "The Reddings, Mill Hill, London NW7",
    authority: "London Borough of Barnet",
    reference: "18/7533/HSE; 18/4693/192",
    year: "2019",
    service: "Part single and two-storey house extensions, basement and roof extension",
    outcome: "Planning permission and lawful-development certificate secured",
    approved: true,
    highlights: [
      "Part single and part two-storey front, side and rear additions",
      "Replacement of the original garage and creation of basement accommodation",
      "Hip-to-gable roof alteration and rear dormer",
      "Juliette balcony and three front-facing rooflights",
      "Separate householder planning and lawful-development applications"
    ],
    summary: "This Mill Hill house-improvement project combines front, side and rear extensions, basement accommodation and a separately certified loft and roof enlargement. Explore how WEDRAWPLANS coordinated architectural plans, design details and Building Regulations information across a substantial residential transformation.",
    proof: "Barnet's planning history records approval in 2019 under 18/7533/HSE for part single and part two-storey extensions with a basement level. WEDRAWPLANS' published project archive also identifies the associated roof proposal under lawful-development reference 18/4693/192.",
    leadAngle: "Thinking about extending several levels of your Mill Hill home?",
    relatedService: "/extension-plans",
    relatedArea: "/areas/barnet",
    heroImage: "/images/case-studies/the-reddings/after.jpg",
    secondaryImage: "/images/case-studies/the-reddings/before-20261102.jpg",
    galleryImages: [
      { src: "/images/case-studies/the-reddings/after.jpg", alt: "Completed Reddings house renovation and extension presentation photograph", caption: "Completed house — enhanced presentation photograph" },
      { src: "/images/case-studies/the-reddings/before-20261102.jpg", alt: "Existing Mill Hill house before the architectural works", caption: "Before — existing house" },
      { src: "/images/case-studies/the-reddings/3d-aerial.jpg", alt: "WEDRAWPLANS original aerial 3D architectural design of the house and terrace", caption: "Architectural 3D — elevated view" },
      { src: "/images/case-studies/the-reddings/3d-rear.jpg", alt: "WEDRAWPLANS original top-down 3D design of the extension and garden", caption: "Architectural 3D — roof and garden" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-01.webp", alt: "Proposed lower ground floor plans", caption: "Architectural drawing 1 — Proposed lower ground floor plans" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-02.webp", alt: "Proposed ground floor plans", caption: "Architectural drawing 2 — Proposed ground floor plans" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-03.webp", alt: "Proposed first floor plans", caption: "Architectural drawing 3 — Proposed first floor plans" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-04.webp", alt: "Proposed loft floor plans", caption: "Architectural drawing 4 — Proposed loft floor plans" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-05.webp", alt: "Loft rafter and joist plans", caption: "Architectural drawing 5 — Loft rafter and joist plans" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-06.webp", alt: "Proposed roof plan and section", caption: "Architectural drawing 6 — Proposed roof plan and section" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-07.webp", alt: "Proposed rear, front and side elevations", caption: "Architectural drawing 7 — Proposed rear, front and side elevations" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-08.webp", alt: "Building Regulations construction details", caption: "Architectural drawing 8 — Building Regulations construction details" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-09.webp", alt: "Insulation and U-value specifications", caption: "Architectural drawing 9 — Insulation and U-value specifications" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-10.webp", alt: "Existing ground and first floor plans", caption: "Architectural drawing 10 — Existing ground and first floor plans" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-11.webp", alt: "Existing loft and roof plans", caption: "Architectural drawing 11 — Existing loft and roof plans" },
      { src: "/images/case-studies/the-reddings/public-sheets/full-sheet-12.webp", alt: "Existing elevations", caption: "Architectural drawing 12 — Existing elevations" }
    ],
    projectVideoUrl: "",
    mediaNote: "This completed home-improvement project is illustrated by before-and-after images, architectural plans and Building Regulations details.",
    decisions: [
      { reference: "18/7533/HSE", description: "Front, side and rear extensions, replacement of garage and creation of basement level", outcome: "Planning permission granted, 2019" },
      { reference: "18/4693/192", description: "Hip-to-gable roof alteration, rear dormer with Juliette balcony and three front rooflights", outcome: "Lawful-development certificate secured" }
    ]
  },
  {
    slug: "the-hyde-colindale-major-residential-development",
    title: "The Hyde, Colindale | Six-Storey Residential & Mixed-Use Development",
    shortTitle: "The Hyde, Colindale",
    seoDescription: "WEDRAWPLANS architectural design and planning approval at The Hyde, Colindale: six-storey mixed-use development with 18 flats and 40sqm of B1 office space. Explore original 3D design, privacy studies and Barnet Council evidence.",
    location: "Halt Parade, The Hyde, Colindale NW9",
    authority: "London Borough of Barnet",
    reference: "17/0660/FUL",
    councilApplicationUrl: "https://publicaccess.barnet.gov.uk/online-applications/applicationDetails.do?activeTab=documents&keyVal=OKT5JEJIMAU00",
    year: "2017",
    service: "Six-storey residential and commercial development",
    outcome: "Planning permission granted",
    approved: true,
    summary: "Demolition of existing buildings and erection of a new 6 storey building to provide 18no self-contained flat to all levels and 40sqm B1 sapce at ground floor level. Association parking, refuse and landscaping",
    proof: "Barnet Council's application record under reference 17/0660/FUL identifies the proposal as: “Demolition of existing buildings and erection of a new 6 storey building to provide 18no self-contained flat to all levels and 40sqm B1 sapce at ground floor level. Association parking, refuse and landscaping”. Planning permission was granted. The subsequent 18/0927/S73 record concerns a later variation to the approved plans. The gallery presents selected original WEDRAWPLANS architectural design, 3D and privacy/outlook study sheets; it does not claim Building Regulations or Building Control approval.",
    highlights: [
      "Six-storey residential and mixed-use development",
      "18 self-contained flats",
      "40sqm B1 office space at ground-floor level",
      "Parking, refuse and landscaping provision",
      "Three-dimensional flat layouts and internal design views",
      "Privacy, glazing, louvre and outlook studies"
    ],
    wdpService: "WEDRAWPLANS prepared the architectural design drawings and Design and Access Statement for the scheme. The design work included three-dimensional flat layouts, internal outlook studies, privacy analysis, and the use of high-level frosted glazing and louvres to address relationships with neighbouring properties.",
    homeownerGuidance: "This is a larger mixed-use development rather than a domestic extension. It demonstrates WEDRAWPLANS' experience in architectural planning design, multi-unit layouts, 3D presentation and the coordination of supporting planning evidence.",
    leadAngle: "Considering a multi-unit residential redevelopment or mixed-use planning proposal?",
    relatedService: "/new-build-plans",
    relatedArea: "/areas/barnet",
    heroImage: "/images/hyde-cgi-main.jpg",
    secondaryImage: "",
    galleryImages: [
      { src: "/images/hyde-cgi-main.jpg", alt: "WEDRAWPLANS architectural CGI of the proposed six-storey mixed-use building at The Hyde, Colindale", caption: "Architectural CGI · Proposed six-storey development" },
      { src: "/images/case-studies/the-hyde-colindale-major-residential-development/drawing-1-flat-one-3d-layout.svg", alt: "Original WEDRAWPLANS architectural sheet showing Flat 1 three-dimensional layout and internal views", caption: "Flat 1 · 3D apartment layout and internal views" },
      { src: "/images/case-studies/the-hyde-colindale-major-residential-development/drawing-3-flat-two-3d-layout.svg", alt: "Original WEDRAWPLANS architectural sheet showing Flat 2 three-dimensional layout and internal views", caption: "Flat 2 · 3D apartment layout and internal views" },
      { src: "/images/case-studies/the-hyde-colindale-major-residential-development/drawing-5-flat-three-3d-layout.svg", alt: "Original WEDRAWPLANS architectural sheet showing Flat 3 three-dimensional layout and internal views", caption: "Flat 3 · 3D apartment layout and internal views" }
    ],
    decisions: [
      { reference: "18/0927/S73", description: "Subsequent variation to the approved plans for the Halt Parade development", outcome: "Approved variation" }
    ],
    mediaNote: "Selected original WEDRAWPLANS architectural design, 3D layout, privacy and outlook studies. Drawing title-block client information has been omitted from the public images."
  },
  {
    slug: "chestnut-rise-plumstead-greenwich-ten-flats-lawfulness",
    title: "Ten Self-Contained Flats: Greenwich Lawfulness Certificate Secured",
    shortTitle: "Chestnut Rise, Plumstead",
    seoDescription: "See how WEDRAWPLANS supported an existing-use Certificate of Lawfulness for ten self-contained flats in Plumstead, Greenwich. Council evidence, drawings and outcome.",
    location: "Chestnut Rise, Plumstead, London SE18",
    authority: "Royal Borough of Greenwich",
    reference: "19/4015/CE",
    year: "2020",
    decisionDate: "17 March 2020",
    service: "Existing-use certificate for ten self-contained residential flats",
    outcome: "Certificate of Lawfulness (existing use) granted",
    approved: true,
    featured: true,
    summary: "After an earlier application was refused because the evidence was considered insufficient, a subsequent Greenwich submission established the longstanding use of a pair of terraced buildings in Plumstead as ten self-contained flats. With existing-layout architectural drawings and a detailed historical evidence record, the council accepted the case on the balance of probability and issued a Certificate of Lawfulness on 17 March 2020.",
    proof: "The Royal Borough of Greenwich issued Certificate of Lawfulness (Existing Use) 19/4015/CE on 17 March 2020 under section 191 of the Town and Country Planning Act 1990, certifying that the use as ten self-contained flats was lawful on 22 November 2019. The delegated report records an earlier refusal under 19/0590/CE on 28 June 2019 for insufficient continuity evidence. For the subsequent application, individual tenancy agreements did not by themselves cover the full historic period, but council-tax correspondence, long-established registrations, housing-benefit records, floor plans and a previous site inspection provided corroboration. The officer reported ten self-contained units without shared facilities and concluded that the continuous-use evidence met the historical test on the balance of probability. This certificate is not permission to build ten new flats, nor evidence of subsequent construction.",
    approvedDrawings: "Council certificate 19/4015/CE lists existing floor plans and elevations P01, P02, P03 Revision A and P04, together with a statutory declaration, accommodation history, council-tax correspondence and tenancy agreements. One selected original existing-floor sheet (P02) is displayed.",
    keyConditions: [
      "Existing-use certificate: section 191, certifying the described ten-flat use as lawful on 22 November 2019.",
      "The council's 2020 assessment considered a historic four-year use period under the legislation then applicable; new applications require up-to-date legal assessment.",
      "Tenancy agreements alone did not provide uninterrupted coverage. Council-tax and other occupation records corroborated the relevant history.",
      "Council officers had inspected the property and noted ten self-contained flats with no shared facilities.",
      "The certificate covers the specified use and property circumstances, not an independent approval of new building works or Building Regulations compliance."
    ],
    highlights: [
      "Existing residential use as ten self-contained flats formally certified",
      "Successful later application following an earlier evidence-based refusal",
      "Architectural plans supporting the existing layout and property history",
      "Tenancy, council-tax and other records considered together",
      "Council inspection confirmed ten self-contained units without shared facilities",
      "Section 191 Certificate of Lawfulness granted in March 2020"
    ],
    wdpService: "WEDRAWPLANS provided the architectural drawing and application-support service for this existing-use certificate case. As the named architectural correspondent on the council's decision, the practice contributed existing-layout plans explaining the residential arrangement. The council assessed those plans together with the applicant's occupancy history and documentary evidence. The successful outcome demonstrates the importance of clear drawings, sound documentation and responding to the specific evidential issue raised by the earlier refusal.",
    homeownerGuidance: "Own or manage a property divided into flats, studios, HMOs or other residential units in Greenwich, Plumstead, Woolwich, Charlton, Eltham or surrounding South East London? The planning route may involve an existing-use Certificate of Lawfulness, a new planning application, a change-of-use proposal or retrospective consent. We can prepare measured existing layouts and architectural information, help organise a suitable application package and provide a fixed-fee drawing quotation. Historical planning rules should not be assumed to apply to a new application today.",
    leadAngle: "Need help with an existing multi-flat property, HMO layout, residential conversion or lawful-use application?",
    relatedService: "/commercial/change-of-use",
    relatedArea: "/areas/greenwich",
    heroImage: "/images/case-studies/greenwich-plumstead-ten-flats-lawfulness/existing-floor-plans.webp",
    secondaryImage: "/images/case-studies/greenwich-plumstead-ten-flats-lawfulness/existing-floor-plans-detail.webp",
    galleryImages: [
      { src: "/images/case-studies/greenwich-plumstead-ten-flats-lawfulness/existing-floor-plans.webp", alt: "Full WEDRAWPLANS existing floor-plan sheet P02 from a historic multi-unit residential project on Chestnut Rise in Plumstead with property number omitted", caption: "One selected original existing-layout drawing · complete sheet P02" },
      { src: "/images/case-studies/greenwich-plumstead-ten-flats-lawfulness/existing-floor-plans-detail.webp", alt: "Detail enlarged from the same existing ground and first-floor architectural drawing P02 in Plumstead", caption: "Larger plan detail from the same drawing" }
    ]
  },
  {
    slug: "700-woolwich-road-greenwich-two-new-flats",
    title: "Woolwich Road Greenwich | Full Building Regulations, Project Management & Planning",
    shortTitle: "Woolwich Road, Greenwich",
    seoDescription: "Woolwich Road, Greenwich developer case study. WEDRAWPLANS provided whole-building Building Regulations and project management from piling to handover, plus planning approval for two additional flats during construction.",
    location: "Woolwich Road, Charlton, London SE7",
    authority: "Royal Borough of Greenwich",
    reference: "20/0899/F",
    year: "2020",
    decisionDate: "1 July 2020",
    councilApplicationUrl: "https://planning.royalgreenwich.gov.uk/online-applications/applicationDetails.do?activeTab=documents&keyVal=_GRNW_DCAPR_102414",
    service: "PLANNING + BUILDING REG + STRUCTURE + PROJECT MANAGEMENT",
    outcome: "Planning permission granted for two additional flats",
    approved: true,
    featured: true,
    summary: "WEDRAWPLANS provided Building Regulations design, structural coordination and project management for the entire Woolwich Road mixed-use residential development, from piling and foundations through construction to completion and handover. The original five-storey scheme, approved under 14/0289/F in August 2016, comprised 14 flats and two commercial units. During construction, WEDRAWPLANS undertook pre-planning work and successfully secured further planning permission 20/0899/F for two additional flats, increasing the residential total to 16. That planning success was one part of our wider full-building delivery role.",
    proof: "The WEDRAWPLANS commission encompassed the whole development's Building Regulations design and project management from piling to handover, with structural engineering coordination throughout the build. While works were underway, we also undertook pre-planning and secured Royal Greenwich permission 20/0899/F for two additional flats, addressing related access, parking and external changes. Selected drawings, construction photographs and the completed-building image demonstrate this comprehensive scope.",
    approvedDrawings: "Explore the original approved planning drawings for the two extra flats and selected Building Regulations sheets from WEDRAWPLANS' full-building technical design package. The BR01-led selection illustrates fourth-floor layouts, elevations, building fabric, ventilation, fire safety and structural interfaces; the full Building Regulations remit extended across the entire development from foundations to completion.",
    wdpService: "WEDRAWPLANS delivered PLANNING + BUILDING REG + STRUCTURE + PROJECT MANAGEMENT across the wider building development: whole-building Building Regulations and structural design coordination from piling and foundations, plus project management through construction, completion and handover. During the construction phase, our pre-planning work and subsequent planning application secured consent for two additional apartments. These flats formed part of the total development, not the limit of the Building Regulations commission.",
    homeownerGuidance: "For developers and landowners seeking to add flats, redevelop existing buildings or unlock land and rooftop potential, WEDRAWPLANS offers coordinated planning, Building Regulations, structural engineering and project-management services matched to each scheme.",
    highlights: [
      "Original new-build consent 14/0289/F (2016), followed by 20/0899/F (2020) for two additional flats",
      "Successful planning submission and council liaison for two additional fourth-floor apartments",
      "Building Regulations design for the complete development, not just the extra flats",
      "Structural engineering coordination across the development, from piling and foundations onward",
      "Project management throughout the entire construction programme, up to handover",
      "Pre-planning and approved additional-flats application during construction",
      "Residential accommodation increased from 14 to 16 flats, alongside two commercial units",
      "Completed residential development documented in original project photography",
    ],
    keyConditions: [
      "Architectural design and planning submissions for additional rooftop accommodation",
      "Coordination of access, parking, amenity space, ventilation and external materials",
      "Building Regulations detailing, structural engineering and construction support",
    ],
    leadAngle: "For developers and landowners: WEDRAWPLANS provides whole-building Building Regulations, structural coordination and project management from piling to handover, including planning for additional development potential.",
    relatedService: "/building-regulation-drawings",
    relatedArea: "/areas/greenwich",
    heroImage: "/images/case-studies/700-woolwich-road-greenwich-two-new-flats/completed-woolwich-road.png",
    secondaryImage: "/images/case-studies/700-woolwich-road-greenwich-two-new-flats/br-01-fourth-floor-services.webp",
    mediaNote: "Whole-building Building Regulations and project management from piling to handover, plus planning approval for two additional flats during construction.",
  },
  {
    slug: "brockley-road-lewisham-two-flat-conversion",
    wdpService: "WEDRAWPLANS prepared existing and proposed architectural information for the retrospective conversion, coordinated planning submissions and subsequently developed the Building Control technical drawing pack. The later drawings demonstrate the proposed flats, protected access, building elevations, smoke ventilation and fire/acoustic separation, without representing those later sheets as the planning drawings approved in 2025.",
    homeownerGuidance: "Considering converting a house, maisonette or upper floors above a shop into separate flats in Lewisham, Brockley, Forest Hill, New Cross or nearby South East London? Each property requires an individual assessment of the planning position, residential amenity, access, fire safety, acoustic separation, refuse storage and cycle parking. WEDRAWPLANS can prepare planning and Building Regulations drawing packages for a fixed-fee quotation.",
    highlights: [
      "Retrospective planning permission for two self-contained flats on the first and second floors",
      "Ground-floor shop retained in the subsequent technical design",
      "Selected original 3D architectural views and full-size second-floor, section and elevation drawings",
      "Technical coordination of protected escape routes, smoke venting and fire/acoustic compartmentation",
      "Council planning conditions for residential refuse/recycling storage and cycle parking"
    ],
    title: "Approved Two-Flat Conversion in Brockley, Lewisham",
    seoDescription: "Approved two-flat conversion in Brockley, Lewisham. See WEDRAWPLANS architectural drawings, the planning outcome and request a fixed-fee quote.",
    shortTitle: "Brockley Road, Lewisham",
    location: "Brockley Road, London SE4",
    authority: "London Borough of Lewisham",
    reference: "DC/25/141346",
    year: "2025",
    decisionDate: "3 December 2025",
    service: "Retrospective conversion to two self-contained flats",
    outcome: "Planning permission granted",
    approved: true,
    summary: "Lewisham granted retrospective planning permission on 3 December 2025 for converting the first and second floors of a Brockley Road property into two self-contained flats. WEDRAWPLANS prepared the architectural design information and separate later technical drawings addressing access, fire and acoustic separation and smoke ventilation, illustrating our experience with residential conversions above commercial premises.",
    proof: "Lewisham Council's decision notice dated 3 December 2025 (DC/25/141346) permits the retrospective conversion of the first and second floors into two self-contained flats, subject to the conditions in the notice. It requires refuse/recycling storage details to be approved before first occupation and the approved cycle parking to be provided before occupation. The WEDRAWPLANS sheets displayed on this page are later September–October 2026 Building Control / technical revisions, not the specific planning drawings named in the 2025 decision notice.",
    approvedDrawings: "The 2025 planning decision lists the Site Location Plan, PP01 (Existing Ground Floor Plan), PRO 02B, PR06, ELEV 01, PRO E03, PR05, PP01 ELEV, PP01 (Proposed Ground Floor Plan), PROP-03 and PP03R. The four 2026 BC-series sheets shown in the gallery are subsequent technical design illustrations.",
    keyConditions: [
      "Refuse and recycling storage proposals for the residential units must be submitted to and approved in writing before first occupation, then provided and retained.",
      "Cycle parking shown on the approved proposed ground-floor plan must be provided before occupation and retained.",
      "The council's approval does not replace Building Regulations approval or compliance with other statutory requirements."
    ],
    leadAngle: "Planning a flat conversion or retrospective application in Lewisham or South East London?",
    relatedService: "/commercial/change-of-use",
    relatedArea: "/areas/lewisham",
    heroImage: "/images/case-studies/brockley-road-lewisham-two-flat-conversion/brockley-architectural-3d-views.webp",
    secondaryImage: "/images/case-studies/brockley-road-lewisham-two-flat-conversion/brockley-proposed-second-floor.webp",
    galleryImages: [
      { src: "/images/case-studies/brockley-road-lewisham-two-flat-conversion/brockley-architectural-3d-views.webp", alt: "Original WEDRAWPLANS architectural 3D drawings and existing/proposed rear perspectives for the Brockley Road residential conversion, with full sheet preserved and property number removed", caption: "Architectural 3D design views" },
      { src: "/images/case-studies/brockley-road-lewisham-two-flat-conversion/brockley-proposed-second-floor.webp", alt: "WEDRAWPLANS 2026 proposed second-floor residential plan, showing rooms, protected communal stair access and complete drawing title block", caption: "Proposed second-floor plan" },
      { src: "/images/case-studies/brockley-road-lewisham-two-flat-conversion/brockley-proposed-section-a.webp", alt: "Full-sheet Brockley Road technical section showing fire and acoustic floor separation, stair access and smoke-vent provision", caption: "Building section & smoke-vent design" },
      { src: "/images/case-studies/brockley-road-lewisham-two-flat-conversion/brockley-proposed-elevations.webp", alt: "Original WEDRAWPLANS proposed rear elevation, side elevation and sectional design, 2026 technical revision", caption: "Proposed elevations & section" }
    ],
    mediaNote: "The 2026 Building Control technical revisions are separate from the architectural plans approved by Lewisham in 2025. This case study distinguishes planning permission from later technical design.",
    featured: true
  },
  {
    slug: "mile-end-road-listed-building-heritage",
    wdpService: "For the Mile End Road entrance alteration, WEDRAWPLANS prepared detailed architectural drawings and coordinated the supporting heritage information. The practice progressed the linked planning and listed-building applications through correspondence with Tower Hamlets until consent was granted.",
    homeownerGuidance: "Where a building is listed, even modest entrance alterations may need carefully specified drawings and consent. The design must respect the building's historic character and materials.",
    highlights: ["Alterations to the front entrance","Planning and listed-building applications","Heritage-sensitive drawings and specification"],
    title: "Approved Planning & Listed Building Works in Mile End",
    shortTitle: "Mile End Road, Tower Hamlets",
    location: "Mile End Road, London E1",
    authority: "London Borough of Tower Hamlets",
    reference: "PA/24/01413 & PA/24/01414",
    year: "2025",
    service: "Listed building and heritage design",
    outcome: "Planning permission and listed building consent granted",
    approved: true,
    summary: "A heritage-sensitive proposal for a new front entrance door, supported by detailed specification, heritage information and architectural drawings.",
    proof: "The linked planning and listed-building decisions demonstrate WEDRAWPLANS experience with heritage constraints and detailed design submissions.",
    leadAngle: "Need drawings for a listed building, conservation-area property or sensitive frontage?",
    relatedService: "/planning-drawings",
    relatedArea: "/areas/tower-hamlets",
    heroImage: "/images/drawings.jpg",
    secondaryImage: "/images/barnet-project-drawings-board.jpg"
  },
  {
    slug: "burnt-oak-broadway-harrow-retail-flats",
    title: "Three Studio Flats Approved Above a Retained Shop in Harrow",
    shortTitle: "Burnt Oak Broadway, Harrow",
    seoDescription: "How WEDRAWPLANS secured Harrow planning permission for three studio flats above a retained shop: two on the first floor and one in the attic. Explore the drawings and 3D designs.",
    location: "Burnt Oak Broadway, Edgware HA8",
    authority: "London Borough of Harrow",
    reference: "P/0076/21",
    year: "2021",
    decisionDate: "6 August 2021",
    service: "Retail extension and conversion to three studio flats",
    outcome: "Planning permission granted",
    approved: true,
    summary: "A compact commercial property on Burnt Oak Broadway offered the opportunity to create three new homes without losing the ground-floor shop. WEDRAWPLANS developed a coordinated design for two self-contained first-floor studios and a third studio in the attic, alongside a rear retail extension and dormer. Harrow Council granted planning permission on 6 August 2021.",
    proof: "Harrow Council granted planning permission under reference P/0076/21 on 6 August 2021. The consent covers the retained retail premises and rear shop extension together with three self-contained studio flats above: two on the first floor and one at attic level, supported by a rear dormer and associated external works. WEDRAWPLANS prepared the coordinated architectural drawings and worked through revisions with the planning officer before the decision was issued.",
    approvedDrawings: "The council-approved drawing schedule identifies the proposed ground-floor retail plan P08 Revision G, first-floor plan P09 Revision E, attic-floor plan P10 Revision F and proposed side elevation P14 Revision A. Together, these plans show how the shop, two first-floor flats, attic home and external alterations were designed as one coherent proposal.",
    keyConditions: [
      "A Fire Safety Statement was required to be submitted and approved before commencement (Condition 14).",
      "Before occupation, the council required approval of rear-courtyard landscaping proposals and details of cycle storage for at least three bicycles (Conditions 9 and 12).",
      "The decision also addresses matching external materials, roof use, relevant floor-to-ceiling heights and rear refuse storage."
    ],
    wdpService: "WEDRAWPLANS took the project from an upper-floor residential opportunity to an approved architectural planning scheme. The work involved designing two independent first-floor studios, a third attic studio, the rear dormer and the retained shop extension as a coordinated proposal. We developed the drawings, addressed supporting refuse and cycle arrangements, and liaised with Harrow Council through design revisions until planning permission was granted.",
    homeownerGuidance: "Own a shop, mixed-use building or property with accommodation above? Its upper floors may offer valuable residential potential, subject to layout, access, residential standards and the relevant planning restrictions. WEDRAWPLANS can assess your proposal, prepare clear architectural drawings and provide a fixed-fee quotation for the agreed planning work.",
    highlights: [
      "Planning permission for three self-contained homes above a retained shop",
      "Single-storey rear extension to the retained ground-floor retail unit",
      "Rear dormer and associated external alterations",
      "Refuse and cycle-storage coordination",
      "Revisions with the Harrow case officer before planning approval"
    ],
    leadAngle: "Considering creating flats above a shop or converting upper-floor space in Harrow?",
    relatedService: "/commercial/mixed-use",
    relatedArea: "/areas/harrow",
    heroImage: "/images/case-studies/burnt-oak-broadway-harrow-retail-flats/first-floor-video-poster.webp",
    secondaryImage: "/images/case-studies/burnt-oak-broadway-harrow-retail-flats/drawing-1-ground-floor-retail.webp",
    galleryImages: [
      { src: "/images/case-studies/burnt-oak-broadway-harrow-retail-flats/drawing-1-ground-floor-retail.webp", alt: "Full WEDRAWPLANS planning sheet P08 Revision G showing retained ground-floor retail and shop extension, approved under Harrow P/0076/21", caption: "Drawing 1 · Ground-floor retail retained · P08 G" },
      { src: "/images/case-studies/burnt-oak-broadway-harrow-retail-flats/drawing-2-first-floor-two-studios.webp", alt: "Full architectural planning sheet P09 Revision E showing two self-contained first-floor studio flat layouts", caption: "Drawing 2 · Two first-floor studios · P09 E" },
      { src: "/images/case-studies/burnt-oak-broadway-harrow-retail-flats/drawing-3-attic-floor-studio.webp", alt: "Full WEDRAWPLANS planning sheet P10 Revision F showing proposed third studio flat within the upper attic floor", caption: "Drawing 3 · Attic studio flat · P10 F" },
      { src: "/images/case-studies/burnt-oak-broadway-harrow-retail-flats/drawing-4-side-elevation.webp", alt: "Full WEDRAWPLANS proposed side elevation planning sheet P14 Revision A for the three-flat Burnt Oak Broadway project", caption: "Drawing 4 · Proposed side elevation · P14 A" }
    ],
    featured: true
  },
  {
    slug: "tithe-walk-mill-hill-loft-conversion",
    wdpService: "WEDRAWPLANS prepared the loft-conversion plans and elevations and assembled the lawful-development submission for Barnet. The practice managed application correspondence and obtained the council's certificate for the proposed roof alterations.",
    homeownerGuidance: "A lawful-development certificate provides formal confirmation of a proposal's lawful status at the date of assessment. It is different from householder planning permission, and precise roof dimensions are important.",
    highlights: ["Roof-space accommodation","Lawful-development certificate route","Barnet loft conversion drawings"],
    title: "Approved Loft Conversion in Mill Hill",
    shortTitle: "Tithe Walk, Mill Hill",
    location: "Tithe Walk, London NW7",
    authority: "London Borough of Barnet",
    reference: "21/0916/192",
    year: "2021",
    service: "Loft conversion / lawful development",
    outcome: "Approved lawful development",
    approved: true,
    summary: "A Barnet loft project supported by approved drawings and formal lawful-development documentation.",
    proof: "This case strengthens WEDRAWPLANS' long-running loft and lawful-development experience across Mill Hill and NW7.",
    leadAngle: "Want certainty before building your loft conversion?",
    relatedService: "/lawful-development-certificate-drawings",
    relatedArea: "/areas/barnet",
    heroImage: "/images/barnet-project-loft.jpg",
    secondaryImage: "/images/barnet-project-drawings-board.jpg"
  },
  {
    slug: "northolm-edgware-two-storey-extension",
    wdpService: "WEDRAWPLANS prepared existing and proposed floor plans, elevations and the supporting householder-planning drawings for the side and rear extension. The practice submitted the material and coordinated with Barnet's case officer through the approval process.",
    homeownerGuidance: "Two-storey additions affect the roof, external appearance and relationship with neighbours. Clear elevations and sections can explain how the proposal remains integrated with the original home.",
    highlights: ["Two-storey side and rear extension","Proposed floor plans and elevations","Barnet planning permission"],
    title: "Approved Two-Storey Side & Rear Extension in Edgware",
    shortTitle: "Northolm, Edgware",
    location: "Northolm, Edgware HA8",
    authority: "London Borough of Barnet",
    reference: "16/0705/FUL",
    decisionDate: "6 May 2016",
    year: "2016",
    service: "Two-storey house extension",
    outcome: "Planning permission granted",
    approved: true,
    summary: "Planning permission for a two-storey side and rear extension, supported by proposed floor plans and front, rear and side elevations.",
    proof: "The decision notice names WEDRAWPLANS and records the approved architectural drawing package.",
    leadAngle: "Need to maximise family space with a larger two-storey extension?",
    relatedService: "/extension-plans",
    relatedArea: "/areas/barnet",
    heroImage: "/images/barnet-project-double-storey.jpg",
    secondaryImage: "/images/barnet-project-drawings-board.jpg"
  },
  {
    slug: "deans-way-edgware-lawful-loft",
    wdpService: "WEDRAWPLANS designed the hip-to-gable and rear dormer arrangement and produced the existing and proposed roof and elevation drawings. The practice submitted the lawful-development application and liaised with Barnet until the certificate was issued.",
    homeownerGuidance: "Dormer and hip-to-gable schemes are frequently assessed against permitted-development limitations. Measured drawings are needed to demonstrate the roof changes and the location of openings.",
    highlights: ["Hip-to-gable alteration","Rear dormer roof extension","Side window to the loft","Lawful-development certificate"],
    title: "Lawful Hip-to-Gable & Rear Dormer Loft in Edgware",
    shortTitle: "Deans Way, Edgware",
    location: "Deans Way, Edgware HA8",
    authority: "London Borough of Barnet",
    reference: "16/7026/192",
    decisionDate: "28 December 2016",
    year: "2016",
    service: "Hip-to-gable and rear dormer loft",
    outcome: "Certificate of lawful development granted",
    approved: true,
    summary: "A hip-to-gable roof extension with rear dormer and side window to facilitate a loft conversion.",
    proof: "Barnet formally certified the development lawful under the permitted-development route.",
    leadAngle: "Planning a dormer or hip-to-gable loft conversion in Edgware?",
    relatedService: "/lawful-development-certificate-drawings",
    relatedArea: "/areas/barnet",
    heroImage: "/images/barnet-project-loft.jpg",
    secondaryImage: "/images/drawings.jpg"
  },
  {
    slug: "reddings-close-mill-hill-lawful-loft",
    wdpService: "WEDRAWPLANS prepared the roof-extension drawings showing the hip-to-gable alteration, rear dormer and front rooflights. The practice submitted the lawful-development documentation, corresponded with Barnet's case officer and followed the application through to the council's certificate decision.",
    homeownerGuidance: "Put the existing and proposed drawings side by side: the hip becomes a gable, the rear dormer creates usable roof space and the front rooflights are shown separately. We can review your roof and draw up the right route for your own home; a certificate for another property does not transfer.",
    highlights: ["Hip-to-gable roof extension","Rear dormer","Three front rooflights","Lawful-development certificate"],
    title: "Lawful Hip-to-Gable, Dormer & Rooflight Loft in Mill Hill",
    shortTitle: "Reddings Close — Loft, Mill Hill",
    location: "Reddings Close, London NW7",
    authority: "London Borough of Barnet",
    reference: "16/6409/192",
    decisionDate: "25 October 2016",
    year: "2016",
    service: "Loft conversion and permitted development",
    outcome: "Certificate of lawful development granted",
    approved: true,
    summary: "At one Reddings Close home, the hip-to-gable design made use of the existing roof space. A rear dormer and three front rooflights formed part of the scheme. Compare the existing and proposed sheets to see what changed.",
    proof: "Barnet issued a Lawful Development Certificate for the proposal shown on the submitted drawings. It is evidence that this particular hip-to-gable, rear dormer and front rooflight design was lawful, not a grant of full planning permission or evidence that the work was built.",
    leadAngle: "Want a clear lawful-development route for your Mill Hill loft?",
    relatedService: "/lawful-development-certificate-drawings",
    mediaNote: "These are extracts from the existing and proposed drawing sheets on the Barnet record for 16/6409/192. Barnet granted a Lawful Development Certificate for this proposal, not full planning permission.",
    relatedArea: "/areas/barnet",
    heroImage: "/images/case-studies/reddings-close-loft/proposed-loft.webp",
    secondaryImage: "",
    galleryImages: [
      {
        "src": "/images/case-studies/reddings-close-loft/proposed-loft.webp",
        "caption": "Proposed loft, roof and elevations",
        "alt": "Original proposed loft plan and house elevations from the Barnet lawful-development record"
      },
      {
        "src": "/images/case-studies/reddings-close-loft/existing-loft.webp",
        "caption": "Existing roof and elevations",
        "alt": "Original existing roof and elevations from the Barnet lawful-development record"
      }
    ],
  },
  {
    slug: "13-reddings-close-mill-hill-first-floor-extension",
    wdpService: "WEDRAWPLANS produced the site plan, proposed floor plan, roof plan and elevation series for the first-floor side extension. The application material was submitted and progressed with the Barnet case officer, resulting in an approval identifying the P01–P06 drawings.",
    homeownerGuidance: "If you want more room upstairs without extending further into the garden, compare P02 and P04 to see what changes at first-floor level. Then look at P05 and P06 to see how the new walls and roof join the existing house. Our fixed-fee quote explains the survey and drawings for your project.",
    highlights: ["First-floor side extension","Plans, elevations and roof drawings","Approved drawing series P01–P06"],
    title: "Approved First-Floor Side Extension in Mill Hill",
    shortTitle: "Reddings Close — Extension, Mill Hill",
    location: "Reddings Close, London NW7",
    authority: "London Borough of Barnet",
    reference: "21/0983/HSE",
    year: "2021",
    decisionDate: "25 October 2021",
    service: "First-floor side extension",
    outcome: "Planning permission granted",
    approved: true,
    summary: "At a different Reddings Close home, the brief was to add first-floor space to the side of the house. The plans and elevations show the first-floor layout and how the addition meets the existing roof.",
    proof: "Barnet granted householder planning permission on 25 October 2021, subject to conditions. The decision identifies drawings P01–P06, requires matching external materials and restricts additional openings in the relevant side elevations to protect neighbour privacy. The grant does not establish whether the extension was built.",
    leadAngle: "Need to add a first-floor extension while protecting privacy and neighbour amenity?",
    relatedService: "/extension-plans",
    mediaNote: "These extracts come from the six-sheet set identified in Barnet\u2019s decision. The permission is for the first-floor side extension; the loft and roof plans show its relationship to the existing home, not a separate loft approval.",
    relatedArea: "/areas/barnet",
    heroImage: "/images/case-studies/reddings-close-extension/proposed-floor-plans.webp",
    secondaryImage: "",
    galleryImages: [
      {
        "src": "/images/case-studies/reddings-close-extension/proposed-floor-plans.webp",
        "caption": "P04 Rev E · Proposed first floor, loft and roof",
        "alt": "Council-listed proposed first-floor layout and roof drawings for the first-floor side extension"
      },
      {
        "src": "/images/case-studies/reddings-close-extension/proposed-elevations.webp",
        "caption": "P05 Rev E · Proposed elevations",
        "alt": "Council-listed elevations showing the first-floor addition in relation to the existing house"
      },
      {
        "src": "/images/case-studies/reddings-close-extension/existing-plans.webp",
        "caption": "P02 Rev B · Existing floors and roof",
        "alt": "Existing floors and roof on the Barnet planning record for Reddings Close"
      },
      {
        "src": "/images/case-studies/reddings-close-extension/existing-elevations.webp",
        "caption": "P03 Rev A · Existing elevations",
        "alt": "Existing external elevations for the Reddings Close first-floor side extension case"
      },
      {
        "src": "/images/case-studies/reddings-close-extension/proposed-roof.webp",
        "caption": "P06 Rev C · Proposed roof",
        "alt": "Council-listed proposed roof drawing for the Reddings Close extension"
      }
    ],
  },
  {
    slug: "alnwick-road-eltham-lawful-loft",
    wdpService: "WEDRAWPLANS prepared the drawings for a gable-end roof alteration, rear dormer and three front rooflights. The practice submitted the lawful-development documentation, liaised with Greenwich's appointed officer and secured formal certification of the proposed roof works.",
    homeownerGuidance: "Loft proposals in Eltham and wider Greenwich may need a certificate or planning permission depending on the site and design. A site-specific review identifies the correct route before drawings are finalised.",
    highlights: ["Gable-end roof alteration","Rear dormer","Three front rooflights","Lawful-development certificate"],
    title: "Lawful Gable-End & Rear Dormer Loft in Eltham",
    shortTitle: "Alnwick Road, Eltham",
    location: "Alnwick Road, Eltham SE12",
    authority: "Royal Borough of Greenwich",
    reference: "17/0035/CP",
    decisionDate: "28 February 2017",
    year: "2017",
    service: "Loft conversion / lawful development",
    outcome: "Certificate of lawful development granted",
    approved: true,
    summary: "A loft conversion comprising a windowed gable end, rear dormer and three front rooflights.",
    proof: "Royal Greenwich certified that the proposed roof works fell within permitted-development limits.",
    leadAngle: "Planning a loft conversion in Eltham or Greenwich?",
    relatedService: "/lawful-development-certificate-drawings",
    relatedArea: "/areas/greenwich",
    heroImage: "/images/case-studies/alnwick-road-eltham-lawful-loft/04.webp",
    secondaryImage: "/images/case-studies/alnwick-road-eltham-lawful-loft/03.webp",
    galleryImages: [
    {
        "src": "/images/case-studies/alnwick-road-eltham-lawful-loft/04.webp",
        "alt": "Original WEDRAWPLANS Alnwick Road, Eltham drawing: P05(A) · Proposed front, side and rear elevations",
        "caption": "P05(A) · Proposed front, side and rear elevations"
    },
    {
        "src": "/images/case-studies/alnwick-road-eltham-lawful-loft/01.webp",
        "alt": "Original WEDRAWPLANS Alnwick Road, Eltham drawing: P02 · Existing ground, first floor and roof plans",
        "caption": "P02 · Existing ground, first floor and roof plans"
    },
    {
        "src": "/images/case-studies/alnwick-road-eltham-lawful-loft/02.webp",
        "alt": "Original WEDRAWPLANS Alnwick Road, Eltham drawing: P03 · Existing front, side and rear elevations",
        "caption": "P03 · Existing front, side and rear elevations"
    },
    {
        "src": "/images/case-studies/alnwick-road-eltham-lawful-loft/03.webp",
        "alt": "Original WEDRAWPLANS Alnwick Road, Eltham drawing: P04(A) · Proposed first floor, loft and roof plans",
        "caption": "P04(A) · Proposed first floor, loft and roof plans"
    },
    {
        "src": "/images/case-studies/alnwick-road-eltham-lawful-loft/05.webp",
        "alt": "Original WEDRAWPLANS Alnwick Road, Eltham drawing: P06(A) · Historic roof-volume calculation",
        "caption": "P06(A) · Historic roof-volume calculation"
    },
    {
        "src": "/images/case-studies/alnwick-road-eltham-lawful-loft/06.webp",
        "alt": "Original WEDRAWPLANS Alnwick Road, Eltham drawing: P01 · Site plan",
        "caption": "P01 · Site plan"
    }
],
    councilApplicationUrl: "https://planning.royalgreenwich.gov.uk/online-applications/applicationDetails.do?activeTab=documents&keyVal=_GRNW_DCAPR_88411",
    approvedDrawings: "Six original historic drawing sheets associated with the 2017 lawful development certificate. The roof-volume sheet is the historic P06(A) drawing; it is not a new calculation or certification.",
    mediaNote: "Original WEDRAWPLANS drawings with private identifiers concealed. A lawful development certificate is distinct from planning permission and Building Regulations approval.",
    seoDescription: "Eltham loft conversion in Greenwich: lawful development certificate granted 28 February 2017, with original WEDRAWPLANS roof plans, elevations and council evidence."
  },
  {
    slug: "electric-avenue-brixton-shopfront",
    wdpService: "WEDRAWPLANS documented the existing shopfront and prepared the proposed timber-framed design, with careful attention to the conservation-area frontage. The practice submitted the drawings and liaised with Lambeth planning officers during the approval process.",
    homeownerGuidance: "Shopfront proposals in conservation areas should explain proportions, materials, signage and security measures. Architectural drawings help demonstrate that the new frontage suits its street context.",
    highlights: ["Removal of existing roller shutters","Reinstatement of a timber-framed shopfront","Design within the Brixton Conservation Area"],
    title: "Approved Timber Shopfront Reinstatement in Brixton",
    shortTitle: "Electric Avenue, Brixton",
    location: "Electric Avenue, Brixton SW9",
    authority: "London Borough of Lambeth",
    reference: "17/04958/SPF",
    decisionDate: "19 January 2018",
    year: "2018",
    service: "Commercial shopfront / conservation area",
    outcome: "Planning permission granted",
    approved: true,
    summary: "Removal of existing roller shutters and reinstatement of a timber-framed shopfront in the Brixton Conservation Area.",
    proof: "The approval demonstrates WEDRAWPLANS commercial and conservation-area experience beyond standard domestic extensions.",
    leadAngle: "Need planning drawings for a shopfront, frontage or conservation-area commercial project?",
    relatedService: "/commercial/shopfronts",
    relatedArea: "/areas/lambeth",
    heroImage: "/images/drawings.jpg",
    secondaryImage: "/images/barnet-project-drawings-board.jpg"
  },
  {
    slug: "station-road-hendon-side-extension",
    wdpService: "WEDRAWPLANS prepared the architectural plans and elevations illustrating removal of the old side conservatory and construction of the replacement extension. The householder application was submitted to Barnet and supported through case-officer review until permission was granted.",
    homeownerGuidance: "Replacing an older conservatory with an extension may improve the usability of the side space. Plans should explain its size, roof form, materials and relationship to neighbouring buildings.",
    highlights: ["Removal of existing side conservatory","Single-storey side extension","Architectural plans and elevations"],
    title: "Approved Single-Storey Side Extension in Hendon",
    shortTitle: "Station Road, Hendon",
    location: "Station Road, London NW4",
    authority: "London Borough of Barnet",
    reference: "17/4639/HSE",
    decisionDate: "26 September 2017",
    year: "2017",
    service: "Single-storey side extension",
    outcome: "Planning permission granted",
    approved: true,
    summary: "A single-storey side extension following demolition of the existing side conservatory.",
    proof: "Barnet granted planning permission and recorded the complete approved WEDRAWPLANS plan and elevation set.",
    leadAngle: "Replacing a conservatory or planning a practical side extension?",
    relatedService: "/extension-plans",
    relatedArea: "/areas/barnet",
    heroImage: "/images/barnet-project-single-storey.jpg",
    secondaryImage: "/images/drawings.jpg"
  },
  {
    slug: "sefton-avenue-mill-hill-prior-approval",
    wdpService: "WEDRAWPLANS measured and drew the proposed larger-home rear extension, showing the five-metre depth and height information for Barnet's prior-approval procedure. The practice submitted the notification, liaised with the appointed officer and continued correspondence through the formal decision.",
    homeownerGuidance: "The larger-home-extension procedure differs from a standard householder planning application. Accurate dimensions and a clear understanding of eligibility help prevent a proposal following the wrong route.",
    highlights: ["Single-storey rear extension","Five-metre projection from the original rear wall","Larger-home-extension prior-approval process"],
    title: "Prior Approval for a 5m Rear Extension in Mill Hill",
    shortTitle: "Sefton Avenue, Mill Hill",
    location: "Sefton Avenue, London NW7",
    authority: "London Borough of Barnet",
    reference: "15/03011/PNH",
    decisionDate: "16 June 2015",
    year: "2015",
    service: "Larger-home rear extension / prior approval",
    outcome: "Prior Approval Not Required",
    approved: true,
    summary: "A single-storey rear extension with a 5m projection from the original rear wall.",
    proof: "This historic case demonstrates WEDRAWPLANS experience with the larger-home-extension prior-approval route.",
    leadAngle: "Thinking about a deeper rear extension than standard permitted development?",
    relatedService: "/extension-plans",
    relatedArea: "/areas/barnet",
    heroImage: "/images/barnet-project-single-storey.jpg",
    secondaryImage: "/images/drawings.jpg"
  },
  {
    slug: "hall-lane-chingford-dropped-kerb",
    wdpService: "WEDRAWPLANS prepared the crossover and front-garden arrangement drawings, including the proposed permeable paving and drainage information. The practice submitted the planning application and dealt with Waltham Forest's assessment, leading to the July 2026 permission.",
    homeownerGuidance: "A planning permission for a dropped kerb does not itself authorise construction on the public highway. The separate highway consent and technical requirements still need to be addressed.",
    highlights: ["Vehicle crossover and dropped-kerb proposal","Permeable front-garden parking surface","Drainage arrangement to prevent surface-water runoff to the highway","Separate Highways process needed for construction"],
    title: "Approved Dropped Kerb & Vehicle Crossover in Chingford",
    shortTitle: "Hall Lane, Chingford",
    location: "Hall Lane, Chingford E4",
    authority: "London Borough of Waltham Forest",
    reference: "261089",
    year: "2026",
    service: "Dropped kerb / vehicle crossover drawings",
    outcome: "Planning permission granted",
    approved: true,
    summary: "A vehicle crossover and dropped-kerb proposal supported by WEDRAWPLANS site, elevation and drainage details.",
    proof: "Waltham Forest granted planning permission on 28 July 2026 for a dropped kerb and vehicle crossover on Hall Lane, Chingford. The decision expressly refers to WEDRAWPLANS drawings PP01–PP05 and requires the front parking area to retain its approved permeable surfacing. Permission for planning purposes is distinct from the separate Highways application needed for construction of the crossover.",
    decisionDate: "28 July 2026",
    approvedDrawings: "PP01, PP02, PP03, PP04 and PP05, dated May 2026.",
    keyConditions: ["The front garden and parking area must retain the permeable surfacing shown on PP05.", "Construction of the crossover requires a separate Highways application and compliance with the authority's requirements."],
    leadAngle: "Need drawings for a dropped kerb, crossover or front-garden parking proposal?",
    relatedService: "/planning-drawings",
    relatedArea: "/areas/waltham-forest",
    heroImage: "/images/drawings.jpg",
    secondaryImage: "/images/barnet-project-drawings-board.jpg"
  },
  {
    slug: "cranbourne-drive-hoddesdon-planning-project",
    title: "Hoddesdon Rear Extension Planning Approval, Loft & Building Regulations Drawings",
    shortTitle: "Cranbourne Drive, Hoddesdon",
    seoDescription: "Approved 3.4m rear extension in Hoddesdon, Broxbourne. Explore WEDRAWPLANS planning drawings, gable loft designs, Building Regulations plans and structural coordination.",
    location: "Cranbourne Drive, Hoddesdon, Hertfordshire EN11",
    authority: "Borough of Broxbourne Council",
    reference: "07/26/0627/HF",
    year: "2026",
    decisionDate: "16 October 2026",
    service: "Rear extension planning, loft Building Regulations drawings and structural engineering coordination",
    outcome: "Partially retrospective rear-extension planning permission granted",
    approved: true,
    featured: true,
    summary: "A coordinated Hoddesdon home improvement case demonstrating WEDRAWPLANS' planning, architectural design and technical drawing work. Broxbourne granted partially retrospective householder planning permission on 16 October 2026 for the single-storey rear extension. Alongside the planning submission, our September 2026 technical drawings illustrate the wider kitchen, dining and ground-floor arrangement and the gable-loft conversion design, including the interfaces with structural engineering.",
    proof: "Borough of Broxbourne decision 07/26/0627/HF, dated 16 October 2026, granted permission for a partially retrospective single-storey rear extension. Conditions identify drawing numbers PP06FE-PRO, PP4S-AA, PP03 and PP02-PRO, and require matching external materials. WEDRAWPLANS' August 2026 Planning, Design and Access Statement described retention of a 3.4m rear extension following removal of a conservatory, with three rooflights, garden-facing glazing and a low flat roof. It examined the actual nearby rear building line, comparable local permissions, privacy, daylight and the Council's 60-degree amenity guidance. The five selected planning-phase illustrations published here come from an earlier April 2025 design set and show the evolution of the rear and roof designs; they are not labelled as the formal decision-listed 2026 plans. Four separate September 2026 Building Regulations/technical drawings illustrate the ground floor, loft and 3D coordination. No separate loft planning decision, Building Control approval certificate or signed structural calculations were supplied for this case study, and none is implied.",
    approvedDrawings: "Broxbourne's decision refers to PP06FE-PRO, PP4S-AA, PP03 and PP02-PRO. Displayed earlier planning-phase illustrations are exclusively PDF pages 5, 8, 9, 10 and 11 (PP05, PP07, PP11, PP12 and PP13); displayed technical sheets are BC-10, BC-04, BC-05 and BC-12. The technical package illustrates construction detailing and engineering interfaces, subject to the required independent statutory checks.",
    highlights: [
      "Broxbourne planning approval dated 16 October 2026 for the partially retrospective rear extension",
      "3.4m garden-facing single-storey addition replacing an earlier conservatory",
      "Careful planning narrative on nearby development, daylight, privacy and outlook",
      "Three rooflights and generous garden-facing openings in the planning design",
      "Separate ground-floor and gable-loft Building Regulations drawing stages",
      "Technical plans covering ventilation, drainage, fire precautions and material performance",
      "Architectural and structural engineering interfaces coordinated for the project team",
      "Coordinated architectural plans and technical design views connecting the ground floor and gable loft"
    ],
    keyConditions: [
      "The 2026 householder planning permission relates to the partially retrospective rear extension only.",
      "Works must accord with the decision-listed plans and matching external materials.",
      "The earlier displayed planning design views are a selected project illustration set, not an assertion of a separate loft consent.",
      "Building Regulations drawing provision and structural engineer coordination do not establish Building Control approval or signed structural design."
    ],
    wdpService: "WEDRAWPLANS prepared a Design and Access Statement and architectural drawings for the retrospective extension application, responding to the relevant local planning context. The separate technical pack demonstrates how ground-floor changes and a gable loft conversion design can be illustrated with coordinated layouts, 3D presentation, material notes, ventilation, drainage, fire-protection and interfaces with structural engineer verification. This shows the value of a joined-up architectural drawing and consultant-coordination service without confusing the planning and technical approval stages.",
    homeownerGuidance: "Considering a rear extension, kitchen remodel or loft conversion in Hoddesdon EN11, Broxbourne, Cheshunt, Waltham Cross, Hertfordshire or nearby Enfield? WEDRAWPLANS can prepare architectural planning drawings and Design and Access Statements, coordinate Building Regulations drawing packs and liaise with structural engineers as the project requires. Each project needs its own check for planning permission, lawful development, Building Control and structural design. Request a fixed-fee quotation defining the service scope.",
    leadAngle: "Planning a rear extension, gable loft conversion or combined planning and Building Regulations package?",
    relatedService: "/building-regulation-drawings",
    relatedArea: "/areas/hertfordshire",
    heroImage: "/images/case-studies/cranbourne-drive-hoddesdon-combined/bc-3d-views.webp",
    secondaryImage: "/images/case-studies/cranbourne-drive-hoddesdon-combined/planning-11-proposed-3d-rear.webp",
    galleryImages: [
      { src: "/images/case-studies/cranbourne-drive-hoddesdon-combined/bc-3d-views.webp", caption: "Drawing 1 · Existing and proposed house design · BC-10", alt: "Original complete WEDRAWPLANS BC-10 before-and-after architectural design sheet showing the rear extension and gable-loft conversion" },
      { src: "/images/case-studies/cranbourne-drive-hoddesdon-combined/planning-05-ground-floor.webp", caption: "Drawing 2 · Planning concept ground floor · PP05", alt: "Complete early planning-stage proposed ground-floor plan and roof plan" },
      { src: "/images/case-studies/cranbourne-drive-hoddesdon-combined/planning-08-front-elevations.webp", caption: "Drawing 3 · Front elevations · PP07", alt: "Complete early planning-stage existing and proposed front elevations" },
      { src: "/images/case-studies/cranbourne-drive-hoddesdon-combined/planning-09-existing-3d.webp", caption: "Drawing 4 · Existing 3D view · PP11", alt: "Complete existing 3D architectural illustration" },
      { src: "/images/case-studies/cranbourne-drive-hoddesdon-combined/planning-10-proposed-3d-side.webp", caption: "Drawing 5 · Proposed 3D side · PP12", alt: "Complete proposed architectural side view showing roof concept" },
      { src: "/images/case-studies/cranbourne-drive-hoddesdon-combined/planning-11-proposed-3d-rear.webp", caption: "Drawing 6 · Proposed 3D garden view · PP13", alt: "Complete proposed garden-facing house extension and loft design" },
      { src: "/images/case-studies/cranbourne-drive-hoddesdon-combined/bc-ground-floor.webp", caption: "Drawing 7 · Ground-floor technical layout · BC-04", alt: "Complete ground-floor Building Regulations drawing with construction notes" },
      { src: "/images/case-studies/cranbourne-drive-hoddesdon-combined/bc-loft-floor.webp", caption: "Drawing 8 · Loft-floor technical layout · BC-05", alt: "Complete technical loft layout with dimensional and fire-related notes" },
      { src: "/images/case-studies/cranbourne-drive-hoddesdon-combined/bc-ground-loft-3d.webp", caption: "Drawing 9 · Ground and loft layout visual · BC-12", alt: "Complete 3D technical ground and loft floor drawing" }
    ]
  },
  {
    slug: "dryfield-road-edgware-conservation-extension",
    wdpService: "WEDRAWPLANS drew the proposed rear extension and its relationship to the Watling Estate Conservation Area, responding to case-officer design feedback through amended architectural drawings. The revised householder application proceeded to approval.",
    homeownerGuidance: "Within conservation areas, carefully judged scale, materials and appearance are especially important. Design revisions may be needed to address the character of the local streetscape.",
    highlights: ["Rear extension in the Watling Estate Conservation Area","Design amendments during the planning process","Consideration of sensitive local context"],
    title: "Approved Rear Extension in the Watling Estate Conservation Area",
    shortTitle: "Dryfield Road, Edgware",
    location: "Dryfield Road, Edgware HA8",
    authority: "London Borough of Barnet",
    reference: "17/2373/HSE",
    decisionDate: "3 July 2017",
    year: "2017",
    service: "Rear extension / conservation area",
    outcome: "Planning permission granted",
    approved: true,
    summary: "A rear-extension proposal in the Watling Estate Conservation Area, amended during the planning process to address officer concerns.",
    proof: "The case is useful evidence of design refinement and officer negotiation in a more sensitive local context.",
    leadAngle: "Planning an extension in a conservation area or sensitive street?",
    relatedService: "/extension-plans",
    relatedArea: "/areas/barnet",
    heroImage: "/images/barnet-project-single-storey.jpg",
    secondaryImage: "/images/barnet-project-drawings-board.jpg"
  },
  {
    slug: "warbeck-road-hammersmith-fulham-loft-certificate",
    title: "Total Refurb – Warbeck Road, Shepherd’s Bush W12",
    shortTitle: "Warbeck Road, Shepherd's Bush",
    seoDescription: "Warbeck Road, Shepherd’s Bush W12 total refurbishment: 2019 loft roof Certificate of Lawfulness, 15.5m³ dormer, P05 Rev A planning elevations, Building Regulations construction drawings, authentic site photos and 3D design. WEDRAWPLANS West London.",
    location: "Warbeck Road, Shepherd's Bush, London W12",
    authority: "London Borough of Hammersmith & Fulham",
    reference: "2019/01824/CLP",
    councilApplicationUrl: "https://property.lbhf.gov.uk/NECSWS/ES/Presentation/Planning/OnlinePlanning/OnlinePlanningOverview?applicationNumber=2019%2F01824%2FCLP&guid=84f6c954-95ad-4217-af79-803a51dad2e7#",
    year: "2019",
    service: "Total home refurbishment, loft conversion, Certificate of Lawfulness and Building Regulations technical drawings",
    outcome: "Certificate of Lawfulness granted (roof works)",
    approved: true,
    decisionDate: "12 August 2019",
    approvedDrawings: "The London Borough of Hammersmith & Fulham's Certificate of Lawfulness 2019/01824/CLP identifies WEDRAWPLANS drawings P04 and P05 Revision A (received 12 August 2019) for the rear dormer and three front rooflights. Separate drawings BR-02 to BR-16 illustrate the wider Building Regulations package; they should not be confused with council-approved planning drawings.",
    summary: "A coordinated total-home refurbishment on Warbeck Road, Shepherd’s Bush, London W12. WEDRAWPLANS secured a 2019 Certificate of Lawfulness for the rear dormer and three front rooflights and prepared separate Building Regulations technical drawings for the master loft suite, structural openings, ground-floor reconfiguration, thermal and acoustic detailing, services and fire precautions. Explore genuine drawings, architectural 3D design and construction-progress photographs.",
    proof: "On 12 August 2019, Hammersmith & Fulham issued a section 192 Certificate of Lawfulness for the proposed rear roof extension and three front rooflights under Classes B and C of permitted development (2019/01824/CLP). The submitted P05 elevation includes a 15.5m³ dormer volume calculation. The certificate does not cover the wider internal refurbishment or constitute Building Regulations sign-off.",
    highlights: [
      "Rear dormer loft conversion certified lawful under permitted development Classes B and C",
      "Three front rooflights and a dormer volume shown as 15.5m³ on the submitted elevation",
      "Master bedroom suite with en-suite, walk-in wardrobe and storage",
      "Open-plan kitchen, dining and living reconfiguration with structural steelwork coordination",
      "Comprehensive ground-, first- and loft-floor technical and services drawings",
      "BR-16 Section A-A showing roof/floor thermal build-ups, fire protection and acoustic separation",
      "On-site loft framing photography and original 3D architectural visualisations"
    ],
    wdpService: "WEDRAWPLANS prepared the rear dormer and rooflight application drawings (P04 and P05 Rev A), coordinated the Certificate of Lawfulness submission and produced a separate Building Regulations technical drawing package for the wider home refurbishment. The drawings include ground-floor opening and steelwork interfaces, loft and bedroom arrangements, insulation, fire and acoustic protection, lighting, ventilation and drainage.",
    homeownerGuidance: "A loft dormer may qualify for permitted development depending on the house, roof volume and applicable restrictions; internal alterations and structural works require their own technical review. WEDRAWPLANS can assess the relevant approval route and provide a scoped quotation for planning and Building Regulations drawing packages across West London.",
    leadAngle: "Planning a loft conversion, open-plan remodel or complete home refurbishment in Shepherd's Bush or West London?",
    relatedService: "/loft-conversion-plans",
    relatedArea: "/areas/hammersmith-and-fulham",
    heroImage: "/images/case-studies/warbeck-road/p05-3d-composite.webp",
    secondaryImage: "/images/case-studies/warbeck-road/br-16-section-aa.webp",
    mediaNote: "P05 Rev A planning elevations, selected BR technical drawings, construction progress and illustrative 3D design views."

  },
  {
    slug: "cannon-lane-pinner-5-metre-rear-extension",
    title: "5 Metre Rear Extension Approved in Pinner, Harrow",
    shortTitle: "Cannon Lane, Pinner",
    seoDescription: "Approved 5 metre rear extension in Pinner, Harrow. Explore original WEDRAWPLANS planning drawings, an architectural 3D view and a fixed-fee quote.",
    location: "Cannon Lane, Pinner HA5",
    authority: "London Borough of Harrow",
    reference: "P/4793/21",
    year: "2022",
    decisionDate: "8 March 2022",
    service: "Single-storey 5 metre rear extension and house alterations",
    outcome: "Householder planning permission granted",
    approved: true,
    summary: "Harrow Council granted planning permission for a substantial rear extension at a family home on Cannon Lane, Pinner. The 5 metre garden-facing addition was developed through coordinated floor and roof plans, elevations and an architectural design visual. The permission also covered a front porch, garage conversion to a study and associated alterations.",
    proof: "Harrow Council's decision notice for P/4793/21, dated 8 March 2022, grants householder planning permission for a single-storey front extension incorporating a porch, single-storey rear extension, conversion of garage to a study and external alterations. Plans P01–P07 are specified in the council's approved drawing schedule. The 5,000 mm rear projection is shown in drawing P07. This is a full householder planning permission, not a separately evidenced larger-home-extension prior approval.",
    approvedDrawings: "Harrow Council's approved schedule includes WEDRAWPLANS P01, P02, P03, P04, P05, P06 and P07. Selected full-sheet P05 (proposed floor and roof plans) and P07 (rear and side elevations/section) are displayed here, together with a 3D illustration of the design concept.",
    keyConditions: [
      "External extension materials must match the existing building.",
      "Additional flank windows or doors not on the approved plans require the council's written permission.",
      "The extension roof may not be used as a balcony, roof garden or similar amenity area without further specific permission.",
      "A Fire Safety Statement must be approved before work progresses beyond damp-proof-course level."
    ],
    highlights: [
      "5 metre single-storey rear extension",
      "Coordinated kitchen-facing ground-floor and roof plans",
      "Rear elevation and side section clearly dimensioned",
      "Front porch and garage-to-study conversion within the wider approval",
      "WEDRAWPLANS original planning drawings and an architectural 3D visual"
    ],
    wdpService: "WEDRAWPLANS prepared an integrated architectural planning package for the extension and related alterations. The design showed the proposed rear projection, openings, roof form and relationship to the existing property clearly across plans and elevations, enabling the local authority to assess the application. The project received householder planning permission from Harrow Council.",
    homeownerGuidance: "A rear extension may be possible under permitted development, the larger-home-extension prior-approval procedure or a householder planning application, depending on the property and proposal. WEDRAWPLANS can assess the appropriate route in Pinner, Harrow, Northwood, Hatch End and neighbouring areas, then provide a fixed-fee architectural drawing quotation.",
    leadAngle: "Thinking about a 5 metre rear extension in Pinner or Harrow?",
    relatedService: "/extension-plans",
    relatedArea: "/areas/harrow",
    heroImage: "/images/case-studies/cannon-lane-pinner-5-metre-rear-extension/cannon-lane-rear-extension-3d.webp",
    secondaryImage: "/images/case-studies/cannon-lane-pinner-5-metre-rear-extension/p05-proposed-floor-and-roof-plans.webp",
    galleryImages: [
      { src: "/images/case-studies/cannon-lane-pinner-5-metre-rear-extension/cannon-lane-rear-extension-3d.webp", alt: "Architectural 3D garden perspective showing the proposed rear addition at Cannon Lane, Pinner", caption: "3D garden perspective of the rear extension" },
      { src: "/images/case-studies/cannon-lane-pinner-5-metre-rear-extension/p05-proposed-floor-and-roof-plans.webp", alt: "Original full WEDRAWPLANS drawing P05 showing the proposed ground-floor plan and roof arrangement for the Cannon Lane extension", caption: "Drawing 1 · Proposed floor and roof plans · P05" },
      { src: "/images/case-studies/cannon-lane-pinner-5-metre-rear-extension/p07-proposed-elevations-and-section.webp", alt: "Original full WEDRAWPLANS drawing P07 showing the proposed rear elevation and side section with a 5,000 mm extension dimension", caption: "Drawing 2 · Proposed rear elevation and section · P07" }
    ],
    featured: true
  },

  {
    "slug": "verney-street-neasden-brent-extension-outbuilding",
    "title": "Approved Rear Extension & Garden Outbuilding in Brent, Neasden NW10",
    "shortTitle": "Verney Street, Neasden · Conservation Area",
    "seoDescription": "Brent planning approval 26/2350 for a conservation area rear infill extension and retrospective outbuilding in Neasden NW10. Original drawings, heritage statement and council decision.",
    "location": "Verney Street, Neasden, Brent NW10",
    "authority": "London Borough of Brent",
    "reference": "26/2350",
    "year": "2026",
    "service": "Single-storey rear infill extension and retrospective garden outbuilding in Neasden Village Conservation Area",
    "outcome": "Planning permission granted",
    "approved": true,
    "featured": true,
    "summary": "A complex householder planning approval within the Neasden Village Conservation Area. WEDRAWPLANS prepared the architectural planning drawings, 31-page Planning, Design, Access & Heritage Statement and Flood Risk Assessment for a single-storey rear infill extension, retrospective garden outbuilding retention and removal of the existing canopy. Brent Council granted permission on 7 December 2026, subject to conditions.",
    "proof": "Brent Council's delegated officer report concluded that the rear infill extension and low garden outbuilding would preserve the conservation area's special character and would not cause unacceptable impacts on neighbouring amenity. The Heritage Officer raised no objection. The decision lists the original drawing schedule, Design, Access & Heritage Statement and Flood Risk Assessment.",
    "leadAngle": "Planning a rear extension, garden outbuilding or conservation-area alteration in Neasden, Wembley, Willesden or elsewhere in Brent?",
    "relatedService": "/extension-plans",
    "relatedArea": "/areas/brent",
    "heroImage": "/images/case-studies/verney-street-brent/hero-verney-proposed-3d.webp",
    "secondaryImage": "/images/case-studies/verney-street-brent/drawing-02-id-05-proposed-floor-and-roof-plans.webp",
    "galleryImages": [
      {
        "src": "/images/case-studies/verney-street-brent/drawing-01-id-01-proposed-3d-views.webp",
        "alt": "WEDRAWPLANS ID-01: Proposed 3D views at Verney Street, Brent",
        "caption": "ID-01 · Proposed 3D views"
      },
      {
        "src": "/images/case-studies/verney-street-brent/drawing-02-id-05-proposed-floor-and-roof-plans.webp",
        "alt": "WEDRAWPLANS ID-05: Proposed floor and roof plans at Verney Street, Brent",
        "caption": "ID-05 · Proposed floor and roof plans"
      },
      {
        "src": "/images/case-studies/verney-street-brent/drawing-03-id-08-garden-outbuilding-plans-elevations-3d.webp",
        "alt": "WEDRAWPLANS ID-08: Garden outbuilding: plans, elevations & 3D at Verney Street, Brent",
        "caption": "ID-08 · Garden outbuilding: plans, elevations & 3D"
      },
      {
        "src": "/images/case-studies/verney-street-brent/drawing-04-id-06-proposed-elevations.webp",
        "alt": "WEDRAWPLANS ID-06: Proposed elevations at Verney Street, Brent",
        "caption": "ID-06 · Proposed elevations"
      },
      {
        "src": "/images/case-studies/verney-street-brent/drawing-05-id-07-proposed-section.webp",
        "alt": "WEDRAWPLANS ID-07: Proposed section at Verney Street, Brent",
        "caption": "ID-07 · Proposed section"
      },
      {
        "src": "/images/case-studies/verney-street-brent/drawing-06-id-pre02-pre-existing-plans.webp",
        "alt": "WEDRAWPLANS ID-PRE02: Pre-existing plans at Verney Street, Brent",
        "caption": "ID-PRE02 · Pre-existing plans"
      },
      {
        "src": "/images/case-studies/verney-street-brent/drawing-07-id-pre03-pre-existing-elevations.webp",
        "alt": "WEDRAWPLANS ID-PRE03: Pre-existing elevations at Verney Street, Brent",
        "caption": "ID-PRE03 · Pre-existing elevations"
      },
      {
        "src": "/images/case-studies/verney-street-brent/drawing-08-id-pre04-pre-existing-section.webp",
        "alt": "WEDRAWPLANS ID-PRE04: Pre-existing section at Verney Street, Brent",
        "caption": "ID-PRE04 · Pre-existing section"
      },
      {
        "src": "/images/case-studies/verney-street-brent/drawing-09-id-02-existing-floor-and-roof-plans.webp",
        "alt": "WEDRAWPLANS ID-02: Existing floor and roof plans at Verney Street, Brent",
        "caption": "ID-02 · Existing floor and roof plans"
      },
      {
        "src": "/images/case-studies/verney-street-brent/drawing-10-id-03-existing-elevations.webp",
        "alt": "WEDRAWPLANS ID-03: Existing elevations at Verney Street, Brent",
        "caption": "ID-03 · Existing elevations"
      },
      {
        "src": "/images/case-studies/verney-street-brent/drawing-11-id-04-existing-section.webp",
        "alt": "WEDRAWPLANS ID-04: Existing section at Verney Street, Brent",
        "caption": "ID-04 · Existing section"
      }
    ],
    "decisionDate": "7 December 2026",
    "councilApplicationUrl": "https://pa.brent.gov.uk/online-applications/applicationDetails.do?activeTab=documents&keyVal=DCAPR_178842",
    "approvedDrawings": "The decision lists the location plan, ID-01 to ID-07, ID-PRE02, ID-PRE03, ID-PRE04, the Planning, Design, Access & Heritage Statement and Flood Risk Assessment. The ID-08 outbuilding sheet is reproduced from the approved supporting statement and is not separately listed in the decision schedule.",
    "keyConditions": [
      "Development must begin within three years of the permission date.",
      "Development must follow the drawings and documents listed in the approved schedule.",
      "Exterior materials must be of a similar appearance to the existing dwelling.",
      "The extension roof must not be used as a balcony, terrace or sitting-out area.",
      "The outbuilding is limited to incidental domestic use; no primary living accommodation, self-contained dwelling or commercial storage relating to other premises."
    ],
    "highlights": [
      "Neasden Village Conservation Area and Article 4 context",
      "Rear infill and retrospective outbuilding planning approval",
      "Eleven architectural drawing slides, including ID-08",
      "31-page Planning, Design, Access & Heritage Statement",
      "Flood Risk Assessment and official decision notice"
    ],
    "wdpService": "WEDRAWPLANS prepared the coordinated architectural planning drawing package, combined planning, design, access and heritage statement, and flood risk assessment for the householder application.",
    "homeownerGuidance": "Planning applications for extensions, outbuildings and rooftop solar panels in conservation areas need a property-specific assessment of character, use, siting and applicable planning restrictions. Share your postcode and proposal for a fixed-fee quotation.",
    "projectNote": "The approval is a planning permission, not Building Regulations approval or evidence that the proposed extension has been built. The earlier same-street precedent is not claimed as a WEDRAWPLANS project.",
    "mediaNote": "Original WEDRAWPLANS planning drawings and submitted supporting documents. Property identifiers and personal name fields are masked in portfolio images."
  },

  {
  "slug": "bouverie-gardens-brent-solar-panel-planning",
  "title": "Solar Panel Planning in a Conservation Area, Brent HA3",
  "shortTitle": "Bouverie Gardens, HA3 · Solar panel planning",
  "seoDescription": "Solar panel planning in Brent's Mount Stewart Conservation Area: 16 PV modules, 8.32 kWp, original rooftop drawings and 3D views. Planning under consideration.",
  "location": "Bouverie Gardens, Brent HA3",
  "authority": "London Borough of Brent",
  "reference": "Under consideration",
  "year": "2026",
  "service": "Rooftop solar panel planning drawings and heritage-sensitive solar PV design",
  "outcome": "Planning under consideration",
  "approved": false,
  "summary": "WEDRAWPLANS prepared architectural plans, elevations and 3D views for a proposed 16-panel, 8.32 kWp rooftop solar installation in Brent's Mount Stewart Conservation Area. The front roof stays clear. A Design and Access Statement was prepared and submitted as part of the planning package. Planning remains under consideration.",
  "proof": "Original planning drawings and manufacturer specification illustrate the proposed roof-parallel PV array, side and rear roof locations, visibility and retained roof form. No council approval or completed installation is claimed.",
  "leadAngle": "Need solar panel planning drawings for a conservation area or other sensitive site in London?",
  "relatedService": "/solar-panel-planning-drawings",
  "relatedArea": "/areas/brent",
  "heroImage": "/images/case-studies/bouverie-gardens-brent-solar/hero-bouverie-solar-3d.webp",
  "secondaryImage": "/images/case-studies/bouverie-gardens-brent-solar/drawing-02-pp-03-proposed-rooftop-solar-panel-layout.webp",
  "galleryImages": [
    {
      "src": "/images/case-studies/bouverie-gardens-brent-solar/drawing-01-pp-00-solar-pv-design-3d-presentation.webp",
      "alt": "WEDRAWPLANS PP-00: Solar PV design & 3D presentation — Bouverie Gardens, Brent HA3",
      "caption": "PP-00 · Solar PV design & 3D presentation"
    },
    {
      "src": "/images/case-studies/bouverie-gardens-brent-solar/drawing-02-pp-03-proposed-rooftop-solar-panel-layout.webp",
      "alt": "WEDRAWPLANS PP-03: Proposed rooftop solar panel layout — Bouverie Gardens, Brent HA3",
      "caption": "PP-03 · Proposed rooftop solar panel layout"
    },
    {
      "src": "/images/case-studies/bouverie-gardens-brent-solar/drawing-03-pp-04-proposed-elevations-visibility.webp",
      "alt": "WEDRAWPLANS PP-04: Proposed elevations & visibility — Bouverie Gardens, Brent HA3",
      "caption": "PP-04 · Proposed elevations & visibility"
    },
    {
      "src": "/images/case-studies/bouverie-gardens-brent-solar/drawing-04-pp-01-existing-rooftop-plan.webp",
      "alt": "WEDRAWPLANS PP-01: Existing rooftop plan — Bouverie Gardens, Brent HA3",
      "caption": "PP-01 · Existing rooftop plan"
    },
    {
      "src": "/images/case-studies/bouverie-gardens-brent-solar/drawing-05-pp-02-existing-elevations.webp",
      "alt": "WEDRAWPLANS PP-02: Existing elevations — Bouverie Gardens, Brent HA3",
      "caption": "PP-02 · Existing elevations"
    }
  ],
  "highlights": [
    "16 rooftop solar panels, 8.32 kWp proposed DC capacity",
    "10 side roof modules and six rear roof modules",
    "Front roof remains unpanelled",
    "Roof plans, elevations and 3D architectural illustration",
    "Design and Access Statement prepared and submitted"
  ],
  "wdpService": "Architectural planning drawings, visual presentation and supporting planning, design and heritage assessment for the householder solar panel proposal.",
  "projectNote": "Planning under consideration. No approval or installed-system performance claimed. Site plan, property identifiers and the supporting statement itself are withheld.",
  "mediaNote": "Five original WEDRAWPLANS planning sheets with private identifiers concealed. No location plan or statement pages displayed."
},

]

export function categoryForCaseStudy(item: CaseStudy): string {
  const service = item.service.toLowerCase();
  if (/solar panel|solar pv|photovoltaic/.test(service)) return "Solar panel planning";
  if (/garden room|outbuilding|garden studio|garden office|care building/.test(service)) return "Garden rooms & outbuildings";
  if (/loft|dormer|gable/.test(service)) return "Loft conversions";
  if (/kerb|crossover/.test(service)) return "Dropped kerbs";
  if (/residential.*development|six[- ]storey|flat conversion|residential conversion|conversion to.*flats|self-contained(?: residential)? flats|multi-unit|existing-use certificate|additional floor|major residential|two new flats|hmo/.test(service)) return "Residential development";
  if (/heritage|listed|shopfront|mixed-use/.test(service)) return "Heritage & commercial";
  if (/extension|prior approval/.test(service)) return "Extensions";
  return "Other projects";
}

export const caseStudyBySlug = Object.fromEntries(caseStudies.map((item) => [item.slug, item]));
