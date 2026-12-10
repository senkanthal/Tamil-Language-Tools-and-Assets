# Tamil Language Tools and Assets

A TypeScript library for converting between legacy Tamil font encodings and Unicode Tamil. It ships as ESM with TypeScript declarations and works in Bun and Node.js. The [Tamil Fonts Converter](https://github.com/senkanthal/Tamil-Fonts-Converter) uses its mapping tables.

## Install

```sh
bun add tamil-language-tools-and-assets
```

You can also install it with `npm install tamil-language-tools-and-assets`.

## Convert text

```ts
import { regExpHelper } from 'tamil-language-tools-and-assets';

regExpHelper.BaminiToUnicode('fp fh f'); // 'கி கா க'
regExpHelper.UnicodeToBamini('தமிழ்'); // 'jkpo;'
```

Use `applyMapping` when you want to choose a table directly or supply your own mapping rules.

```ts
import { applyMapping, regExpList } from 'tamil-language-tools-and-assets';

applyMapping('fp fh f', regExpList.Bamini); // 'கி கா க'
```

## Public API

| Export                        | Purpose                                                                    |
| ----------------------------- | -------------------------------------------------------------------------- |
| `regExpHelper`                | Ready-to-use functions such as `BaminiToUnicode` and `UnicodeToBamini`     |
| `regExpList`                  | Mapping tables keyed by font name or a `Uni`-prefixed reverse mapping name |
| `availableRegExp`             | Names of every bundled mapping table                                       |
| `applyMapping(text, mapping)` | Applies the given string and regular-expression replacements in order      |

The package also exports `RegExpMapping`, `RegExpListType`, and `RegExpHelperType`.

### Supported mappings

**Legacy to Unicode:** Anjal, Anjal1, Bamini, Boomi, Dinakaran, Dinamani, Indoweb, Keyman, Koeln, Libi, Murasoli, Mylai, `Nakkeeeran`, Oldvikatan, Roman, Senthamizh, TAB, TAM, Thanthy, TSCII, and Webulagam. The table keys for TAB, TAM, and TSCII are `Tab`, `Tam`, and `Tscii`.

**Unicode to legacy:** `UniBamini`, `UniKeyman`, `UniTab`, and `UniTscii`. Consult `availableRegExp` when choosing a table programmatically.

## Development

Use the Bun version in [`.bun-version`](.bun-version). Run installation and the CI-equivalent checks with:

```sh
bun install --frozen-lockfile
bun --bun run --sequential lint typecheck typecheck:test format:check knip test build lint:package
```

CI also runs `bun run test:node` after building to verify the compiled package on Node.js.

The public entry point is `src/index.ts`. Conversion helpers are in `src/conversion`, and mapping data is in `src/mappings`. tsdown writes the ESM and declaration files to `dist`.

For mapping changes and release conventions, see [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md).

## License

[GNU Affero General Public License v3.0](LICENSE).
