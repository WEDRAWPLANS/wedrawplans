import { useState } from "react";
import Link from "next/link";
import records from "../data/barnetApprovalSamples.json";

const COUNCIL_SEARCH = "https://www.barnet.gov.uk/planning-and-building-control/planning-applications-and-permissions/view-search-and-comment";
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "medium", timeZone: "UTC" });

function Badge({ outcome }: { outcome: string }) {
  const text = outcome.startsWith("Permission granted") ? "Approved · Planning permission"
    : outcome.startsWith("Certificate granted") ? "Certificate granted · Lawful development"
    : outcome === "Prior approval granted" ? "Approved · Prior approval"
    : outcome === "Variation approved" ? "Approved · Conditions varied"
    : "Prior approval not required";
  return <span className="inline-flex w-fit rounded-full bg-[#e4f3e8] px-3 py-1 text-[11px] font-bold text-[#215b41]">{text}</span>;
}

function SchemeList({ items }: { items: typeof records }) {
  return (
    <ol className="divide-y divide-[#dfe9e4]">
      {items.map((record) => (
        <li key={record.ref} className="grid min-w-0 gap-3 px-4 py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:px-5">
          <div className="min-w-0">
            <Badge outcome={record.outcome} />
            <h3 className="mt-1.5 text-[16px] font-semibold leading-snug text-[#25464a]">{record.location}</h3>
            <p className="mt-1 text-[13px] leading-6 text-[#405d63]">{record.scope}</p>
            <p className="mt-1 text-[12px] text-[#4e6568]">
              {record.date.length === 4 ? record.date : dateFormat.format(new Date(record.date))} · {record.ref}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 sm:flex-col sm:items-end sm:gap-y-0">
            <a className="inline-flex min-h-11 items-center font-bold text-[#236b74] underline decoration-[#a4c6c2] underline-offset-4 hover:decoration-current"
              href={record.council || COUNCIL_SEARCH} aria-label={record.council ? `View council documents for ${record.ref}` : `Search Barnet Council for ${record.ref}`}>
              {record.council ? "View council documents ↗" : "Find by reference on Barnet Council ↗"}
            </a>
            {record.project && <Link href={record.project} className="inline-flex min-h-11 items-center text-[13px] font-semibold text-[#25464a] hover:underline">See our case study →</Link>}
          </div>
        </li>
      ))}
    </ol>
  );
}

const proofKinds = [
  ["all", "All projects"],["extension", "House extensions"],["loft", "Loft and roof"],
  ["garage", "Garages and outbuildings"],["conservation", "Conservation areas"],["other", "Other planning decisions"],
] as const;
type ProofKind = (typeof proofKinds)[number][0];
function kindsOf(r: (typeof records)[number]): ProofKind[] {
  const s = r.scope.toLowerCase(); const kinds: ProofKind[] = [];
  if (/loft|mansard|dormer|hip-to-gable/.test(s)) kinds.push("loft");
  if (s.includes("extension") && (!s.includes("roof extension") || s.includes("rear extension") || s.includes("side extension"))) kinds.push("extension");
  if (/garage conversion|outbuilding/.test(s)) kinds.push("garage");
  if (s.includes("conservation area") || r.ref === "17/2373/HSE") kinds.push("conservation");
  return kinds.length ? kinds : ["other"];
}
export default function BarnetApprovalSamples() {
  const [kind, setKind] = useState<ProofKind>("all");
  const filtered = kind !== "all" ? records.filter(r => kindsOf(r).includes(kind)) : [];
  const featured = records.slice(0, 5);
  const older = records.slice(featured.length);
  return (
    <section id="barnet-approved-schemes" aria-labelledby="barnet-approved-schemes-heading" className="scroll-mt-12 border-y border-[#dbe8e1] bg-[#f2f7f3] py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 lg:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#236b74]">Real WEDRAWPLANS projects · London Borough of Barnet</p>
            <h2 id="barnet-approved-schemes-heading" className="mt-2 text-[27px] font-semibold leading-tight tracking-tight text-[#203f44] sm:text-[34px]">Samples of our approved schemes in Barnet</h2>
            <p className="mt-3 text-[14px] leading-7 text-[#405d63]">See what we helped homeowners achieve and check the council records yourself. Recent decisions are shown first. Each row explains whether Barnet granted planning permission, issued a Lawful Development Certificate or made a prior approval decision.</p>
          </div>
          <a href="#barnet-quote" className="rounded-full bg-[#236b74] px-5 py-3 text-[13px] font-bold text-white hover:bg-[#18515a]">Get a fixed-fee quote</a>
        </div>
        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Filter council evidence by project type">
          {proofKinds.map(([value,label])=><button type="button" key={value} aria-pressed={kind===value} onClick={()=>setKind(value)} className={"min-h-11 rounded-full border border-[#bdd4cb] px-3 text-[12px] font-bold focus-visible:ring-2 focus-visible:ring-[#236b74] "+(kind===value?"bg-[#236b74] text-white":"bg-white text-[#205862]")}>{label}</button>)}
        </div>
        <p aria-live="polite" className="sr-only">{kind==="all"?"Showing all project types.":"Showing "+proofKinds.find(k=>k[0]===kind)?.[1]+", newest first."}</p>
        <div className="mt-6 overflow-hidden rounded-2xl border border-[#d9e6df] bg-white shadow-sm">
          {kind !== "all" ? <SchemeList items={filtered} /> : <>
          <SchemeList items={featured} />
          <details className="group border-t border-[#dfe9e4]">
            <summary className="cursor-pointer bg-[#f7faf8] px-4 py-4 text-[14px] font-bold text-[#236b74] hover:bg-[#eaf4ee] sm:px-5">
              <span className="group-open:hidden">Show older Barnet schemes</span><span className="hidden group-open:inline">Hide older Barnet schemes</span>
            </summary>
            <div className="border-t border-[#dfe9e4]"><SchemeList items={older} /></div>
          </details></>}
        </div>
        <p className="mt-3 text-[12px] leading-6 text-[#4e6568]">If the council documents do not open, <a href={COUNCIL_SEARCH} className="font-semibold underline underline-offset-4">search Barnet’s planning register</a> using the reference above. Each council decision applies to that property and proposal.</p>
      </div>
    </section>
  );
}
