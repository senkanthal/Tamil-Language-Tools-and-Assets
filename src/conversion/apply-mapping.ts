import applyBundledMapping from '@/conversion/apply-bundled-mapping';
import regExpList from '@/mappings/tables';

export type RegExpMapping = [RegExp | string, string][];

const bundledDirections = new Map(
  Object.entries(regExpList).map(([name, mapping]) => [
    mapping,
    name.startsWith('Uni'),
  ])
);

const applyMapping = (text: string, mapping: RegExpMapping): string => {
  const fromUnicode = bundledDirections.get(mapping);
  if (fromUnicode !== undefined) {
    return applyBundledMapping(text, mapping, fromUnicode);
  }

  return mapping.reduce(
    (value, [pattern, replacement]) => value.replace(pattern, replacement),
    text
  );
};

export default applyMapping;
