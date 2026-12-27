import type {
  AccusationAnswers,
  AccusationQuestion,
  CaseFile,
  CaseProgress,
  Clue,
  Contradiction,
} from '../types/game';
import { BADGE_DEFS } from '../data/universes';

export const LIVE_GAME_URL = 'https://ovarloud.github.io/archives-secretes/';

export function createEmptyProgress(caseId: string): CaseProgress {
  return {
    caseId,
    startedAt: Date.now(),
    discoveredClueIds: [],
    readClueIds: [],
    pinnedClueIds: [],
    foundContradictionIds: [],
    suspectMarks: {},
    gridMarks: {},
    hintsUsed: 0,
    wrongAccusations: 0,
    wrongContradictions: 0,
    stars: 0,
    bestStars: 0,
    draftAccusation: {},
  };
}

export function getVisibleClues(
  caseFile: CaseFile,
  foundContradictionIds: string[],
): Clue[] {
  const foundSet = new Set(foundContradictionIds);
  return caseFile.clues.filter(
    (clue) =>
      !clue.unlockedByContradictionId ||
      foundSet.has(clue.unlockedByContradictionId),
  );
}

export function getDiscoveredClues(
  caseFile: CaseFile,
  progress: Pick<CaseProgress, 'discoveredClueIds' | 'readClueIds' | 'foundContradictionIds'>,
): Clue[] {
  const foundSet = new Set(progress.foundContradictionIds ?? []);
  const discoveredSet = new Set([
    ...(progress.discoveredClueIds ?? []),
    ...(progress.readClueIds ?? []),
  ]);
  return caseFile.clues.filter((clue) => {
    if (clue.unlockedByContradictionId) {
      return foundSet.has(clue.unlockedByContradictionId);
    }
    if (!clue.hotspot) return true;
    return discoveredSet.has(clue.id);
  });
}

export function getUndiscoveredHotspotCount(
  caseFile: CaseFile,
  progress: Pick<CaseProgress, 'discoveredClueIds' | 'readClueIds' | 'foundContradictionIds'>,
): number {
  const discoveredIds = new Set(
    getDiscoveredClues(caseFile, progress).map((c) => c.id),
  );
  return caseFile.clues.filter(
    (c) => !c.unlockedByContradictionId && c.hotspot && !discoveredIds.has(c.id),
  ).length;
}

export function getLockedClueCount(
  caseFile: CaseFile,
  foundContradictionIds: string[],
): number {
  return caseFile.clues.length - getVisibleClues(caseFile, foundContradictionIds).length;
}

export interface ContradictionResult {
  matched: boolean;
  alreadyFound: boolean;
  contradiction?: Contradiction;
  unlockedClue?: Clue;
  feedback: string;
}

export function evaluateContradiction(
  caseFile: CaseFile,
  suspectId: string,
  statementId: string,
  clueId: string,
  alreadyFoundIds: string[],
): ContradictionResult {
  const exact = caseFile.contradictions.find(
    (c) =>
      c.suspectId === suspectId &&
      c.statementId === statementId &&
      c.clueId === clueId,
  );

  if (exact) {
    const alreadyFound = alreadyFoundIds.includes(exact.id);
    const unlockedClue = exact.unlocksClueId
      ? caseFile.clues.find((cl) => cl.id === exact.unlocksClueId)
      : undefined;
    return {
      matched: true,
      alreadyFound,
      contradiction: exact,
      unlockedClue,
      feedback: alreadyFound
        ? 'Tu as déjà brisé cet alibi avec cette preuve.'
        : exact.explanation,
    };
  }

  // Provide subtle, non-spoiling reasoning feedback
  const clue = caseFile.clues.find((c) => c.id === clueId);
  const statementMatchesAnotherClue = caseFile.contradictions.some(
    (c) => c.suspectId === suspectId && c.statementId === statementId,
  );
  const clueWorksElsewhere = caseFile.contradictions.some(
    (c) => c.clueId === clueId,
  );

  if (statementMatchesAnotherClue && clue) {
    return {
      matched: false,
      alreadyFound: false,
      feedback: `Cette déclaration sonne suspecte, mais « ${clue.title} » ne la contredit pas directement. Cherche un indice qui s’attaque précisément à ce fait.`,
    };
  }

  if (clueWorksElsewhere && clue) {
    return {
      matched: false,
      alreadyFound: false,
      feedback: `La pièce « ${clue.title} » contient un détail très révélateur… mais ce n’est pas cette affirmation qu’elle contredit.`,
    };
  }

  return {
    matched: false,
    alreadyFound: false,
    feedback:
      caseFile.wrongClueNudge ||
      'Aucun conflit direct entre ces deux éléments. Relis le fait clé de l’indice et vérifie ce que le suspect affirme mot pour mot.',
  };
}

