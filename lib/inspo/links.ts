import type { InspoItem } from "./types";

/** Shortcodes are the 11-ish character ids Instagram puts after /p/ or /reel/. */
const SHORTCODE = /^[A-Za-z0-9_-]{5,}$/;

/**
 * The link to the original post. Uses the stored sourceUrl and, when that is empty,
 * rebuilds it from an ingest externalId of the form ig-<shortcode>.
 */
export function sourceLink(item: Pick<InspoItem, "sourceUrl" | "externalId">): string {
  const stored = item.sourceUrl.trim();
  if (/^https?:\/\//i.test(stored)) return stored;
  const match = /^ig-(.+)$/.exec(item.externalId.trim());
  if (match && SHORTCODE.test(match[1])) return `https://www.instagram.com/p/${match[1]}/`;
  return "";
}
