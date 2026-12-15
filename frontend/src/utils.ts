export type SearchRecord = {name:string; description:string; fields:{key:string; value:string; sensitive:boolean}[]};
export function matches(record:SearchRecord, query:string):boolean {
  const q=query.trim().toLocaleLowerCase();
  return !q || [record.name,record.description,...record.fields.flatMap(f=>[f.key,...(!f.sensitive?[f.value]:[])])].some(value=>value.toLocaleLowerCase().includes(q));
}
export function suggestions(records:{category:string;fields:{key:string}[]}[], category:string, locale:string):string[] {
  return [...new Map(records.filter(r=>r.category===category).flatMap(r=>r.fields).map(f=>[f.key.trim().toLocaleLowerCase(),f.key.trim()])).values()].filter(Boolean).sort((a,b)=>a.localeCompare(b,locale));
}
