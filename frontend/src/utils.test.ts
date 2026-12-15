import {describe,it,expect} from 'vitest';
import {matches,suggestions} from './utils';
describe('registry search',()=>{
 it('finds visible fields but never sensitive values',()=>{
  const r={name:'Car',description:'Blue',fields:[{key:'Code',value:'secret',sensitive:true},{key:'Policy',value:'public',sensitive:false}]};
  expect(matches(r,'secret')).toBe(false); expect(matches(r,'code')).toBe(true); expect(matches(r,'public')).toBe(true);
 });
 it('deduplicates keys only within the current category',()=>{
  expect(suggestions([{category:'person',fields:[{key:' Name '},{key:'name'}]},{category:'vehicle',fields:[{key:'Plate'}]}],'person','en')).toEqual(['name']);
 });
});
