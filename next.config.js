/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/images/barnet-7a-barnet-street-scene.jpg",
        destination: "/images/case-studies/leicester-road-barnet-combined-extension/01-planning-existing-proposed-side-elevations.webp",
      },
      {
        source: "/images/enfield-project-1.jpg",
        destination: "/images/case-studies/cranbourne-drive-hoddesdon-combined/planning-05-ground-floor.webp",
      },
      {
        source: "/images/enfield-project-2.jpg",
        destination: "/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-04-existing-proposed-sections.webp",
      },
      {
        source: "/images/hounslow-project-1.jpg",
        destination: "/images/case-studies/cromwell-road-hounslow-rear-extension/02-existing-proposed-floor-plans.webp",
      },
      {
        source: "/images/hounslow-project-2.jpg",
        destination: "/images/case-studies/cromwell-road-hounslow-rear-extension/03-proposed-elevations-section.webp",
      },
      {
        source: "/images/kensingtonandchelsea-area.jpg",
        destination: "/images/case-studies/sistova-road-wandsworth-extension-basement/03-proposed-elevations-section.webp",
      },
      {
        source: "/images/kingston-project-1.jpg",
        destination: "/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-02-proposed-loft-and-roof.webp",
      },
      {
        source: "/images/kingston-project-2.jpg",
        destination: "/images/case-studies/cranbourne-drive-hoddesdon-combined/bc-loft-floor.webp",
      },
      {
        source: "/images/merton-project-1.jpg",
        destination: "/images/case-studies/cannon-lane-pinner-5-metre-rear-extension/p07-proposed-elevations-and-section.webp",
      },
      {
        source: "/images/merton-drawings.jpg",
        destination: "/images/case-studies/grange-road-edgware-side-extension/br-04-rear-elevation-notes.webp",
      },
      {
        source: "/images/merton-local.jpg",
        destination: "/images/case-studies/sutton-wallington-loft-conversion-2026/drawing-03-proposed-elevations.webp",
      },
      {
        source: "/images/richmond-project-1.jpg",
        destination: "/images/case-studies/sistova-road-wandsworth-extension-basement/02-proposed-floor-roof-plans.webp",
      },
      {
        source: "/images/richmond-local.jpg",
        destination: "/images/case-studies/the-reddings/public-sheets/full-sheet-04.webp",
      },
      {
        source: "/images/richmond-project-2.jpg",
        destination: "/images/case-studies/grange-road-edgware-side-extension/br-02-roof-and-section.webp",
      },
    ];
  },
  async redirects() {
    return [
      { source: "/price-guide", destination: "/#price-guide", permanent: true },
      { source: "/case-studies/leicester-road-barnet-4m-rear-extension", destination: "/case-studies/leicester-road-barnet-rear-extension-planning-building-regulations-structural", permanent: true },
      // Retire an old SEO-only keyword page; send visitors to the useful Barnet guide.
      { source: "/barnet-hidden", destination: "/areas/barnet", permanent: true },

      // Service page redirects
      // Redirect older case-study navigation URLs to the canonical service pages.
      { source: "/extensions", destination: "/extension-plans", permanent: true },
      { source: "/loft-conversion", destination: "/loft-conversion-plans", permanent: true },
      { source: "/new-build", destination: "/new-build-plans", permanent: true },

      { source: "/loft-plans", destination: "/loft-conversion-plans", permanent: true },
      { source: "/building-regulations", destination: "/building-regulation-drawings", permanent: true },
      { source: "/building-control-drawings", destination: "/building-regulation-drawings", permanent: true },
      { source: "/construction-drawings", destination: "/building-regulation-drawings", permanent: true },
      { source: "/planning-drawings-london", destination: "/planning-drawings", permanent: true },
      { source: "/planning-application-drawings", destination: "/planning-drawings", permanent: true },
      { source: "/planning-plans", destination: "/planning-drawings", permanent: true },
      { source: "/permitted-development-drawings", destination: "/lawful-development-certificate-drawings", permanent: true },
      { source: "/lawful-development-certificate", destination: "/lawful-development-certificate-drawings", permanent: true },
      { source: "/certificate-of-lawfulness-drawings", destination: "/lawful-development-certificate-drawings", permanent: true },
      { source: "/ldc-drawings", destination: "/lawful-development-certificate-drawings", permanent: true },
      { source: "/garden-room-plans", destination: "/garden-room-outbuilding-plans", permanent: true },
      { source: "/garden-studio-plans", destination: "/garden-room-outbuilding-plans", permanent: true },
      { source: "/garden-office-plans", destination: "/garden-room-outbuilding-plans", permanent: true },
      { source: "/outbuilding-plans", destination: "/garden-room-outbuilding-plans", permanent: true },
      { source: "/outbuilding-planning-drawings", destination: "/garden-room-outbuilding-plans", permanent: true },
      { source: "/garden-room-planning-drawings", destination: "/garden-room-outbuilding-plans", permanent: true },
      { source: "/solar-panel-drawings", destination: "/solar-panel-planning-drawings", permanent: true },
      { source: "/solar-planning-drawings", destination: "/solar-panel-planning-drawings", permanent: true },
      { source: "/solar-pv-planning-drawings", destination: "/solar-panel-planning-drawings", permanent: true },
      { source: "/solar-panel-plans", destination: "/solar-panel-planning-drawings", permanent: true },
      { source: "/pv-planning-drawings", destination: "/solar-panel-planning-drawings", permanent: true },
      { source: "/commercial/shopfronts-and-signage", destination: "/commercial/shopfronts", permanent: true },

      // Fix wrong /areas link (dropdown safety net)
      { source: "/areas/barking-dagenham", destination: "/areas/barking-and-dagenham", permanent: true },
      { source: "/areas/hammersmith-fulham", destination: "/areas/hammersmith-and-fulham", permanent: true },
      { source: "/areas/kensington-chelsea", destination: "/areas/kensington-and-chelsea", permanent: true },
      { source: "/areas/kingston-upon-thames", destination: "/areas/kingston", permanent: true },
      { source: "/areas/richmond-upon-thames", destination: "/areas/richmond", permanent: true },
      { source: "/areas/westminster-city", destination: "/areas/westminster", permanent: true },
      { source: "/areas/surrey-m25", destination: "/areas/surrey-borders-m25", permanent: true },

      // Borough redirects to /areas/<borough>
      { source: "/barking-and-dagenham", destination: "/areas/barking-and-dagenham", permanent: true },
      { source: "/barnet", destination: "/areas/barnet", permanent: true },
      { source: "/bexley", destination: "/areas/bexley", permanent: true },
      { source: "/brent", destination: "/areas/brent", permanent: true },
      { source: "/bromley", destination: "/areas/bromley", permanent: true },
      { source: "/camden", destination: "/areas/camden", permanent: true },
      { source: "/croydon", destination: "/areas/croydon", permanent: true },
      { source: "/ealing", destination: "/areas/ealing", permanent: true },
      { source: "/enfield", destination: "/areas/enfield", permanent: true },
      { source: "/essex", destination: "/areas/essex", permanent: true },
      { source: "/greenwich", destination: "/areas/greenwich", permanent: true },
      { source: "/hackney", destination: "/areas/hackney", permanent: true },
      { source: "/hertfordshire", destination: "/areas/hertfordshire", permanent: true },
      { source: "/hammersmith-and-fulham", destination: "/areas/hammersmith-and-fulham", permanent: true },
      { source: "/haringey", destination: "/areas/haringey", permanent: true },
      { source: "/harrow", destination: "/areas/harrow", permanent: true },
      { source: "/havering", destination: "/areas/havering", permanent: true },
      { source: "/hillingdon", destination: "/areas/hillingdon", permanent: true },
      { source: "/hounslow", destination: "/areas/hounslow", permanent: true },
      { source: "/islington", destination: "/areas/islington", permanent: true },
      { source: "/kensington-and-chelsea", destination: "/areas/kensington-and-chelsea", permanent: true },

      { source: "/kingston", destination: "/areas/kingston", permanent: true },
      { source: "/kingston-upon-thames", destination: "/areas/kingston", permanent: true },

      { source: "/lambeth", destination: "/areas/lambeth", permanent: true },
      { source: "/lewisham", destination: "/areas/lewisham", permanent: true },
      { source: "/merton", destination: "/areas/merton", permanent: true },
      { source: "/newham", destination: "/areas/newham", permanent: true },
      { source: "/redbridge", destination: "/areas/redbridge", permanent: true },

      { source: "/richmond-upon-thames", destination: "/areas/richmond", permanent: true },

      { source: "/southwark", destination: "/areas/southwark", permanent: true },
      { source: "/sutton", destination: "/areas/sutton", permanent: true },
      { source: "/tower-hamlets", destination: "/areas/tower-hamlets", permanent: true },
      { source: "/waltham-forest", destination: "/areas/waltham-forest", permanent: true },
      { source: "/wandsworth", destination: "/areas/wandsworth", permanent: true },
      { source: "/westminster", destination: "/areas/westminster", permanent: true },
      { source: "/westmister", destination: "/areas/westminster", permanent: true },

      { source: "/city-of-london", destination: "/areas/city-of-london", permanent: true },
    ];
  },
};

module.exports = nextConfig;
