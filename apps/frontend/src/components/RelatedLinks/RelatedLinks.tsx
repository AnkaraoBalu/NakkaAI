import { Link } from "react-router-dom";
import { findPage } from "../../seo/pages";
import { styles } from "./RelatedLinks.style";

export default function RelatedLinks({ paths }: { paths: string[] }) {
  const pages = paths.map(findPage).filter((p) => p !== undefined);
  if (!pages.length) return null;
  return (
    <aside className={styles.root}>
      <h2 className={styles.title}>Related</h2>
      <ul className={styles.list}>
        {pages.map((page) => (
          <li key={page.path}>
            <Link className={styles.card} to={page.path}>
              <span className={styles.name}>
                {page.h1 ?? page.title}
                <span className={styles.arrow} aria-hidden="true">arrow_forward</span>
              </span>
              <span className={styles.description}>{page.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
