import { useEffect } from "react";
import { BLOG_POSTS } from "../../../content/blog";
import Breadcrumbs from "../../../components/Breadcrumbs";
import { PAGES } from "../../../seo/pages";
import { setPageMeta } from "../../../seo/pageMeta";
import { CategoryNav, PostList } from "../PostList";
import { styles } from "../blog.style";

export default function BlogIndex() {
  useEffect(() => {
    setPageMeta(PAGES.blog);
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <section className={styles.root}>
      <div className={styles.glow} />
      <Breadcrumbs items={PAGES.blog.breadcrumbs} />
      <header className={styles.hero}>
        <span className={styles.eyebrow}>Blog</span>
        <h1 className={styles.title}>{PAGES.blog.h1}</h1>
        <p className={styles.intro}>{PAGES.blog.description}</p>
      </header>
      <CategoryNav />
      <PostList posts={BLOG_POSTS} />
    </section>
  );
}
