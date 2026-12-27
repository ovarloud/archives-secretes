import { describe, expect, it } from 'vitest';
import { ALL_CASES, getCaseById } from '../../data/cases';
import {
  buildSpoilerFreeShareText,
  calculateStars,
  computeEarnedBadges,
  createEmptyProgress,
  evaluateAccusation,
  evaluateContradiction,
  getDiscoveredClues,
  getLockedClueCount,
  getPlayerRank,
  getUndiscoveredHotspotCount,
  getVisibleClues,
} from '../gameEngine';

describe('Moteur de jeu (gameEngine)', () => {
  it('gère la découverte d’objets sur la scène photo et la compatibilité des anciens profils', () => {
    const m01 = getCaseById('m-01')!;
    const fresh = createEmptyProgress('m-01');
    expect(getDiscoveredClues(m01, fresh)).toHaveLength(0);
    expect(getUndiscoveredHotspotCount(m01, fresh)).toBe(6);

    const partial = { ...fresh, discoveredClueIds: ['m01_c1', 'm01_c5'] };
    expect(getDiscoveredClues(m01, partial)).toHaveLength(2);
    expect(getUndiscoveredHotspotCount(m01, partial)).toBe(4);

    // Legacy progress where only readClueIds existed
    const legacy = { ...fresh, discoveredClueIds: [], readClueIds: ['m01_c2'] };
    expect(getDiscoveredClues(m01, legacy).map((c) => c.id)).toEqual(['m01_c2']);
  });
  it('débloque correctement les indices après contradiction (A-02)', () => {
    const a02 = getCaseById('a-02')!;
    expect(getVisibleClues(a02, []).length).toBe(7);
    expect(getLockedClueCount(a02, [])).toBe(1);

    const res = evaluateContradiction(a02, 'nolan', 'nolan_s2', 'a02_c2', []);
    expect(res.matched).toBe(true);
    expect(res.alreadyFound).toBe(false);
    expect(res.unlockedClue?.id).toBe('a02_c8');

    expect(getVisibleClues(a02, ['a02_contra_2']).length).toBe(8);
    expect(getLockedClueCount(a02, ['a02_contra_2'])).toBe(0);
  });

  it('retourne un retour constructif sans bloquer en cas de mauvaise preuve', () => {
    const a01 = getCaseById('a-01')!;
    const wrong = evaluateContradiction(a01, 'vane', 'vane_s2', 'a01_c4', []);
    expect(wrong.matched).toBe(false);
    expect(wrong.feedback.length).toBeGreaterThan(20);
  });

  it('évalue l’accusation partiellement sans dévoiler la solution', () => {
    const a03 = getCaseById('a-03')!;
    const partial = evaluateAccusation(a03, {
      who: 'gaspard',
      how: 'ergot',
      why: 'bribe',
      keyProof: 'm03',
    });
    expect(partial.complete).toBe(true);
    expect(partial.isSolved).toBe(false);
    expect(partial.correctCount).toBe(3);
    expect(partial.totalCount).toBe(4);

    const solved = evaluateAccusation(a03, {
      who: 'gaspard',
      how: 'lead_acid',
      why: 'bribe',
      keyProof: 'm03',
    });
    expect(solved.isSolved).toBe(true);
  });

  it('calcule correctement les étoiles et le rang', () => {
    expect(calculateStars(0, 0)).toBe(3);
    expect(calculateStars(1, 0)).toBe(2);
    expect(calculateStars(0, 1)).toBe(2);
    expect(calculateStars(2, 0)).toBe(1);
    expect(calculateStars(0, 2)).toBe(1);
    expect(getPlayerRank(0, 0)).toBe('Nouvelle Recrue');
    expect(getPlayerRank(9, 27)).toBe('Légende des Archives');
  });

  it('attribue les badges attendus au fil des résolutions', () => {
    const map: Record<string, ReturnType<typeof createEmptyProgress>> = {};
    for (const c of ALL_CASES.filter((x) => x.universeId === 'alchemists')) {
      map[c.id] = {
        ...createEmptyProgress(c.id),
        solvedAt: Date.now(),
        bestStars: 3,
        foundContradictionIds: c.contradictions.map((ct) => ct.id),
      };
    }
    const badges = computeEarnedBadges(ALL_CASES, map);
    expect(badges).toContain('first_case');
    expect(badges).toContain('flawless');
    expect(badges).toContain('academy_grad');
    expect(badges).toContain('science_mind');
    expect(badges).toContain('alibi_breaker');
    expect(badges).not.toContain('master_archives');
  });

  it('génère un texte de partage sans aucun spoiler', () => {
    const m01 = getCaseById('m-01')!;
    const prog = {
      ...createEmptyProgress('m-01'),
      solvedAt: Date.now(),
      bestStars: 3,
      foundContradictionIds: ['m01_contra_1'],
    };
    const share = buildSpoilerFreeShareText(m01, prog);
    expect(share).toContain('M-01');
    expect(share).toContain('★★★');
    expect(share).toContain('https://ovarloud.github.io/archives-secretes/');
    expect(share.toLowerCase()).not.toContain('vérone');
    expect(share.toLowerCase()).not.toContain('azurant');
  });
});
