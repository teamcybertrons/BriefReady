export type State = "Confirmed" | "Unclear" | "Missing";
export type Answer = {target:string; text:string};
export type Source = {document:string;start:number;end:number};
export type Finding = {id:string;text:string;status:State;kind:"Deliverable"|"Constraint"|"Exclusion"|"Context"|"Gap";source:Source|null;relatedSources?:Source[];reason:string;question?:string;priority:"High"|"Medium"};
export type Analysis = {findings:Finding[];documents:Record<string,string>;confirmed:number;total:number;score:number;checklist:Finding[];questions:Finding[];brief:string};
export type ChangeType = "Added" | "Modified" | "Removed" | "Unchanged";
export type ScopeChange = {
  id: string;
  changeType: ChangeType;
  previous: Finding | null;
  updated: Finding | null;
  isConfirmedCommitment: boolean;
  summary: string;
};
export type ScopeComparison = {
  changes: ScopeChange[];
  counts: Record<ChangeType, number>;
  confirmedChangeCount: number;
  tentativeChangeCount: number;
  baselineDocuments: Record<string, string>;
  updatedDocuments: Record<string, string>;
  baselineScore: number;
  updatedScore: number;
};
export type UpdateMode = "partial" | "complete";
export class InputError extends Error {}
export function validate(value:unknown):{request:string;answers:Answer[]};
export function analyse(value:unknown):Analysis;
export function compareAnalyses(baseline:Analysis, updated:Analysis):ScopeComparison;
export function detectUpdateMode(baseline:Analysis, updateAnalysis:Analysis):UpdateMode;
export function mergeIncrementalUpdate(baseline:Analysis, updateAnalysis:Analysis):Analysis;
export function parseStructuredBrief(briefText:string):{items:{section:string;text:string;isTentative:boolean}[]};
export function prepareSyncedBriefAnalysis(previousResult:Analysis | null, editedBrief:string):{unchangedFindings:Finding[];changedLines:string[];droppedFindings:Finding[]};
export function mergeSyncedBrief(previousResult:Analysis | null, editedBrief:string, changedAnalysis:Analysis | null):Analysis;
export function replaceRequirementById(previousResult:Analysis, targetFindingId:string, replacementAnalysis:Analysis):Analysis;
