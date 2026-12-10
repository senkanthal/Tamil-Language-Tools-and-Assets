# Tamil Language Tools and Assets

A TypeScript library for converting between legacy Tamil font encodings and Unicode Tamil. It ships as ESM with TypeScript declarations and works in Bun and Node.js. The [Tamil Fonts Converter](https://github.com/senkanthal/Tamil-Fonts-Converter) uses its mapping tables.

## Quick start

```sh
bun add tamil-language-tools-and-assets
```

With npm, run `npm install tamil-language-tools-and-assets`.

```ts
import { regExpHelper } from 'tamil-language-tools-and-assets';

regExpHelper.BaminiToUnicode('fp fh f'); // 'கி கா க'
regExpHelper.UnicodeToBamini('தமிழ்'); // 'jkpo;'
```

The [documentation](https://github.com/senkanthal/Tamil-Language-Tools-and-Assets/tree/main/docs) covers the API, supported encodings, and development.

## License

[GNU Affero General Public License v3.0](LICENSE).
