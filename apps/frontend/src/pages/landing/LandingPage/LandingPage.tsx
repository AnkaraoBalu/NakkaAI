import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { LANDING_PAGES } from "../../../content/landing";
import type { Block } from "../../../content/types";
import ContentBlocks, { InlineText, slugify } from "../../../components/ContentBlocks";
import Breadcrumbs from "../../../components/Breadcrumbs";
import RelatedLinks from "../../../components/RelatedLinks";
import CtaBanner from "../../../components/CtaBanner";
import NotFound from "../../../components/NotFound";
import { MARKETPLACE_URL, VSCODE_INSTALL_URL } from "../../../constants/extension";
import { findPage } from "../../../seo/pages";
import { setPageMeta } from "../../../seo/pageMeta";
import { styles } from "./LandingPage.style";

// Splits a page's blocks at each h2, so every topic becomes its own card.
function toSections(blocks: Block[]) {
  const sections: { title?: string; blocks: Block[] }[] = [];
  for (const block of blocks) {
    if (block.type === "h2") sections.push({ title: block.text, blocks: [] });
    else if (sections.length) sections[sections.length - 1].blocks.push(block);
    else sections.push({ blocks: [block] });
  }
  return sections;
}

function eyebrow(path: string): string {
  if (path.startsWith("/alternatives/")) return "Alternative";
  if (path.startsWith("/integrations/")) return "Integration";
  return "Nakka for VS Code";
}

// One template for every keyword page in content/landing.
export default function LandingPage() {
  const { pathname } = useLocation();
  const content = LANDING_PAGES.find((page) => page.path === pathname);
  const seo = findPage(pathname);

  useEffect(() => {
    if (seo) setPageMeta(seo);
    window.scrollTo({ top: 0 });
  }, [seo]);

  if (!content || !seo) return <NotFound />;

  return (
    <article className={styles.root}>
      <div className={styles.glow} />
      {seo.breadcrumbs && <Breadcrumbs items={seo.breadcrumbs} />}

      <header className={styles.hero}>
        <span className={styles.eyebrow}>{eyebrow(content.path)}</span>
        <h1 className={styles.title}>{content.h1}</h1>
        <p className={styles.intro}><InlineText text={content.intro} /></p>
        <div className={styles.actions}>
          <a className={styles.primary} href={VSCODE_INSTALL_URL}>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">download</span>
            Install for VS Code
          </a>
          <a className={styles.secondary} href={MARKETPLACE_URL} target="_blank" rel="noopener">
            Explore on Marketplace
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">arrow_outward</span>
          </a>
        </div>
      </header>

      {toSections(content.blocks).map((section, i) => (
        <section key={i} className={styles.section}>
          {section.title && (
            <ContentBlocks blocks={[{ type: "h2", text: section.title }]} />
          )}
          <ContentBlocks blocks={section.blocks} />
        </section>
      ))}

      {content.faq && (
        <section className={styles.faq} aria-labelledby="faq">
          <h2 id="faq" className={styles.faqTitle}>Frequently asked questions</h2>
          {content.faq.map(({ q, a }) => (
            <details key={slugify(q)} className={styles.faqItem}>
              <summary className={styles.question}>
                {q}
                <span className={styles.chevron} aria-hidden="true">expand_more</span>
              </summary>
              <p className={styles.answer}>{a}</p>
            </details>
          ))}
        </section>
      )}

      <CtaBanner />
      <RelatedLinks paths={content.related} />
    </article>
  );
}
