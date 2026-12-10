/// <reference types="bun" />

import { expect, test } from 'bun:test';

import {
  applyMapping,
  availableRegExp,
  regExpHelper,
  regExpList,
} from '@/index';

import stmzhFixtures from './stmzh-fixtures.json' with { type: 'json' };

type HelperName = keyof typeof regExpHelper;
type MappingName = keyof typeof regExpList;

type Fixture = {
  helperName: HelperName;
  mappingName: MappingName;
  input: string;
  expected: string;
};

const forwardFixtures: Fixture[] = [
  {
    helperName: 'StmzhToUnicode',
    mappingName: 'Stmzh',
    input: '\uF03E\uF074\uF0B5 \uF02F',
    expected: 'தமிழ் /',
  },
  {
    helperName: 'StmzhAnsiToUnicode',
    mappingName: 'StmzhAnsi',
    input: '>tµ Øïe Øïá',
    expected: 'தமிழ் கௌ கௌ',
  },
  {
    helperName: 'BaminiToUnicode',
    mappingName: 'Bamini',
    input: 'fp fh f',
    expected: 'கி கா க',
  },
  {
    helperName: 'AnjalToUnicode',
    mappingName: 'Anjal',
    input: 'ó',
    expected: 'ஜ',
  },
  {
    helperName: 'TamToUnicode',
    mappingName: 'Tam',
    input: 'è ªë÷ ªë÷£',
    expected: 'க ஞௌ ஞெளா',
  },
  {
    helperName: 'TsciiToUnicode',
    mappingName: 'Tscii',
    input: '§¸',
    expected: 'கே',
  },
];

const reverseFixtures: Fixture[] = [
  {
    helperName: 'UnicodeToStmzh',
    mappingName: 'UniStmzh',
    input: 'தமிழ் /',
    expected: '\uF03E\uF074\uF0B5 \uF02F',
  },
  {
    helperName: 'UnicodeToStmzhAnsi',
    mappingName: 'UniStmzhAnsi',
    input: 'வணக்கம் கௌ',
    expected: 'kðÂïD Øïá',
  },
  {
    helperName: 'UnicodeToBamini',
    mappingName: 'UniBamini',
    input: 'க',
    expected: 'f',
  },
  {
    helperName: 'UnicodeToTab',
    mappingName: 'UniTab',
    input: 'க',
    expected: 'è',
  },
  {
    helperName: 'UnicodeToTscii',
    mappingName: 'UniTscii',
    input: 'க',
    expected: '¸',
  },
];

test('applyMapping matches the generated Bamini helper', () => {
  const input = 'fp fh f';

  expect(applyMapping(input, regExpList.Bamini)).toBe('கி கா க');
  expect(regExpHelper.BaminiToUnicode(input)).toBe('கி கா க');
});

test('reverse mappings use the same mapping table as applyMapping', () => {
  const input = 'தமிழ்';

  expect(regExpHelper.UnicodeToBamini(input)).toBe(
    applyMapping(input, regExpList.UniBamini)
  );
});

test('availableRegExp lists known forward and reverse mappings', () => {
  expect(availableRegExp.includes('Bamini')).toBe(true);
  expect(availableRegExp.includes('Anjal')).toBe(true);
  expect(availableRegExp.includes('UniBamini')).toBe(true);
  expect(availableRegExp.includes('UniTscii')).toBe(true);
});

test('generated helpers are exposed for forward and reverse conversions', () => {
  expect(typeof regExpHelper.BaminiToUnicode).toBe('function');
  expect(typeof regExpHelper.AnjalToUnicode).toBe('function');
  expect(typeof regExpHelper.UnicodeToBamini).toBe('function');
  expect(typeof regExpHelper.UnicodeToTscii).toBe('function');
});

test('a non-Bamini forward helper stays in sync with its mapping table', () => {
  const input = 'ó';

  expect(applyMapping(input, regExpList.Anjal)).toBe('ஜ');
  expect(regExpHelper.AnjalToUnicode(input)).toBe('ஜ');
});

test('multiple reverse helpers stay in sync with their mapping tables', () => {
  const input = 'க';

  expect(regExpHelper.UnicodeToTscii(input)).toBe(
    applyMapping(input, regExpList.UniTscii)
  );
  expect(regExpHelper.UnicodeToTab(input)).toBe(
    applyMapping(input, regExpList.UniTab)
  );
});

