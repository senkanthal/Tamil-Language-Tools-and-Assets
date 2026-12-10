# Encodings and conversion behavior

## Supported encodings

| Direction         | Table keys                                                                                                                                                                                                                                       |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Legacy to Unicode | `Anjal`, `Anjal1`, `Bamini`, `Boomi`, `Dinakaran`, `Dinamani`, `Indoweb`, `Keyman`, `Koeln`, `Libi`, `Murasoli`, `Mylai`, `Nakkeeeran`, `Oldvikatan`, `Roman`, `Senthamizh`, `Stmzh`, `StmzhAnsi`, `Tab`, `Tam`, `Thanthy`, `Tscii`, `Webulagam` |
| Unicode to legacy | `UniBamini`, `UniKeyman`, `UniStmzh`, `UniStmzhAnsi`, `UniTab`, `UniTscii`                                                                                                                                                                       |

Forward helper names append `ToUnicode` to the table key, as in
`NakkeeeranToUnicode` and `TsciiToUnicode`. Reverse helper names start with
`UnicodeTo`, as in `UnicodeToTscii`. Use `availableRegExp` to list table
keys at runtime.

## STMZH carriers

| Input looks like     | Decode with                                    | Encode with          |
| -------------------- | ---------------------------------------------- | -------------------- |
| `\uF03E\uF074\uF0B5` | `StmzhToUnicode`                               | `UnicodeToStmzh`     |
| `>tµ`                | `StmzhAnsiToUnicode`                           | `UnicodeToStmzhAnsi` |
| `Rªr`                | `SenthamizhToUnicode` or `NakkeeeranToUnicode` |                      |

All three examples decode to `தமிழ்` with their corresponding helper.
The first example shows the escaped form of the Windows Symbol Private Use
characters. The second stores the same three glyph slots as 8-bit characters.
The existing `Senthamizh` and `Nakkeeeran` keys retain their package meanings.

- STMZH fonts lack dedicated glyph slots for the `ி`, `ீ`, `ு` and `ூ` forms
  of `ங` and `ஞ`. Both encoders keep the Unicode vowel sign alongside the
  legacy base. Rendering these mixed sequences depends on font fallback.
- Both encoders use the dedicated `ௌ` slot where the reference fonts support
  that form. The ANSI decoder also accepts Oovan's ordinary `ள` glyph in
  that position. For example, `Øïe` is ambiguous between `கௌ` and `கெள` and
  decodes to `கௌ` in isolation. In both carriers, `க்ஷௌ` shares a sequence
  with `க்ஷெள`.
- The Private Use encoder follows the published STMZH converters' quote slots.
  The ANSI encoder leaves ASCII quotes in their original slots.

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
- The TAM `யொ` and `ஞௌ` corrections follow
  [Unicode Technical Note 18](https://www.unicode.org/notes/tn18/tam_to_unicode.pdf).
- Bamini plus and Grantha forms follow the package's paired tables and the
  [eKalappai Bamini keymap](https://github.com/thamizha/ekalappai/blob/master/installer/app/keyboards/Tamil-bamini.txt.in).
- The [Mylai author's keymap](https://www.oocities.org/athens/5180/mylaik.html)
  assigns `F` and `G` to `டி` and `டீ`.
- The STMZH tables use the glyph slots corroborated by the Windows Symbol
  cmaps and rendered outlines of STMZH - 066 and STMZH - 170. The source
  converters are [Tamil Font Converter](https://tamilfontconverter.com/unicode-to-senthamizh/)
  and [Indian Font Converter](https://indianfontconverter.in/unicode-to-stmzh-rgb-sr-tamil-tamil-font-converter/).
  [Oovan's Sentamizh](https://apps.neechalkaran.com/oovan) corroborates the 8-bit
  carrier and its alternate `ௌ` spelling. The slash maps to ASCII `/`, as
  both font outlines show. The bundled mappings preserve the eight vowel
  distinctions that the published Private Use encoders collapse.
- [TamilLexicon](https://www.tamillexicon.com/uc/unicode-bamini) and
  [Suratha](https://www.suratha.com/reader.htm) share the same ordered
  Senthamizh and Nakkeeran replacement sequence. The bundled keys continue
  to apply the package's literal matching behavior.

Where alternate table entries conflicted and the correct glyph was unverified,
the original first entry was retained.
