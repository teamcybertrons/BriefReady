export type State = "Confirmed" | "Unclear" | "Missing";
export type Answer = {target:string; text:string};
export type Source = {document:string;start:number;end:number};
export type Finding = {id:string;text:string;status:State;kind:"Deliverable"|"Constraint"|"Exclusion"|"Context"|"Gap";source:Source|null;relatedSources?:Source[];reason:string;question?:string;priority:"High"|"Medium"};
export type Analysis = {findings:Finding[];documents:Record<string,string>;confirmed:number;total:number;score:number;checklist:Finding[];questions:Finding[];brief:string};
export class InputError extends Error {}
export function validate(value:unknown):{request:string;answers:Answer[]};
export function analyse(value:unknown):Analysis;