test('supported Bamini mappings round-trip representative text', () => {
  const unicodeText = 'தமிழ்';
  const encoded = regExpHelper.UnicodeToBamini(unicodeText);

  expect(regExpHelper.BaminiToUnicode(encoded)).toBe(unicodeText);
});

test('forward mapping fixtures stay in sync across tables and helpers', () => {
  for (const fixture of forwardFixtures) {
    expect(applyMapping(fixture.input, regExpList[fixture.mappingName])).toBe(
      fixture.expected
    );
    expect(regExpHelper[fixture.helperName](fixture.input)).toBe(
      fixture.expected
    );
  }
});

test('reverse mapping fixtures stay in sync across tables and helpers', () => {
  for (const fixture of reverseFixtures) {
    expect(applyMapping(fixture.input, regExpList[fixture.mappingName])).toBe(
      fixture.expected
    );
    expect(regExpHelper[fixture.helperName](fixture.input)).toBe(
      fixture.expected
    );
  }
});

test('bundled mappings consume the longest input without reprocessing output', () => {
  expect(regExpHelper.AnjalToUnicode('û‘û')).toBe('க்ஷாக்ஷ');
  expect(regExpHelper.BaminiToUnicode('nws G+ T+ nts; >')).toBe(
    'றௌ பூ வூ வெள் ,'
  );
  expect(regExpHelper.BaminiToUnicode('nts ntsp')).toBe('வௌ வெளி');
  expect(regExpHelper.UnicodeToBamini('ஸ்ரீ')).toBe('=');
  expect(regExpHelper.UnicodeToBamini('ஙு ஙூ ஞு ஞூ')).toBe('q{ q_ Q{ Q_');
  expect(regExpHelper.BaminiToUnicode('q{ q_ Q{ Q_')).toBe('ஙு ஙூ ஞு ஞூ');
  expect(regExpHelper.UnicodeToBamini('ஜஹு')).toBe('[\x60{');
  expect(regExpHelper.BaminiToUnicode('[\x60{')).toBe('ஜஹு');
});

test('decoders keep glyphs attached when a greedy match leaves an orphan', () => {
  expect(regExpHelper.BaminiToUnicode('nfs; nts;is nfshp')).toBe(
    'கெள் வெள்ளை கௌரி'
  );
  expect(regExpHelper.TabToUnicode('ªè÷£')).toBe('கெளா');
  expect(regExpHelper.KeymanToUnicode('ùL[ô')).toBe('கெளா');
});

test('metacharacters in bundled mappings are literal anywhere in the input', () => {
  expect(regExpHelper.BaminiToUnicode('AA A+ A')).toBe('யுயு யூ யு');
  expect(regExpHelper.BoomiToUnicode('d$ d')).toBe('க்ஷூ க்ஷ');
  expect(regExpHelper.DinakaranToUnicode('😀n$ $^😀')).toBe('😀ஜே ஜூ😀');
  expect(regExpHelper.KoelnToUnicode('n^a n^au')).toBe('ஞ ஞௌ');
  expect(regExpHelper.KeymanToUnicode('^ô')).toBe('ஸா');
});

test('selects one mapping for previously conflicting keys', () => {
  expect(regExpHelper.MylaiToUnicode('F G')).toBe('டி டீ');
  expect(regExpHelper.TamToUnicode('ªò£')).toBe('யொ');
  expect(regExpHelper.OldvikatanToUnicode('\x60V"')).toBe('யொ');
  expect(regExpHelper.UnicodeToTab('ரீ ஙூ ஹு ஷூ ஸு')).toBe('ó¦ Ä ý§ û¨ ú§');
  expect(regExpHelper.TabToUnicode('ó¦ Ä ý§ û¨ ú§')).toBe('ரீ ஙூ ஹு ஷூ ஸு');
});

test('TSCII decodes raw byte carriers and Windows-1252 glyphs', () => {
  expect(regExpHelper.TsciiToUnicode('\x86¡ †¡ \x99 ™ \x82 ‚')).toBe(
    'ஹா ஹா ஙு ஙு ஸ்ரீ ஸ்ரீ'
  );
  const input = 'ஙு ஙூ ஞூ ஹு ஹூ ஷு ஷூ ஸு ஸூ ஸை ஃ ௭௮௯ ஸ்ரீ';
  expect(regExpHelper.TsciiToUnicode(regExpHelper.UnicodeToTscii(input))).toBe(
    input
  );
});

