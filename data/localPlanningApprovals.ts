import { caseStudies } from "./caseStudies";
import { BARNET_COUNCIL_DOCUMENTS } from "./councilPlanningEvidence";
import { LONDON_AREAS } from "./londonAreas";

// One council decision per authority + application reference. Historic dates and
// descriptions supplied by WEDRAWPLANS on 29 November 2026; individual notices
// must be checked before production release. Never infer authority from postcode.
export type PlanningRoute = "Householder Planning" | "Full Planning" | "Lawful Development Certificate" | "Prior Approval" | "Commercial / Heritage" | "Planning permission (route to confirm)";
export type Approval = {
  id: string; slug: string; boroughSlug: string; boroughName: string;
  district: string; outwardPostcode: string; street: string; applicationRef: string;
  decisionDate: string; applicationType: PlanningRoute; outcome: string; summary: string;
  conservationArea?: string; hasFullDrawingsGallery: boolean; councilUrl: string;
  existingCaseStudySlug?: string; evidenceSource: "owner-supplied historic record" | "existing case study";
};

const authorities: Record<string, string> = {
  ...Object.fromEntries(LONDON_AREAS.map(([name, path]) => [path.split("/").pop(), "London Borough of " + name])),
  greenwich: "Royal Borough of Greenwich",
  "hammersmith-and-fulham": "London Borough of Hammersmith & Fulham",
  "kensington-and-chelsea": "Royal Borough of Kensington and Chelsea",
  "city-of-london": "City of London Corporation",
  westminster: "Westminster City Council",
  kingston: "Royal Borough of Kingston upon Thames",
};
const councilSearch: Record<string, string> = {
  barnet: "https://www.barnet.gov.uk/planning-and-building-control/planning-applications-and-permissions/view-search-and-comment",
  wandsworth: "https://www.wandsworth.gov.uk/search-planning-applications",
  lambeth: "https://www.lambeth.gov.uk/planning-building-control/planning-applications/search-submit-comment-applications",
  greenwich: "https://planning.royalgreenwich.gov.uk/online-applications/",
  "waltham-forest": "https://www.walthamforest.gov.uk/planning-and-building-control/planning-applications/find-application",
};
const H: PlanningRoute = "Householder Planning";
const F: PlanningRoute = "Full Planning";
const L: PlanningRoute = "Lawful Development Certificate";
const P: PlanningRoute = "Prior Approval";
const C: PlanningRoute = "Commercial / Heritage";
const U: PlanningRoute = "Planning permission (route to confirm)";
type Row = [string, string, string, string, string, string, PlanningRoute, string, string, string?];
// borough, district, outward postcode, street, reference, ISO date, route, outcome, works, optional conservation area
const historic: Row[] = [
  ["barnet","Edgware","HA8","Grange Road","16/2012/192","2016-04-20",L,"Certificate granted (proposed)","Single-storey side extension and front door relocation"],
  ["barnet","Edgware","HA8","Farm Road","16/2210/192","2016-05-03",L,"Certificate granted (proposed)","New front porch, rear dormer and two front rooflights for hip-to-gable loft conversion"],
  ["barnet","Edgware","HA8","Farm Road","16/3273/PNH","2016-06-20",P,"Prior approval not required","6m single-storey rear extension"],
  ["barnet","Edgware","HA8","Deans Lane","15/03734/FUL","2015-10-14",F,"Permission granted","First-floor extension and front/rear dormers to form one self-contained Class C3 flat"],
  ["barnet","Edgware","HA8","Deans Lane","16/5827/FUL","2016-11-07",F,"Permission granted","Mansard roof conversion with front/rear dormers into one self-contained flat and single-storey rear commercial extension"],
  ["barnet","Edgware","HA8","Deans Lane","16/6958/FUL","2017-01-09",F,"Permission granted","Mansard roof conversion with front/rear dormers into one self-contained flat and single-storey rear extension"],
  ["barnet","Edgware","HA8","Deans Lane","17/3700/FUL","2017-10-13",F,"Permission granted","Mansard roof extension with two front and four rear dormers to create one self-contained flat"],
  ["barnet","Edgware","HA8","Deans Way","16/7026/192","2016-12-28",L,"Certificate granted (proposed)","Hip-to-gable roof extension, rear dormer and side window"],
  ["barnet","Edgware","HA8","Dryfield Road","17/2373/HSE","2017-07-03",H,"Permission granted","Single-storey rear extension replacing conservatory","Watling Estate Conservation Area"],
  ["barnet","Edgware","HA8","Stoneyfields Lane","15/01997/HSE","2015-06-25",H,"Permission granted","Single-storey rear and part ground, part first-floor side extension"],
  ["barnet","Edgware","HA8","Northolm","16/0705/FUL","2016-05-06",F,"Permission granted","Two-storey side and rear extension"],
  ["barnet","Mill Hill","NW7","Reddings Close","16/6409/192","2016-10-25",L,"Certificate granted (proposed)","Hip-to-gable roof extension, rear dormer and three front rooflights"],
  ["barnet","Mill Hill","NW7","Reddings Close","16/6446/PNH","2016-11-14",P,"Prior approval not required","4m single-storey rear extension"],
  ["barnet","Mill Hill","NW7","Reddings Close","17/0872/HSE","2017-06-01",H,"Permission granted","Part single, part two-storey side and rear extension and new front porch"],
  ["barnet","Mill Hill","NW7","Sefton Avenue","15/03011/PNH","2015-06-16",P,"Prior approval not required","5m single-storey rear extension"],
  ["barnet","Mill Hill","NW7","Sefton Avenue","16/5322/HSE","2016-11-25",H,"Permission granted","Side and rear dormer loft conversion"],
  ["barnet","Mill Hill","NW7","Hale Grove Gardens","15/04875/192","2015-09-22",L,"Certificate granted (proposed)","Hip-to-gable roof extension, rear dormer and two front rooflights"],
  ["barnet","Hendon","NW4","Station Road","17/4639/HSE","2017-09-26",H,"Permission granted","Single-storey side extension replacing conservatory"],
  ["wandsworth","Battersea","SW11","Battersea Park Road","2000/3259","2001-01-25",U,"Permission granted","Rear mansard roof extension and front rooflights"],
  ["wandsworth","Battersea","SW11","Battersea Park Road","2001/2944","2001-10-19",U,"Permission granted","Extra-floor extension over existing two-storey rear back-addition"],
  ["wandsworth","Battersea","SW11","St Johns Road","2000/4517","2001-04-27",C,"Permission granted","Ground-floor rear bar/café conversion ancillary to retail/restaurant"],
  ["lambeth","Brixton","SW9","Electric Avenue","17/04958/SPF","2018-01-19",C,"Permission granted","Traditional timber-framed shopfront reinstatement replacing shutters","Brixton Conservation Area"],
  ["greenwich","Eltham","SE12","Alnwick Road","17/0035/CP","2017-02-28",L,"Certificate granted (proposed)","Windowed gable-end loft conversion, rear dormer and three front rooflights"],
];

