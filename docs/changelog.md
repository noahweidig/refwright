---
icon: lucide/history
---

# Changelog

## 0.9.8

- Spanish, French and Simplified Chinese.
- Settings and column names follow the Zotero language.
- Fixed the bugs and workflow findings SonarCloud reported.

## 0.9.7

- Click a Reading status cell to mark an item unread, reading, done or clear it.

## 0.9.6

- New RefWright icon: Zotero's wrench and screwdriver.
- Reading status column is headed by a book icon.
- A missing PDF shows as a red minus icon; items with a PDF leave the RefWright column blank.

## 0.9.5

- New setting under PDF reader to turn the scroll progress bar off.

## 0.9.4

- Version bump only.

## 0.9.3

- RefWright column text turns white on a selected row.
- Closing a PDF now frees its progress bar timers and listeners.

## 0.9.2

- PDF reader: a blue progress bar across the top follows your scroll position, also in Reading Mode and focused mode.
- Reading status icons turn white on a selected row, so they stay visible.
- Focused reading mode no longer leaves an empty strip and tab bar icons above the page.

## 0.9.1

- Duplicates: items marked as not duplicates are removed from Zotero's Duplicate Items view, which refreshes after marking.

## 0.9.0

- Focused reading mode: F11 (Ctrl+Cmd+F on macOS) hides the tab bar, reader toolbar, reader sidebar and item pane and enters fullscreen. Also in Tools > RefWright and the reader right-click menu. See [focused reading](focus-mode.md).

- Duplicates: new items are checked against Zotero's duplicate finder (ask, keep new, keep old, keep all, with a remembered default). Merge All Duplicates with a master rule (earliest, latest, modified, most complete), smart fill of missing fields, stop and restore. Mark items as not duplicates from the right-click menu; marks apply to new-item checks, Merge All and near-duplicate scans, and export/import as JSON. See [duplicates](duplicates.md).

## 0.8.0

- Find Code and Data Links: scans the abstract, Extra, URL and indexed full text for GitHub, GitLab, Bitbucket, Hugging Face, Zenodo, OSF, figshare and Dryad links. Each new one is attached as a link and the item gets `code:available` or `data:available`. Offline, six items in parallel, safe to rerun. Full-text hits count only after an availability cue ("code is available at…") and before the reference list. Right-click > **RefWright**, or **Tools > RefWright** for the whole library.

## 0.7.4

- Opening a PDF marks its item **Reading** when it was **Unread**. Items with no status, and items already Reading or Done, are left alone, and each reader tab triggers it once. Turn it off in Settings under Reading queue: **Mark Unread items as Reading when I open their PDF**.

## 0.7.3

- Bookmark button: take the icon colour and hover shade from the reader's own toolbar buttons, so it is light on the dark theme and dark on the light theme. It inherited the toolbar's fixed dark grey, which was unreadable in dark mode.
- Bookmark page: read the page from the PDF viewer itself, then the reader's view stats and view state, and use the page's own label (a journal PDF can label page 1 as 772). Each click logs all the page values it found in Debug Output, as `bookmark: page sources`.

## 0.7.2

- Fix the bookmark button. Its icon loaded from a plugin file that the PDF reader page may not be allowed to open, so the button showed as an empty square. The icon is now drawn inline. Bookmarks also used a page number the reader does not set, so every one would have landed on page 1. They now read the page you are on from the reader's live view state.

## 0.7.1

- Fix the bookmark toolbar button not showing. The button was skipped when the reader had not set its type yet at the moment the toolbar rendered. It now appears unless the reader is known not to be a PDF, and the PDF check happens when you click. The Debug Output now logs when the reader hooks register and when each toolbar renders.

## 0.7.0

- New: **PDF bookmarks**. A bookmark button in the reader toolbar, and **Bookmark This Page**, **Next Bookmark** and **Previous Bookmark** in the reader's right-click menu. A bookmark is a blue note annotation tagged `refwright:bookmark`, so it syncs through Zotero and does not change the PDF. The item pane lists an item's bookmarks as `p. N` buttons that open the PDF at that page, and **Open at Last Bookmark** in the item menu resumes where you stopped.