test('reverse mappings normalize Tamil text and preserve unrelated input', () => {
  for (const key of ['UniBamini', 'UniKeyman', 'UniTab', 'UniTscii']) {
    const composed = 'கொ கோ கௌ ஔ';
    expect(applyMapping(composed.normalize('NFD'), regExpList[key])).toBe(
      applyMapping(composed, regExpList[key])
    );
    expect(applyMapping('e\u0301 😀\r\n', regExpList[key])).toBe(
      'e\u0301 😀\r\n'
    );
  }
});

test('STMZH profiles round-trip the supported Tamil syllables and preserve mixed vowel signs', () => {
  const consonants = [...'கஙசஞடணதநபமயரலவழளறனஜஷஸஹ', 'க்ஷ'];
  const vowelSigns = ['', ...'ாிீுூெேைொோௌ்'];
  const syllables = consonants.flatMap((base) =>
    vowelSigns.map((sign) => base + sign)
  );
  const input = [...syllables, ...'அஆஇஈஉஊஎஏஐஒஓஔஃ', 'ஸ்ரீ', '௸'].join(' ');
  const pua = regExpHelper.UnicodeToStmzh(input.normalize('NFD'));
  const ansi = regExpHelper.UnicodeToStmzhAnsi(input.normalize('NFD'));

  expect(regExpHelper.StmzhToUnicode(pua)).toBe(input);
  expect(regExpHelper.StmzhAnsiToUnicode(ansi)).toBe(input);
  expect(regExpHelper.UnicodeToStmzh('ஙி ஞூ')).toBe('\uF0F4ி \uF051ூ');
  expect(regExpHelper.UnicodeToStmzhAnsi('ஙி ஞூ')).toBe('ôி Qூ');
  expect(regExpHelper.StmzhAnsiToUnicode('ØïeV')).toBe('கெளா');
  expect(regExpHelper.StmzhToUnicode('>tµ')).toBe('>tµ');
  expect(regExpHelper.SenthamizhToUnicode('Rªr')).toBe('தமிழ்');
});

test('STMZH helpers match independent byte fixtures with decomposed Tamil input', () => {
  for (const { unicode, privateUse, ansi, ansiDecoded } of stmzhFixtures) {
    const decomposed = unicode.normalize('NFD');
    expect(regExpHelper.UnicodeToStmzh(decomposed), unicode).toBe(privateUse);
    expect(regExpHelper.UnicodeToStmzhAnsi(decomposed), unicode).toBe(ansi);
    expect(regExpHelper.StmzhToUnicode(privateUse), unicode).toBe(unicode);
    expect(regExpHelper.StmzhAnsiToUnicode(ansi), unicode).toBe(
      ansiDecoded ?? unicode
    );
  }
});

test('Bamini preserves its verified Grantha and punctuation mappings', () => {
  expect(regExpHelper.UnicodeToBamini('ஷு க்ஷு ,')).toBe('\\{ f;\\{ >');
  expect(regExpHelper.BaminiToUnicode('\\{ f;\\{ >')).toBe('ஷு க்ஷு ,');
});

test('custom mappings retain ordered regex and string replacement semantics', () => {
  expect(
    applyMapping('aaa aaa', [
      [/(a+)/g, '[$1]'],
      ['[aaa]', 'first'],
      [/first/, 'final'],
    ])
  ).toBe('final [aaa]');
});

test('every bundled pattern matches its declared literal token', () => {
  for (const [name, mapping] of Object.entries(regExpList)) {
    const tokens = new Set<string>();
    for (const [pattern, target] of mapping) {
      if (!(pattern instanceof RegExp)) {
        throw new Error(name + ' must expose RegExp patterns');
      }
      const token = pattern.source.replace(
        /\\(\\|x[\da-f]{2}|u[\da-f]{4}|.)/gi,
        (_, escape: string) =>
          escape.length === 1
            ? escape
            : String.fromCharCode(Number.parseInt(escape.slice(1), 16))
      );
      const label = name + ' ' + pattern;
      expect(tokens.has(token), label).toBe(false);
      tokens.add(token);
      expect(
        ('😀' + token + '😀').replace(pattern, () => target),
        label
      ).toBe('😀' + target + '😀');
      expect(applyMapping(token, mapping), label).toBe(target);
    }
  }
});
