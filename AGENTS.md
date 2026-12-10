# Tamil Language Tools and Assets development

## Work in this repository

- Use Bun and the version in `.bun-version`. Install with `bun install --frozen-lockfile`. Use the `@/` path alias for source imports.
- Keep the public API in `src/index.ts`, conversion logic in `src/conversion`, and mapping data in `src/mappings`. Keep the compiled ESM and type declarations compatible with Bun and Node.js.
- Treat mapping keys and rule order as part of the public behavior. Use the exported helpers and types. For changes to mapping behavior, document the source and add representative fixtures for affected directions.
- Run the Bun source tests and the Node.js built-package tests for public API changes. Use Changesets for changes intended for release. The publish workflow runs on a GitHub release.
- Add schema references to JSON configuration where the tool has a published schema.

## Checks

```sh
bun --bun run --sequential lint typecheck typecheck:test format:check knip test build lint:package
bun run test:node
```

The second command uses Node.js to test the compiled output. Bun runs the development checks above it.

## Project skills

The pinned skills are in `skills-lock.json`. Restore them locally for Codex and Claude Code with:

```sh
bunx --bun skills@1.10.1 install --frozen-lockfile --agent codex claude-code
```

Version the lockfile. Keep generated skill directories local.
