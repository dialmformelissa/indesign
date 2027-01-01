# Codex development standards

These instructions apply throughout the repository.

## Design and compatibility

- Prefer ExtendScript (`.jsx`) with syntax compatible with its older JavaScript engine. Use UXP (`.idjs`) only when justified. Document the reason, minimum InDesign version, and supported launch method.
- Support macOS and Windows where practical. Use platform-aware file APIs and avoid hard-coded paths. Document platform limits.
- Prefer simple, reliable solutions using built-in APIs. Avoid unnecessary dependencies, build steps, services, and infrastructure.
- Place on-demand tools in `scripts/` and launch-time automation in `startup-scripts/`. Use startup automation only when persistence is needed.

## Protect documents and originals

- Preserve each original script unchanged when revising it. Create a separately versioned copy and document the differences and rollback steps. Keep inactive versions outside InDesign's active folders.
- Check document, selection, permissions, and output paths before making changes. Default to separate output files. Require explicit confirmation before destructive changes or overwrites.
- Group edits into one undo step where practical. Restore temporary preferences on success, cancellation, and failure. Give actionable error messages.
- Prevent duplicate startup handlers and document how to disable them.
- Exclude confidential company and client information from code, examples, fixtures, logs, screenshots, commits, and reviews. Use fictional data.

## Documentation and review

- Include a matching Markdown guide beside every script, using the same filename stem. State its purpose, version, compatibility, prerequisites, installation, operation, expected effects, removal, and recovery steps.
- Include a script-specific manual checklist with inputs and expected outcomes. Follow [testing procedures](documentation/testing.md). Report code checks and actual InDesign results separately. Mark untested combinations explicitly.
- Update [CHANGELOG.md](CHANGELOG.md) for each change. Present the scope, risks, validation results, and outstanding tests for review.
- Work on a separate branch. Never push directly to `main`. Obtain explicit human approval of the proposed changes before merging into `main`.
