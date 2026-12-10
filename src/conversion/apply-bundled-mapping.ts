import type { RegExpMapping } from '@/conversion/apply-mapping';

type Rule = [source: string, target: string];

function literalSource(pattern: RegExp | string): string {
  if (typeof pattern === 'string') return pattern;

  return pattern.source.replace(
    /\\(?:u([\da-f]{4})|x([\da-f]{2})|(.))/gi,
    (_, unicode, hex, escaped) =>
      unicode || hex
        ? String.fromCharCode(Number.parseInt(unicode ?? hex, 16))
        : escaped
  );
}

export default function applyBundledMapping(
  text: string,
  mapping: RegExpMapping,
  fromUnicode: boolean
): string {
  const groups = new Map<string, Rule[]>();
  for (const [pattern, target] of mapping) {
    const source = literalSource(pattern);
    if (!source) continue;

    const group = groups.get(source[0]) ?? [];
    group.push([source, target]);
    groups.set(source[0], group);
  }
  for (const group of groups.values()) {
    group.sort(([left], [right]) => right.length - left.length);
  }

  const input = fromUnicode
    ? text.replace(/[\u0b80-\u0bff]+/g, (tamil) => tamil.normalize('NFC'))
    : text;
  const unmapped = fromUnicode ? undefined : new Uint32Array(input.length + 1);
  if (unmapped) {
    // A shared glyph can complete one syllable or begin the next. Prefer
    // the split that consumes more known glyphs, with longest match as the tie.
    for (let index = input.length - 1; index >= 0; index--) {
      let best = Infinity;
      for (const [source] of groups.get(input[index]) ?? []) {
        if (input.startsWith(source, index)) {
          best = Math.min(best, unmapped[index + source.length]);
        }
        if (best === 0) break;
      }
      unmapped[index] = best === Infinity ? 1 + unmapped[index + 1] : best;
    }
  }

  let output = '';
  for (let index = 0; index < input.length;) {
    const rule = groups
      .get(input[index])
      ?.find(
        ([source]) =>
          input.startsWith(source, index) &&
          (!unmapped || unmapped[index + source.length] === unmapped[index])
      );

    if (rule) {
      output += rule[1];
      index += rule[0].length;
    } else {
      output += input[index];
      index++;
    }
  }
  return output;
}
