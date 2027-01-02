export default function WarbeckLoftAnimation() {
  return (
    <figure aria-labelledby="warbeck-loft-animation-title" className="overflow-hidden rounded-2xl border border-[#dce9e4] bg-white">
      <div className="px-4 py-4 sm:px-5">
        <h4 id="warbeck-loft-animation-title" className="text-lg font-bold tracking-tight text-[#203d42] sm:text-xl">Proposed loft suite – 3D animation</h4>
        <p className="mt-1 text-sm leading-6 text-slate-700">Explore the proposed bedroom, en-suite, storage and stair arrangement from different angles.</p>
      </div>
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
      <figcaption className="px-4 py-3 text-xs leading-5 text-slate-600 sm:px-5">42-second silent WEDRAWPLANS architectural design animation. Illustrated proposal, not footage of the completed conversion.</figcaption>
    </figure>
  );
}
