import Link from "next/link";
import Image from "next/image";

const millHill = "/areas/barnet/mill-hill-nw7";
const projects = [
  {path:"sunbury-avenue-mill-hill-side-rear-extension",kind:"extension",name:"Side and rear extension in Mill Hill",text:"Sunbury Avenue: original drawings, a rear construction photo and the council’s decision for the side and rear extension.",outcome:"Planning permission granted · 22/3075/HSE"},
  {path:"13-reddings-close-mill-hill-first-floor-extension",kind:"extension",name:"First-floor side extension in Mill Hill",text:"Reddings Close: see where the additional first-floor space meets the existing house and roof.",outcome:"Planning permission granted · 21/0983/HSE"},
  {path:"reddings-close-mill-hill-lawful-loft",kind:"loft",name:"Hip-to-gable loft conversion in Mill Hill",text:"Reddings Close, a different home: existing and proposed roof, rear dormer and front rooflights.",outcome:"Lawful Development Certificate · 16/6409/192"},
];
const districts = [
  ["mill-hill-nw7","Mill Hill (NW7)","Side and rear extensions, roof alterations and loft drawings."],
  ["high-barnet-en5","High Barnet and New Barnet (EN5)","See the Leicester Road rear-extension example from New Barnet."],
  ["edgware-ha8","Edgware (HA8)","See examples of extensions and work in a conservation area."],
  ["hendon-nw4","Hendon (NW4)","Compare a side extension with other local planning projects."],
];

export function BarnetProjectConnections({ kind="all", boroughPage=false }: { kind?: "extension"|"loft"|"all"; boroughPage?: boolean }) {
  const rows=projects.filter((p,index)=>(!boroughPage || index>0) && (kind==="all" || p.kind===kind));
  return <section id={boroughPage ? "barnet-local-projects" : "mill-hill-project-links"} className="mx-auto my-8 max-w-5xl rounded-2xl border border-[#d7e7df] bg-[#f5faf7] p-5 sm:p-6">
    <h2 className="text-2xl font-semibold text-[#24464a]">{boroughPage ? "House extension and loft drawing projects in Barnet" : "Examples from Mill Hill, Barnet (NW7)"}</h2>
    <p className="mt-2 text-sm leading-6 text-[#47616a]">Start with a project similar to yours. See how original plans and elevations explain the work and which route the council took.</p>
    {boroughPage ? <article className="mt-4 overflow-hidden rounded-xl border border-[#d7e7df] bg-white">
      <div className="px-4 pt-4 sm:px-5">
        <p className="text-xs font-bold uppercase tracking-wide text-[#27716d]">Featured project · Mill Hill (NW7)</p>
        <h3 className="mt-1 text-xl font-semibold text-[#24464a]"><Link href={"/case-studies/"+projects[0].path} className="underline underline-offset-4">Sunbury Avenue: side and rear extension</Link></h3>
        <p className="mt-2 text-sm leading-6 text-[#47616a]">{projects[0].text}</p>
      </div>
      <div className="grid grid-cols-2 gap-2 p-4 sm:p-5">
        {[["before-rear","Before","Original rear of the house"],["now-rear","Now · Under construction","Rear site photograph"]].map(([file,status,description])=><figure key={file} className="overflow-hidden rounded-lg border border-[#d7e7df] bg-[#eef4f0]"><div className="relative aspect-[4/3]"><Image fill sizes="(max-width: 700px) 45vw, 400px" className="object-contain" src={`/assets/sunbury-combined/${file}.webp`} alt={description+" at Sunbury Avenue"} /></div><figcaption className="bg-white p-2 text-xs font-semibold text-[#245b61]">{status}</figcaption></figure>)}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-1 px-4 pb-4 text-sm font-semibold sm:px-5">
        <Link className="inline-flex min-h-11 items-center text-[#246d77] underline underline-offset-4" href={"/case-studies/"+projects[0].path}>View drawings, animation and council decision</Link>
        <Link className="inline-flex min-h-11 items-center text-[#246d77] underline underline-offset-4" href="#barnet-quote">Get a quote for similar work</Link>
      </div>
    </article> : null}
    <div className="mt-4 grid gap-3 sm:grid-cols-2">
      {rows.map(p=><article key={p.path} className="rounded-xl border border-[#d7e7df] bg-white p-4">
        <h3 className="font-semibold"><Link href={"/case-studies/"+p.path} className="text-[#246d77] underline underline-offset-4">{p.name}</Link></h3>
        <p className="mt-2 text-sm leading-6 text-[#47616a]">{p.text}</p><p className="mt-2 text-xs font-semibold text-[#4c6d69]">{p.outcome}</p>
      </article>)}
    </div>
    {boroughPage ? <>
      <h3 className="mt-5 font-semibold">See examples near your home</h3>
      <p className="mt-2 text-sm leading-6 text-[#47616a]">Postal districts can cross council boundaries; we confirm your planning authority from the property address.</p>
      <ul className="mt-2 grid gap-3 sm:grid-cols-2">{districts.map(([slug,name,detail])=><li key={slug} className="text-sm leading-6 text-[#47616a]"><Link href={"/areas/barnet/"+slug} className="font-semibold text-[#246d77] underline underline-offset-4">{name}</Link> · {detail}</li>)}</ul>
      <Link href="#barnet-quote" className="mt-4 inline-flex min-h-11 items-center rounded-full bg-[#246d77] px-4 text-sm font-bold text-white">Get a fixed-fee quote</Link>
    </> : <Link href="/areas/barnet#barnet-local-projects" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-[#246d77] underline underline-offset-4">Barnet house extension and loft drawings</Link>}
  </section>;
}

export function MillHillProjectEnquiry({slug}: {slug: string}) {
  const project=projects.find(p=>p.path===slug);
  if (!project) return null;
  const explanation=slug.startsWith("sunbury")
    ? "Compare the existing footprint with the proposed ground- and first-floor plans. Sunbury shows why the side and rear changes should be designed together, even where earlier decisions covered parts of the work separately."
    : project.kind==="loft"
    ? "Compare the existing and proposed roof to see where the hip-to-gable change, dormer and rooflights sit. This certificate relates to this proposal. Check your own property’s planning history before assuming the same route is available."
    : "Start with the first-floor plan and use the elevations to see how the side addition meets the existing roof. The roof is shown for context and is not a separate loft permission.";
  return <aside className="mx-auto my-6 max-w-5xl rounded-xl border border-[#d7e7df] bg-[#f5faf7] p-5" aria-label="Help with similar Barnet projects">
    <h2 className="text-xl font-semibold text-[#24464a]">Planning similar work in Mill Hill (NW7)?</h2><p className="mt-2 text-sm leading-6 text-[#47616a]">{explanation}</p>
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm font-semibold text-[#246d77]">
      <Link className="underline underline-offset-4" href="/areas/barnet#barnet-local-projects">Barnet case studies and drawing services</Link>
      <Link className="underline underline-offset-4" href={millHill}>Mill Hill planning drawings</Link>
      <Link className="underline underline-offset-4" href={project.kind==="loft"?"/loft-conversion-plans":"/extension-plans"}>{project.kind==="loft"?"Loft conversion drawings":"House extension drawings"}</Link>
      <Link className="underline underline-offset-4" href="#case-study-quote">Request a fixed-fee quote</Link>
    </div>
  </aside>;
}
