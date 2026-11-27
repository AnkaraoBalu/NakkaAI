import { Link } from "react-router-dom";
import { BLOG_CATEGORIES } from "../../content/blog";
import type { BlogPost } from "../../content/types";
import { formatDate, readingMinutes, styles } from "./blog.style";

export function CategoryNav({ active }: { active?: string }) {
  return (
    <nav aria-label="Blog categories" className={styles.categories}>
      <Link className={styles.chip(!active)} to="/blog">All</Link>
      {BLOG_CATEGORIES.map((c) => (
        <Link key={c.slug} className={styles.chip(active === c.slug)} to={`/blog/category/${c.slug}`}>
          {c.name}
        </Link>
      ))}
    </nav>
  );
}

export function PostList({ posts }: { posts: BlogPost[] }) {
  if (!posts.length) return <p className={styles.empty}>No posts in this category yet — check back soon.</p>;
  return (
    <ul className={styles.list}>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link className={styles.card} to={`/blog/${post.slug}`}>
            <span className={styles.tile} aria-hidden="true">
              <span className={styles.tileIcon}>
                {BLOG_CATEGORIES.find((c) => c.slug === post.category)?.icon}
              </span>
            </span>
            <span className={styles.cardBody}>
              <span className={styles.pill}>{BLOG_CATEGORIES.find((c) => c.slug === post.category)?.name}</span>
              <h2 className={styles.cardTitle}>{post.title}</h2>
              <p className={styles.cardText}>{post.description}</p>
              <span className={styles.meta}>
                {formatDate(post.updated ?? post.published)} · {readingMinutes(post)} min read
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
