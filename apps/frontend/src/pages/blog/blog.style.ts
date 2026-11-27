// Shared by the blog index, category and post pages.
import type { BlogPost } from "../../content/types";

export const styles = {
  root: "animate-content-in relative mx-auto flex w-full max-w-3xl flex-col gap-space-md py-space-lg",
  glow: "pointer-events-none absolute -top-12 left-1/2 -z-10 h-[340px] w-[840px] max-w-full -translate-x-1/2 bg-gradient-to-b from-primary-fixed/30 via-secondary-fixed/20 to-transparent blur-3xl",
  hero: "flex flex-col items-center gap-space-sm text-center",
  eyebrow: "inline-flex items-center gap-1 rounded-full bg-surface-container-lowest px-space-md py-1 font-label-md text-label-md text-primary shadow-sm",
  title: "max-w-3xl font-display-xl text-headline-lg sm:text-display-xl text-on-surface tracking-tight",
  postTitle: "font-headline-lg text-headline-lg text-on-surface tracking-tight",
  intro: "max-w-2xl font-body-lg text-body-lg leading-relaxed text-on-surface-variant",
  categories: "flex flex-wrap justify-center gap-space-xs",
  chip: (active: boolean) =>
    "rounded-full px-space-md py-1.5 font-label-md text-label-md transition-all " +
    (active
      ? "bg-primary text-on-primary shadow-sm"
      : "bg-surface-container-lowest/80 text-on-surface-variant shadow-sm hover:text-on-surface hover:bg-surface-container-low"),
  list: "mt-space-sm flex flex-col gap-space-md",
  card: "group flex items-start gap-space-md rounded-2xl bg-surface-container-lowest/80 p-space-lg shadow-[0_8px_32px_rgba(23,27,38,0.03)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md",
  cardBody: "flex min-w-0 flex-col gap-space-xs",
  tile: "flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-fixed/60 via-secondary-fixed/40 to-surface-container-low text-primary",
  tileIcon: "material-symbols-outlined text-[28px]",
  cover: "flex h-40 w-full items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-primary-fixed/50 via-secondary-fixed/30 to-surface-container-low text-primary shadow-sm",
  coverIcon: "material-symbols-outlined text-[72px] opacity-80",
  pill: "inline-flex w-fit rounded-full bg-primary-fixed/40 px-space-sm py-0.5 font-label-sm text-label-sm font-semibold text-primary",
  cardTitle: "font-headline-sm text-headline-sm text-on-surface font-semibold tracking-tight transition-colors group-hover:text-primary",
  cardText: "font-body-md text-body-md text-on-surface-variant",
  meta: "font-label-sm text-label-sm text-outline",
  empty: "rounded-2xl bg-surface-container-lowest/80 p-space-lg text-center font-body-md text-body-md text-on-surface-variant shadow-sm",
  postHeader: "flex flex-col gap-space-sm",
  toc: "rounded-2xl bg-surface-container-lowest/80 p-space-md shadow-sm backdrop-blur-xl",
  tocTitle: "font-label-md text-label-md font-semibold uppercase tracking-wider text-outline",
  tocList: "mt-space-xs flex flex-col gap-1.5 font-body-sm text-body-sm",
  tocLink: "text-on-surface-variant transition-colors hover:text-primary",
  prose: "rounded-2xl bg-surface-container-lowest/80 p-space-lg shadow-[0_8px_32px_rgba(23,27,38,0.03)] backdrop-blur-xl sm:p-space-xl",
};

export function formatDate(iso: string): string {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

// Real reading time from the post's own words (about 200 words a minute).
export function readingMinutes(post: BlogPost): number {
  const words = post.blocks
    .map((b) =>
      b.type === "ul" ? b.items.join(" ") : b.type === "table" ? b.rows.flat().join(" ") : "text" in b ? b.text : "",
    )
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
