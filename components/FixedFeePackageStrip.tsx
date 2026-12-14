type Kind="home"|"extension"|"loft"|"building"|"new-build";
const detailByKind:Record<Kind,string>={
 home:"Existing and proposed plans, elevations and supporting drawings as agreed.",
 extension:"Rear, side-return and wraparound planning layouts; £750 applies only to qualifying straightforward single-storey schemes.",
 loft:"Hip-to-gable, dormer and rooflight design as appropriate; complex mansards are individually quoted.",
 building:"Planning drawings are a separate stage. Existing permissions can be reviewed before technical design.",
 "new-build":"New houses and flat conversions are individually quoted; the £750 householder starting fee does not apply."
};
export default function FixedFeePackageStrip({kind="home",includesMeasuredSurvey=false}:{kind?:Kind;includesMeasuredSurvey?:boolean}={}){
 const packages=[
  {name:"Planning / Lawful Development drawings",price:kind==="new-build"||kind==="building"?"Fixed quote":"From £750",detail:includesMeasuredSurvey?"Includes a measured site survey and agreed existing and proposed planning drawings for qualifying projects.":detailByKind[kind]},
  {name:"Planning + Building Regulations technical pack",price:"Fixed quote",detail:"Planning drawings plus agreed technical construction details, fire safety, insulation and Building Control information."},
  {name:"Design + structural calculations coordination",price:"Fixed quote",detail:"Architectural and technical design coordinated with structural engineers; engineering scope and fees confirmed in writing."}
 ];
 return <section aria-label="Fixed-fee drawing packages" className="mt-6">
  <h3 className="text-lg font-bold text-[#193f48]">Choose the right drawing package</h3>
  <div className="mt-3 grid gap-3 sm:grid-cols-3">{packages.map(p=><article key={p.name} className="rounded-xl border border-slate-200 bg-white p-4">
   <h4 className="text-sm font-semibold leading-5">{p.name}</h4><p className="mt-2 font-bold text-teal-800">{p.price}</p><p className="mt-2 text-xs leading-5 text-slate-700">{p.detail}</p>
  </article>)}</div>
  <p className="mt-3 text-xs leading-5 text-slate-700">{includesMeasuredSurvey ? "The £750 starting package includes a measured site survey and planning or Lawful Development Certificate drawings for qualifying straightforward single-storey extensions and loft conversions in Barnet. We quote separately for more complex work, Building Regulations drawings and structural calculations. Council fees are not included, and your quote confirms any submission support." : "Householder extensions, lofts and flat conversions: transparent written fixed fees. Measured surveys, submission support, council fees, structural calculations and other third-party costs are separately scoped unless expressly included. £750 applies only to qualifying straightforward single-storey extension or loft conversion planning/LDC drawings. Building Regulations packs and complex work are individually quoted."}</p>
 </section>;
}
