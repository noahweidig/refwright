import { getString } from "../utils/locale";

/** Internal source ids stay English; these are their display names. */
export const sourceName = (s: string) =>
  s === "Your library"
    ? getString("tags-source-library")
    : s === "Keywords"
      ? getString("tags-source-keywords")
      : s;

export const viaName = (v: string) =>
  v === "Crossref link"
    ? getString("upgrade-via-crossref")
    : v === "title and author"
      ? getString("upgrade-via-title")
      : v;
