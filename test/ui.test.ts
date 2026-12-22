import { assert } from "chai";
import { config } from "../package.json";

const win = () => Zotero.getMainWindow() as any;
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

async function until<T>(fn: () => T, what: string): Promise<NonNullable<T>> {
  for (let i = 0; i < 100; i++) {
    try {
      const v = fn();
      if (v) return v;
    } catch {
      /* not ready yet */
    }
    await sleep(150);
  }
  throw new Error(`timed out waiting for ${what}`);
}

/** A blank multi-page PDF, so the reader has something to scroll. */
function pdf(pages: number) {
  const kids = Array.from({ length: pages }, (_, i) => `${i + 3} 0 R`);
  const objs = [
    "<</Type/Catalog/Pages 2 0 R>>",
    `<</Type/Pages/Kids[${kids.join(" ")}]/Count ${pages}>>`,
    ...kids.map(() => "<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]>>"),
  ];
  let out = "%PDF-1.4\n";
  const at = objs.map((o, i) => {
    const offset = out.length;
    out += `${i + 1} 0 obj\n${o}\nendobj\n`;
    return offset;
  });
  const xref = out.length;
  out += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n`;
  out += at.map((n) => `${String(n).padStart(10, "0")} 00000 n \n`).join("");
  out += `trailer\n<</Size ${objs.length + 1}/Root 1 0 R>>\nstartxref\n${xref}\n%%EOF\n`;
  return out;
}

const cleanupCount = (): number =>
  (Zotero as any)[config.addonInstance].api.progressCleanupCount();

describe("ui", function () {
  this.timeout(60000);

  describe("PDF reader", function () {
    let att: Zotero.Item;
    let reader: any;

    const view = () => reader._internalReader._primaryView._iframeWindow;
    const bar = () => view().document.getElementById("refwright-progress");

    before(async function () {
      const path = PathUtils.join(Zotero.getTempDirectory().path, "rw.pdf");
      await IOUtils.writeUTF8(path, pdf(6));
      att = await Zotero.Attachments.importFromFile({ file: path });
      reader = await Zotero.Reader.open(att.id);
      await until(bar, "progress bar");
    });

    after(async function () {
      if (reader?.tabID) win().Zotero_Tabs.close(reader.tabID);
      await att?.eraseTx();
    });

    it("moves the progress bar with the scroll position", async function () {
      const box = view().document.getElementById("viewerContainer");
      await until(() => box.scrollHeight > box.clientHeight * 2, "pages");
      box.scrollTop = (box.scrollHeight - box.clientHeight) / 2;
      await until(
        () => Math.abs(parseFloat(bar().style.width) - 50) < 2,
        "bar at 50%",
      );
    });

    it("leaves no strip or tab bar in focused mode", async function () {
      const press = () =>
        win().dispatchEvent(
          new (win().KeyboardEvent)("keydown", { key: "F11", bubbles: true }),
        );
      const height = (id: string) =>
        win().document.getElementById(id).getBoundingClientRect().height;
      const top = () =>
        reader._iframeWindow.document
          .getElementById("split-view")
          .getBoundingClientRect().top;
      if (Zotero.isMac) this.skip();
      press();
      try {
        await until(() => height("zotero-title-bar") === 0, "title bar hidden");
        await until(() => top() === 0, "PDF at the top");
        assert.isOk(bar(), "progress bar survives focused mode");
      } finally {
        press();
      }
      await until(() => height("zotero-title-bar") > 0, "title bar restored");
    });

    it("frees timers and listeners when the tab closes", async function () {
      assert.isAbove(cleanupCount(), 0);
      win().Zotero_Tabs.close(reader.tabID);
      reader = null;
      await until(() => cleanupCount() === 0, "cleanups released");
    });
  });

  describe("selected row", function () {
    let item: Zotero.Item;

    before(async function () {
      item = new Zotero.Item("journalArticle");
      item.setField("title", "RefWright contrast probe");
      item.addTag("refwright:read:unread");
      item.addTag("fulltext:check-needed");
      await item.saveTx();
      const columns = win().ZoteroPane.itemsView.tree._columns;
      for (const key of ["refwright-read", "refwright"]) {
        const i = columns
          .getAsArray()
          .findIndex((c: any) => c.dataKey.endsWith(key));
        assert.isAtLeast(i, 0, key);
        if (columns.getAsArray()[i].hidden) columns.toggleHidden(i);
      }
    });

    after(async function () {
      await item?.eraseTx();
    });

    it("paints status icon and column text white", async function () {
      win().Zotero_Tabs.select("zotero-pane");
      await win().ZoteroPane.selectItem(item.id);
      const doc = win().document;
      const probe = doc.createElement("span");
      probe.style.color = "var(--accent-white)";
      doc.documentElement.append(probe);
      const white = win().getComputedStyle(probe).color;
      probe.remove();
      const row = ".virtualized-table .row.selected";
      const style = (sel: string, prop: "fill" | "color") => {
        doc.querySelector("#zotero-items-tree .virtualized-table").focus();
        const el = doc.querySelector(`${row} ${sel}`);
        return el && win().getComputedStyle(el)[prop];
      };
      await until(
        () => style(".refwright-read", "fill") === white,
        "white status icon",
      );
      await until(
        () => style(".refwright-cell", "color") === white,
        "white column text",
      );
    });
  });
});
