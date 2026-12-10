# tamil-language-tools-and-assets

## 2.1.0

### Minor Changes

- 7e69a93: Add STMZH conversion in both directions for Windows Symbol Private Use
  characters and 8-bit glyph-slot text. Preserve vowel signs where the font
  encoding has no dedicated glyph and retain the existing Senthamizh profile.

  Correct TAM decoding of the sequence for `ஞௌ`.

### Patch Changes

- 7e69a93: Match bundled literals without leaving avoidable orphan glyphs, fix conflicting
  rules and legacy glyph aliases, and accept canonically equivalent Tamil when
  encoding.
  Custom mappings continue to apply JavaScript replacements in order.

## 2.0.1

### Patch Changes

- Modernize the Bun development workflow and bundle the ESM library with TypeScript declarations. Preserve the public exports and all 25 mapping tables. Verify the built package in Bun and Node.js.

## 2.0.0

### Major Changes

- 8529779: Improve ESM packaging, add Bun and Node test coverage, and set up automated versioning and publishing workflows.
