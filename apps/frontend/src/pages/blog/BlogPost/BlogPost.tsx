import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { BLOG_CATEGORIES, BLOG_POSTS } from "../../../content/blog";
import ContentBlocks, { slugify } from "../../../components/ContentBlocks";
import Breadcrumbs from "../../../components/Breadcrumbs";
import RelatedLinks from "../../../components/RelatedLinks";
import CtaBanner from "../../../components/CtaBanner";
import NotFound from "../../../components/NotFound";
import { findPage } from "../../../seo/pages";
import { setPageMeta } from "../../../seo/pageMeta";
import { formatDate, readingMinutes, styles } from "../blog.style";

export default function BlogPost() {
  const { slug = "" } = useParams();
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  const seo = findPage(`/blog/${slug}`);

  useEffect(() => {
    if (seo) setPageMeta(seo);
    window.scrollTo({ top: 0 });
  }, [seo]);

  if (!post || !seo) return <NotFound />;

  const category = BLOG_CATEGORIES.find((c) => c.slug === post.category);
  const headings = post.blocks.flatMap((b) => (b.type === "h2" ? [b.text] : []));

  return (
    <article className={styles.root}>
      <div className={styles.glow} />
      {seo.breadcrumbs && <Breadcrumbs items={seo.breadcrumbs} />}

      {category && (
        <div className={styles.cover} aria-hidden="true">
          <span className={styles.coverIcon}>{category.icon}</span>
        </div>
      )}

      <header className={styles.postHeader}>
        {category && (
          <Link className={styles.pill} to={`/blog/category/${category.slug}`}>{category.name}</Link>
        )}
        <h1 className={styles.postTitle}>{post.title}</h1>
        <p className={styles.meta}>
          {post.author} · <time dateTime={post.updated ?? post.published}>
            {post.updated ? `Updated ${formatDate(post.updated)}` : formatDate(post.published)}
          </time>{" "}
          ·{" "}
          {readingMinutes(post)} min read
        </p>
      </header>

      {headings.length > 2 && (
        <nav aria-label="On this page" className={styles.toc}>
          <h2 className={styles.tocTitle}>On this page</h2>
          <ol className={styles.tocList}>
            {headings.map((h) => (
              <li key={h}>
                <a className={styles.tocLink} href={`#${slugify(h)}`}>{h}</a>
              </li>
            ))}
          </ol>
        </nav>
      )}

      <div className={styles.prose}>
        <ContentBlocks blocks={post.blocks} bullets="dot" />
      </div>

      <CtaBanner />
      <RelatedLinks paths={post.related} />
    </article>
  );
}
