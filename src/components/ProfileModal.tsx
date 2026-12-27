import {
  Compass,
  Eye,
  Feather,
  FlaskConical,
  KeyRound,
  Plus,
  Shield,
  Trash2,
  X,
} from 'lucide-react';
import { useState } from 'react';
import type { PlayerProfile } from '../types/game';
import { SEAL_COLORS, SEAL_ICONS } from '../utils/storage';

export function SealIconGlyph({
  icon,
  className = 'w-4 h-4',
}: {
  icon: PlayerProfile['sealIcon'];
  className?: string;
}) {
  switch (icon) {
    case 'compass':
      return <Compass className={className} />;
    case 'key':
      return <KeyRound className={className} />;
    case 'eye':
      return <Eye className={className} />;
    case 'feather':
      return <Feather className={className} />;
    case 'flask':
      return <FlaskConical className={className} />;
    case 'wax':
    default:
      return <Shield className={className} />;
  }
}

interface ProfileModalProps {
  profiles: PlayerProfile[];
  activeProfileId: string | null;
  forceCreate?: boolean;
  onClose: () => void;
  onSelect: (profileId: string) => void;
  onCreate: (
    name: string,
    sealIcon: PlayerProfile['sealIcon'],
    sealColor: string,
  ) => void;
  onRename: (profileId: string, name: string) => void;
  onDelete: (profileId: string) => void;
}