// Explicit, council-attributed mappings from existing repository case studies.
// Dates below appear in the current case-study data. Incomplete or multi-decision
// records are intentionally not counted until the individual dates are confirmed.
const existing: Row[] = [
  ["brent","Neasden","NW10","Verney Street","26/2350","2026-12-07",H,"Permission granted","Single-storey rear infill extension, retrospective garden outbuilding and canopy removal","Neasden Village Conservation Area"],
  ["lambeth","Clapham","SW4","Gauden Road","21/04897/FUL","2022-06-27",F,"Permission granted","Single-storey rear extension at second-floor level and new metal handrail","Sibella Road Conservation Area"],
  ["barnet","Mill Hill","NW7","Sunbury Avenue","20/3400/HSE","2020-10-12",H,"Permission granted","Single-storey rear extension replacing the earlier kitchen"],
  ["barnet","Mill Hill","NW7","Sunbury Avenue","20/5459/HSE","2021-01-28",H,"Permission granted","Two-storey rear extension"],
  ["barnet","Mill Hill","NW7","Sunbury Avenue","20/5460/HSE","2021-03-08",H,"Permission granted","Two-storey side extension"],
  ["barnet","Mill Hill","NW7","Sunbury Avenue","21/2335/HSE","2021-08-17",H,"Permission granted","Two-storey side extension following demolition of garage"],
  ["camden","Swiss Cottage","NW3","Hornby Close","2026/1634/P","2026-06-11",H,"Permission granted","Garage conversion to habitable accommodation with glazed front window"],
  ["wandsworth","Furzedown","SW16","Pendle Road","PA2026/0478/CLP","2026-11-25",L,"Certificate granted (proposed)","Rear dormer and three front rooflights"],
  ["barnet","Finchley","N3","Regents Park Road","23/2690/191","2023-08-08",L,"Certificate granted (existing use)","Existing self-contained ground-floor dwelling in mixed-use property"],
  ["wandsworth","Balham","SW12","Sistova Road","2026/1748","2026-10-15",U,"Permission granted","Side and rear extension, basement lightwell and access works"],
  ["barnet","New Barnet","EN5","Leicester Road","20/1467/PNH","2020-04-29",P,"Prior approval decision","4m single-storey rear extension"],
  ["barnet","West Hendon","NW4","Sevington Road","18/5641/FUL","2018-12-06",F,"Permission granted, subject to conditions","Seven-bedroom HMO residential conversion"],
  ["barnet","Mill Hill","NW7","Sunbury Avenue","26/0062/192","2026-03-30",L,"Certificate granted","Ancillary garden care outbuilding"],
  ["hounslow","Hounslow","TW3","Cromwell Road","P/2026/2306","2026-10-01",U,"Permission granted","Single-storey side-return and rear infill extension"],
  ["greenwich","Plumstead","SE18","Chestnut Rise","19/4015/CE","2020-03-17",L,"Certificate granted (existing use)","Ten self-contained residential flats"],
  ["greenwich","Charlton","SE7","Woolwich Road","20/0899/F","2020-07-01",F,"Permission granted","Two additional flats"],
  ["lewisham","Brockley","SE4","Brockley Road","DC/25/141346","2025-12-03",U,"Permission granted","Retrospective conversion to two self-contained flats"],
  ["harrow","Edgware","HA8","Burnt Oak Broadway","P/0076/21","2021-08-06",U,"Permission granted","Retail extension and conversion to three studio flats"],
  ["waltham-forest","Chingford","E4","Hall Lane","261089","2026-07-28",U,"Permission granted","Dropped kerb and vehicle crossover"],
  ["hammersmith-and-fulham","Shepherd's Bush","W12","Warbeck Road","2019/01824/CLP","2019-08-12",L,"Certificate granted (roof works)","Rear dormer and three front rooflights"],
  ["harrow","Pinner","HA5","Cannon Lane","P/4793/21","2022-03-08",H,"Permission granted","5m rear extension and house alterations"],
];

