# API reference

The package ships as ESM with TypeScript declarations and runs in Bun and
Node.js.

| Export                        | Purpose                                                                          |
| ----------------------------- | -------------------------------------------------------------------------------- |
| `regExpHelper`                | Conversion functions such as `BaminiToUnicode` and `UnicodeToBamini`.            |
| `regExpList`                  | Bundled mapping tables keyed by font name or a reverse name prefixed with `Uni`. |
| `availableRegExp`             | List of all bundled table keys.                                                  |
| `applyMapping(text, mapping)` | Converts with a bundled table or applies custom replacements in order.           |

The package also exports `RegExpMapping`, `RegExpListType`, and
`RegExpHelperType`. See [supported encodings](ENCODINGS.md#supported-encodings)
for exact table and helper names.

## Use a helper or a bundled table

```ts
import {
  applyMapping,
  regExpHelper,
  regExpList,
} from 'tamil-language-tools-and-assets';

regExpHelper.BaminiToUnicode('fp fh f'); // 'கி கா க'
regExpHelper.UnicodeToBamini('தமிழ்'); // 'jkpo;'
applyMapping('fp fh f', regExpList.Bamini); // 'கி கா க'
```

Pass a table directly from `regExpList` to use the package's
[bundled matching behavior](ENCODINGS.md#conversion-behavior).

## Apply custom replacements

A `RegExpMapping` is an array of pairs containing a string or regular expression
and a replacement string. `applyMapping` runs custom rules in array order using
JavaScript's `String.replace`. Each rule receives the output of the previous
rule. A copied array, including a copy of a bundled table, counts as a custom
mapping.

```ts
import { applyMapping } from 'tamil-language-tools-and-assets';

applyMapping('aaa aaa', [
  [/(a+)/g, '[$1]'],
  ['[aaa]', 'first'],
]); // 'first [aaa]'
```
