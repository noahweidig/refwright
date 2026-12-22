import { toggleFocus } from "./focus";
import { STATUS_TAGS as T } from "../core/tags";
import { getLocaleID, getString } from "../utils/locale";
import { getPref } from "../utils/prefs";
import * as A from "./actions";
import { citedData, oaData } from "./citations";
import { S } from "./state";
import {
  minutesOf,
  readStatus,
  relevanceOf,
  selectNextUp,
  setReadStatus,
} from "./queue";
import {
  fmtMinutes,
  minutesSortKey,
  statusFromSortKey,
  statusSortKey,
} from "../core/queue";
import { sortKey } from "../core/citations";

const NS = "http://www.w3.org/1999/xhtml";
const ref = () => addon.data.config.addonRef;
const icon = (n = "refwright.svg") => `chrome://${ref()}/content/icons/${n}`;
const pluginID = () => addon.data.config.addonID;

type Doc = Document;
function el(doc: Doc, tag: string, cls = "", text = ""): HTMLElement {
  const e = doc.createElementNS(NS, tag) as HTMLElement;
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}

/* ---------- status derivation, shared by column and item pane ---------- */
export type Flag = "retracted" | "check" | "pdf" | "nopdf" | "";

export function flagOf(item: Zotero.Item): Flag {
  if (!item.isRegularItem()) return "";
  if (item.hasTag(T.retracted)) return "retracted";
  if (
    item.hasTag(T.pdfCheck) ||
    item.hasTag(T.retractionCheck) ||
    item.hasTag(T.citeMismatch)
  )
    return "check";
  for (const id of item.getAttachments()) {
    const a = Zotero.Items.get(id) as Zotero.Item;
    if (a && a.isPDFAttachment()) {
      return "pdf";
    }
  }
  return "nopdf";
}

export async function registerColumn() {
  if (!getPref("ui.column")) return;
  await Zotero.ItemTreeManager.registerColumns({
    pluginID: pluginID(),
    dataKey: "refwright",
    label: "RefWright",
    iconPath: icon(),
    flex: 0,
    width: "86",
    staticWidth: false,
    zoteroPersist: ["width", "hidden", "sortDirection"],
    dataProvider: (item) => {
      const f = flagOf(item);
      return f
        ? getString(("column-" + (f === "nopdf" ? "no-pdf" : f)) as any)
        : "";
    },
    renderCell: (_i, data, column, _first, doc) => {
      const f =
        Object.entries({
          [getString("column-retracted")]: "bad",
          [getString("column-check")]: "warn",
        }).find(([k]) => k === data)?.[1] ?? "";
      const span = doc.createElement("span");
      span.className = `cell ${column.className}`;
      // the paperclip column already shows that a PDF exists
      if (data === getString("column-no-pdf")) {
        const i = doc.createElement("span");
        i.className = "refwright-nopdf";
        i.title = data;
        span.append(i);
      } else if (data && data !== getString("column-pdf")) {
        const inner = doc.createElement("span");
        inner.className = `refwright-cell ${f}`;
        inner.textContent = data;
        span.append(inner);
      }
      return span;
    },
  });
}

export async function registerCitedColumn() {
  if (!getPref("ui.column")) return;
  await Zotero.ItemTreeManager.registerColumns({
    pluginID: pluginID(),
    dataKey: "refwright-cited",
    label: getString("col-cited"),
    flex: 0,
    width: "60",
    staticWidth: false,
    zoteroPersist: ["width", "hidden", "sortDirection"],
    dataProvider: (item) => citedData(item),
    renderCell: (_i, data, column, _first, doc) => {
      const span = doc.createElement("span");
      span.className = `cell ${column.className} refwright-cited`;
      if (data) span.textContent = Number(data).toLocaleString();
      return span;
    },
  });
}

export async function registerOaColumn() {
  if (!getPref("ui.column")) return;
  await Zotero.ItemTreeManager.registerColumns({
    pluginID: pluginID(),
    dataKey: "refwright-oa",
    label: "OA",
    flex: 0,
    width: "70",
    staticWidth: false,
    zoteroPersist: ["width", "hidden", "sortDirection"],
    dataProvider: (item) => oaData(item),
    renderCell: (_i, data, column, _first, doc) => {
      const span = doc.createElement("span");
      span.className = `cell ${column.className}`;
      span.textContent = data
        ? data.charAt(0).toUpperCase() + data.slice(1)
        : "";
      return span;
    },
  });
}

