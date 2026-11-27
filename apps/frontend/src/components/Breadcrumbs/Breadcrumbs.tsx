import { Link } from "react-router-dom";
import type { Crumb } from "../../seo/pages";
import { styles } from "./Breadcrumbs.style";

// Visible trail; the matching BreadcrumbList schema is added at prerender.
export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.root}>
      <ol className={styles.list}>
        {items.map((item, i) => (
          <li key={item.path} className={styles.item}>
            {i > 0 && <span aria-hidden="true">/</span>}
            {i === items.length - 1 ? (
              <span aria-current="page">{item.name}</span>
            ) : (
              <Link className={styles.link} to={item.path}>{item.name}</Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
