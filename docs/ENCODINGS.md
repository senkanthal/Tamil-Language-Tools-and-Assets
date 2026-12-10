# Encodings and conversion behavior

## Supported encodings

| Direction         | Table keys                                                                                                                                                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Legacy to Unicode | `Anjal`, `Anjal1`, `Bamini`, `Boomi`, `Dinakaran`, `Dinamani`, `Indoweb`, `Keyman`, `Koeln`, `Libi`, `Murasoli`, `Mylai`, `Nakkeeeran`, `Oldvikatan`, `Roman`, `Senthamizh`, `Tab`, `Tam`, `Thanthy`, `Tscii`, `Webulagam` |
| Unicode to legacy | `UniBamini`, `UniKeyman`, `UniTab`, `UniTscii`                                                                                                                                                                             |

Forward helper names append `ToUnicode` to the table key, as in
`NakkeeeranToUnicode` and `TsciiToUnicode`. Reverse helper names start with
`UnicodeTo`, as in `UnicodeToTscii`. Use `availableRegExp` to list table
keys at runtime.

## Conversion behavior

- Bundled tables match literal sequences and emit each replacement once.
- Legacy-to-Unicode conversion favors the split that covers the most known glyphs.
  At equal coverage, it favors the longer match at the current position.
- Unicode-to-legacy conversion normalizes Tamil runs to NFC and consumes the
  longest matching literal at each position. Characters outside a match pass
  through unchanged.
- TSCII accepts strings containing raw byte values or Windows-1252 glyphs.
  Both spellings of byte `0x82` use this package's historical `ஸ்ரீ` output.

## Round-trip limits

- Bamini `nfs` can represent `கௌ` or `கெள`. The decoder chooses `கௌ`
  when both readings cover the same input.
- Eight standalone Bamini vowel signs (`ா`, `ெ`, `ே`, `ை`, `ு`, `ூ`,
  `ி`, `ீ`) do not round-trip in isolation. Their usual context is a Tamil
  syllable.
- Mixed Latin text can share glyph slots with Tamil in monolingual encodings.
  The selected mapping applies to the entire input.

## Mapping sources

- TAB vowel and consonant fixes follow the legacy byte sequences in
  [Unicode Technical Note 17](https://www.unicode.org/notes/tn17/tab_to_unicode.pdf).
- The TAM `யொ` correction follows
  [Unicode Technical Note 18](https://www.unicode.org/notes/tn18/tam_to_unicode.pdf).
- Bamini plus and Grantha forms follow the package's paired tables and the
  [eKalappai Bamini keymap](https://github.com/thamizha/ekalappai/blob/master/installer/app/keyboards/Tamil-bamini.txt.in).
- The [Mylai author's keymap](https://www.oocities.org/athens/5180/mylaik.html)
  assigns `F` and `G` to `டி` and `டீ`.

Where alternate table entries conflicted and the correct glyph was unverified,
the original first entry was retained.