const READ_CHOICES = [
  ["unread", "unread"],
  ["reading", "reading"],
  ["done", "done"],
  ["clear", ""],
] as const;

/** Left-click on a reading status cell picks a status, without selecting the row. */
function pickOnClick(cell: HTMLElement, index: number, data: string) {
  const win = cell.ownerDocument!.defaultView as any;
  const item: Zotero.Item | undefined =
    win?.ZoteroPane?.itemsView?.getRow(index)?.ref;
  if (!item?.isRegularItem()) return;
  cell.classList.add("refwright-pick");
  for (const type of ["mousedown", "mouseup", "click", "dblclick"])
    cell.addEventListener(type, (e: any) => {
      if (e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();
      if (type !== "click") return;
      const doc = cell.ownerDocument as any;
      const popup = doc.createXULElement("menupopup");
      // like the context menu, a click inside the selection applies to all of it
      const selected: Zotero.Item[] = A.selected();
      const targets = selected.some((i) => i.id === item.id)
        ? selected
        : [item];
      for (const [id, status] of READ_CHOICES) {
        const m = doc.createXULElement("menuitem");
        m.dataset.l10nId = getLocaleID(`menu-read-${id}` as any);
        m.setAttribute("type", "radio");
        if (status && statusFromSortKey(data) === status)
          m.setAttribute("checked", "true");
        m.addEventListener("command", () => setReadStatus(targets, status));
        popup.append(m);
      }
      popup.addEventListener("popuphidden", () => popup.remove());
      doc.documentElement.append(popup);
      popup.openPopupAtScreen(e.screenX, e.screenY, true);
    });
}

export async function registerQueueColumns() {
  if (!getPref("ui.column")) return;
  const reg = (
    dataKey: string,
    label: string,
    width: string,
    dataProvider: (item: Zotero.Item) => string,
    paint: (cell: HTMLElement, data: string, doc: Document) => void,
    extra = "",
  ) =>
    Zotero.ItemTreeManager.registerColumns({
      pluginID: pluginID(),
      flex: 0,
      staticWidth: false,
      zoteroPersist: ["width", "hidden", "sortDirection"],
      dataKey,
      label,
      width,
      dataProvider,
      // the column is narrow, so head it with an icon instead of clipped text
      ...(dataKey === "refwright-read" && {
        iconPath: "chrome://zotero/skin/16/universal/book.svg",
      }),
      renderCell: (index, data, column, _first, doc) => {
        const span = doc.createElement("span");
        span.className = `cell ${column.className} ${extra}`;
        if (data) paint(span, data, doc);
        if (dataKey === "refwright-read") pickOnClick(span, index, data);
        return span;
      },
    });
  const number =
    (fmt: (n: number) => string) => (cell: HTMLElement, d: string) => {
      cell.textContent = fmt(Number(d));
    };
  await reg(
    "refwright-read",
    getString("col-reading-status"),
    "38",
    (item) => statusSortKey(readStatus(item)),
    (cell, data, doc) => {
      const s = statusFromSortKey(data);
      if (!s) return;
      const g = doc.createElement("span");
      g.className = `refwright-read ${s}`;
      g.title = getString(`queue-${s}` as any);
      cell.append(g);
    },
  );
  await reg(
    "refwright-time",
    getString("col-read-time"),
    "70",
    (item) => {
      const m = minutesOf(item);
      return m ? minutesSortKey(m) : "";
    },
    number(fmtMinutes),
    "refwright-cited",
  );
  await reg(
    "refwright-next",
    getString("col-relevance"),
    "64",
    (item) => {
      const r = relevanceOf(item);
      return r === undefined ? "" : sortKey(r);
    },
    number((n) => `${n}%`),
    "refwright-cited",
  );
}

/* ---------- menus ---------- */
const readMenu = (items: () => Zotero.Item[]) =>
  READ_CHOICES.map(([id, status]) => ({
    menuType: "menuitem" as const,
    l10nID: getLocaleID(`menu-read-${id}` as any),
    onCommand: () => setReadStatus(items(), status),
  }));
export function registerMenus() {
  const I = icon();
  const items = () => A.selected();
  Zotero.MenuManager.registerMenu({
    menuID: `${ref()}-item`,
    pluginID: pluginID(),
    target: "main/library/item",
    menus: [
      {
        menuType: "submenu",
        l10nID: getLocaleID("menu-root"),
        icon: I,
        menus: [
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-open-bookmark" as any),
            onCommand: () => A.openBookmarkAction(items()),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-not-dup" as any),
            onCommand: () => A.markNonDupAction(items(), true),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-is-dup" as any),
            onCommand: () => A.markNonDupAction(items(), false),
          },
          { menuType: "separator" },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-find-pdfs"),
            onCommand: () => A.runTask("pdf", items()),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-preview"),
            onCommand: () => A.runTask("preview", items()),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-retractions"),
            onCommand: () => A.runTask("retraction", items()),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-citations"),
            onCommand: () => A.runTask("citation", items()),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-full-check"),
            onCommand: () => A.runTask("full", items()),
          },
          { menuType: "separator" },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-suggest-tags"),
            onCommand: () => A.suggestTagsAction(items(), false),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-suggest-tags-ai"),
            onCommand: () => A.suggestTagsAction(items(), true),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-upgrade" as any),
            onCommand: () => A.upgradeAction(items()),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-citations-update"),
            onCommand: () => A.citationsAction(items()),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-code-links"),
            onCommand: () => A.codeLinksAction(items()),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-related"),
            onCommand: () => A.relatedBatchAction(items()),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-summarize"),
            onCommand: () => A.summarizeAction(items()),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-file"),
            onCommand: () => A.fileAction(items()),
          },
          { menuType: "separator" },
          ...readMenu(items),
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-next-up" as any),
            onCommand: () => selectNextUp(),
          },
          { menuType: "separator" },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-undo-filing"),
            onShowing: (_e: Event, ctx: any) => ctx.setVisible(!!S().filing),
            onCommand: () => A.undoFilingAction(),
          },
        ],
      },
    ],
  } as any);
  Zotero.MenuManager.registerMenu({
    menuID: `${ref()}-collection`,
    pluginID: pluginID(),
    target: "main/library/collection",
    menus: [
      {
        menuType: "menuitem",
        l10nID: getLocaleID("menu-collection-tag"),
        icon: I,
        onCommand: () => A.collectionTagAction(),
      },
    ],
  } as any);
  Zotero.MenuManager.registerMenu({
    menuID: `${ref()}-tools`,
    pluginID: pluginID(),
    target: "main/menubar/tools",
    menus: [
      {
        menuType: "submenu",
        l10nID: getLocaleID("menu-root"),
        icon: I,
        menus: [
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-find-tagged"),
            onCommand: () => A.runTagged("pdf"),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-retract-tagged"),
            onCommand: () => A.runTagged("retraction"),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-cite-tagged"),
            onCommand: () => A.runTagged("citation"),
          },
          { menuType: "separator" },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-next-up" as any),
            onCommand: () => selectNextUp(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-tag-manager"),
            onCommand: () => A.openTagManager(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-review-new"),
            onCommand: () => A.reviewNewAction(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-new-collections"),
            onCommand: () => A.newCollectionsAction(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-new-collections-ai"),
            onCommand: () => A.newCollectionsAiAction(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-near-dup"),
            onCommand: () => A.nearDupAction(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-focus" as any),
            onCommand: () => toggleFocus(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-bulk-merge" as any),
            onCommand: () => A.bulkMergeAction(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-health" as any),
            onCommand: () => A.healthAction(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-upgrade" as any),
            onCommand: () => A.upgradeAction(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-citations-all"),
            onCommand: () => A.citationsAllAction(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-code-links"),
            onCommand: () => A.codeLinksAction(),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-export-missing"),
            onCommand: () => A.exportMissing(items()),
          },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-audit"),
            onCommand: () => A.showAudit(),
          },
          { menuType: "separator" },
          {
            menuType: "menuitem",
            l10nID: getLocaleID("menu-tools-settings"),
            onCommand: () =>
              Zotero.Utilities.Internal.openPreferences(`${ref()}`),
          },
        ],
      },
    ],
  } as any);
}

export function registerPrefs() {
  Zotero.PreferencePanes.register({
    pluginID: pluginID(),
    id: ref(),
    src: rootURI + "content/preferences.xhtml",
    label: getString("prefs-title"),
    image: icon(),
    helpURL: addon.data.config.addonRef
      ? "https://github.com/noahweidig/refwright#readme"
      : undefined,
  } as any);
}

export function injectStyles(win: _ZoteroTypes.MainWindow) {
  const doc = win.document;
  if (doc.getElementById(`${ref()}-css`)) return;
  const link = doc.createElement("link");
  link.id = `${ref()}-css`;
  link.rel = "stylesheet";
  link.href = `chrome://${ref()}/content/refwright.css`;
  doc.documentElement?.appendChild(link);
}
