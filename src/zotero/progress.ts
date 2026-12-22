/** Blue scroll progress bar across the top of the PDF. Lives in the PDF view, so focused mode and Reading Mode keep it. */
import { getPref } from "../utils/prefs";

const ID = "refwright-progress";
const cleanups = new Set<() => void>();
const scanning = new WeakSet<Window>();

/** Runs fn once: when the window closes, or when the plugin shuts down. */
function onDispose(win: Window, fn: () => void) {
  const dispose = () => {
    cleanups.delete(dispose);
    try {
      win.removeEventListener("unload", dispose);
      fn();
    } catch {
      /* reader closed */
    }
  };
  cleanups.add(dispose);
  win.addEventListener("unload", dispose);
}

export const progressCleanupCount = () => cleanups.size;

const pdfDoc = (reader: any, key: string): Document | undefined => {
  try {
    return reader._internalReader?.[key]?._iframeWindow?.document;
  } catch {
    return undefined;
  }
};

function mount(doc: Document) {
  const win = doc.defaultView;
  // PDF view scrolls #viewerContainer; Reading Mode scrolls its own document
  const scroller =
    doc.getElementById("viewerContainer") ?? doc.scrollingElement;
  if (!scroller || !win || !doc.body || doc.getElementById(ID)) return;
  const bar = doc.createElement("div");
  bar.id = ID;
  bar.style.cssText =
    "position:fixed;top:0;left:0;height:4px;width:0;background:#1a73e8;z-index:2147483647;pointer-events:none";
  doc.body.append(bar);
  // also runs on the timer, so the setting applies to open readers
  const update = () => {
    bar.hidden = !getPref("reader.progressBar" as any);
    const max = scroller.scrollHeight - scroller.clientHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scroller.scrollTop / max)) : 0;
    bar.style.width = `${p * 100}%`;
  };
  // pages are sized after load and on zoom, which changes scrollHeight without a scroll
  const timer = win.setInterval(update, 500);
  doc.addEventListener("scroll", update, true);
  update();
  onDispose(win, () => {
    win.clearInterval(timer);
    doc.removeEventListener("scroll", update, true);
    bar.remove();
  });
}

/** The PDF view is created after the toolbar renders, and split view can add a second one later. */
export function addProgressBar(reader: any, doc: Document) {
  const rwin = doc.defaultView;
  if (!rwin || scanning.has(rwin)) return;
  scanning.add(rwin);
  const scan = () => {
    for (const key of [
      "_primaryView",
      "_secondaryView",
      "_primarySDTView",
      "_secondarySDTView",
    ]) {
      try {
        const d = pdfDoc(reader, key);
        if (d) mount(d);
      } catch (e) {
        ztoolkit.log("progress bar", e);
      }
    }
  };
  const timer = rwin.setInterval(scan, 500);
  onDispose(rwin, () => rwin.clearInterval(timer));
  scan();
}

export function removeProgressBars() {
  for (const dispose of [...cleanups]) dispose();
}
