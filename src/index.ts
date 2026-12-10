import type { RegExpMapping } from '@/conversion/apply-mapping';
import applyMapping from '@/conversion/apply-mapping';
import type { RegExpHelperType } from '@/conversion/mapping-helpers';
import regExpHelper from '@/conversion/mapping-helpers';
import availableRegExp from '@/mappings/mapping-names';
import type { RegExpListType } from '@/mappings/tables';
import regExpList from '@/mappings/tables';

export { applyMapping, availableRegExp, regExpHelper, regExpList };

export type { RegExpHelperType, RegExpListType, RegExpMapping };