const galleryRefs = new Set(["26/2350","21/04897/FUL","16/2012/192","2026/1634/P","PA2026/0478/CLP","23/2690/191","2026/1748","20/1467/PNH","18/5641/FUL","26/0062/192","P/2026/2306","19/4015/CE","20/0899/F","DC/25/141346","P/0076/21","2019/01824/CLP","P/4793/21"]);
const toSlug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const makeApproval = (row: Row, evidenceSource: Approval["evidenceSource"]): Approval => {
  const [boroughSlug,district,outwardPostcode,street,applicationRef,decisionDate,applicationType,outcome,summary,conservationArea] = row;
  const item = caseStudies.find(c => c.approved && c.relatedArea === "/areas/" + boroughSlug && c.authority === authorities[boroughSlug] && (c.reference === applicationRef || c.decisions?.some(d => d.reference === applicationRef)));
  const slug = item?.slug || toSlug(street + "-" + district + "-" + applicationRef);
  return { id: boroughSlug + ":" + applicationRef, slug, boroughSlug, boroughName: authorities[boroughSlug], district, outwardPostcode, street, applicationRef, decisionDate, applicationType, outcome, summary, conservationArea, hasFullDrawingsGallery: !!item && galleryRefs.has(applicationRef), existingCaseStudySlug: item?.slug, councilUrl: (boroughSlug === "barnet" ? BARNET_COUNCIL_DOCUMENTS[applicationRef] : undefined) || item?.councilApplicationUrl || councilSearch[boroughSlug] || "", evidenceSource };
};
export const approvals: Approval[] = [...historic.map(row => makeApproval(row,"owner-supplied historic record")), ...existing.map(row => makeApproval(row,"existing case study"))];
if (new Set(approvals.map(a => a.id)).size !== approvals.length) throw new Error("Duplicate council decision in approvals register");
export const approvalsFor = (borough: string, postcode?: string) => approvals.filter(a => a.boroughSlug === borough && (!postcode || a.outwardPostcode === postcode));
export const publicLocation = (a: Approval) => a.street + ", " + a.district + " " + a.outwardPostcode;
export const formatDecisionDate = (date: string) => new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).format(new Date(date+"T00:00:00Z"));

