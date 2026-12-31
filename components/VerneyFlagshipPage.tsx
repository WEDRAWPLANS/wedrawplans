import Head from "next/head";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { CaseStudy } from "../data/caseStudies";
import { CaseStudyHeader, CaseStudyBottom, CaseStudyFooter } from "./CaseStudyChrome";
import ProjectQuickQuotePanel from "./ProjectQuickQuotePanel";
import { verneyIntro, verneyStory, verneyDialog, verneyCss, statementPages } from "../data/verneyFlagshipContent";

const BASE = "https://www.wedrawplans.co.uk";

export default function VerneyFlagshipPage({ item, indexable }: { item: CaseStudy; indexable: boolean }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canonical = BASE + "/case-studies/" + item.slug;
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const slides = Array.from(root.querySelectorAll<HTMLElement>(".slide"));
    const thumbs = Array.from(root.querySelectorAll<HTMLButtonElement>(".thumb"));
    const count = root.querySelector<HTMLElement>("#count");
    const modal = root.querySelector<HTMLDialogElement>("#modal");
    const modalImg = root.querySelector<HTMLImageElement>("#modalimg");
    const modalTitle = root.querySelector<HTMLElement>("#modaltitle");
    const scale = root.querySelector<HTMLButtonElement>("#scale");
    const stmtSelect = root.querySelector<HTMLSelectElement>("#stmt-select");
    const stmtImage = root.querySelector<HTMLImageElement>("#statement-image");
    const stmtZoom = root.querySelector<HTMLButtonElement>("#statement-zoom");
    const stmtCount = root.querySelector<HTMLElement>("#stmt-count");
    let current = 0, stmt = 0;
    let originatingButton: HTMLButtonElement | null = null;
    if (!slides.length || !count || !modal || !modalImg || !modalTitle || !scale || !stmtSelect || !stmtImage || !stmtZoom || !stmtCount) return;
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
    const showStatement = (n: number) => {
      stmt = (n + statementPages.length) % statementPages.length;
      stmtSelect.value = String(stmt);
      stmtImage.src = statementPages[stmt];
      stmtImage.alt = "WEDRAWPLANS Planning, Design, Access & Heritage Statement · " + stmtSelect.options[stmt].text;
      stmtZoom.dataset.name = "Design, Access & Heritage Statement · " + stmtSelect.options[stmt].text;
      stmtCount.textContent = "Page " + (stmt + 1) + " of " + statementPages.length + " · Click to enlarge";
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
      else if (b.id === "stmt-prev") showStatement(stmt - 1);
      else if (b.id === "stmt-next") showStatement(stmt + 1);
      else if (b.id === "scale") {
        modalImg.classList.toggle("expanded");
        scale.textContent = modalImg.classList.contains("expanded") ? "Fit drawing" : "Zoom in";
      }
      else if (b.id === "close" && modal.open) modal.close();
    };
    root.addEventListener("click", click, options);
    stmtSelect.addEventListener("change", () => showStatement(Number(stmtSelect.value)), options);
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
    citation: item.councilApplicationUrl,
    about: ["Rear extension", "Retrospective garden outbuilding", "Conservation area planning", "London Borough of Brent"],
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
        <div className="verney-flagship" ref={rootRef}>
          {/* Static, owner-approved project HTML; all original media are independent local WebP assets. */}
          <style dangerouslySetInnerHTML={{ __html: verneyCss }} />
          <div dangerouslySetInnerHTML={{ __html: verneyIntro }} />
          <div id="case-study-quote" className="mx-auto max-w-[880px] px-5 py-9">
            <ProjectQuickQuotePanel projectSlug={item.slug} projectTitle={item.shortTitle} source="case-study-gallery" sticky={false} />
          </div>
          <div dangerouslySetInnerHTML={{ __html: verneyStory }} />
          <div dangerouslySetInnerHTML={{ __html: verneyDialog }} />
        </div>
        <div className="mx-auto max-w-6xl px-5 py-8">
          <div className="flex flex-wrap gap-4 text-sm font-semibold text-[#256d75]">
            <Link href="/areas/brent">Architectural drawings in Brent →</Link>
            <Link href="/case-studies/bouverie-gardens-brent-solar-panel-planning">Bouverie Gardens: conservation-area solar panel planning →</Link>
            <Link href="/case-studies">Explore all planning case studies →</Link>
            <Link href="/verified-planning-approvals">Verified planning approvals →</Link>
          </div>
        </div>
        <CaseStudyBottom projectType="house extension, garden room or solar panel planning project" quoteHref="#case-study-quote" />
        <CaseStudyFooter />
      </main>
    </>
  );
}
