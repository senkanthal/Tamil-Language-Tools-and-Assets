import type { RegExpListType } from '@/mappings/tables';
import regExpList from '@/mappings/tables';

const availableRegExp = Object.keys(regExpList) as (keyof RegExpListType)[];

export default availableRegExp;
