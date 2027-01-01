# Testing procedures

Adapt this checklist in each script's companion guide. Specify exact inputs, actions, expected changes, and what must remain unchanged. Use a disposable document with fictional property details, linked artwork, and a separate output folder.

## Code-level validation

- [ ] Check syntax and API usage against the target runtime and minimum InDesign version.
- [ ] Review paths, preconditions, cancellation, error handling, and preference restoration.
- [ ] Record the checks performed, tools used, and results. Identify any mocked behavior.

Code review and syntax checks cannot establish how InDesign handles layout, events, dialogs, or undo.

## Manual checks in Adobe InDesign

Repeat for each supported operating system and InDesign version available for testing.

- [ ] Install using the guide. Confirm the expected panel entry or startup behavior.
- [ ] Run the normal workflow. Compare actual text, styles, links, page count, and output files with the expected result. Check for unexpected overset text.
- [ ] Try missing or invalid inputs, including no open document where relevant. Confirm safe handling without unintended edits.
- [ ] Cancel a prompt or simulate an unavailable output folder. Verify that originals and preferences remain intact.
- [ ] Repeat the operation. Check for duplicate content or unexpected overwrites. Verify undo or the documented recovery procedure.
- [ ] For startup automation, restart twice, trigger the event once per session, and verify one response each time.
- [ ] Remove the script and restart. Confirm that its behavior stops and normal editing still works.

## Test record

Record the script revision and date. Keep code checks separate from application runs. For each case, record pass, fail, not run, or not applicable. Explain failures and omissions.

| Check type | Tool or InDesign version | OS | Case | Expected | Observed | Result |
| --- | --- | --- | --- | --- | --- | --- |
| Code | | | | | | Not run |
| InDesign | | | | | | Not run |
