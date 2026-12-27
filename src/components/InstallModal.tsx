import { CheckCircle2, Download, PlusSquare, Share, Smartphone, X } from 'lucide-react';

export interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface InstallModalProps {
  deferredPrompt: BeforeInstallPromptEvent | null;
  isStandalone: boolean;
  onTriggerInstall: () => Promise<void>;
  onClose: () => void;
}

export function InstallModal({
  deferredPrompt,
  isStandalone,
  onTriggerInstall,
  onClose,
}: InstallModalProps) {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isIos = /iPad|iPhone|iPod/.test(ua);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Installer Archives Secrètes"
    >
      <div className="archival-card w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-5 pb-safe max-h-[90dvh] overflow-y-auto overscroll-contain panel-reveal">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
              Application Hors-Ligne
            </p>
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mt-0.5">
              Installer sur ton téléphone
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="w-11 h-11 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-[var(--text-secondary)]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isStandalone ? (
          <div className="rounded-xl p-4 bg-[var(--solved-soft)] border border-[#2e6f4e]/50 flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-[#5dc08d] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-[var(--text-primary)]">
                Déjà installée !
              </p>
              <p className="text-sm text-[var(--text-secondary)] mt-1">
                Archives Secrètes tourne en plein écran et fonctionne même sans
                connexion internet.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {deferredPrompt && (
              <button
                type="button"
                onClick={() => void onTriggerInstall()}
                className="w-full min-h-[50px] rounded-xl wax-seal-btn font-semibold text-sm flex items-center justify-center gap-2"
              >
                <Download className="w-5 h-5" />
                Installer l’application maintenant
              </button>
            )}

            <div
              className={`rounded-xl p-4 border ${
                isIos
                  ? 'bg-[var(--accent-soft)] border-[var(--border-strong)]'
                  : 'bg-white/[0.03] border-[var(--border-subtle)]'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-sm text-[var(--text-primary)] mb-2">
                <Smartphone className="w-4 h-4 text-[var(--accent)]" />
                Sur iPhone / iPad (Safari)
              </div>
              <ol className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-white/10 text-xs font-mono-label flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span>
                    Touche le bouton <Share className="w-3.5 h-3.5 inline mx-0.5" />{' '}
                    <strong>Partager</strong> en bas de Safari.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-white/10 text-xs font-mono-label flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span>
                    Choisis{' '}
                    <strong>
                      <PlusSquare className="w-3.5 h-3.5 inline mx-0.5" /> Sur l’écran
                      d’accueil
                    </strong>
                    .
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-white/10 text-xs font-mono-label flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span>
                    Valide avec <strong>Ajouter</strong> : l’icône scellée apparaît sur
                    ton écran !
                  </span>
                </li>
              </ol>
            </div>

            <div
              className={`rounded-xl p-4 border ${
                !isIos && !deferredPrompt
                  ? 'bg-[var(--accent-soft)] border-[var(--border-strong)]'
                  : 'bg-white/[0.03] border-[var(--border-subtle)]'
              }`}
            >
              <div className="flex items-center gap-2 font-semibold text-sm text-[var(--text-primary)] mb-2">
                <Download className="w-4 h-4 text-[var(--accent)]" />
                Sur Android (Chrome)
              </div>
              <ol className="space-y-2 text-sm text-[var(--text-secondary)]">
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-white/10 text-xs font-mono-label flex items-center justify-center shrink-0">
                    1
                  </span>
                  <span>Ouvre le menu <strong>⋮</strong> en haut à droite de Chrome.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-white/10 text-xs font-mono-label flex items-center justify-center shrink-0">
                    2
                  </span>
                  <span>
                    Touche <strong>Installer l’application</strong> ou{' '}
                    <strong>Ajouter à l’écran d’accueil</strong>.
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-white/10 text-xs font-mono-label flex items-center justify-center shrink-0">
                    3
                  </span>
                  <span>Joue ensuite en plein écran, même en mode avion !</span>
                </li>
              </ol>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
