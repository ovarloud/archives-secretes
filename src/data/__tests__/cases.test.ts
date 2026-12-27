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

  it('vérifie les scènes photo, hotspots, plans Cluedo et médias (audio, vidéo, labo) sur les 9 enquêtes', () => {
    const sceneAssets = import.meta.glob('../../../public/scenes/*.webp');
    const availableSceneFiles = new Set(
      Object.keys(sceneAssets).map((p) => p.split('/').pop() ?? ''),
    );

    for (const c of ALL_CASES) {
      // Scene WebP exists in public/scenes/
      expect(
        availableSceneFiles.has(`${c.id}.webp`),
        `Image manquante: public/scenes/${c.id}.webp`,
      ).toBe(true);
      expect(c.sceneImagePath).toContain(`scenes/${c.id}.webp`);
      expect(c.sceneMoodLine.length).toBeGreaterThan(20);

      // Cluedo floor plan integrity
      expect(c.floorPlan.rooms.length).toBeGreaterThanOrEqual(4);
      const roomIds = new Set(c.floorPlan.rooms.map((r) => r.id));
      const suspectIds = new Set(c.suspects.map((s) => s.id));
      expect(c.floorPlan.placements.length).toBe(c.suspects.length);
      for (const pl of c.floorPlan.placements) {
        expect(roomIds.has(pl.roomId), `${c.code} pièce inconnue: ${pl.roomId}`).toBe(true);
        expect(suspectIds.has(pl.suspectId), `${c.code} suspect inconnu: ${pl.suspectId}`).toBe(true);
      }

      // Hotspots on every non-locked clue with safe coordinates inside [5, 95]
      for (const cl of c.clues.filter((x) => !x.unlockedByContradictionId)) {
        expect(cl.hotspot, `${c.code}/${cl.id} hotspot manquant`).toBeDefined();
        expect(cl.hotspot!.x).toBeGreaterThanOrEqual(5);
        expect(cl.hotspot!.x).toBeLessThanOrEqual(95);
        expect(cl.hotspot!.y).toBeGreaterThanOrEqual(5);
        expect(cl.hotspot!.y).toBeLessThanOrEqual(95);
      }

      // At least 1 audio, 1 video, and 1 interactive lab per case
      const kinds = new Set(c.clues.map((cl) => cl.media?.kind).filter(Boolean));
      expect(kinds.has('audio'), `${c.code} manque un indice audio`).toBe(true);
      expect(kinds.has('video'), `${c.code} manque un indice vidéo`).toBe(true);
      expect(kinds.has('lab'), `${c.code} manque une expérience labo`).toBe(true);
    }
  });

  it('garantit l’absence de chevauchement des repères et badges Loupe sur mobile (358×201)', () => {
    const W = 358;
    const H = 201;
    const pinHalf = 14; // w-7 h-7 => 28x28px
    const badgeW = 32;
    const badgeH = 16;
    const gap = 4; // mb-1 / mt-1

    interface Box {
      id: string;
      x1: number;
      y1: number;
      x2: number;
      y2: number;
    }

    const overlaps = (a: Box, b: Box) =>
      a.x1 < b.x2 && a.x2 > b.x1 && a.y1 < b.y2 && a.y2 > b.y1;

    for (const c of ALL_CASES) {
      const hsClues = c.clues.filter((cl) => !cl.unlockedByContradictionId && cl.hotspot);
      const pinBoxes: Box[] = [];
      const badgeBoxes: Box[] = [];

      for (const cl of hsClues) {
        const hs = cl.hotspot!;
        const cx = (hs.x / 100) * W;
        const cy = (hs.y / 100) * H;

        pinBoxes.push({
          id: cl.id,
          x1: cx - pinHalf,
          y1: cy - pinHalf,
          x2: cx + pinHalf,
          y2: cy + pinHalf,
        });

        // Match SceneExplorer.tsx horizontal alignment (right-0 / left-0 / centered)
        let bx1: number;
        let bx2: number;
        if (hs.x > 72) {
          bx2 = cx + pinHalf;
          bx1 = bx2 - badgeW;
        } else if (hs.x < 28) {
          bx1 = cx - pinHalf;
          bx2 = bx1 + badgeW;
        } else {
          bx1 = cx - badgeW / 2;
          bx2 = cx + badgeW / 2;
        }

        // Match SceneExplorer.tsx vertical alignment (y < 20 below else above)
        let by1: number;
        let by2: number;
        if (hs.y < 20) {
          by1 = cy + pinHalf + gap;
          by2 = by1 + badgeH;
        } else {
          by2 = cy - pinHalf - gap;
          by1 = by2 - badgeH;
        }

        badgeBoxes.push({ id: cl.id, x1: bx1, y1: by1, x2: bx2, y2: by2 });
      }

      for (let i = 0; i < pinBoxes.length; i++) {
        for (let j = i + 1; j < pinBoxes.length; j++) {
          expect(
            overlaps(pinBoxes[i], pinBoxes[j]),
            `${c.code}: pins ${pinBoxes[i].id} et ${pinBoxes[j].id} se chevauchent`,
          ).toBe(false);
          expect(
            overlaps(badgeBoxes[i], badgeBoxes[j]),
            `${c.code}: badges Loupe ${badgeBoxes[i].id} et ${badgeBoxes[j].id} se chevauchent`,
          ).toBe(false);
        }
      }
    }
  });
});
