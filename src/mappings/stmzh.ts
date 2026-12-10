import type { RegExpMapping } from '@/conversion/apply-mapping';

// Each row gives the STMZH symbol slots for the base, i, ii, u, uu, and pulli.
// A missing slot keeps the corresponding Unicode vowel sign with the base.
const consonants = [
  ['க', 0xef, 0xfe, 0xff, 0x7a, 0xed, 0xc2],
  ['ங', 0xf4, null, null, null, null, 0xba],
  ['ச', 0xc4, 0x45, 0xe6, 0xb7, 0xf3, 0xdf],
  ['ஞ', 0x51, null, null, null, null, 0xde],
  ['ட', 0xa6, 0xbd, 0xcf, 0x7c, 0xf9, 0xe2],
  ['ண', 0xf0, 0xe8, 0xa7, 0x62, 0x49, 0xf5],
  ['த', 0x3e, 0x5d, 0x79, 0x6d, 0x23, 0xdd],
  ['ந', 0xe5, 0x57, 0xc0, 0x4f, 0xb1, 0xcd],
  ['ப', 0xc3, 0xb8, 0xac, 0x41, 0xaf, 0xa9],
  ['ம', 0x5c, 0x74, 0x2a, 0x78, 0x4a, 0x44],
  ['ய', 0x42, 0x6c, 0x58, 0xa5, 0x52, 0x46],
  ['ர', 0xab, 0xf6, 0x5a, 0xf2, 0xd4, 0xec],
  ['ல', 0xe9, 0x6f, 0xdc, 0x4b, 0xd9, 0x5f],
  ['வ', 0x6b, 0x73, 0x54, 0xa1, 0xc6, 0xcb],
  ['ழ', 0x77, 0x61, 0xd1, 0xbf, 0xf1, 0xb5],
  ['ள', 0x65, 0xb9, 0x43, 0xd3, 0x6a, 0x5e],
  ['ற', 0xc5, 0xa4, 0x53, 0xae, 0x47, 0x75],
  ['ன', 0xaa, 0x4d, 0xcc, 0xd0, 0xfb, 0x5b],
  ['ஜ', 0xdb, 0xf7, 0xfd, 0x68, 0xc9, 0xeb],
  ['ஷ', 0xad, 0xb4, 0x55, 0xd7, 0xa3, 0x69],
  ['ஸ', 0x76, 0x4c, 0xa2, 0x71, 0x60, 0xfc],
  ['ஹ', 0xc7, 0x4e, 0xea, 0xf8, 0xda, 0xe3],
  ['க்ஷ', 0xb3, 0x48, 0xc8, 0x59, 0x66, 0xd5],
] as const;

const standalone = [
  ['அ', 0xb6],
  ['ஆ', 0x67],
  ['இ', 0xd6],
  ['ஈ', 0x7e],
  ['உ', 0x63],
  ['ஊ', 0xbb],
  ['எ', 0xa8],
  ['ஏ', 0xb0],
  ['ஐ', 0x6e],
  ['ஒ', 0xce],
  ['ஓ', 0x7b],
  ['ஔ', 0xc1],
  ['ஃ', 0xe0],
  ['ஸ்ரீ', 0x70],
  ['௸', 0x72],
] as const;

function literalPattern(text: string): RegExp {
  return new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
}

function createStmzhMappings(privateUse: boolean) {
  const offset = privateUse ? 0xf000 : 0;
  const glyphs = (...slots: number[]) =>
    String.fromCharCode(...slots.map((slot) => offset + slot));
  const entries: [unicode: string, legacy: string][] = standalone.map(
    ([unicode, slot]) => [unicode, glyphs(slot)]
  );
  const ansiAuAliases: RegExpMapping = [];

  for (const [base, slot, i, ii, u, uu, pulli] of consonants) {
    const au = base === 'க்ஷ' ? 0x65 : 0xe1;
    entries.push(
      [base, glyphs(slot)],
      [base + '்', glyphs(pulli)],
      [base + 'ா', glyphs(slot, 0x56)],
      [base + 'ெ', glyphs(0xd8, slot)],
      [base + 'ே', glyphs(0xbc, slot)],
      [base + 'ை', glyphs(0xe7, slot)],
      [base + 'ொ', glyphs(0xd8, slot, 0x56)],
      [base + 'ோ', glyphs(0xbc, slot, 0x56)],
      [base + 'ௌ', glyphs(0xd8, slot, au)]
    );
    for (const [sign, variant] of [
      ['ி', i],
      ['ீ', ii],
      ['ு', u],
      ['ூ', uu],
    ] as const) {
      entries.push([
        base + sign,
        variant === null ? glyphs(slot) + sign : glyphs(variant),
      ]);
    }
    if (!privateUse && au !== 0x65) {
      ansiAuAliases.push([
        literalPattern(glyphs(0xd8, slot, 0x65)),
        base + 'ௌ',
      ]);
    }
  }

  for (const char of '0123456789!%?&()+,-:;=/.') {
    entries.push([char, glyphs(char.charCodeAt(0))]);
  }
  if (privateUse) {
    // Match the published Private Use converters' quote convention.
    entries.push(["'", glyphs(0x22)], ['"', glyphs(0x27)]);
  }

  const decode: RegExpMapping = entries.map(([unicode, legacy]) => [
    literalPattern(legacy),
    unicode,
  ]);
  const encode: RegExpMapping = entries.map(([unicode, legacy]) => [
    literalPattern(unicode),
    legacy,
  ]);
  return { decode: [...decode, ...ansiAuAliases], encode };
}

const privateUse = createStmzhMappings(true);
const ansi = createStmzhMappings(false);

export default {
  Stmzh: privateUse.decode,
  StmzhAnsi: ansi.decode,
  UniStmzh: privateUse.encode,
  UniStmzhAnsi: ansi.encode,
};
