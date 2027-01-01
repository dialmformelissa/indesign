# Editable Book overlay

[Reference snapshot 1](book-overlay.jsx.txt) preserves the legacy ExtendScript approach with fictional identifiers and sample data. The private original remains unchanged. Renamed labels may prevent recognition of existing objects.

Builds an editable overlay on cover page 2 from Book order. Assumes 13 sites and excludes two front pages from displayed numbering. Apply backs up the cover but can save despite link warnings.

## Installation and recovery

Do not install this text archive or follow embedded legacy run instructions. For a future reviewed revision, document the target InDesign version, adapt the fixed names and geometry, and follow the [manual script installation guide](../../documentation/installation.md). Use a disposable Book with all links pointing to copied documents. To recover, discard the entire test set and restore a clean copy.

## Manual checklist for a future revision

- [ ] Preview a 13-site test Book. Confirm the first site displays 1 and no document changes. Reorder sites and verify the report follows the new order.
- [ ] Apply on a copy. Confirm the cover backup opens and the 13 rows on page 2 fit without overset.
- [ ] Repeat twice. Verify no duplicate rows or links and no unrelated edits.
- [ ] Export the Book to PDF and verify each hyperlink lands on the intended page.

**Validation** — Node syntax parse passed after excluding the Adobe target directive. InDesign, PDF output, macOS and Windows tests have not been run. Record results using the [testing guide](../../documentation/testing.md).
