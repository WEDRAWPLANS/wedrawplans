export default function WarbeckLoftAnimation({ wide = false }: { wide?: boolean }) {
  const video = (
    <video
      className="block h-auto w-full aspect-[3/2] bg-black object-contain"
      controls
      playsInline
      preload="none"
      poster="/images/case-studies/warbeck-road/warbeck-loft-animation-poster.webp"
      width={960}
      height={640}
      aria-label="WEDRAWPLANS Warbeck Road proposed loft suite 3D animation, 42 seconds"
    >
      <source src="/images/case-studies/warbeck-road/warbeck-loft-animation.mp4" type="video/mp4" />
      <a href="/images/case-studies/warbeck-road/warbeck-loft-animation.mp4" className="underline">Watch the proposed loft suite animation</a>
    </video>
  );
  return (
    <figure aria-labelledby="warbeck-loft-animation-title" className={"overflow-hidden rounded-2xl border border-[#dce9e4] bg-white " + (wide ? "lg:grid lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:items-center" : "")}>
      <figcaption className={"px-4 py-4 sm:px-5 " + (wide ? "lg:order-2 lg:px-7 lg:py-6" : "")}>
        <h4 id="warbeck-loft-animation-title" className="text-lg font-bold tracking-tight text-[#203d42] sm:text-xl">Proposed loft suite – 3D animation</h4>
        <p className="mt-2 text-sm leading-6 text-slate-700">Explore the proposed bedroom, en-suite, storage and stair arrangement from different angles.</p>
        <p className="mt-3 text-xs leading-5 text-slate-600">42-second silent WEDRAWPLANS architectural design animation. Illustrated proposal, not footage of the completed conversion.</p>
        {wide && <a href="#loft-quote" className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-[#236f7b] px-5 py-3 text-center text-sm font-bold text-white hover:bg-[#195860]">Discuss your loft conversion</a>}
      </figcaption>
      <div className={wide ? "min-w-0 lg:order-1" : "min-w-0"}>{video}</div>
    </figure>
  );
}
