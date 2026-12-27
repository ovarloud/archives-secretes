import {
  AlertTriangle,
  ArrowLeft,
  Camera,
  CheckCircle2,
  FileText,
  FlaskConical,
  Gavel,
  Grid3X3,
  Lightbulb,
  Lock,
  Mic,
  Music,
  Network,
  Pin,
  Search,
  Sparkles,
  Users,
  Video,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { UNIVERSE_MAP } from '../data/universes';
import type {
  AccusationAnswers,
  CaseFile,
  CaseProgress,
  Clue,
  Contradiction,
  GridMark,
  Suspect,
  SuspectMark,
} from '../types/game';
import {
  calculateStars,
  evaluateAccusation,
  evaluateContradiction,
  getAccusationQuestions,
  getDiscoveredClues,
  getLockedClueCount,
  getUndiscoveredHotspotCount,
} from '../utils/gameEngine';
import {
  playContradiction,
  playErrorBuzz,
  playFolderOpen,
  playPinClick,
  playStampSolved,
} from '../utils/sound';
import { CaseIntroOverlay } from './CaseIntroOverlay';
import { InteractiveEvidenceViewer } from './InteractiveEvidenceViewer';
import { ResolutionView } from './ResolutionView';
import { SceneExplorer } from './SceneExplorer';
import { SuspectPortrait } from './SuspectPortrait';

type WorkspaceTab = 'briefing' | 'clues' | 'suspects' | 'board' | 'accuse';

interface CaseWorkspaceProps {
  caseFile: CaseFile;
  progress: CaseProgress;
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  nextCase?: CaseFile;
  newlyEarnedBadgeIds: string[];
  onToggleSound: () => void;
  onToggleAmbience: () => void;
  onEnterScene: () => void;
  onUpdateProgress: (updater: (prev: CaseProgress) => CaseProgress) => void;
  onCaseSolved: (stars: number) => void;
  onBackToHub: () => void;
  onOpenNextCase?: () => void;
  onReplayCase: () => void;
}

function ClueTypeLabel(type: Clue['type']): string {
  switch (type) {
    case 'lab_report':
      return 'Rapport labo';
    case 'witness':
      return 'Témoignage';
    case 'artifact':
      return 'Pièce à conviction';
    case 'timeline':
      return 'Chronologie';
    case 'map':
      return 'Plan / Carte';
    case 'document':
    default:
      return 'Document';
  }
}

export function CaseWorkspace({
  caseFile,
  progress,
  soundEnabled,
  ambienceEnabled,
  nextCase,
  newlyEarnedBadgeIds,
  onToggleSound,
  onToggleAmbience,
  onEnterScene,
  onUpdateProgress,
  onCaseSolved,
  onBackToHub,
  onOpenNextCase,
  onReplayCase,
}: CaseWorkspaceProps) {
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('briefing');
  const [showIntro, setShowIntro] = useState(
    () =>
      !progress.solvedAt &&
      progress.discoveredClueIds.length === 0 &&
      progress.readClueIds.length === 0 &&
      progress.foundContradictionIds.length === 0,
  );
  const [showResolution, setShowResolution] = useState(Boolean(progress.solvedAt));
  const [selectedClue, setSelectedClue] = useState<Clue | null>(null);
  const [selectedSuspectId, setSelectedSuspectId] = useState<string | null>(null);
  const [confrontTarget, setConfrontTarget] = useState<{
    suspect: Suspect;
    statementId: string;
    statementText: string;
  } | null>(null);
  const [contraReveal, setContraReveal] = useState<{
    contradiction: Contradiction;
    suspectName: string;
    unlockedClue?: Clue;
  } | null>(null);
  const [wrongFeedback, setWrongFeedback] = useState<string | null>(null);
  const [boardMode, setBoardMode] = useState<'threads' | 'grid'>('threads');
  const [accusationError, setAccusationError] = useState<string | null>(null);
  const [justUnlockedClueIds, setJustUnlockedClueIds] = useState<string[]>([]);

  const universe = UNIVERSE_MAP[caseFile.universeId];
  const visibleClues = useMemo(
    () => getDiscoveredClues(caseFile, progress),
    [caseFile, progress],
  );
  const undiscoveredRoomCount = useMemo(
    () => getUndiscoveredHotspotCount(caseFile, progress),
    [caseFile, progress],
  );
  const lockedClueCount = getLockedClueCount(
    caseFile,
    progress.foundContradictionIds,
  );
  const selectedSuspect = useMemo(
    () => caseFile.suspects.find((s) => s.id === selectedSuspectId) ?? null,
    [caseFile.suspects, selectedSuspectId],
  );
  const accusationQuestions = useMemo(
    () => getAccusationQuestions(caseFile),
    [caseFile],
  );

  useEffect(() => {
    setShowResolution(Boolean(progress.solvedAt));
  }, [caseFile.id, progress.solvedAt]);

  useEffect(() => {
    setShowIntro(
      !progress.solvedAt &&
        progress.discoveredClueIds.length === 0 &&
        progress.readClueIds.length === 0 &&
        progress.foundContradictionIds.length === 0,
    );
    setSelectedClue(null);
    setSelectedSuspectId(null);
    setActiveTab('briefing');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [caseFile.id]);

  const handleTabChange = (tab: WorkspaceTab) => {
    playPinClick();
    setActiveTab(tab);
    setWrongFeedback(null);
    setAccusationError(null);
  };

  const handleOpenClue = (clue: Clue) => {
    playFolderOpen();
    setSelectedClue(clue);
    if (
      !progress.readClueIds.includes(clue.id) ||
      !progress.discoveredClueIds.includes(clue.id)
    ) {
      onUpdateProgress((prev) => ({
        ...prev,
        discoveredClueIds: prev.discoveredClueIds.includes(clue.id)
          ? prev.discoveredClueIds
          : [...prev.discoveredClueIds, clue.id],
        readClueIds: prev.readClueIds.includes(clue.id)
          ? prev.readClueIds
          : [...prev.readClueIds, clue.id],
      }));
    }
    setJustUnlockedClueIds((prev) => prev.filter((id) => id !== clue.id));
  };

  const handleTogglePin = (clueId: string) => {
    playPinClick();
    onUpdateProgress((prev) => {
      const exists = prev.pinnedClueIds.includes(clueId);
      return {
        ...prev,
        pinnedClueIds: exists
          ? prev.pinnedClueIds.filter((id) => id !== clueId)
          : [...prev.pinnedClueIds, clueId],
      };
    });
  };

  const handleSetSuspectMark = (suspectId: string, mark: SuspectMark) => {
    playPinClick();
    onUpdateProgress((prev) => ({
      ...prev,
      suspectMarks: {
        ...prev.suspectMarks,
        [suspectId]: mark,
      },
    }));
  };

  const handleCycleGridCell = (suspectId: string, criterionId: string) => {
    playPinClick();
    const key = `${suspectId}:${criterionId}`;
    const order: GridMark[] = ['unknown', 'yes', 'no', 'doubt'];
    const current = progress.gridMarks[key] ?? 'unknown';
    const next = order[(order.indexOf(current) + 1) % order.length];
    onUpdateProgress((prev) => ({
      ...prev,
      gridMarks: {
        ...prev.gridMarks,
        [key]: next,
      },
    }));
  };

  const handleUnlockHint = () => {
    if (progress.hintsUsed >= caseFile.hints.length) return;
    playFolderOpen();
    onUpdateProgress((prev) => ({
      ...prev,
      hintsUsed: Math.min(caseFile.hints.length, prev.hintsUsed + 1),
    }));
  };

  const handlePresentClue = (clueId: string) => {
    if (!confrontTarget) return;
    const result = evaluateContradiction(
      caseFile,
      confrontTarget.suspect.id,
      confrontTarget.statementId,
      clueId,
      progress.foundContradictionIds,
    );

    if (result.matched && result.contradiction) {
      const contra = result.contradiction;
      playContradiction();
      setWrongFeedback(null);

      if (!result.alreadyFound) {
        onUpdateProgress((prev) => ({
          ...prev,
          foundContradictionIds: [...prev.foundContradictionIds, contra.id],
          readClueIds: prev.readClueIds.includes(clueId)
            ? prev.readClueIds
            : [...prev.readClueIds, clueId],
        }));
        if (result.unlockedClue) {
          setJustUnlockedClueIds((prev) => [...prev, result.unlockedClue!.id]);
        }
      }

      setContraReveal({
        contradiction: contra,
        suspectName: confrontTarget.suspect.name,
        unlockedClue: result.unlockedClue,
      });
      setConfrontTarget(null);
    } else {
      playErrorBuzz();
      setWrongFeedback(result.feedback);
      onUpdateProgress((prev) => ({
        ...prev,
        wrongContradictions: prev.wrongContradictions + 1,
      }));
    }
  };

  const handleSelectAccusation = (
    key: keyof AccusationAnswers,
    optionId: string,
  ) => {
    playPinClick();
    setAccusationError(null);
    onUpdateProgress((prev) => ({
      ...prev,
      draftAccusation: {
        ...prev.draftAccusation,
        [key]: optionId,
      },
    }));
  };

  const handleSubmitAccusation = () => {
    const evalRes = evaluateAccusation(caseFile, progress.draftAccusation);
    if (!evalRes.complete) {
      setAccusationError(
        `Complète les ${evalRes.totalCount} volets de ton accusation avant de sceller le rapport.`,
      );
      return;
    }

    if (evalRes.isSolved) {
      playStampSolved();
      const stars = calculateStars(progress.hintsUsed, progress.wrongAccusations);
      onCaseSolved(stars);
      setShowResolution(true);
    } else {
      playErrorBuzz();
      onUpdateProgress((prev) => ({
        ...prev,
        wrongAccusations: prev.wrongAccusations + 1,
      }));
      setAccusationError(
        `Rapport incomplet : ${evalRes.correctCount} volet${
          evalRes.correctCount > 1 ? 's' : ''
        } exact${evalRes.correctCount > 1 ? 's' : ''} sur ${
          evalRes.totalCount
        }. Vérifie tes contradictions et tes preuves avant de réessayer.`,
      );
    }
  };

  const brokenSuspectIds = useMemo(
    () =>
      new Set(
        caseFile.contradictions
          .filter((c) => progress.foundContradictionIds.includes(c.id))
          .map((c) => c.suspectId),
      ),
    [caseFile.contradictions, progress.foundContradictionIds],
  );

  const unreadCount = visibleClues.filter(
    (c) => !progress.readClueIds.includes(c.id),
  ).length;

  return (
    <div className="min-h-dvh">
      {showIntro && (
        <CaseIntroOverlay
          caseFile={caseFile}
          onEnter={() => {
            setShowIntro(false);
            onEnterScene();
          }}
        />
      )}

      {/* Top sticky case bar */}
      <header className="sticky top-0 z-30 bg-[var(--bg-desk)]/92 backdrop-blur-md border-b border-[var(--border-subtle)] pt-safe">
        <div className="max-w-4xl mx-auto px-3 pb-2.5 flex items-center justify-between gap-2">
          <button
            type="button"
            id="back-to-hub-btn"
            onClick={onBackToHub}
            className="w-10 h-10 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[var(--text-primary)] shrink-0"
            aria-label="Retour aux Archives"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 min-w-0 text-center">
            <div className="font-mono-label text-[10px] uppercase tracking-[0.12em] text-[var(--accent)] truncate">
              {caseFile.code} · <span className="hidden sm:inline">{universe.shortTitle} · </span>{caseFile.difficultyLabel}
            </div>
            <div className="font-display text-base sm:text-lg font-bold text-[var(--text-primary)] truncate leading-tight">
              {caseFile.title}
            </div>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <div
              className="min-h-[36px] px-2 rounded-full bg-[var(--crimson-soft)] border border-[var(--crimson)]/45 flex items-center gap-1 font-mono-label text-[11px] font-bold text-[#f5b4bc]"
              title="Contradictions découvertes"
            >
              <Zap className="w-3.5 h-3.5 text-[#ea6875]" />
              {progress.foundContradictionIds.length}/{caseFile.contradictions.length}
            </div>
            <button
              type="button"
              id="case-ambience-btn"
              onClick={onToggleAmbience}
              aria-label={ambienceEnabled ? 'Couper l’ambiance' : 'Activer l’ambiance'}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                ambienceEnabled
                  ? 'bg-[var(--accent-soft)] border-[var(--border-strong)] text-[var(--accent)]'
                  : 'bg-white/[0.05] border-transparent text-[var(--text-muted)]'
              }`}
            >
              <Music className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Couper les sons' : 'Activer les sons'}
              className="w-9 h-9 rounded-full bg-white/[0.05] hover:bg-white/[0.1] flex items-center justify-center text-[var(--text-secondary)]"
            >
              {soundEnabled ? (
                <Volume2 className="w-4 h-4" />
              ) : (
                <VolumeX className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      {showResolution ? (
        <ResolutionView
          caseFile={caseFile}
          progress={progress}
          newlyEarnedBadgeIds={newlyEarnedBadgeIds}
          nextCase={nextCase}
          onBackToHub={onBackToHub}
          onOpenNextCase={onOpenNextCase}
          onReplay={() => {
            onReplayCase();
            setShowResolution(false);
            setShowIntro(true);
            setActiveTab('briefing');
          }}
        />
      ) : (
        <main className="max-w-4xl mx-auto px-4 pt-5 pb-nav-safe">
          {/* TAB 1 — INTERACTIVE SCENE & BRIEFING */}
          {activeTab === 'briefing' && (
            <div className="space-y-5 panel-reveal">
              {progress.solvedAt && (
                <div className="archival-card rounded-xl p-3.5 flex items-center justify-between gap-3 border border-[#2e6f4e]/55 bg-[var(--solved-soft)]">
                  <span className="text-xs font-semibold text-[#b8efd2]">
                    Dossier déjà classé !
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowResolution(true)}
                    className="min-h-[38px] px-3 rounded-lg bg-[#2e6f4e] text-white text-xs font-semibold"
                  >
                    Voir le débriefing
                  </button>
                </div>
              )}

              <div className="space-y-1">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  {caseFile.location} · {caseFile.discipline}
                </p>
                <h1 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] leading-snug">
                  {caseFile.mysteryQuestion}
                </h1>
              </div>

              {/* Interactive Room Photo + Cluedo Floor Plan */}
              <SceneExplorer
                caseFile={caseFile}
                discoveredClueIds={[
                  ...progress.discoveredClueIds,
                  ...progress.readClueIds,
                ]}
                brokenSuspectIds={brokenSuspectIds}
                onInspectClue={(clue) => handleOpenClue(clue)}
                onJumpToSuspect={(suspectId) => {
                  setSelectedSuspectId(suspectId);
                  setActiveTab('suspects');
                }}
              />

              {/* Compact Briefing Dossier Sheet */}
              <details className="paper-sheet rounded-xl p-4 group" open={visibleClues.length === 0}>
                <summary className="list-none flex items-center justify-between gap-2 cursor-pointer">
                  <span className="font-mono-label text-[11px] font-bold uppercase tracking-[0.14em] paper-sheet-muted">
                    Notes du dossier · Lire l’intrigue
                  </span>
                  <span className="rubber-stamp text-[9px] text-[#8a2432]">
                    CONFIDENTIEL
                  </span>
                </summary>
                <div className="mt-3 pt-3 border-t border-black/15 space-y-2.5">
                  {caseFile.briefing.map((para, i) => (
                    <p key={i} className="text-sm leading-relaxed">
                      {para}
                    </p>
                  ))}
                  <div className="pt-2 border-t border-black/10 text-xs paper-sheet-muted font-medium">
                    <strong>Scène observée :</strong> {caseFile.sceneSummary}
                  </div>
                </div>
              </details>

              {/* Progress Checklist */}
              <section className="archival-card rounded-xl p-4 space-y-3">
                <h2 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  Avancement de l’enquête
                </h2>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <button
                    type="button"
                    onClick={() => handleTabChange('clues')}
                    className="rounded-lg bg-white/[0.04] hover:bg-white/[0.08] p-3 border border-[var(--border-subtle)]"
                  >
                    <div className="font-mono-label text-lg font-bold text-[var(--text-primary)]">
                      {visibleClues.length}/{caseFile.clues.length}
                    </div>
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      Indices trouvés
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTabChange('suspects')}
                    className="rounded-lg bg-white/[0.04] hover:bg-white/[0.08] p-3 border border-[var(--border-subtle)]"
                  >
                    <div className="font-mono-label text-lg font-bold text-[var(--text-primary)]">
                      {progress.foundContradictionIds.length}/
                      {caseFile.contradictions.length}
                    </div>
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      Alibis brisés
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleTabChange('accuse')}
                    className="rounded-lg bg-white/[0.04] hover:bg-white/[0.08] p-3 border border-[var(--border-subtle)]"
                  >
                    <div className="font-mono-label text-lg font-bold text-[var(--text-primary)]">
                      {caseFile.suspects.length}
                    </div>
                    <div className="text-[11px] text-[var(--text-secondary)]">
                      Suspects
                    </div>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleTabChange('suspects')}
                  className="w-full min-h-[46px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] font-bold text-sm flex items-center justify-center gap-2"
                >
                  <Users className="w-4 h-4" />
                  Interroger les suspects
                </button>
              </section>

              {/* Progressive Hints */}
              <section className="archival-card rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="w-4 h-4 text-[var(--accent)]" />
                    <h2 className="font-semibold text-sm text-[var(--text-primary)]">
                      Aide progressive
                    </h2>
                  </div>
                  <span className="font-mono-label text-[11px] text-[var(--text-muted)]">
                    {progress.hintsUsed}/3 révélés
                  </span>
                </div>

                {progress.hintsUsed > 0 && (
                  <div className="space-y-2">
                    {caseFile.hints.slice(0, progress.hintsUsed).map((h) => (
                      <div
                        key={h.level}
                        className="rounded-lg bg-[var(--accent-soft)] border border-[var(--border-strong)] p-3"
                      >
                        <div className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--accent)] mb-0.5">
                          Indice {h.level} · {h.label}
                        </div>
                        <p className="text-xs text-[var(--text-primary)] leading-relaxed">
                          {h.text}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

                {progress.hintsUsed < 3 && (
                  <button
                    type="button"
                    onClick={handleUnlockHint}
                    className="w-full min-h-[44px] rounded-xl border border-dashed border-[var(--border-strong)] text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent-soft)]"
                  >
                    Révéler l’indice {progress.hintsUsed + 1}/3
                    {progress.hintsUsed === 0
                      ? ' (plafonne le score à 2★)'
                      : ' (sans jamais te bloquer)'}
                  </button>
                )}
              </section>
            </div>
          )}

          {/* TAB 2 — CLUES */}
          {activeTab === 'clues' && (
            <div className="space-y-4 panel-reveal">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    Bureau des Indices
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Chaque objet trouvé sur la scène s’archive ici. Ouvre les bandes
                    audio, vidéos et expériences labo !
                  </p>
                </div>
                <span className="font-mono-label text-xs text-[var(--accent)] shrink-0">
                  {visibleClues.length}/{caseFile.clues.length}
                </span>
              </div>

              {undiscoveredRoomCount > 0 && (
                <button
                  type="button"
                  onClick={() => handleTabChange('briefing')}
                  className="w-full archival-card rounded-xl p-3.5 border border-dashed border-[var(--border-strong)] flex items-center justify-between gap-3 text-left hover:bg-white/[0.04]"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-10 h-10 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
                      <Camera className="w-5 h-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[var(--text-primary)]">
                        {undiscoveredRoomCount} objet{undiscoveredRoomCount > 1 ? 's' : ''} encore caché{undiscoveredRoomCount > 1 ? 's' : ''} dans la pièce
                      </p>
                      <p className="text-xs text-[var(--text-secondary)]">
                        Touche ici pour explorer la photo et récolter toutes les preuves.
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono-label text-[var(--accent)] shrink-0">
                    Fouiller →
                  </span>
                </button>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {visibleClues.map((clue) => {
                  const isRead = progress.readClueIds.includes(clue.id);
                  const isPinned = progress.pinnedClueIds.includes(clue.id);
                  const isNew = justUnlockedClueIds.includes(clue.id);

                  return (
                    <div
                      key={clue.id}
                      id={`clue-card-${clue.id}`}
                      className={`paper-sheet rounded-xl p-4 flex flex-col justify-between gap-3 transition-transform active:scale-[0.99] ${
                        isNew ? 'ring-2 ring-[var(--crimson)]' : ''
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => handleOpenClue(clue)}
                        className="text-left space-y-1.5 w-full"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono-label text-[11px] font-bold text-[#8a2432]">
                            {clue.code} · {ClueTypeLabel(clue.type)}
                          </span>
                          <div className="flex items-center gap-1.5">
                            {clue.media?.kind === 'audio' && (
                              <span className="px-1.5 py-0.5 rounded bg-[#1f1914] text-[#f5d07a] font-mono-label text-[9px] font-bold inline-flex items-center gap-0.5">
                                <Mic className="w-2.5 h-2.5" /> Audio
                              </span>
                            )}
                            {clue.media?.kind === 'video' && (
                              <span className="px-1.5 py-0.5 rounded bg-[#1f1914] text-[#9eeae3] font-mono-label text-[9px] font-bold inline-flex items-center gap-0.5">
                                <Video className="w-2.5 h-2.5" /> Vidéo
                              </span>
                            )}
                            {clue.media?.kind === 'lab' && (
                              <span className="px-1.5 py-0.5 rounded bg-[#8a2432] text-[#fff8f0] font-mono-label text-[9px] font-bold inline-flex items-center gap-0.5">
                                <FlaskConical className="w-2.5 h-2.5" /> Labo
                              </span>
                            )}
                            {isNew && (
                              <span className="px-1.5 py-0.5 rounded bg-[#a62639] text-[#fff8f0] font-mono-label text-[9px] font-bold">
                                NOUVEAU
                              </span>
                            )}
                            {isRead && (
                              <CheckCircle2 className="w-4 h-4 text-[#2e6f4e]" />
                            )}
                          </div>
                        </div>

                        <h3 className="font-display text-xl font-bold leading-snug">
                          {clue.title}
                        </h3>
                        <p className="text-xs paper-sheet-muted leading-relaxed">
                          {clue.summary}
                        </p>
                      </button>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-black/10">
                        <span className="font-mono-label text-[10px] px-2 py-0.5 rounded bg-black/8 paper-sheet-muted">
                          {clue.scientificTag}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleTogglePin(clue.id)}
                          className={`min-h-[36px] px-2.5 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors ${
                            isPinned
                              ? 'bg-[#a62639] text-white'
                              : 'bg-black/8 text-[#3c3126] hover:bg-black/14'
                          }`}
                        >
                          <Pin className="w-3.5 h-3.5" />
                          {isPinned ? 'Épinglé' : 'Épingler'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {lockedClueCount > 0 && (
                <div className="archival-card rounded-xl p-4 flex items-center gap-3 border border-dashed border-[var(--border-strong)]">
                  <div className="w-10 h-10 rounded-full bg-[var(--crimson-soft)] text-[#ea6875] flex items-center justify-center shrink-0">
                    <Lock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {lockedClueCount} pièce{lockedClueCount > 1 ? 's' : ''} encore
                      scellée{lockedClueCount > 1 ? 's' : ''}
                    </p>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Brise des alibis dans l’onglet <strong>Suspects</strong> pour
                      forcer la découverte de ces preuves cachées.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3 — SUSPECTS & CONFRONTATIONS */}
          {activeTab === 'suspects' && (
            <div className="space-y-4 panel-reveal">
              {!selectedSuspect ? (
                <>
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      Suspects &amp; Interrogatoires
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Touche un polaroid pour lire ses déclarations et opposer une
                      preuve à ses mensonges.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {caseFile.suspects.map((s) => {
                      const mark = progress.suspectMarks[s.id] ?? 'unknown';
                      const broken = brokenSuspectIds.has(s.id);
                      const hasPendingContra = caseFile.contradictions.some(
                        (c) =>
                          c.suspectId === s.id &&
                          !progress.foundContradictionIds.includes(c.id),
                      );

                      return (
                        <div key={s.id} className="space-y-1.5">
                          <button
                            type="button"
                            id={`suspect-card-${s.id}`}
                            onClick={() => {
                              playFolderOpen();
                              setSelectedSuspectId(s.id);
                            }}
                            className="w-full text-left transition-transform active:scale-[0.98]"
                          >
                            <SuspectPortrait
                              name={s.name}
                              codename={s.codename}
                              portrait={s.portrait}
                              mark={mark}
                              contradictionBroken={broken}
                            />
                          </button>

                          <div className="px-0.5 space-y-1">
                            <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                              {s.name}
                            </div>
                            <div className="text-[11px] text-[var(--text-muted)] truncate">
                              {s.role}
                            </div>
                            {hasPendingContra && (
                              <div className="text-[10px] font-mono-label text-[#e8b65a]">
                                À vérifier…
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <button
                    type="button"
                    onClick={() => setSelectedSuspectId(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)] min-h-[38px]"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Tous les suspects
                  </button>

                  {/* Suspect Dossier Header */}
                  <div className="archival-card rounded-2xl p-4 flex gap-4 items-start">
                    <div className="w-24 sm:w-28 shrink-0">
                      <SuspectPortrait
                        name={selectedSuspect.name}
                        codename={selectedSuspect.codename}
                        portrait={selectedSuspect.portrait}
                        mark={progress.suspectMarks[selectedSuspect.id] ?? 'unknown'}
                        contradictionBroken={brokenSuspectIds.has(selectedSuspect.id)}
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] leading-tight">
                        {selectedSuspect.name}
                      </h2>
                      <p className="text-xs font-mono-label text-[var(--accent)]">
                        {selectedSuspect.role} · {selectedSuspect.age} ans
                      </p>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {selectedSuspect.bio}
                      </p>
                    </div>
                  </div>

                  {/* Manual Elimination Status Toggle */}
                  <div className="archival-card rounded-xl p-3 space-y-2">
                    <span className="block font-mono-label text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      Ton avis sur ce suspect
                    </span>
                    <div className="grid grid-cols-4 gap-1.5">
                      {(
                        [
                          { id: 'unknown', label: '?' },
                          { id: 'cleared', label: 'Innocenté' },
                          { id: 'suspect', label: 'Suspect' },
                          { id: 'prime', label: 'Principal' },
                        ] as const
                      ).map((opt) => {
                        const active =
                          (progress.suspectMarks[selectedSuspect.id] ?? 'unknown') ===
                          opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              handleSetSuspectMark(selectedSuspect.id, opt.id)
                            }
                            className={`min-h-[40px] rounded-lg text-[11px] font-semibold border transition-colors ${
                              active
                                ? opt.id === 'cleared'
                                  ? 'bg-[#2e6f4e] border-[#2e6f4e] text-white'
                                  : opt.id === 'prime'
                                    ? 'bg-[#a62639] border-[#a62639] text-white'
                                    : 'bg-[var(--accent)] border-[var(--accent)] text-[var(--accent-ink)]'
                                : 'bg-white/[0.04] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Motive & Alibi */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="archival-card rounded-xl p-3.5 space-y-1">
                      <div className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--accent)]">
                        Mobile potentiel
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {selectedSuspect.motive}
                      </p>
                    </div>
                    <div className="archival-card rounded-xl p-3.5 space-y-1">
                      <div className="font-mono-label text-[10px] uppercase tracking-wider text-[var(--accent)]">
                        Alibi déclaré
                      </div>
                      <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                        {selectedSuspect.alibiSummary}
                      </p>
                    </div>
                  </div>

                  {/* Statements + Confront Button */}
                  <div className="space-y-3">
                    <h3 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      Déclarations à confronter
                    </h3>

                    {selectedSuspect.statements.map((st) => {
                      const brokenContra = caseFile.contradictions.find(
                        (c) =>
                          c.suspectId === selectedSuspect.id &&
                          c.statementId === st.id &&
                          progress.foundContradictionIds.includes(c.id),
                      );

                      return (
                        <div
                          key={st.id}
                          className={`paper-sheet rounded-xl p-4 space-y-3 ${
                            brokenContra ? 'ring-2 ring-[#a62639]' : ''
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono-label text-[10px] uppercase tracking-wider paper-sheet-muted">
                              {st.topic}
                            </span>
                            {brokenContra && (
                              <span className="rubber-stamp text-[9px] text-[#a62639]">
                                CONTRADICTION
                              </span>
                            )}
                          </div>

                          <p className="text-sm leading-relaxed italic">
                            « {st.text} »
                          </p>

                          {brokenContra ? (
                            <div className="rounded-lg bg-[#a62639]/12 border border-[#a62639]/35 p-3 space-y-1">
                              <div className="text-xs font-bold text-[#7f1626]">
                                Alibi brisé !
                              </div>
                              <p className="text-xs text-[#2b2019] leading-relaxed">
                                {brokenContra.explanation}
                              </p>
                            </div>
                          ) : (
                            <button
                              type="button"
                              id={`confront-btn-${st.id}`}
                              onClick={() => {
                                playPinClick();
                                setWrongFeedback(null);
                                setConfrontTarget({
                                  suspect: selectedSuspect,
                                  statementId: st.id,
                                  statementText: st.text,
                                });
                              }}
                              className="w-full min-h-[44px] rounded-xl wax-seal-btn text-xs font-bold tracking-wide flex items-center justify-center gap-2"
                            >
                              <Zap className="w-4 h-4" />
                              Opposer une preuve
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 4 — BOARD (RED THREADS + DEDUCTION GRID) */}
          {activeTab === 'board' && (
            <div className="space-y-4 panel-reveal">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)] whitespace-nowrap">
                  Tableau<span className="hidden sm:inline"> d’Intrigue</span>
                </h2>
                <div className="inline-flex shrink-0 rounded-xl bg-white/[0.06] p-1 border border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => {
                      playPinClick();
                      setBoardMode('threads');
                    }}
                    className={`min-h-[36px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1 ${
                      boardMode === 'threads'
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    <Network className="w-3.5 h-3.5 shrink-0" />
                    Fils
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playPinClick();
                      setBoardMode('grid');
                    }}
                    className={`min-h-[36px] px-2.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1 ${
                      boardMode === 'grid'
                        ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
                    Grille
                  </button>
                </div>
              </div>

              {boardMode === 'threads' ? (
                <div className="space-y-3">
                  <p className="text-xs text-[var(--text-secondary)]">
                    Les fils rouges relient chaque suspect aux preuves associées. Un
                    trait épais signale une contradiction déjà brisée !
                  </p>

                  {/* Responsive visual corkboard cards linked with SVG thread header */}
                  <div className="archival-card rounded-2xl p-4 space-y-3">
                    <div className="space-y-3">
                      {caseFile.suspects.map((s) => {
                        const mark = progress.suspectMarks[s.id] ?? 'unknown';
                        const linkedClues = visibleClues.filter((cl) =>
                          cl.relatedSuspectIds.includes(s.id),
                        );
                        const brokenClueIds = new Set(
                          caseFile.contradictions
                            .filter(
                              (ct) =>
                                ct.suspectId === s.id &&
                                progress.foundContradictionIds.includes(ct.id),
                            )
                            .map((ct) => ct.clueId),
                        );

                        return (
                          <div
                            key={s.id}
                            className={`rounded-xl p-3 border transition-opacity ${
                              mark === 'cleared'
                                ? 'opacity-50 bg-white/[0.015] border-[var(--border-subtle)]'
                                : brokenClueIds.size > 0
                                  ? 'bg-[var(--crimson-soft)] border-[var(--crimson)]/60'
                                  : 'bg-white/[0.03] border-[var(--border-subtle)]'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedSuspectId(s.id);
                                  setActiveTab('suspects');
                                }}
                                className="flex items-center gap-2.5 min-w-0 shrink-0 text-left"
                              >
                                <SuspectPortrait
                                  name={s.name}
                                  portrait={s.portrait}
                                  size="sm"
                                  mark={mark}
                                  contradictionBroken={brokenClueIds.size > 0}
                                />
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-[var(--text-primary)] truncate max-w-[115px]">
                                    {s.codename ?? s.name.split(' ').slice(-1)[0]}
                                  </div>
                                  <div className="text-[10px] text-[var(--text-muted)]">
                                    {linkedClues.length} lien
                                    {linkedClues.length > 1 ? 's' : ''}
                                  </div>
                                </div>
                              </button>

                              {/* Animated red thread SVG connector */}
                              <svg
                                className="w-6 sm:w-9 h-6 shrink-0 block"
                                viewBox="0 0 32 24"
                                aria-hidden="true"
                              >
                                <line
                                  x1="2"
                                  y1="12"
                                  x2="30"
                                  y2="12"
                                  stroke={
                                    brokenClueIds.size > 0
                                      ? '#e04f60'
                                      : mark === 'cleared'
                                        ? 'rgba(255,255,255,0.2)'
                                        : '#a62639'
                                  }
                                  strokeWidth={brokenClueIds.size > 0 ? 3 : 1.75}
                                  className="thread-line"
                                />
                                <circle cx="4" cy="12" r="3" fill="#c73549" />
                                <circle cx="28" cy="12" r="2.5" fill="#c89b3c" />
                              </svg>

                              <div className="flex-1 flex flex-wrap gap-1.5 justify-end">
                                {linkedClues.map((cl) => {
                                  const isBrokenLink = brokenClueIds.has(cl.id);
                                  const isPinned = progress.pinnedClueIds.includes(
                                    cl.id,
                                  );
                                  return (
                                    <button
                                      key={cl.id}
                                      type="button"
                                      onClick={() => handleOpenClue(cl)}
                                      className={`px-2 py-1.5 rounded-md font-mono-label text-[10px] font-semibold border transition-colors ${
                                        isBrokenLink
                                          ? 'bg-[#a62639] text-white border-[#f08b97]'
                                          : isPinned
                                            ? 'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]'
                                            : 'bg-black/35 text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                                      }`}
                                    >
                                      {isBrokenLink ? '💥 ' : isPinned ? '📌 ' : ''}
                                      {cl.code}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="text-xs text-[var(--text-secondary)]">
                    Touche une case pour faire défiler :{' '}
                    <span className="font-mono-label">✔</span> confirmé ·{' '}
                    <span className="font-mono-label">✖</span> écarté ·{' '}
                    <span className="font-mono-label">?</span> doute.
                  </p>

                  <div className="archival-card rounded-2xl p-3 overflow-x-auto">
                    <table className="w-full border-collapse min-w-[320px]">
                      <thead>
                        <tr>
                          <th className="text-left font-mono-label text-[10px] uppercase tracking-wider text-[var(--text-muted)] pb-2.5 pr-2">
                            Suspect
                          </th>
                          {caseFile.deductionCriteria.map((crit) => (
                            <th
                              key={crit.id}
                              title={crit.fullLabel}
                              className="text-center font-mono-label text-[10px] uppercase tracking-wider text-[var(--accent)] pb-2.5 px-1"
                            >
                              {crit.shortLabel}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {caseFile.suspects.map((s) => (
                          <tr
                            key={s.id}
                            className="border-t border-[var(--border-subtle)]"
                          >
                            <td className="py-2 pr-2 text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap">
                              {s.codename ?? s.name.split(' ').slice(-1)[0]}
                            </td>
                            {caseFile.deductionCriteria.map((crit) => {
                              const key = `${s.id}:${crit.id}`;
                              const val = progress.gridMarks[key] ?? 'unknown';
                              return (
                                <td key={crit.id} className="p-1 text-center">
                                  <button
                                    type="button"
                                    onClick={() => handleCycleGridCell(s.id, crit.id)}
                                    aria-label={`${s.name} — ${crit.fullLabel}`}
                                    className={`w-11 h-11 rounded-lg font-mono-label text-sm font-bold border transition-colors ${
                                      val === 'yes'
                                        ? 'bg-[#2e6f4e]/35 border-[#49a677] text-[#a7f0c9]'
                                        : val === 'no'
                                          ? 'bg-[#a62639]/30 border-[#d65b6c] text-[#f5b4bc]'
                                          : val === 'doubt'
                                            ? 'bg-[#b87c24]/30 border-[#e0a84a] text-[#fbe1aa]'
                                            : 'bg-white/[0.04] border-[var(--border-subtle)] text-[var(--text-muted)]'
                                    }`}
                                  >
                                    {val === 'yes'
                                      ? '✔'
                                      : val === 'no'
                                        ? '✖'
                                        : val === 'doubt'
                                          ? '?'
                                          : '—'}
                                  </button>
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Criteria legend */}
                  <div className="grid grid-cols-2 gap-2">
                    {caseFile.deductionCriteria.map((crit) => (
                      <div
                        key={crit.id}
                        className="rounded-lg bg-white/[0.03] px-3 py-2 border border-[var(--border-subtle)] text-[11px]"
                      >
                        <strong className="font-mono-label text-[var(--accent)]">
                          {crit.shortLabel} :
                        </strong>{' '}
                        <span className="text-[var(--text-secondary)]">
                          {crit.fullLabel}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 5 — ACCUSATION */}
          {activeTab === 'accuse' && (
            <div className="space-y-5 panel-reveal">
              <div>
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Accusation Finale
                </h2>
                <p className="text-xs text-[var(--text-secondary)]">
                  Assemble tes conclusions pour clore le dossier {caseFile.code}. En
                  cas d’erreur, nous te dirons combien de volets sont exacts sans
                  dévoiler la réponse.
                </p>
              </div>

              {accusationQuestions.map((q, idx) => {
                const selected = progress.draftAccusation[q.key];
                return (
                  <section
                    key={q.key}
                    className="archival-card rounded-2xl p-4 space-y-3"
                  >
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] font-mono-label text-xs font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                        {q.prompt}
                      </h3>
                    </div>

                    <div className="space-y-2">
                      {q.options.map((opt) => {
                        const isChosen = selected === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            id={`accuse-${q.key}-${opt.id}`}
                            onClick={() => handleSelectAccusation(q.key, opt.id)}
                            className={`w-full min-h-[46px] text-left rounded-xl px-3.5 py-2.5 border transition-colors ${
                              isChosen
                                ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--text-primary)]'
                                : 'bg-white/[0.03] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-white/[0.06]'
                            }`}
                          >
                            <div className="text-sm font-medium leading-snug">
                              {opt.label}
                            </div>
                            {opt.detail && (
                              <div className="text-[11px] text-[var(--text-muted)] mt-0.5">
                                {opt.detail}
                              </div>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </section>
                );
              })}

              {accusationError && (
                <div
                  role="alert"
                  className="rounded-xl p-3.5 bg-[var(--crimson-soft)] border border-[var(--crimson)]/60 flex items-start gap-2.5 contradiction-shake"
                >
                  <AlertTriangle className="w-5 h-5 text-[#ea6875] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#f9dfe2] leading-relaxed">
                    {accusationError}
                  </p>
                </div>
              )}

              <button
                type="button"
                id="submit-accusation-btn"
                onClick={handleSubmitAccusation}
                className="w-full min-h-[54px] rounded-xl wax-seal-btn font-bold text-sm tracking-wide flex items-center justify-center gap-2"
              >
                <Gavel className="w-5 h-5" />
                Sceller l’accusation finale
              </button>
            </div>
          )}
        </main>
      )}

      {/* Fixed Mobile Bottom Navigation */}
      {!showResolution && (
        <nav
          aria-label="Navigation d’enquête"
          className="fixed bottom-0 inset-x-0 z-30 bg-[var(--bg-desk)]/95 backdrop-blur-md border-t border-[var(--border-subtle)] pb-safe"
        >
          <div className="max-w-4xl mx-auto grid grid-cols-5">
            {(
              [
                {
                  id: 'briefing',
                  label: 'Scène',
                  icon: Search,
                  badge: undiscoveredRoomCount > 0 ? undiscoveredRoomCount : undefined,
                  badgeColor: 'bg-[var(--accent)] text-[var(--accent-ink)]',
                },
                {
                  id: 'clues',
                  label: 'Indices',
                  icon: FileText,
                  badge: unreadCount > 0 ? unreadCount : undefined,
                  badgeColor: 'bg-[#a62639] text-white',
                },
                { id: 'suspects', label: 'Suspects', icon: Users },
                { id: 'board', label: 'Tableau', icon: Network },
                { id: 'accuse', label: 'Accuser', icon: Gavel },
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  id={`tab-${item.id}`}
                  onClick={() => handleTabChange(item.id)}
                  className={`relative min-h-[54px] flex flex-col items-center justify-center gap-1 text-[10px] font-semibold transition-colors ${
                    active ? 'text-[var(--accent)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                  {'badge' in item && item.badge !== undefined && (
                    <span
                      className={`absolute top-1.5 right-[calc(50%-18px)] min-w-[16px] h-4 px-1 rounded-full text-[9px] font-mono-label font-bold flex items-center justify-center ${
                        'badgeColor' in item ? item.badgeColor : 'bg-[#a62639] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Clue Paper Reader & Multimedia Modal */}
      {selectedClue && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/78 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedClue.title}
        >
          <div className="paper-sheet w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl p-5 pb-safe max-h-[90dvh] overflow-y-auto overscroll-contain panel-reveal space-y-4">
            <div className="flex items-start justify-between gap-3 border-b border-black/15 pb-3">
              <div>
                <p className="font-mono-label text-[11px] font-bold uppercase tracking-wider text-[#8a2432]">
                  {selectedClue.code} · {ClueTypeLabel(selectedClue.type)}
                </p>
                <h3 className="font-display text-2xl font-bold leading-tight mt-0.5">
                  {selectedClue.title}
                </h3>
                <p className="text-xs paper-sheet-muted mt-0.5">
                  Source : {selectedClue.source}
                </p>
              </div>
              <button
                type="button"
                id="close-clue-modal-btn"
                onClick={() => setSelectedClue(null)}
                aria-label="Fermer la pièce"
                className="w-10 h-10 rounded-full bg-black/10 hover:bg-black/15 flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedClue.media && (
              <InteractiveEvidenceViewer media={selectedClue.media} />
            )}

            <div className="text-sm leading-relaxed whitespace-pre-line">
              {selectedClue.content}
            </div>

            <div className="rounded-xl bg-[#a62639]/10 border border-[#a62639]/30 p-3.5 space-y-1">
              <div className="font-mono-label text-[10px] font-bold uppercase tracking-wider text-[#8a2432] flex items-center gap-1.5">
                <FlaskConical className="w-3.5 h-3.5" />
                Fait clé · {selectedClue.scientificTag}
              </div>
              <p className="text-xs font-semibold leading-relaxed">
                {selectedClue.keyFact}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleTogglePin(selectedClue.id)}
                className={`flex-1 min-h-[46px] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 ${
                  progress.pinnedClueIds.includes(selectedClue.id)
                    ? 'bg-[#a62639] text-white'
                    : 'bg-black/12 text-[#23190f]'
                }`}
              >
                <Pin className="w-4 h-4" />
                {progress.pinnedClueIds.includes(selectedClue.id)
                  ? 'Épinglé au tableau'
                  : 'Épingler ce fait clé'}
              </button>
              <button
                type="button"
                onClick={() => setSelectedClue(null)}
                className="min-h-[46px] px-5 rounded-xl bg-[#1f1914] text-[#f4ecd8] text-xs font-bold"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confrontation Evidence Picker Sheet */}
      {confrontTarget && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/78 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Opposer une preuve"
        >
          <div className="archival-card w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl p-5 pb-safe max-h-[88dvh] overflow-y-auto overscroll-contain panel-reveal space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#ea6875]">
                  Confrontation · {confrontTarget.suspect.name}
                </p>
                <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Quelle preuve contredit ceci ?
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setConfrontTarget(null)}
                aria-label="Annuler"
                className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-[var(--text-secondary)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="paper-sheet rounded-xl p-3.5 text-xs italic leading-relaxed">
              « {confrontTarget.statementText} »
            </div>

            {wrongFeedback && (
              <div
                role="alert"
                className="rounded-xl p-3 bg-[var(--crimson-soft)] border border-[var(--crimson)]/60 flex items-start gap-2 contradiction-shake"
              >
                <AlertTriangle className="w-4 h-4 text-[#ea6875] shrink-0 mt-0.5" />
                <p className="text-xs text-[#f9dfe2] leading-relaxed">
                  {wrongFeedback}
                </p>
              </div>
            )}

            {undiscoveredRoomCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  setConfrontTarget(null);
                  setActiveTab('briefing');
                }}
                className="w-full rounded-xl p-2.5 bg-[var(--accent-soft)] border border-[var(--border-strong)] text-xs font-semibold text-[var(--accent)] flex items-center justify-center gap-1.5"
              >
                <Camera className="w-4 h-4" />
                Il reste {undiscoveredRoomCount} objet{undiscoveredRoomCount > 1 ? 's' : ''} à trouver dans la pièce
              </button>
            )}

            <div className="space-y-2">
              {visibleClues.map((cl) => (
                <button
                  key={cl.id}
                  type="button"
                  id={`present-clue-${cl.id}`}
                  onClick={() => handlePresentClue(cl.id)}
                  className="w-full text-left rounded-xl p-3 bg-white/[0.04] hover:bg-white/[0.09] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-label text-[11px] font-bold text-[var(--accent)]">
                      {cl.code} · {cl.title}
                    </span>
                    <span className="text-[10px] font-mono-label text-[var(--text-muted)]">
                      {cl.scientificTag}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] mt-1">
                    {cl.keyFact}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Dramatic Contradiction Reveal Overlay */}
      {contraReveal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={contraReveal.contradiction.dramaticCallout}
        >
          <div className="archival-card w-full max-w-md rounded-2xl p-6 text-center space-y-4 border-2 border-[#c73549] contradiction-shake">
            <div className="flex justify-center">
              <span className="rubber-stamp stamp-in text-lg px-4 py-1.5 bg-[#a62639] text-[#fbf5ef] border-[#f4ecd8]">
                <Zap className="w-5 h-5" />
                {contraReveal.contradiction.dramaticCallout}
              </span>
            </div>

            <p className="text-sm text-[var(--text-primary)] leading-relaxed">
              {contraReveal.contradiction.explanation}
            </p>

            <div className="paper-sheet rounded-xl p-3.5 text-left space-y-1">
              <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#8a2432]">
                Réaction de {contraReveal.suspectName}
              </div>
              <p className="text-xs italic leading-relaxed">
                {contraReveal.contradiction.suspectReaction}
              </p>
            </div>

            {contraReveal.unlockedClue && (
              <div className="rounded-xl p-3 bg-[var(--accent-soft)] border border-[var(--border-strong)] flex items-center gap-2.5 text-left">
                <Sparkles className="w-5 h-5 text-[var(--accent)] shrink-0" />
                <div className="text-xs text-[var(--text-primary)]">
                  <strong>Nouvelle pièce débloquée !</strong>
                  <div className="text-[var(--text-secondary)]">
                    {contraReveal.unlockedClue.code} · {contraReveal.unlockedClue.title}
                  </div>
                </div>
              </div>
            )}

            <button
              type="button"
              id="close-contradiction-btn"
              onClick={() => {
                const unlock = contraReveal.unlockedClue;
                setContraReveal(null);
                if (unlock) {
                  setSelectedSuspectId(null);
                  setActiveTab('clues');
                }
              }}
              className="w-full min-h-[48px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] font-bold text-sm"
            >
              {contraReveal.unlockedClue
                ? 'Découvrir la nouvelle preuve'
                : 'Continuer l’enquête'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