## 0.6.0

- New: **Library Health Report…** (Tools). Lists items filed under the wrong type, missing DOIs, missing abstracts, broken attachments, standalone PDFs with no parent item, and inconsistent author names (`J. Smith` and `John Smith`, `José` and `Jose`). Tick what to fix and click **Fix selected**: retype, look up the DOI or abstract on Crossref and OpenAlex, trash the broken attachment, create the parent with Zotero's recognizer, or unify author names. A retype that would drop a filled-in field is listed but not fixable.
- New: **Find Published Versions of Preprints…** (Tools) and **Find Published Version…** (item menu). Finds the journal version of an arXiv, bioRxiv or medRxiv item through Crossref, OpenAlex or a title and author search, and upgrades the item in place: type, journal fields, DOI, URL and authors change, notes and attachments stay, the old DOI goes to Extra, and the final open-access PDF is attached on request.
- Both use one new review window styled with Zotero's own theme variables and icons.
## 0.5.0

- Reading queue. Mark items **Unread**, **Reading** or **Done** from the item right-click menu. Status is stored as `refwright:read:*` tags, so it syncs. Three new sortable columns: **Reading status** (Zotero's own book, view and tick icons in blue, orange and green), **Read time** (from the text Zotero indexed from the PDF, else page count; speed is a setting) and **Relevance** (unread items scored against the reading and finished papers in the selected collection, offline TF-IDF). **Select Next Up** picks the highest-scoring unread item, shorter reads first on ties. Optional: mark new items Unread.

## 0.4.7

- Tag Manager selection works like a file list: click selects one tag, Cmd/Ctrl+click adds or removes one, and Shift+click selects the range from the last click (Cmd/Ctrl+Shift+click adds the range to the current selection). Before, every click toggled one tag.
- Fix Backspace and Delete in the Tag Manager search and name boxes. They tried to delete the selected tags instead of editing the text, and the same check in the review window swallowed `/` typed into a text field. Shortcuts now stand aside whenever you are typing in a text box or dropdown, and only act when the list itself has focus. The check compared an uppercase `INPUT`, but these windows report lowercase `input`, so it never matched.

## 0.4.6

- Fix deleting tags in the Tag Manager. The Delete button did nothing, because the code stopped when the new name was empty and a delete has no new name.
- Tag Manager keyboard shortcuts in All Tags: Cmd/Ctrl+A selects every tag in the list, Cmd/Ctrl+Z undoes the last change, Cmd/Ctrl+F focuses search, Delete or Backspace deletes the selection after a confirmation, and Enter in the name box renames the selected tag (or merges several). Text boxes keep their own select-all and undo.

## 0.4.5

- Summary notes are now titled **AI summary** (they were "refwright summary"). Existing "refwright summary" notes still count, so nothing is summarized twice.
- Review window (tags, File into Collections, and both together): the list now scrolls, and **Cancel**, **Retry** and **Apply** stay pinned to the bottom of the window. It is a plain window with its own footer instead of the native dialog, like the batch Find Related Items window. Esc closes it.
- The plugin's display name is **RefWright** everywhere you see it: the Plugins list, the settings pane and its sidebar entry, the menus, the item list column, the item pane, window titles, messages, the README and the docs site. Internal names (add-on ID, preference names, tags such as `refwright:report`, API paths) are unchanged, so nothing you have set up moves.

## 0.4.4

- Fix refwright on Windows and Linux: web APIs such as `AbortController`, `URL` and timers came from Zotero's hidden window, which only exists on macOS, so Test connection and every network call failed there with `NS_ERROR_FAILURE [nsIAppShellService.hiddenDOMWindow]`. They now come from the hidden window when it exists, else Zotero's main window.
- Settings: result text next to Test connection (AI and write-back) wraps instead of stretching the pane sideways, which cut off labels on the left.

## 0.4.3

- New: **Suggest New Collections with AI…** (Tools). The same offline grouping, then your AI provider names each group. It sends only the titles of up to 6 papers per group and your collection names, in one request per 8 groups. Groups the model calls incoherent are dropped, and a group that belongs in an existing collection can be pointed at it. If the AI step fails, the offline names are shown with the reason.

## 0.4.2

- Fix Suggest New Collections still proposing groups for papers that an existing collection fits. The check added in 0.4.1 was not connected, so it never ran. It now drops those papers before grouping.

## 0.4.1

- Suggest New Collections: no longer proposes collections for papers an existing collection already fits (it uses the same offline matching as File into Collections). Groups are named after the phrase their titles share, for example "Wildland urban interface", instead of their three strongest words.

## 0.4.0

- New: **OA** column with each paper's open-access status from OpenAlex (gold, green, hybrid, bronze, diamond, closed). It is filled by the same update as the Cited column, which is now **Update Citations and Open Access** in the item menu and the Tools menu.
- New: **Find Near-Duplicate Items…** (Tools). Finds what Zotero's duplicate finder misses, such as a preprint and its published version, using offline title, abstract, author and year similarity. A review window lets you choose the item to keep in each group and merge the groups you tick with Zotero's own merge. Nothing merges until you confirm.
- New: **Suggest New Collections…** (Tools). Takes papers that are in no collection and that no existing collection fits, groups them by topic, and proposes collections named after the phrase their titles share. You can rename, tick and create them.
- New: **New items** queue (off by default, in settings). Items you add are queued, their PDFs are looked up, and **Review New Items…** (Tools) shows tag and collection suggestions for all of them in one window.

## 0.3.5

- Find Related Items window: scrolling now works. The window no longer uses the native dialog wrapper; it is a plain window with its own **Cancel** and **Link selected** buttons in a footer that always stays visible. Esc closes it.

## 0.3.4

- Tag Manager: buttons use Zotero's default button style. Removed the custom blue "primary" look and the spacing and size overrides, so Rename, Merge, Scan, Merge all and the rest match every other button.

## 0.3.3

- Tag Manager: the counts, status and a **Close** button now sit at the bottom of the sidebar and always stay visible, however small the window is. The native OK row, which was pushed off screen when the window was not fully expanded, is gone.

## 0.3.2

- Tag Manager: **Merge all** button in Duplicates and Similar Meaning (AI). It merges every group with the ticks and targets shown, after a confirmation, and one **Undo last change** reverses all of them.
- Tag Manager: a group now disappears from Duplicates and Similar Meaning as soon as it is merged. Before, merged groups stayed on screen in the AI view, and Duplicates rescanned the whole library after every merge.

## 0.3.1

- Fix the Find Related Items window, and the review and report windows, not scrolling when the list is longer than the window. Their content is now sized from the window height.

## 0.3.0

- New: **Find Related Items…** (item right-click menu) for many selected items at once. A review window lists each item's suggestions as toggle chips with similarity scores; drag the slider to select every suggestion at or above a score, adjust individual chips, then **Link selected**. Nothing is linked until you apply. The library is indexed once per run, so batches stay fast.
- Tag Manager: opens larger (1040 by 720) and can no longer collapse to just its OK button. The window now ignores a previously saved tiny size.

## 0.2.3

- Item pane: removed the large icon from the body of the PDFs, Tags, Related and Collections sections. It crowded the text; the section header icons stay.
- Fix Tag Manager merge showing "Not in transaction": the tag purge ran outside its database transaction. The items were changed but the undo record was never saved. Merging now purges inside the transaction and records undo.
- Tag Manager AI scan uses far fewer tokens: tag names only (no counts or target list), one representative per locally found duplicate group, a small output cap (a few hundred tokens instead of thousands), and low reasoning effort for `gpt-oss` models. A rate limit (HTTP 429 or 413) now stops the scan with advice instead of retrying. New setting: only send tags used at least N times.

## 0.2.2

- Related (AI): new **Link all** button links every suggestion in one click (and **Dismiss** clears the list).

## 0.2.1

- Related (AI) now defaults to offline similarity (title, abstract, tags and venue compared locally), so it works with no key and with providers that have no embeddings endpoint, such as Groq. Switch to embeddings under Settings > Related items; if the provider fails, refwright falls back to offline matches and says why.
- Item pane sections now use Zotero's own section icons (Related, Attachments, Tags, Libraries and Collections), in both the section header and the side nav. The Tag Manager search box uses Zotero's magnifier. The previous Related icon name did not exist, which left it blank.

## 0.2.0

- New: "Cited" column with OpenAlex citation counts (sortable). Fill it from the item menu (Update Citation Counts) or Tools (whole library). Counts are cached locally and need a DOI.
- New: "Related (AI)" item pane section. Embeds the library once (cached, resumable) and suggests similar items; click a suggestion to link both items in Zotero's Related field. Uses the embedding provider from settings.
- Tag Manager: the duplicate scan no longer freezes the window. It runs in slices with a loading bar, and typo matching no longer compares every pair of tags.
- New: Summarize with AI (item context menu). Adds a one-paragraph child note titled "refwright summary" from the abstract, or PDF text when there is no abstract. Items that already have one are skipped.
- Tag Manager: Similar Meaning scan asks for JSON mode, retries once in plain mode with more output room, salvages truncated replies, and shows what the model returned when parsing fails.
- Tag Manager: All Tags scrolls (list height is bounded) and renders 120 rows at a time, so selecting and searching stay fast on large libraries.
- Tag Manager: layout follows Zotero's collection pane, toolbar and item tree (selectable table rows with tag icons, bottom action bar).

## 0.1.4

- Icons now come from Zotero's own icon set (`attachment`, `tag`, `folder`, `new-collection`), so they match the rest of Zotero and follow light and dark themes with no extra files.
- Fix the refwright submenu in the item and Tools menus: its label also carried a text value, which Fluent wrote over the submenu's contents, so it never expanded. Menu labels are attribute-only now.
- All item pane buttons now look the same; Suggest no longer has a blue primary style.
- Tag suggestions no longer include look-alikes of the status tags (for example `fulltext check-needed`).

## 0.1.3

- Fix `AbortController is not defined`: the plugin sandbox has no web APIs, so `AbortController`, `AbortSignal`, `URL`, `TextDecoder`, `TextEncoder` and `setTimeout` now come from Zotero's hidden window. This is what made Find, Suggest and the other buttons do nothing.
- Fix blank menu entries: menu labels now use Fluent's `.label` form, which Zotero's menus require. The refwright submenu in the item and Tools menus showed no options before.
- Fix black icons in dark mode: section headers, sidebar buttons and menu icons now ship light and dark variants.

## 0.1.2

- Item pane is now three sections: **Find PDFs** (status, retraction and citation badges, actions), **Tags** (inline suggestions: click to add, × to reject, Add all) and **Collections** (current collections, ranked matches you click to file, Undo).
- Every action now reports errors on screen and in the debug log instead of failing silently.
- Docs: tabs, grid cards, per-page Lucide icons, item pane screenshots.

## 0.1.1

- Fix raw string IDs (`refwright-section-row-fulltext`, `refwright-prefs-title`) showing in the item pane and settings: the plugin now loads its main-window strings as well as its own.
- Item pane: short action buttons (Find, Check, Suggest, File), tighter rows that follow Zotero's Info pane rhythm.
- Settings pane: spacing stylesheet.
- Docs workflow: separate build and deploy jobs, manual run button. Release workflow: manual run button.

## 0.1.0

- First version: PDF finder, retraction and citation checks, tagging (free and AI), Tag Manager, collection routing, write-back API.
