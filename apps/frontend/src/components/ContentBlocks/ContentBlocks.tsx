import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import type { Block } from "../../content/types";
import { styles } from "./ContentBlocks.style";

export function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

// Turns "see [pricing](/product)" and "**bold**" into links and <strong>.
export function InlineText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    parts.push(text.slice(last, match.index));
    const [, label, href, bold] = match;
    parts.push(
      bold !== undefined ? (
        <strong key={match.index} className={styles.strong}>{bold}</strong>
      ) : href.startsWith("/") ? (
        <Link key={match.index} className={styles.link} to={href}>
          {label}
        </Link>
      ) : (
        <a key={match.index} className={styles.link} href={href} target="_blank" rel="noreferrer">
          {label}
        </a>
      ),
    );
    last = match.index + match[0].length;
  }
  parts.push(text.slice(last));
  return <>{parts.map((part, i) => <Fragment key={i}>{part}</Fragment>)}</>;
}

// bullets="check" suits feature lists (landing pages); "dot" suits prose (blog).
export default function ContentBlocks({
  blocks,
  bullets = "check",
}: {
  blocks: Block[];
  bullets?: "check" | "dot";
}) {
  return (
    <div className={styles.root}>
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return <h2 key={i} id={slugify(block.text)} className={styles.h2}>{block.text}</h2>;
          case "h3":
            return <h3 key={i} className={styles.h3}>{block.text}</h3>;
          case "p":
            return <p key={i}><InlineText text={block.text} /></p>;
          case "ul":
            return (
              <ul key={i} className={styles.list}>
                {block.items.map((item) => (
                  <li key={item} className={styles.item}>
                    {bullets === "check" ? (
                      <span className={styles.check} aria-hidden="true">check_circle</span>
                    ) : (
                      <span className={styles.dot} aria-hidden="true" />
                    )}
                    <span><InlineText text={item} /></span>
                  </li>
                ))}
              </ul>
            );
          case "code":
            return <pre key={i} className={styles.code}><code>{block.text}</code></pre>;
          case "table":
            return (
              <div key={i} className={styles.tableWrap}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {block.head.map((cell, c) => (
                        <th key={c} scope="col" className={c === 0 ? styles.thFirst : styles.th}>{cell}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row" className={styles.tdFirst}>{cell}</th>
                          ) : (
                            <td key={c} className={styles.td}><InlineText text={cell} /></td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
