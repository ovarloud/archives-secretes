import { useEffect, useState } from 'react';
import { ALL_CASES, getCaseById, getNextCase } from './data/cases';
import { HubView } from './components/HubView';
import { CaseWorkspace } from './components/CaseWorkspace';
import {
  InstallModal,
  type BeforeInstallPromptEvent,
} from './components/InstallModal';
import { ProfileModal } from './components/ProfileModal';
import type { AppStorageState, CaseProgress, PlayerProfile } from './types/game';
import { computeEarnedBadges, createEmptyProgress } from './utils/gameEngine';
import {
  isSoundEnabled,
  playFolderOpen,
  setSoundEnabled as persistSoundEnabled,
} from './utils/sound';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import {
  isAmbienceEnabled,
  setAmbienceEnabled as persistAmbienceEnabled,
  startAmbience,
  stopAmbience,
} from './utils/ambience';
import {
  createProfile,
  getOrInitProgress,
  loadStorageState,
  saveStorageState,
} from './utils/storage';

type WindowWithInstallPrompt = Window & {
  __deferredInstallPrompt?: BeforeInstallPromptEvent | null;
};

export function App() {
  const [storage, setStorage] = useState<AppStorageState>(() => loadStorageState());
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [showProfileModal, setShowProfileModal] = useState(
    () => loadStorageState().profiles.length === 0,
  );
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(() => isSoundEnabled());
  const [ambienceEnabled, setAmbienceEnabled] = useState(() => isAmbienceEnabled());
  const [ambienceInteracted, setAmbienceInteracted] = useState(false);
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(() => {
      if (typeof window === 'undefined') return null;
      return (window as WindowWithInstallPrompt).__deferredInstallPrompt ?? null;
    });
  const [isStandalone, setIsStandalone] = useState(false);
  const [newlyEarnedBadgeIds, setNewlyEarnedBadgeIds] = useState<string[]>([]);

  useEffect(() => {
    saveStorageState(storage);
  }, [storage]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const win = window as WindowWithInstallPrompt;
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      Boolean((window.navigator as unknown as { standalone?: boolean }).standalone);
    setIsStandalone(standalone);

    if (win.__deferredInstallPrompt) {
      setDeferredPrompt(win.__deferredInstallPrompt);
    }

    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      const promptEvent = e as BeforeInstallPromptEvent;
      win.__deferredInstallPrompt = promptEvent;
      setDeferredPrompt(promptEvent);
    };
    const onEarlyPromptReady = () => {
      if (win.__deferredInstallPrompt) {
        setDeferredPrompt(win.__deferredInstallPrompt);
      }
    };
    const onAppInstalled = () => {
      setIsStandalone(true);
      win.__deferredInstallPrompt = null;
      setDeferredPrompt(null);
      setShowInstallModal(false);
    };

    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    window.addEventListener('pwa-install-available', onEarlyPromptReady);
    window.addEventListener('appinstalled', onAppInstalled);
    return () => {
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
      window.removeEventListener('pwa-install-available', onEarlyPromptReady);
      window.removeEventListener('appinstalled', onAppInstalled);
      stopAmbience();
    };
  }, []);

  const activeProfile: PlayerProfile | undefined =
    storage.profiles.find((p) => p.id === storage.activeProfileId) ??
    storage.profiles[0];

  const activeCase = activeCaseId ? getCaseById(activeCaseId) : undefined;
  const activeUniverseTheme = activeCase?.universeId ?? 'hub';

  useEffect(() => {
    if (!ambienceInteracted) return;
    if (ambienceEnabled) {
      startAmbience(activeUniverseTheme);
    } else {
      stopAmbience();
    }
  }, [activeUniverseTheme, ambienceEnabled, ambienceInteracted]);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    persistSoundEnabled(next);
  };

  const handleToggleAmbience = () => {
    const next = !ambienceEnabled;
    setAmbienceEnabled(next);
    persistAmbienceEnabled(next);
    setAmbienceInteracted(true);
    if (next) {
      startAmbience(activeUniverseTheme);
    } else {
      stopAmbience();
    }
  };

  const handleCreateProfile = (
    name: string,
    sealIcon: PlayerProfile['sealIcon'],
    sealColor: string,
  ) => {
    const profile = createProfile(name, sealIcon, sealColor);
    setStorage((prev) => ({
      ...prev,
      activeProfileId: profile.id,
      profiles: [...prev.profiles, profile],
    }));
    setShowProfileModal(false);
  };

  const handleSelectProfile = (profileId: string) => {
    setStorage((prev) => ({
      ...prev,
      activeProfileId: profileId,
    }));
  };

  const handleRenameProfile = (profileId: string, name: string) => {
    setStorage((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === profileId ? { ...p, name } : p)),
    }));
  };

  const handleDeleteProfile = (profileId: string) => {
    setStorage((prev) => {
      const remaining = prev.profiles.filter((p) => p.id !== profileId);
      const nextActive =
        prev.activeProfileId === profileId
          ? remaining[0]?.id ?? null
          : prev.activeProfileId;
      return {
        ...prev,
        activeProfileId: nextActive,
        profiles: remaining,
      };
    });
  };

  const handleUpdateProgress = (
    caseId: string,
    updater: (prev: CaseProgress) => CaseProgress,
  ) => {
    if (!activeProfile) return;
    setStorage((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => {
        if (p.id !== activeProfile.id) return p;
        const current = getOrInitProgress(p, caseId);
        return {
          ...p,
          progressByCase: {
            ...p.progressByCase,
            [caseId]: updater(current),
          },
        };
      }),
    }));
  };

  const handleCaseSolved = (caseId: string, stars: number) => {
    if (!activeProfile) return;
    const beforeBadges = computeEarnedBadges(
      ALL_CASES,
      activeProfile.progressByCase,
    );
    const current = getOrInitProgress(activeProfile, caseId);
    const updatedProgress: CaseProgress = {
      ...current,
      solvedAt: current.solvedAt ?? Date.now(),
      stars,
      bestStars: Math.max(current.bestStars, stars),
    };
    const nextProgressMap = {
      ...activeProfile.progressByCase,
      [caseId]: updatedProgress,
    };
    const afterBadges = computeEarnedBadges(ALL_CASES, nextProgressMap);
    const newlyUnlocked = afterBadges.filter((id) => !beforeBadges.includes(id));
    setNewlyEarnedBadgeIds(newlyUnlocked);

    setStorage((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === activeProfile.id ? { ...p, progressByCase: nextProgressMap } : p,
      ),
    }));
  };

  const handleTriggerInstall = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setIsStandalone(true);
    }
    (window as WindowWithInstallPrompt).__deferredInstallPrompt = null;
    setDeferredPrompt(null);
  };

  const handleQuickInstall = () => {
    if (deferredPrompt) {
      void handleTriggerInstall();
    } else {
      setShowInstallModal(true);
    }
  };

  const placeholderProfile: PlayerProfile = activeProfile ?? {
    id: 'guest',
    name: 'Recrue',
    sealIcon: 'compass',
    sealColor: '#A62639',
    createdAt: Date.now(),
    progressByCase: {},
  };

  return (
    <div className="desk-shell" data-universe={activeUniverseTheme}>
      <AmbientBackdrop theme={activeUniverseTheme} />
      <div className="desk-content">
        {activeCase && activeProfile ? (
          <CaseWorkspace
            caseFile={activeCase}
            progress={getOrInitProgress(activeProfile, activeCase.id)}
            soundEnabled={soundEnabled}
            ambienceEnabled={ambienceEnabled}
            nextCase={getNextCase(activeCase.id)}
            newlyEarnedBadgeIds={newlyEarnedBadgeIds}
            onToggleSound={handleToggleSound}
            onToggleAmbience={handleToggleAmbience}
            onEnterScene={() => {
              setAmbienceInteracted(true);
              if (ambienceEnabled) {
                startAmbience(activeCase.universeId);
              }
            }}
            onUpdateProgress={(updater) =>
              handleUpdateProgress(activeCase.id, updater)
            }
            onCaseSolved={(stars) => handleCaseSolved(activeCase.id, stars)}
            onBackToHub={() => {
              setNewlyEarnedBadgeIds([]);
              setActiveCaseId(null);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            onOpenNextCase={() => {
              const next = getNextCase(activeCase.id);
              if (!next) return;
              playFolderOpen();
              setNewlyEarnedBadgeIds([]);
              setActiveCaseId(next.id);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            onReplayCase={() => {
              setNewlyEarnedBadgeIds([]);
              handleUpdateProgress(activeCase.id, () =>
                createEmptyProgress(activeCase.id),
              );
            }}
          />
        ) : (
          <HubView
            allCases={ALL_CASES}
            profile={placeholderProfile}
            soundEnabled={soundEnabled}
            ambienceEnabled={ambienceEnabled}
            isStandalone={isStandalone}
            canOneTapInstall={Boolean(deferredPrompt)}
            onToggleSound={handleToggleSound}
            onToggleAmbience={handleToggleAmbience}
            onOpenProfileModal={() => setShowProfileModal(true)}
            onOpenInstallModal={() => setShowInstallModal(true)}
            onQuickInstall={handleQuickInstall}
            onOpenCase={(caseFile) => {
              if (!activeProfile) {
                setShowProfileModal(true);
                return;
              }
              playFolderOpen();
              setNewlyEarnedBadgeIds([]);
              setActiveCaseId(caseFile.id);
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
          />
        )}
      </div>

      {showProfileModal && (
        <ProfileModal
          profiles={storage.profiles}
          activeProfileId={activeProfile?.id ?? null}
          forceCreate={storage.profiles.length === 0}
          onClose={() => setShowProfileModal(false)}
          onSelect={handleSelectProfile}
          onCreate={handleCreateProfile}
          onRename={handleRenameProfile}
          onDelete={handleDeleteProfile}
        />
      )}

      {showInstallModal && (
        <InstallModal
          deferredPrompt={deferredPrompt}
          isStandalone={isStandalone}
          onTriggerInstall={handleTriggerInstall}
          onClose={() => setShowInstallModal(false)}
        />
      )}
    </div>
  );
}

export default App;
