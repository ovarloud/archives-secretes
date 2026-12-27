import {
  Award,
  Clock,
  Compass,
  Crown,
  Download,
  FlaskConical,
  Moon,
  Music,
  Radio,
  Shield,
  Star,
  Vault,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { useState } from 'react';
import { BADGE_DEFS, UNIVERSES, UNIVERSE_MAP } from '../data/universes';
import type {
  BadgeDef,
  CaseFile,
  DifficultyLevel,
  PlayerProfile,
  UniverseId,
} from '../types/game';
import { computeEarnedBadges, getPlayerRank } from '../utils/gameEngine';
import { SealIconGlyph } from './ProfileModal';

function BadgeGlyph({ icon }: { icon: BadgeDef['icon'] }) {
  switch (icon) {
    case 'zap':
      return <Zap className="w-5 h-5" />;
    case 'star':
      return <Star className="w-5 h-5" />;
    case 'flask':
      return <FlaskConical className="w-5 h-5" />;
    case 'moon':
      return <Moon className="w-5 h-5" />;
    case 'radio':
      return <Radio className="w-5 h-5" />;
    case 'vault':
      return <Vault className="w-5 h-5" />;
    case 'crown':
      return <Crown className="w-5 h-5" />;
    case 'shield':
      return <Shield className="w-5 h-5" />;
    case 'compass':
    default:
      return <Compass className="w-5 h-5" />;
  }
}

interface HubViewProps {
  allCases: CaseFile[];
  profile: PlayerProfile;
  soundEnabled: boolean;
  ambienceEnabled: boolean;
  isStandalone: boolean;
  canOneTapInstall: boolean;
  onToggleSound: () => void;
  onToggleAmbience: () => void;
  onOpenProfileModal: () => void;
  onOpenInstallModal: () => void;
  onQuickInstall: () => void;
  onOpenCase: (caseFile: CaseFile) => void;
}

export function HubView({
  allCases,
  profile,
  soundEnabled,
  ambienceEnabled,
  isStandalone,
  canOneTapInstall,
  onToggleSound,
  onToggleAmbience,
  onOpenProfileModal,
  onOpenInstallModal,
  onQuickInstall,
  onOpenCase,
}: HubViewProps) {
  const [universeFilter, setUniverseFilter] = useState<'all' | UniverseId>('all');
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | DifficultyLevel>('all');
  const [showBadges, setShowBadges] = useState(false);

  const solvedCount = allCases.filter(
    (c) => Boolean(profile.progressByCase[c.id]?.solvedAt),
  ).length;
  const totalStars = allCases.reduce(
    (sum, c) => sum + (profile.progressByCase[c.id]?.bestStars ?? 0),
  0);
  const rank = getPlayerRank(solvedCount, totalStars);
  const earnedBadgeIds = computeEarnedBadges(allCases, profile.progressByCase);

  const filteredCases = allCases.filter((c) => {
    if (universeFilter !== 'all' && c.universeId !== universeFilter) return false;
    if (difficultyFilter !== 'all' && c.difficulty !== difficultyFilter) return false;
    return true;
  });

  return (
    <div className="min-h-dvh pb-safe">
      {/* Compact archival header */}
      <header className="sticky top-0 z-30 bg-[#12100e]/90 backdrop-blur-md border-b border-[var(--border-subtle)] pt-safe">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 pb-3 flex items-center justify-between gap-1.5 sm:gap-2">
          <button
            type="button"
            id="open-profile-btn"
            onClick={onOpenProfileModal}
            className="flex items-center gap-2 min-h-[42px] pr-2.5 sm:pr-3 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-[var(--border-subtle)] transition-colors min-w-0 shrink"
          >
            <span
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#fbf5ef] shrink-0"
              style={{ backgroundColor: profile.sealColor }}
            >
              <SealIconGlyph icon={profile.sealIcon} className="w-4 h-4" />
            </span>
            <span className="text-left leading-tight min-w-0">
              <span className="block text-xs sm:text-sm font-semibold text-[var(--text-primary)] max-w-[82px] sm:max-w-[120px] truncate">
                {profile.name}
              </span>
              <span className="block font-mono-label text-[9px] sm:text-[10px] text-[var(--accent)] max-w-[82px] sm:max-w-none truncate">
                {rank}
              </span>
            </span>
          </button>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
            <button
              type="button"
              id="open-badges-btn"
              onClick={() => setShowBadges(true)}
              aria-label="Badges et récompenses"
              className="min-h-[38px] sm:min-h-[42px] px-2 sm:px-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-[var(--border-subtle)] flex items-center gap-1 text-[11px] sm:text-xs font-medium text-[var(--text-primary)] shrink-0"
            >
              <Award className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)] shrink-0" />
              <span className="font-mono-label">
                {earnedBadgeIds.length}/{BADGE_DEFS.length}
              </span>
            </button>

            {!isStandalone && (
              <button
                type="button"
                id="open-install-btn"
                onClick={onQuickInstall}
                aria-label="Installer l’application"
                title="Installer l’application"
                className="min-h-[38px] sm:min-h-[42px] min-w-[38px] px-2 sm:px-3 rounded-full bg-[var(--accent-soft)] hover:bg-[var(--accent)]/25 border border-[var(--border-strong)] flex items-center justify-center gap-1 text-xs font-semibold text-[var(--accent)] shrink-0"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">Installer</span>
              </button>
            )}

            <button
              type="button"
              id="hub-ambience-btn"
              onClick={onToggleAmbience}
              aria-label={ambienceEnabled ? 'Couper l’ambiance' : 'Activer l’ambiance'}
              title={ambienceEnabled ? 'Ambiance activée' : 'Ambiance coupée'}
              className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full border flex items-center justify-center shrink-0 transition-colors ${
                ambienceEnabled
                  ? 'bg-[var(--accent-soft)] border-[var(--border-strong)] text-[var(--accent)]'
                  : 'bg-white/[0.04] border-[var(--border-subtle)] text-[var(--text-muted)]'
              }`}
            >
              <Music className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Couper les sons' : 'Activer les sons'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] shrink-0"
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

      <main className="max-w-5xl mx-auto px-4 pt-6 pb-10 space-y-7">
        {/* Hero Masthead */}
        <section className="space-y-3">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[var(--accent)]">
            Salle des Archives · {solvedCount}/9 Dossiers Classés · {totalStars}/27 ★
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold leading-[1.04] text-[var(--text-primary)]">
            Archives Secrètes
          </h1>
          <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Inspecte les pièces à conviction, repère la faille scientifique ou historique
            et brise les alibis par contradiction. Chaque enquête mêle vraie science et
            ambiance de tes séries cultes.
          </p>

          {!isStandalone && (
            <div className="pt-1 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                id="hero-install-btn"
                onClick={onQuickInstall}
                className="min-h-[48px] px-5 rounded-xl wax-seal-btn text-sm font-bold flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4 shrink-0" />
                Installer l’application
              </button>
              {canOneTapInstall ? (
                <button
                  type="button"
                  onClick={onOpenInstallModal}
                  className="min-h-[44px] px-3 rounded-xl text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] underline underline-offset-4"
                >
                  Comment installer ?
                </button>
              ) : (
                <span className="text-xs text-[var(--text-muted)]">
                  iPhone &amp; Android · Jouable hors-ligne
                </span>
              )}
            </div>
          )}
        </section>

        {/* Universe Showcase Cards (filters) */}
        <section aria-label="Filtrer par univers" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="font-mono-label text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
              3 Univers d’enquêtes
            </h2>
            {universeFilter !== 'all' && (
              <button
                type="button"
                onClick={() => setUniverseFilter('all')}
                className="text-xs font-medium text-[var(--accent)] hover:underline"
              >
                Voir tout
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {UNIVERSES.map((u) => {
              const uCases = allCases.filter((c) => c.universeId === u.id);
              const uSolved = uCases.filter(
                (c) => Boolean(profile.progressByCase[c.id]?.solvedAt),
              ).length;
              const active = universeFilter === u.id;

              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() =>
                    setUniverseFilter((prev) => (prev === u.id ? 'all' : u.id))
                  }
                  className={`group relative overflow-hidden rounded-xl text-left transition-all duration-200 border ${
                    active
                      ? 'border-[var(--accent)] ring-1 ring-[var(--accent)]/60'
                      : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                  style={{ minHeight: '140px' }}
                >
                  <img
                    src={u.artworkPath}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(14,12,10,0.22) 0%, rgba(14,12,10,0.88) 72%, rgba(14,12,10,0.96) 100%)',
                    }}
                  />
                  <div className="relative z-10 p-3.5 h-full flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="font-mono-label text-[10px] uppercase tracking-[0.12em] px-2 py-0.5 rounded bg-black/60 text-[#f5efe2]"
                        style={{ borderLeft: `2px solid ${u.accentHex}` }}
                      >
                        {u.periodLabel}
                      </span>
                      <span className="font-mono-label text-[11px] font-semibold text-[#f5efe2] bg-black/55 px-2 py-0.5 rounded">
                        {uSolved}/{uCases.length}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-xl font-bold text-[#f7f2e7] leading-tight">
                        {u.title}
                      </h3>
                      <p className="text-[11px] text-[#d6cbb7] mt-0.5 leading-snug">
                        {u.inspiration}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Difficulty Filter Pills */}
        <section className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'all', label: 'Tous (9)' },
              { id: 1, label: '◆ Apprentie' },
              { id: 2, label: '◆◆ Détective' },
              { id: 3, label: '◆◆◆ Maître' },
            ] as const
          ).map((item) => {
            const active = difficultyFilter === item.id;
            return (
              <button
                key={String(item.id)}
                type="button"
                onClick={() => setDifficultyFilter(item.id)}
                className={`min-h-[40px] px-3.5 rounded-full text-xs font-semibold whitespace-nowrap border transition-colors ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                    : 'bg-white/[0.04] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:bg-white/[0.08]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </section>

        {/* Case Folder Grid */}
        <section aria-label="Liste des dossiers" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
            {filteredCases.map((caseFile) => {
              const u = UNIVERSE_MAP[caseFile.universeId];
              const prog = profile.progressByCase[caseFile.id];
              const isSolved = Boolean(prog?.solvedAt);
              const isStarted =
                Boolean(prog) &&
                !isSolved &&
                (prog.readClueIds.length > 0 ||
                  prog.foundContradictionIds.length > 0 ||
                  Object.keys(prog.suspectMarks).length > 0);
              const bestStars = prog?.bestStars ?? 0;

              return (
                <button
                  key={caseFile.id}
                  type="button"
                  id={`case-card-${caseFile.id}`}
                  onClick={() => onOpenCase(caseFile)}
                  className="archival-card dossier-tab rounded-b-xl rounded-tr-xl text-left p-4 flex flex-col justify-between gap-3.5 transition-transform duration-150 hover:-translate-y-0.5 active:scale-[0.99]"
                >
                  <div className="space-y-2.5 w-full">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2">
                          <span
                            className="font-mono-label text-[11px] font-semibold"
                            style={{ color: u.accentHex }}
                          >
                            DOSSIER {caseFile.code}
                          </span>
                          <span className="text-[11px] text-[var(--text-muted)]">·</span>
                          <span className="font-mono-label text-[11px] text-[var(--text-secondary)]">
                            {caseFile.difficultyLabel}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl font-bold text-[var(--text-primary)] leading-snug mt-1">
                          {caseFile.title}
                        </h3>
                      </div>

                      {isSolved ? (
                        <span className="rubber-stamp text-[9px] text-[#5dc08d] shrink-0 mt-1">
                          CLASSÉ
                        </span>
                      ) : isStarted ? (
                        <span className="rubber-stamp text-[9px] text-[#e0b25a] shrink-0 mt-1">
                          EN COURS
                        </span>
                      ) : (
                        <span className="rubber-stamp text-[9px] text-[#d96070] shrink-0 mt-1">
                          SCELLÉ
                        </span>
                      )}
                    </div>

                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                      {caseFile.mysteryQuestion}
                    </p>
                  </div>

                  <div className="w-full pt-3 border-t border-[var(--border-subtle)] space-y-2">
                    <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                      <span className="truncate pr-2">{caseFile.discipline}</span>
                      <span className="flex items-center gap-1 shrink-0 font-mono-label">
                        <Clock className="w-3.5 h-3.5" />
                        {caseFile.estimatedMinutes}m
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span
                        className="text-[11px] font-medium"
                        style={{ color: u.accentHex }}
                      >
                        {u.shortTitle} · {caseFile.suspects.length} suspects
                      </span>
                      <span className="flex items-center gap-0.5">
                        {[1, 2, 3].map((n) => (
                          <Star
                            key={n}
                            className={`w-3.5 h-3.5 ${
                              isSolved && n <= bestStars
                                ? 'fill-[#d4a843] text-[#d4a843]'
                                : 'text-white/20'
                            }`}
                          />
                        ))}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Compact Install Banner for Mobile Web */}
        {!isStandalone && (
          <section className="archival-card rounded-xl p-4 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="font-semibold text-sm text-[var(--text-primary)]">
                Jouer hors-ligne sur iPhone &amp; Android
              </p>
              <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                Ajoute Archives Secrètes à ton écran d’accueil en 3 gestes.
              </p>
            </div>
            <button
              type="button"
              onClick={onQuickInstall}
              className="min-h-[44px] px-4 rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold shrink-0"
            >
              Installer
            </button>
          </section>
        )}
      </main>

      {/* Badges Modal */}
      {showBadges && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Tableau des badges"
        >
          <div className="archival-card w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl p-5 pb-safe max-h-[85dvh] overflow-y-auto overscroll-contain panel-reveal">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                  Palmarès · {earnedBadgeIds.length}/{BADGE_DEFS.length}
                </p>
                <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                  Badges d’Enquêtrice
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setShowBadges(false)}
                aria-label="Fermer les badges"
                className="w-11 h-11 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-[var(--text-secondary)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {BADGE_DEFS.map((b) => {
                const unlocked = earnedBadgeIds.includes(b.id);
                return (
                  <div
                    key={b.id}
                    className={`rounded-xl p-3 flex items-start gap-3 border ${
                      unlocked
                        ? 'bg-[var(--accent-soft)] border-[var(--border-strong)]'
                        : 'bg-white/[0.02] border-[var(--border-subtle)] opacity-55'
                    }`}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: unlocked ? b.accent : 'rgba(255,255,255,0.08)',
                        color: unlocked ? '#17120c' : '#9a8d78',
                      }}
                    >
                      <BadgeGlyph icon={b.icon} />
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-[var(--text-primary)] leading-tight">
                        {b.title}
                      </div>
                      <p className="text-[11px] text-[var(--text-secondary)] mt-0.5 leading-snug">
                        {b.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
