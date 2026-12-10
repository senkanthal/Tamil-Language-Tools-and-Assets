# Tamil Language Tools and Assets

## Setup and layout

- Use the Bun version in [`.bun-version`](.bun-version) and install with
  `bun install --frozen-lockfile`. Use `bun --bun run` for development scripts
  and the `@/` path alias for source imports.
- Keep public exports in `src/index.ts`, conversion logic in `src/conversion`,
  and bundled mappings in `src/mappings`. Keep the built ESM and TypeScript
  declarations compatible with Bun and Node.js.
- Add schema references to JSON configuration when the tool publishes a schema.

## Conversion changes

- Preserve public table keys, helper names, and the behavior of existing rule
  ordering unless the requested change requires otherwise.
- Preserve literal matching for bundled tables and ordered JavaScript
  replacements for custom mappings. See the [API reference](docs/API.md) and
  [encoding guide](docs/ENCODINGS.md) for the rules in each direction.
- Record the mapping source and add representative input and expected-output
  fixtures for each affected direction. Run both the Bun source tests and the
  Node.js built-package tests for public API changes.

## Checks

```sh
bun --bun run --sequential lint typecheck typecheck:test format:check knip test build lint:package
bun run test:node
```

Run the Node.js suite after the build. Use a Changeset for changes intended for
release. The [development guide](docs/DEVELOPMENT.md) covers CI and the GitHub
release workflow that publishes to npm.

## Project skills

Keep project skills only in the shared `.agents/skills/` directory. When a
skill applies, read its `SKILL.md` before using it. Restore missing skill files
from `skills-lock.json` with the unversioned Skills CLI, from the repository root.

```sh
bunx --bun skills install --frozen-lockfile --agent universal
```

If `skills-lock.json` was deleted, recover the committed copy with
`git restore --source=HEAD -- skills-lock.json` before restoring the skills.

Track `skills-lock.json` and keep generated skill directories local.
