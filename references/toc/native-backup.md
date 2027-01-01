# Native TOC with backups

[Reference snapshot 1](native-backup.jsx.txt) preserves the legacy ExtendScript approach with fictional identifiers and sample data. The private original remains unchanged. Renamed labels may prevent recognition of existing objects.

Creates a native TOC and PDF bookmarks from hidden markers. Assumes nine destinations across 25 pages. Makes backups and a report, but can save source changes before the TOC succeeds.

## Installation and recovery

Do not install this text archive or follow embedded legacy run instructions. For a future reviewed revision, document the target InDesign version, adapt the fixed names and geometry, and follow the [manual script installation guide](../../documentation/installation.md). Use a disposable Book with all links pointing to copied documents. To recover, discard the entire test set and restore a clean copy.

## Manual checklist for a future revision

- [ ] Verify that the backup includes the Book and every linked document before any marker changes. Restore a copy and compare it with the baseline.
- [ ] Check all nine entries on cover page 2 against the expected physical pages (3, 4, 5, 6, 9, 13, 16, 19, 23). Confirm hidden markers do not print.
- [ ] Repeat twice. Verify no duplicate markers or TOC frames and no unrelated edits.
- [ ] Export the Book to PDF and verify each bookmark lands on the intended page.

**Validation** — Node syntax parse passed after excluding the Adobe target directive. InDesign, PDF output, macOS and Windows tests have not been run. Record results using the [testing guide](../../documentation/testing.md).
