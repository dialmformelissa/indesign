# Document Explorer v1.0

[DocumentExplorer.jsx](DocumentExplorer.jsx) displays a snapshot of the frontmost document. It runs manually in desktop InDesign with ExtendScript and ScriptUI. No libraries, input files, saved document or selection are required. No InDesign version or operating system has been verified yet.

## Install and run

Open **Window → Utilities → Scripts**. Right-click **User** and choose **Reveal in Finder** (macOS) or **Reveal in Explorer** (Windows). Copy only DocumentExplorer.jsx into the [Scripts Panel folder](../documentation/installation.md). Open a disposable document and double-click the script under **User**. Scroll through the report and click **Close**. Run again to refresh it.

The script makes no edits, saves, backups or report files. Remove the JSX from Scripts Panel to uninstall. No document recovery step is expected.

## Read the code from top to bottom

1. The outer function runs immediately and keeps variables local. The early return prevents a request for an active document when none exists.
2. **doc** points to the active document. **lines** is an ordinary JavaScript array. Adding a string to it changes only the temporary report.
3. **listNames** handles one section at a time. For two layers the loop reads indexes 0 and 1. The heading shows the count. A failed name lookup produces a placeholder so the next item can still appear.
4. The all-style arrays include grouped styles and defaults. Version 1 shows names without folder paths. Parent spreads use the older API name **masterSpreads**. Each parent spread appears once even if it has two pages.
5. **allGraphics** includes placed photos and graphics such as PDFs. The loop keeps valid, non-embedded link records. A repeated placement can appear twice. A missing file may still have a link record. This inventory does not verify files on disk.
6. **join** combines the lines into one string. ScriptUI shows that string in a scrollable, read-only field. Closing the dialog ends the script.

## Manual tests in InDesign

Use fictional content. Record the exact build and OS in the [test record](../documentation/testing.md). Repeat on macOS and Windows where available.

- [ ] Close all documents and run. Expect one prompt to open a document.
- [ ] Create an unsaved blank document. Check its name, page and spread counts, facing pages and zero linked images. No save prompt should appear.
- [ ] Open two documents. Switch between them and rerun. Only the front document should be reported.
- [ ] Add a grouped paragraph style, character, object, table and cell styles, a swatch, text using a known font, a hidden layer and a parent spread. Compare names with the panels and Find/Replace Font. Include defaults when comparing counts.
- [ ] Place the same linked photo twice and a PDF once. Expect three entries. Embed one photo and expect two. Make a test link missing and verify the dialog still opens.
- [ ] Use enough layers to scroll. Verify the last line is reachable, typing cannot edit the field and Close dismisses the dialog.
- [ ] Run twice on a saved copy and again after an unsaved edit. Verify the selection, modified indicator, undo history and saved file remain unchanged by each run.

Node simulations check JavaScript control flow only. The actual collection names, link status values, dialog rendering and document state require these application tests.