export function getAccusationQuestions(caseFile: CaseFile): AccusationQuestion[] {
  const list: AccusationQuestion[] = [
    caseFile.accusation.who,
    caseFile.accusation.how,
    caseFile.accusation.why,
  ];
  if (caseFile.accusation.keyProof) {
    list.push(caseFile.accusation.keyProof);
  }
  return list;
}

export interface AccusationEvaluation {
  isSolved: boolean;
  correctCount: number;
  totalCount: number;
  complete: boolean;
}

export function evaluateAccusation(
  caseFile: CaseFile,
  answers: AccusationAnswers,
): AccusationEvaluation {
  const questions = getAccusationQuestions(caseFile);
  let correctCount = 0;
  let answeredCount = 0;
  for (const q of questions) {
    const val = answers[q.key];
    if (val) answeredCount += 1;
    if (val === q.correctOptionId) {
      correctCount += 1;
    }
  }
  const totalCount = questions.length;
  return {
    isSolved: answeredCount === totalCount && correctCount === totalCount,
    correctCount,
    totalCount,
    complete: answeredCount === totalCount,
  };
}

export function calculateStars(
  hintsUsed: number,
  wrongAccusations: number,
): number {
  if (hintsUsed === 0 && wrongAccusations === 0) return 3;
  if (hintsUsed <= 1 && wrongAccusations <= 1) return 2;
  return 1;
}

export function getPlayerRank(solvedCount: number, totalStars: number): string {
  if (solvedCount >= 9 && totalStars >= 24) return 'Légende des Archives';
  if (solvedCount >= 9) return 'Maître Archiviste';
  if (solvedCount >= 6) return 'Inspectrice Principale';
  if (solvedCount >= 4) return 'Enquêtrice Confirmée';
  if (solvedCount >= 2) return 'Détective Junior';
  if (solvedCount >= 1) return 'Apprentie Archiviste';
  return 'Nouvelle Recrue';
}

export function computeEarnedBadges(
  allCases: CaseFile[],
  progressByCase: Record<string, CaseProgress>,
): string[] {
  const solvedCases = allCases.filter((c) => Boolean(progressByCase[c.id]?.solvedAt));
  const totalContradictionsFound = allCases.reduce(
    (sum, c) => sum + (progressByCase[c.id]?.foundContradictionIds.length ?? 0),
    0,
  );
  const hasThreeStars = solvedCases.some(
    (c) => (progressByCase[c.id]?.bestStars ?? 0) === 3,
  );
  const solvedDifficulties = new Set(solvedCases.map((c) => c.difficulty));

  const earned = new Set<string>();
  if (solvedCases.length >= 1) earned.add('first_case');
  if (totalContradictionsFound >= 5) earned.add('alibi_breaker');
  if (hasThreeStars) earned.add('flawless');
  if (solvedDifficulties.has(1) && solvedDifficulties.has(2) && solvedDifficulties.has(3)) {
    earned.add('science_mind');
  }

  for (const [universeId, badgeId] of [
    ['alchemists', 'academy_grad'],
    ['sector83', 'sector_agent'],
    ['monnaie', 'heist_mind'],
  ] as const) {
    const uCases = allCases.filter((c) => c.universeId === universeId);
    if (
      uCases.length > 0 &&
      uCases.every((c) => Boolean(progressByCase[c.id]?.solvedAt))
    ) {
      earned.add(badgeId);
    }
  }

  if (allCases.length > 0 && solvedCases.length === allCases.length) {
    earned.add('master_archives');
  }

  return BADGE_DEFS.map((b) => b.id).filter((id) => earned.has(id));
}

export function buildSpoilerFreeShareText(
  caseFile: CaseFile,
  progress: CaseProgress,
): string {
  const stars = Math.max(1, progress.bestStars || progress.stars || 1);
  const starRow = '★'.repeat(stars) + '☆'.repeat(3 - stars);
  const diffRow = '◆'.repeat(caseFile.difficulty) + '◇'.repeat(3 - caseFile.difficulty);
  const totalContra = caseFile.contradictions.length;
  const foundContra = progress.foundContradictionIds.length;
  const hintSymbol =
    progress.hintsUsed === 0
      ? '0 indice (pur instinct !)'
      : `${progress.hintsUsed} indice${progress.hintsUsed > 1 ? 's' : ''}`;
  const errorLine =
    progress.wrongAccusations === 0
      ? '✅ Accusation du 1er coup'
      : `🎯 ${progress.wrongAccusations + 1} tentative${progress.wrongAccusations + 1 > 1 ? 's' : ''}`;

  return [
    `📁 Archives Secrètes — Dossier ${caseFile.code}`,
    `« ${caseFile.title} »`,
    `Niveau : ${caseFile.difficultyLabel} ${diffRow}`,
    `Score : ${starRow}`,
    `💥 Contradictions : ${foundContra}/${totalContra}`,
    `💡 Aide : ${hintSymbol}`,
    errorLine,
    `À ton tour (sans spoiler) : ${LIVE_GAME_URL}`,
  ].join('\n');
}
