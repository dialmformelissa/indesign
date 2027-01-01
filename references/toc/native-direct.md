# Direct native TOC

[Reference snapshot 1](native-direct.jsx.txt) preserves the legacy ExtendScript approach with fictional identifiers and sample data. The private original remains unchanged. Renamed labels may prevent recognition of existing objects.

Creates a native TOC from nine markers across 25 pages. **Saves original documents in place without a backup.** A failed update can leave partial changes. Reuse the marker logic only after adding recovery safeguards.

## Installation and recovery

Do not install this text archive or follow embedded legacy run instructions. For a future reviewed revision, document the target InDesign version, adapt the fixed names and geometry, and follow the [manual script installation guide](../../documentation/installation.md). Use a disposable Book with all links pointing to copied documents. To recover, discard the entire test set and restore a clean copy.

## Manual checklist for a future revision

- [ ] Simulate a missing backup destination. The revised tool must stop before any save. Verify the original files remain unchanged.
- [ ] Check all nine entries on cover page 2 against the expected physical pages (3, 4, 5, 6, 9, 13, 16, 19, 23). Confirm hidden markers do not print.
- [ ] Repeat twice. Verify no duplicate markers or TOC frames and no unrelated edits.
- [ ] Export the Book to PDF and verify each bookmark lands on the intended page.

**Validation** — Node syntax parse passed after excluding the Adobe target directive. InDesign, PDF output, macOS and Windows tests have not been run. Record results using the [testing guide](../../documentation/testing.md).
