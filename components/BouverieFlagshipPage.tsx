import Head from "next/head";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { CaseStudy } from "../data/caseStudies";
import { CaseStudyHeader, CaseStudyBottom, CaseStudyFooter } from "./CaseStudyChrome";
import ProjectQuickQuotePanel from "./ProjectQuickQuotePanel";
import { bouverieIntro, bouverieStory, bouverieDialog, bouverieCss } from "../data/bouverieFlagshipContent";

const BASE = "https://www.wedrawplans.co.uk";

export default function BouverieFlagshipPage({ item, indexable }: { item: CaseStudy; indexable: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canonical = BASE + "/case-studies/" + item.slug;
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const slides = Array.from(root.querySelectorAll<HTMLElement>(".slide"));
    const thumbs = Array.from(root.querySelectorAll<HTMLButtonElement>(".thumb"));
    const count = root.querySelector<HTMLElement>("#count");
    const modal = root.querySelector<HTMLDialogElement>("#lightbox");
    const modalImg = root.querySelector<HTMLImageElement>("#zoom-image");
    const modalTitle = root.querySelector<HTMLElement>("#zoom-title");
    const scale = root.querySelector<HTMLButtonElement>("#zoom-more");
    let current = 0;
    let originatingButton: HTMLButtonElement | null = null;
    if (!slides.length || !count || !modal || !modalImg || !modalTitle || !scale) return;
    const controller = new AbortController();
    const options = { signal: controller.signal };

    const show = (n: number) => {
      current = (n + slides.length) % slides.length;
      slides.forEach((slide,i) => { slide.hidden = i !== current; });
      thumbs.forEach((thumb,i) => thumb.setAttribute("aria-pressed", String(i === current)));
      count.textContent = "Drawing " + (current + 1) + " of " + slides.length;
      const t = thumbs[current], bar = t?.parentElement;
      if (t && bar) {
        const offset = t.getBoundingClientRect().left - bar.getBoundingClientRect().left + bar.scrollLeft;
        bar.scrollTo({left: Math.max(0, offset - 12), behavior: "smooth"});
      }
    };
    const openZoom = (button: HTMLButtonElement) => {
      const img = button.querySelector<HTMLImageElement>("img");
      const source = button.dataset.slide !== undefined ? slides[Number(button.dataset.slide)]?.querySelector<HTMLImageElement>("img") : img;
      if (!source || !modal.showModal || modal.open) return;
      originatingButton = button;
      modalImg.src = source.src;
      modalImg.alt = source.alt;
      modalImg.classList.remove("expanded");
      scale.textContent = "Zoom in";
      modalTitle.textContent = button.dataset.name || source.alt || "Original document";
      modal.showModal();
    };
    const click = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const b = event.target.closest<HTMLButtonElement>("button");
      if (!b || !root.contains(b)) {
        if (event.target === modal && modal.open) modal.close();
        return;
      }
      if (b.matches(".prev")) show(current - 1);
      else if (b.matches(".next")) show(current + 1);
      else if (b.matches(".thumb")) show(Number(b.dataset.index));
      else if (b.matches(".zoom")) openZoom(b);
      else if (b.matches(".zoomtrigger")) {
        const imageButton = b.closest("figure")?.querySelector<HTMLButtonElement>(".zoom");
        if (imageButton) openZoom(imageButton);
      }
      else if (b.id === "zoom-more") {
        modalImg.classList.toggle("expanded");
        scale.textContent = modalImg.classList.contains("expanded") ? "Fit drawing" : "Zoom in";
      }
      else if (b.id === "close-lightbox" && modal.open) modal.close();
    };
    root.addEventListener("click", click, options);
    root.addEventListener("keydown", (e) => {
      if (modal.open || !(e.target instanceof Element) || !e.target.closest(".stage,.thumbs")) return;
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        show(current + (e.key === "ArrowRight" ? 1 : -1));
      }
    }, options);
    modal.addEventListener("close", () => {
      originatingButton?.focus({preventScroll: true});
      originatingButton = null;
    }, options);
    return () => controller.abort();
  }, []);

  const article = {
    "@context": "https://schema.org", "@type": "Article",
    headline: item.title, description: item.seoDescription || item.summary,
    mainEntityOfPage: canonical, image: BASE + item.heroImage,
    author: { "@id": BASE + "/#organization" },
    publisher: { "@id": BASE + "/#organization" },
    
    about: ["Solar panel planning drawings", "Rooftop solar PV", "Conservation area planning", "London Borough of Brent"],
  };
  const breadcrumb = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: BASE + "/" },
      { "@type": "ListItem", position: 2, name: "Case studies", item: BASE + "/case-studies" },
      { "@type": "ListItem", position: 3, name: item.shortTitle, item: canonical },
    ],
  };
  return (
    <>
      <Head>
        <title>{item.title} | WEDRAWPLANS</title>
        <meta name="description" content={item.seoDescription || item.summary} />
        <meta name="robots" content={indexable ? "index,follow,max-image-preview:large" : "noindex,nofollow"} />
        <link rel="canonical" href={canonical} />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={item.title + " | WEDRAWPLANS"} />
        <meta property="og:description" content={item.summary} />
        <meta property="og:url" content={canonical} />
        <meta property="og:image" content={BASE + item.heroImage} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(article) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      </Head>
      <CaseStudyHeader />
      <main className="min-h-screen w-full min-w-0 bg-white [&>footer]:pb-10 sm:[&>footer]:pb-0">
        <div className="bouverie-flagship" ref={rootRef}>
          {/* Static, owner-approved project HTML; all original media are independent local WebP assets. */}
          <style dangerouslySetInnerHTML={{ __html: bouverieCss }} />
          <div dangerouslySetInnerHTML={{ __html: bouverieIntro }} />
          <div id="case-study-quote" className="mx-auto max-w-[880px] px-5 py-9">
            <ProjectQuickQuotePanel projectSlug={item.slug} projectTitle={item.shortTitle} suggestedService="Solar panel planning drawings" source="case-study-gallery" sticky={false} />
          </div>
          <div dangerouslySetInnerHTML={{ __html: bouverieStory }} />
          <div dangerouslySetInnerHTML={{ __html: bouverieDialog }} />
        </div>
        <div className="mx-auto max-w-6xl px-5 py-8">
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-[#256d75]">
            <Link href="/areas/brent">Architectural drawings in Brent →</Link>
            <Link href="/case-studies/verney-street-neasden-brent-extension-outbuilding">Verney Street: approved extension and outbuilding →</Link>
            <Link href="/case-studies">Explore all planning case studies →</Link>
            <Link href="/solar-panel-planning-drawings">Solar panel planning drawings across London →</Link>
          </div>
        </div>
        <CaseStudyBottom projectType="solar panel planning project" quoteHref="#case-study-quote" />
        <CaseStudyFooter />
      </main>
    </>
  );
}
