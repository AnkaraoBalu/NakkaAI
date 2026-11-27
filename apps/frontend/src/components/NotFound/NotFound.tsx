import { useEffect } from "react";
import { Link } from "react-router-dom";
import { setPageMeta } from "../../seo/pageMeta";
import { PAGES } from "../../seo/pages";
import { styles } from "./NotFound.style";

export default function NotFound() {
  // The server answers 200 for every path, so tell search engines not to index this.
  useEffect(() => {
    setPageMeta({ ...PAGES.notFound, noindex: true });
  }, []);

  return (
    <section className={styles.root}>
      <h1 className={styles.title}>Page not found</h1>
      <Link to="/product" className={styles.homeLink}>
        Back to home
      </Link>
    </section>
  );
}
