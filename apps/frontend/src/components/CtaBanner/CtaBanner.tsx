import { MARKETPLACE_URL, VSCODE_INSTALL_URL } from "../../constants/extension";
import { styles } from "./CtaBanner.style";

// Closing call to action for marketing pages. Same two actions as the home page.
export default function CtaBanner() {
  return (
    <section className={styles.root}>
      <h2 className={styles.title}>Try Nakka on your own project</h2>
      <p className={styles.text}>
        Install the extension, sign up free, and ask it about your code. No card needed.
      </p>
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
    </section>
  );
}
