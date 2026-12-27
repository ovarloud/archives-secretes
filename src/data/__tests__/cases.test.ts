import { describe, expect, it } from 'vitest';
import { ALL_CASES } from '../cases';
import type { DifficultyLevel, UniverseId } from '../../types/game';

describe('Intégrité logique et structurelle des 9 enquêtes', () => {
  it('contient exactement 9 enquêtes (3 univers × 3 difficultés)', () => {
    expect(ALL_CASES).toHaveLength(9);

    const ids = new Set(ALL_CASES.map((c) => c.id));
    const codes = new Set(ALL_CASES.map((c) => c.code));
    expect(ids.size).toBe(9);
    expect(codes.size).toBe(9);

    const universes: UniverseId[] = ['alchemists', 'sector83', 'monnaie'];
    const levels: DifficultyLevel[] = [1, 2, 3];

    for (const u of universes) {
      for (const lvl of levels) {
        const matches = ALL_CASES.filter(
          (c) => c.universeId === u && c.difficulty === lvl,
        );
        expect(matches, `Manque ${u} niveau ${lvl}`).toHaveLength(1);
      }
    }
  });

  it('respecte les volumes de suspects, indices et contradictions par difficulté', () => {
    for (const c of ALL_CASES) {
      if (c.difficulty === 1) {
        expect(c.suspects.length).toBe(4);
        expect(c.clues.length).toBeGreaterThanOrEqual(5);
        expect(c.clues.length).toBeLessThanOrEqual(6);
        expect(c.contradictions.length).toBe(1);
        expect(c.accusation.keyProof).toBeUndefined();
      } else if (c.difficulty === 2) {
        expect(c.suspects.length).toBe(5);
        expect(c.clues.length).toBeGreaterThanOrEqual(7);
        expect(c.clues.length).toBeLessThanOrEqual(8);
        expect(c.contradictions.length).toBe(2);
      } else {
        expect(c.suspects.length).toBe(6);
        expect(c.clues.length).toBeGreaterThanOrEqual(9);
        expect(c.clues.length).toBeLessThanOrEqual(10);
        expect(c.contradictions.length).toBeGreaterThanOrEqual(2);
        expect(c.contradictions.length).toBeLessThanOrEqual(3);
        expect(c.accusation.keyProof).toBeDefined();
      }
    }
  });

  it('vérifie la validité des IDs, des contradictions et l’atteignabilité de chaque preuve', () => {
    for (const c of ALL_CASES) {
      const suspectIds = new Set(c.suspects.map((s) => s.id));
      const clueIds = new Set(c.clues.map((cl) => cl.id));
      const contraIds = new Set(c.contradictions.map((ct) => ct.id));

      // Unique suspect/clue/contradiction IDs
      expect(suspectIds.size).toBe(c.suspects.length);
      expect(clueIds.size).toBe(c.clues.length);
      expect(contraIds.size).toBe(c.contradictions.length);

      // Every clue's relatedSuspectIds and unlockedByContradictionId must exist
      for (const cl of c.clues) {
        for (const sid of cl.relatedSuspectIds) {
          expect(
            suspectIds.has(sid),
            `${c.code}/${cl.id} référence un suspect inexistant: ${sid}`,
          ).toBe(true);
        }
        if (cl.unlockedByContradictionId) {
          expect(
            contraIds.has(cl.unlockedByContradictionId),
            `${c.code}/${cl.id} dépend d’une contradiction inexistante`,
          ).toBe(true);
        }
      }

      // Every contradiction references a real suspect, statement, clue, and optional unlocked clue
      for (const ct of c.contradictions) {
        const suspect = c.suspects.find((s) => s.id === ct.suspectId);
        expect(suspect, `${c.code}/${ct.id} suspect manquant`).toBeDefined();
        expect(
          suspect!.statements.some((st) => st.id === ct.statementId),
          `${c.code}/${ct.id} déclaration manquante`,
        ).toBe(true);
        expect(
          clueIds.has(ct.clueId),
          `${c.code}/${ct.id} indice manquant`,
        ).toBe(true);
        if (ct.unlocksClueId) {
          const unlocked = c.clues.find((cl) => cl.id === ct.unlocksClueId);
          expect(unlocked, `${c.code}/${ct.id} indice débloqué manquant`).toBeDefined();
          expect(unlocked!.unlockedByContradictionId).toBe(ct.id);
        }
      }

      // Iterative reachability check (no circular locks!)
      const unlockedClues = new Set(
        c.clues.filter((cl) => !cl.unlockedByContradictionId).map((cl) => cl.id),
      );
      const reachedContras = new Set<string>();
      let progress = true;
      while (progress) {
        progress = false;
        for (const ct of c.contradictions) {
          if (!reachedContras.has(ct.id) && unlockedClues.has(ct.clueId)) {
            reachedContras.add(ct.id);
            progress = true;
            if (ct.unlocksClueId) {
              unlockedClues.add(ct.unlocksClueId);
            }
          }
        }
      }

      expect(
        reachedContras.size,
        `${c.code} contient des contradictions inatteignables`,
      ).toBe(c.contradictions.length);
      expect(
        unlockedClues.size,
        `${c.code} contient des indices scellés inatteignables`,
      ).toBe(c.clues.length);
    }
  });

  it('vérifie les accusations, les 3 indices d’aide, les fiches scientifiques et l’absence de placeholder', () => {
    const placeholderRegex = /\b(TODO|TBD|LOREM|IPSUM|PLACEHOLDER)\b/i;

    for (const c of ALL_CASES) {
      const qs = [
        c.accusation.who,
        c.accusation.how,
        c.accusation.why,
        ...(c.accusation.keyProof ? [c.accusation.keyProof] : []),
      ];

      for (const q of qs) {
        expect(q.options.length).toBeGreaterThanOrEqual(4);
        expect(
          q.options.some((o) => o.id === q.correctOptionId),
          `${c.code} accusation ${q.key}: correctOptionId introuvable`,
        ).toBe(true);
      }

      expect(c.hints).toHaveLength(3);
      expect(c.hints.map((h) => h.level)).toEqual([1, 2, 3]);
      expect(c.deductionCriteria).toHaveLength(4);
      expect(c.factSheet.realFacts.length).toBeGreaterThanOrEqual(3);
      expect(c.factSheet.keyTakeaway.length).toBeGreaterThan(20);
      expect(c.factSheet.historicalReference.length).toBeGreaterThan(8);

      const serialized = JSON.stringify(c);
      expect(placeholderRegex.test(serialized), `Placeholder détecté dans ${c.code}`).toBe(
        false,
      );
    }
  });
});
