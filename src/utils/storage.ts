import type {
  AppStorageState,
  CaseProgress,
  PlayerProfile,
} from '../types/game';
import { createEmptyProgress } from './gameEngine';

export const STORAGE_KEY = 'archives_secretes_v1';

export const SEAL_COLORS = [
  '#A62639',
  '#C89B3C',
  '#2FA39A',
  '#2E6F4E',
  '#B85D3B',
  '#6B707A',
];

export const SEAL_ICONS: Array<{
  id: PlayerProfile['sealIcon'];
  label: string;
}> = [
  { id: 'wax', label: 'Sceau' },
  { id: 'compass', label: 'Boussole' },
  { id: 'key', label: 'Clé' },
  { id: 'eye', label: 'Œil' },
  { id: 'feather', label: 'Plume' },
  { id: 'flask', label: 'Fiole' },
];

function generateId(): string {
  return `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function loadStorageState(): AppStorageState {
  if (typeof window === 'undefined') {
    return { version: 1, activeProfileId: null, profiles: [] };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: 1, activeProfileId: null, profiles: [] };
    const parsed = JSON.parse(raw) as Partial<AppStorageState>;
    if (parsed.version !== 1 || !Array.isArray(parsed.profiles)) {
      return { version: 1, activeProfileId: null, profiles: [] };
    }
    return {
      version: 1,
      activeProfileId:
        typeof parsed.activeProfileId === 'string'
          ? parsed.activeProfileId
          : parsed.profiles[0]?.id ?? null,
      profiles: parsed.profiles,
    };
  } catch {
    return { version: 1, activeProfileId: null, profiles: [] };
  }
}

export function saveStorageState(state: AppStorageState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota or privacy mode errors
  }
}

export function createProfile(
  name: string,
  sealIcon: PlayerProfile['sealIcon'],
  sealColor: string,
): PlayerProfile {
  return {
    id: generateId(),
    name: name.trim().slice(0, 24) || 'Détective',
    sealIcon,
    sealColor,
    createdAt: Date.now(),
    progressByCase: {},
  };
}

export function getOrInitProgress(
  profile: PlayerProfile,
  caseId: string,
): CaseProgress {
  const existing = profile.progressByCase[caseId];
  if (!existing) return createEmptyProgress(caseId);
  if (!Array.isArray(existing.discoveredClueIds)) {
    return {
      ...existing,
      discoveredClueIds: Array.isArray(existing.readClueIds)
        ? [...existing.readClueIds]
        : [],
    };
  }
  return existing;
}
