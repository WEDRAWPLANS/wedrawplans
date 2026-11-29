export default function FixedFeePackageStrip(){
 const packages=[
  {name:"Planning / Lawful Development drawings",price:"From £750",detail:"For qualifying straightforward single-storey extensions or loft conversions: existing and proposed plans, elevations and supporting drawings as agreed."},
  {name:"Planning + Building Regulations technical pack",price:"Fixed quote",detail:"Planning drawings plus agreed technical construction details, fire safety, insulation and Building Control information."},
  {name:"Design + structural calculations coordination",price:"Fixed quote",detail:"Architectural and technical design coordinated with structural engineers; engineering scope and fees confirmed in writing."}
 ];
 return <section aria-label="Fixed-fee drawing packages" className="mt-6">
  <h3 className="text-lg font-bold text-[#193f48]">Choose the right drawing package</h3>
  <div className="mt-3 grid gap-3 sm:grid-cols-3">{packages.map(p=><article key={p.name} className="rounded-xl border border-slate-200 bg-white p-4">
   <h4 className="text-sm font-semibold leading-5">{p.name}</h4><p className="mt-2 font-bold text-teal-800">{p.price}</p><p className="mt-2 text-xs leading-5 text-slate-700">{p.detail}</p>
  </article>)}</div>
  <p className="mt-3 text-xs leading-5 text-slate-700">Householder extensions, lofts and flat conversions: transparent written fixed fees. Measured surveys, submission support, council fees, structural calculations and other third-party costs are separately scoped unless expressly included. Flat conversions and more complex work are individually quoted.</p>
 </section>;
}