// Postcodes cross borough boundaries: these routes represent the portion served
// in the named borough, not exclusive postal-district ownership. Each route has
// distinct local guidance and at least one approval in the same authority/postcode.
export const postcodePages = [
  {borough:"barnet",path:"edgware-ha8",postcode:"HA8",name:"Edgware",guidance:"Semi-detached homes and hip-to-gable lofts require roof volume, eaves and window checks. Dryfield Road is in the Watling Estate Conservation Area; check the exact site's designation and any Article 4 direction before relying on permitted development."},
  {borough:"barnet",path:"mill-hill-nw7",postcode:"NW7",name:"Mill Hill",guidance:"Compare single-storey rear extensions, larger-home prior approval and roof alterations. Check the dwelling's planning history, Mill Hill conservation-area boundaries and any Article 4 direction before choosing the route."},
  {borough:"barnet",path:"hendon-nw4",postcode:"NW4",name:"Hendon",guidance:"Side additions to houses and changes of use need different application routes. Check the Hendon conservation-area boundaries, Article 4 directions and any restrictions affecting HMO conversion; a householder approval is not a change-of-use precedent."},
  {borough:"barnet",path:"high-barnet-en5",postcode:"EN5",name:"High Barnet and New Barnet",guidance:"Consider rear extension depth, neighbour impacts and boundary conditions. High Barnet includes conservation areas; check the exact address and Article 4 restrictions. The Leicester Road decision is in New Barnet, not evidence of a High Barnet property."},
  {borough:"wandsworth",path:"battersea-sw11",postcode:"SW11",name:"Battersea",guidance:"Victorian terraces and roof alterations may need carefully considered elevations and neighbour impacts. Check the applicable Battersea conservation-area appraisal and Article 4 directions. Historic mansard decisions are not automatic precedents under today's rules."},
  {borough:"wandsworth",path:"streatham-sw16",postcode:"SW16",name:"Streatham and Furzedown (Wandsworth)",guidance:"SW16 spans several boroughs. Our Pendle Road case is in Furzedown, Wandsworth. Check the actual council boundary, roof form, conservation area and Article 4 directions before selecting the loft planning route."},
  {borough:"lambeth",path:"brixton-sw9",postcode:"SW9",name:"Brixton",guidance:"Terrace alterations and shopfront work need separate assessments. The Electric Avenue approval concerns a traditional shopfront in the Brixton Conservation Area; check conservation and Article 4 restrictions and do not apply commercial precedent to a house extension."},
  {borough:"greenwich",path:"eltham-se12",postcode:"SE12",name:"Eltham and nearby SE12 (Greenwich)",guidance:"Assess gable-end and dormer layouts against the existing roof, permitted-development limits and site restrictions. SE12 crosses borough boundaries; check local conservation-area and Article 4 maps for the specific property."},
  {borough:"camden",path:"hampstead-nw3",postcode:"NW3",name:"Hampstead and Swiss Cottage",guidance:"Camden's conservation-area and Article 4 constraints are site-specific. The Hornby Close garage conversion is in Swiss Cottage, not Hampstead village. Flats and listed buildings have different consent requirements from houses."},
  {borough:"hammersmith-and-fulham",path:"shepherds-bush-w12",postcode:"W12",name:"Shepherd's Bush",guidance:"For terrace lofts and rear additions, assess existing roof geometry, rear elevation and neighbouring properties. Check the exact conservation-area boundary and Article 4 restrictions; the Warbeck Road certificate covers the specified roof works only."},
] as const;
export const activePostcodePages = postcodePages.filter(p => approvalsFor(p.borough,p.postcode).length > 0);
export const postcodePageFor = (borough: string, postcode: string) => activePostcodePages.find(p => p.borough === borough && p.postcode === postcode);
export const boroughDisplayName = (slug: string) => LONDON_AREAS.find(([,path]) => path === "/areas/" + slug)?.[0] || slug;
