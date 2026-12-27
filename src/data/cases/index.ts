import type { CaseFile, DifficultyLevel, UniverseId } from '../../types/game';
import { ALCHEMISTS_CASES } from './alchemists';
import { SECTOR83_CASES } from './sector83';
import { MONNAIE_CASES } from './monnaie';
import { enrichCaseWithVisuals } from './visualEnrichments';

export const ALL_CASES: CaseFile[] = [
  ...ALCHEMISTS_CASES,
  ...SECTOR83_CASES,
  ...MONNAIE_CASES,
].map(enrichCaseWithVisuals);

export function getCaseById(caseId: string): CaseFile | undefined {
  return ALL_CASES.find((c) => c.id === caseId);
}

export function getCasesByUniverse(universeId: UniverseId): CaseFile[] {
  return ALL_CASES.filter((c) => c.universeId === universeId);
}

export function getCasesByDifficulty(difficulty: DifficultyLevel): CaseFile[] {
  return ALL_CASES.filter((c) => c.difficulty === difficulty);
}

export function getNextCase(currentCaseId: string): CaseFile | undefined {
  const idx = ALL_CASES.findIndex((c) => c.id === currentCaseId);
  if (idx === -1 || idx + 1 >= ALL_CASES.length) return undefined;
  return ALL_CASES[idx + 1];
}
