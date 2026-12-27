import {
  ArrowRight,
  Award,
  BookOpen,
  Check,
  Copy,
  Home,
  RotateCcw,
  Share2,
  Star,
} from 'lucide-react';
import { useState } from 'react';
import { BADGE_DEFS } from '../data/universes';
import type { CaseFile, CaseProgress } from '../types/game';
import { buildSpoilerFreeShareText } from '../utils/gameEngine';

interface ResolutionViewProps {
  caseFile: CaseFile;
  progress: CaseProgress;
  newlyEarnedBadgeIds: string[];
  nextCase?: CaseFile;
  onBackToHub: () => void;
  onOpenNextCase?: () => void;
  onReplay: () => void;
}

export function ResolutionView({
  caseFile,
  progress,
  newlyEarnedBadgeIds,
  nextCase,
  onBackToHub,
  onOpenNextCase,
  onReplay,
}: ResolutionViewProps) {
  const [copied, setCopied] = useState(false);

  const earnedStars = Math.max(1, progress.bestStars || progress.stars || 1);
  const shareText = buildSpoilerFreeShareText(caseFile, progress);
  const newBadges = BADGE_DEFS.filter((b) => newlyEarnedBadgeIds.includes(b.id));

  const handleShare = async () => {
    try {
      if (typeof navigator !== 'undefined' && navigator.share) {
        await navigator.share({
          title: `Archives Secrètes — Dossier ${caseFile.code}`,
          text: shareText,
        });
        setCopied(true);
        setTimeout(() => setCopied(false), 2600);
        return;
      }
    } catch {
      // User cancelled share sheet or share unsupported — fallback to clipboard
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback textarea copy
      const ta = document.createElement('textarea');
      ta.value = shareText;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  };

  return (
    <main className="max-w-2xl mx-auto px-4 pt-6 pb-12 space-y-6 panel-reveal">
      {/* Celebratory Case Closed Header */}
      <div className="archival-card rounded-2xl p-6 text-center space-y-4">
        <div className="flex justify-center">
          <span className="rubber-stamp stamp-in text-sm text-[#5dc08d] px-4 py-1.5">
            AFFAIRE CLASSÉE · {caseFile.code}
          </span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] leading-tight">
          {caseFile.title}
        </h1>

        <div className="flex items-center justify-center gap-2 py-1" aria-label={`${earnedStars} étoiles sur 3`}>
          {[1, 2, 3].map((n) => (
            <Star
              key={n}
              className={`w-9 h-9 transition-transform ${
                n <= earnedStars
                  ? 'fill-[#d4a843] text-[#d4a843] scale-105'
                  : 'text-white/15'
              }`}
            />
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--border-subtle)] text-center">
          <div>
            <div className="font-mono-label text-lg font-bold text-[var(--text-primary)]">
              {progress.foundContradictionIds.length}/{caseFile.contradictions.length}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">Alibis brisés</div>
          </div>
          <div>
            <div className="font-mono-label text-lg font-bold text-[var(--text-primary)]">
              {progress.hintsUsed}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">
              Indice{progress.hintsUsed > 1 ? 's' : ''} utilisé
              {progress.hintsUsed > 1 ? 's' : ''}
            </div>
          </div>
          <div>
            <div className="font-mono-label text-lg font-bold text-[var(--text-primary)]">
              {progress.wrongAccusations === 0
                ? '1er coup'
                : `${progress.wrongAccusations + 1} essais`}
            </div>
            <div className="text-[11px] text-[var(--text-muted)]">Accusation</div>
          </div>
        </div>
      </div>

      {/* Narrative Dénouement */}
      <section className="paper-sheet rounded-xl p-5 space-y-2.5">
        <div className="font-mono-label text-[11px] uppercase tracking-[0.14em] paper-sheet-muted">
          Dénouement du Dossier
        </div>
        <h2 className="font-display text-2xl font-bold leading-tight">
          Ce qui s’est vraiment passé
        </h2>
        <p className="text-sm leading-relaxed">{caseFile.resolutionNarrative}</p>
      </section>

      {/* Real History & Science Card */}
      <section className="archival-card rounded-2xl p-5 space-y-3.5 border border-[var(--border-strong)]">
        <div className="flex items-start gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
              Le Vrai dans l’Histoire &amp; la Science
            </p>
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] leading-tight">
              {caseFile.factSheet.title}
            </h2>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {caseFile.factSheet.discipline}
            </p>
          </div>
        </div>

        <ul className="space-y-2.5">
          {caseFile.factSheet.realFacts.map((fact, idx) => (
            <li
              key={idx}
              className="text-sm text-[var(--text-secondary)] leading-relaxed flex gap-2.5"
            >
              <span className="font-mono-label text-xs text-[var(--accent)] mt-0.5 shrink-0">
                0{idx + 1}.
              </span>
              <span>{fact}</span>
            </li>
          ))}
        </ul>

        <div className="rounded-xl bg-[var(--accent-soft)] p-3.5 border border-[var(--border-strong)]">
          <p className="text-xs font-mono-label uppercase tracking-wider text-[var(--accent)] mb-1">
            À retenir
          </p>
          <p className="text-sm font-medium text-[var(--text-primary)] leading-snug">
            {caseFile.factSheet.keyTakeaway}
          </p>
        </div>

        <p className="text-[11px] font-mono-label text-[var(--text-muted)]">
          Source historique : {caseFile.factSheet.historicalReference}
        </p>
      </section>

      {/* Newly Unlocked Badges */}
      {newBadges.length > 0 && (
        <section className="archival-card rounded-xl p-4 space-y-2.5">
          <div className="flex items-center gap-2 font-mono-label text-xs uppercase tracking-wider text-[var(--accent)]">
            <Award className="w-4 h-4" />
            Nouveau{newBadges.length > 1 ? 'x' : ''} badge
            {newBadges.length > 1 ? 's' : ''} débloqué
            {newBadges.length > 1 ? 's' : ''} !
          </div>
          <div className="space-y-2">
            {newBadges.map((b) => (
              <div
                key={b.id}
                className="flex items-center gap-3 rounded-lg bg-[var(--accent-soft)] p-2.5 border border-[var(--border-strong)]"
              >
                <span
                  className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
                  style={{ backgroundColor: b.accent, color: '#17120c' }}
                >
                  <Award className="w-4 h-4" />
                </span>
                <div>
                  <div className="text-sm font-semibold text-[var(--text-primary)]">
                    {b.title}
                  </div>
                  <div className="text-xs text-[var(--text-secondary)]">
                    {b.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Spoiler-free share card */}
      <section className="archival-card rounded-xl p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-label text-xs uppercase tracking-wider text-[var(--text-muted)]">
            Partage sans spoiler
          </span>
          <span className="text-[11px] text-[var(--text-muted)]">
            Aucun nom révélé
          </span>
        </div>
        <pre className="whitespace-pre-wrap font-mono-label text-xs bg-black/35 rounded-lg p-3 text-[var(--text-secondary)] border border-[var(--border-subtle)]">
          {shareText}
        </pre>
        <button
          type="button"
          id="share-result-btn"
          onClick={() => void handleShare()}
          className="w-full min-h-[48px] rounded-xl bg-[var(--accent)] text-[var(--accent-ink)] font-bold text-sm flex items-center justify-center gap-2 transition-transform active:scale-[0.99]"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4" />
              Carte copiée ! Envoie-la à ta sœur
            </>
          ) : typeof navigator !== 'undefined' && 'share' in navigator ? (
            <>
              <Share2 className="w-4 h-4" />
              Partager mon résultat
            </>
          ) : (
            <>
              <Copy className="w-4 h-4" />
              Copier mon résultat
            </>
          )}
        </button>
      </section>

      {/* Navigation Actions */}
      <div className="flex flex-col sm:flex-row gap-2.5">
        {nextCase && onOpenNextCase && (
          <button
            type="button"
            onClick={onOpenNextCase}
            className="flex-1 min-h-[48px] rounded-xl wax-seal-btn font-semibold text-sm flex items-center justify-center gap-2"
          >
            Enquête suivante ({nextCase.code})
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
        <button
          type="button"
          onClick={onBackToHub}
          className="flex-1 min-h-[48px] rounded-xl bg-white/10 hover:bg-white/15 text-[var(--text-primary)] font-semibold text-sm flex items-center justify-center gap-2"
        >
          <Home className="w-4 h-4" />
          Retour aux Archives
        </button>
      </div>

      <div className="text-center">
        <button
          type="button"
          onClick={onReplay}
          className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--text-secondary)] py-2 px-3"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Rejouer cette enquête depuis zéro
        </button>
      </div>
    </main>
  );
}