export function ProfileModal({
  profiles,
  activeProfileId,
  forceCreate = false,
  onClose,
  onSelect,
  onCreate,
  onRename,
  onDelete,
}: ProfileModalProps) {
  const [creating, setCreating] = useState(forceCreate || profiles.length === 0);
  const [name, setName] = useState('');
  const [sealIcon, setSealIcon] = useState<PlayerProfile['sealIcon']>('compass');
  const [sealColor, setSealColor] = useState(SEAL_COLORS[0]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  const handleSubmitCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) return;
    onCreate(cleaned, sealIcon, sealColor);
    setName('');
    setCreating(false);
    onClose();
  };

  const handleSaveRename = (profileId: string) => {
    const cleaned = editValue.trim();
    if (cleaned) {
      onRename(profileId, cleaned);
    }
    setEditingId(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Profils d’enquêtrice"
    >
      <div className="archival-card w-full sm:max-w-md rounded-t-2xl sm:rounded-2xl p-5 pb-safe max-h-[90dvh] overflow-y-auto overscroll-contain panel-reveal">
        <div className="flex items-start justify-between gap-3 mb-4">
          <div>
            <p className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
              Accès Local · Privé
            </p>
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)] mt-0.5">
              {creating ? 'Créer un profil' : 'Choisir un profil'}
            </h2>
          </div>
          {!forceCreate && profiles.length > 0 && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="w-11 h-11 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-[var(--text-secondary)]"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        <p className="text-sm text-[var(--text-secondary)] mb-4 leading-relaxed">
          Chaque joueuse garde ses dossiers, ses indices épinglés et ses étoiles
          sauvegardés directement sur cet appareil — aucun compte en ligne requis.
        </p>

        {!creating ? (
          <div className="space-y-2.5">
            {profiles.map((p) => {
              const solved = Object.values(p.progressByCase).filter(
                (cp) => Boolean(cp.solvedAt),
              ).length;
              const isActive = p.id === activeProfileId;
              const isEditing = editingId === p.id;

              return (
                <div
                  key={p.id}
                  className={`rounded-xl p-3 flex items-center gap-3 border transition-colors ${
                    isActive
                      ? 'bg-[var(--accent-soft)] border-[var(--border-strong)]'
                      : 'bg-white/[0.03] border-[var(--border-subtle)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelect(p.id);
                      onClose();
                    }}
                    className="w-11 h-11 rounded-full shrink-0 flex items-center justify-center text-[#fbf5ef] shadow-md"
                    style={{ backgroundColor: p.sealColor }}
                    aria-label={`Choisir ${p.name}`}
                  >
                    <SealIconGlyph icon={p.sealIcon} className="w-5 h-5" />
                  </button>

                  <div className="flex-1 min-w-0">
                    {isEditing ? (
                      <div className="flex gap-2">
                        <input
                          value={editValue}
                          onChange={(e) => setEditValue(e.target.value)}
                          maxLength={24}
                          className="w-full rounded-lg bg-black/40 border border-[var(--border-strong)] px-2.5 py-1.5 text-sm text-[var(--text-primary)]"
                          autoFocus
                        />
                        <button
                          type="button"
                          onClick={() => handleSaveRename(p.id)}
                          className="px-3 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-semibold"
                        >
                          OK
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          onSelect(p.id);
                          onClose();
                        }}
                        className="text-left w-full"
                      >
                        <div className="font-semibold text-[var(--text-primary)] truncate">
                          {p.name}
                        </div>
                        <div className="text-xs text-[var(--text-muted)]">
                          {solved} dossier{solved > 1 ? 's' : ''} classé
                          {solved > 1 ? 's' : ''}
                          {isActive ? ' · Actif' : ''}
                        </div>
                      </button>
                    )}
                  </div>

                  {!isEditing && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(p.id);
                          setEditValue(p.name);
                        }}
                        className="px-2.5 min-h-[38px] rounded-lg text-xs text-[var(--text-secondary)] hover:bg-white/10"
                      >
                        Renommer
                      </button>
                      {profiles.length > 1 && (
                        <button
                          type="button"
                          onClick={() => onDelete(p.id)}
                          aria-label={`Supprimer ${p.name}`}
                          className="w-9 h-9 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-[#e56b7a] hover:bg-white/5"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => setCreating(true)}
              className="w-full min-h-[48px] mt-2 rounded-xl border border-dashed border-[var(--border-strong)] text-[var(--accent)] font-medium text-sm flex items-center justify-center gap-2 hover:bg-[var(--accent-soft)]"
            >
              <Plus className="w-4 h-4" />
              Ajouter un autre profil
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitCreate} className="space-y-4">
            <div>
              <label
                htmlFor="profile-name-input"
                className="block font-mono-label text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-1.5"
              >
                Prénom ou nom de code
              </label>
              <input
                id="profile-name-input"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. : Agent Nova, Sherlockette…"
                maxLength={24}
                required
                className="w-full min-h-[46px] rounded-xl bg-black/35 border border-[var(--border-strong)] px-3.5 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)]"
              />
            </div>

            <div>
              <span className="block font-mono-label text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                Emblème du sceau
              </span>
              <div className="grid grid-cols-3 gap-2">
                {SEAL_ICONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSealIcon(opt.id)}
                    className={`min-h-[44px] rounded-xl px-2 flex items-center justify-center gap-1.5 text-xs font-medium border transition-colors ${
                      sealIcon === opt.id
                        ? 'bg-[var(--accent-soft)] border-[var(--accent)] text-[var(--text-primary)]'
                        : 'bg-white/[0.03] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <SealIconGlyph icon={opt.id} className="w-4 h-4" />
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block font-mono-label text-xs uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                Couleur de cire
              </span>
              <div className="flex items-center gap-2.5 flex-wrap">
                {SEAL_COLORS.map((hex) => (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => setSealColor(hex)}
                    aria-label={`Couleur ${hex}`}
                    className={`w-10 h-10 rounded-full transition-transform ${
                      sealColor === hex
                        ? 'scale-110 ring-2 ring-[#f4ecd8] ring-offset-2 ring-offset-[#1b1714]'
                        : 'opacity-80 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            <div className="flex gap-2.5 pt-2">
              {profiles.length > 0 && (
                <button
                  type="button"
                  onClick={() => setCreating(false)}
                  className="min-h-[48px] px-4 rounded-xl bg-white/5 text-[var(--text-secondary)] text-sm font-medium"
                >
                  Retour
                </button>
              )}
              <button
                type="submit"
                id="create-profile-submit"
                className="flex-1 min-h-[48px] rounded-xl wax-seal-btn font-semibold text-sm tracking-wide"
              >
                Ouvrir les Archives
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
