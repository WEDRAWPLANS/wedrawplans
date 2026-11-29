import Link from "next/link";
import { londonBoroughPostcodes } from "../data/londonBoroughPostcodes";
import { approvalsFor, postcodePageFor } from "../data/localPlanningApprovals";

export default function BoroughPostcodeMatrix({slug}:{slug:string}) {
 const area=londonBoroughPostcodes[slug];
 if(!area) return null;
 return <section className="mt-8 border-t border-slate-200 pt-8" aria-labelledby={"coverage-"+slug}>
  <h3 id={"coverage-"+slug} className="text-xl font-bold text-[#193f48]">Postcode coverage in {area.boroughName}</h3>
  <p className="mt-2 text-sm leading-6 text-slate-700">Selected residential and mixed-use service areas. Postal districts cross council boundaries; this is a coverage guide, not a complete boundary register. We confirm the planning authority for your actual property.</p>
  <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">{area.primaryPostcodes.map(p=>{
   const page=postcodePageFor(slug,p.postcode);
   const count=approvalsFor(slug,p.postcode).length;
   return <div key={p.postcode} className="rounded-lg border border-slate-200 bg-white p-3">
    <p className="font-semibold">{p.postcode} · {p.district}</p>
    <p className="mt-1 text-xs text-slate-600">Coverage available · {count} recorded {count===1?"decision":"decisions"}</p>
    {page && <Link className="mt-2 inline-block text-sm font-semibold text-teal-800 underline" href={"/areas/"+slug+"/"+page.path}>Local extension and loft drawings →</Link>}
    {count>0 && <a className="mt-2 block text-xs font-semibold text-teal-800 underline" href={"#postcode-"+p.postcode}>View local decisions</a>}
   </div>;
  })}</div>
  <h4 className="mt-5 font-semibold">Nearby bordering postcodes</h4>
  <p className="mt-2 text-sm leading-6 text-slate-700">{area.borderingPostcodes.map(p=>p.postcode+" · "+p.district).join("; ")}. These are nearby service locations, not claims of local council approvals.</p>
  <h4 className="mt-5 font-semibold">Local planning considerations</h4>
  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-700">{area.localPlanningNotes.map(n=><li key={n}>{n}</li>)}</ul>
 </section>;
}
