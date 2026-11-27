import { useEffect } from "react";
import { useParams } from "react-router-dom";
import { BLOG_CATEGORIES, BLOG_POSTS } from "../../../content/blog";
import Breadcrumbs from "../../../components/Breadcrumbs";
import NotFound from "../../../components/NotFound";
import { findPage } from "../../../seo/pages";
import { setPageMeta } from "../../../seo/pageMeta";
import { CategoryNav, PostList } from "../PostList";
import { styles } from "../blog.style";

export default function BlogCategory() {
  const { slug = "" } = useParams();
  const category = BLOG_CATEGORIES.find((c) => c.slug === slug);
  const seo = findPage(`/blog/category/${slug}`);

  useEffect(() => {
    // Empty categories are reachable but not indexed.
    if (seo) setPageMeta({ ...seo, noindex: !seo.canonicalPath });
    window.scrollTo({ top: 0 });
  }, [seo]);

  if (!category || !seo) return <NotFound />;

  return (
    <section className={styles.root}>
      <div className={styles.glow} />
      {seo.breadcrumbs && <Breadcrumbs items={seo.breadcrumbs} />}
      <header className={styles.hero}>
        <span className={styles.eyebrow}>Blog</span>
        <h1 className={styles.title}>{category.name}</h1>
        <p className={styles.intro}>{category.description}</p>
      </header>
      <CategoryNav active={category.slug} />
      <PostList posts={BLOG_POSTS.filter((post) => post.category === category.slug)} />
    </section>
  );
}
