import { MapPin, Shield, Volume2 } from 'lucide-react';
import { UNIVERSE_MAP } from '../data/universes';
import type { CaseFile } from '../types/game';
import { playWaxCrack } from '../utils/sound';

interface CaseIntroOverlayProps {
  caseFile: CaseFile;
  onEnter: () => void;
}

export function CaseIntroOverlay({ caseFile, onEnter }: CaseIntroOverlayProps) {
  const universe = UNIVERSE_MAP[caseFile.universeId];

  const handleEnter = () => {
    playWaxCrack();
    onEnter();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-end bg-[#0b0908]"
      role="dialog"
      aria-modal="true"
      aria-label={`Ouverture du dossier ${caseFile.code}`}
    >
      {/* Full-bleed Ken Burns Room Photo */}
      <img
        src={caseFile.sceneImagePath}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover ken-burns opacity-75"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,8,7,0.42) 0%, rgba(10,8,7,0.68) 42%, rgba(10,8,7,0.96) 84%, rgba(10,8,7,1) 100%)',
        }}
      />

      {/* Atmospheric Content */}
      <div className="relative z-10 max-w-xl w-full mx-auto px-5 pb-8 pt-safe space-y-5 panel-reveal">
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-mono-label text-[11px] uppercase tracking-[0.18em] px-2.5 py-1 rounded bg-black/55 border border-white/15 text-[#f4ecd8]"
            style={{ borderLeft: `3px solid ${universe.accentHex}` }}
          >
            Dossier {caseFile.code} · {caseFile.difficultyLabel}
          </span>
          <span className="rubber-stamp text-[10px] text-[#f08b97] bg-black/45">
            CONFIDENTIEL
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono-label text-[#e3d7be]">
            <MapPin className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
            <span>
              {caseFile.location} · {caseFile.era}
            </span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#fbf5ea] leading-tight">
            {caseFile.title}
          </h1>
          <p className="text-sm sm:text-base text-[#dcd1bd] leading-relaxed">
            {caseFile.mysteryQuestion}
          </p>
        </div>

        <div className="rounded-xl bg-black/45 border border-white/12 p-3 text-xs text-[#cfc3ad] flex items-center gap-2.5">
          <Volume2 className="w-4 h-4 text-[var(--accent)] shrink-0" />
          <span>
            Explore la photo de la pièce, écoute les bandes audio, visionne les
            relevés et mène tes propres tests scientifiques.
          </span>
        </div>

        <button
          type="button"
          id="enter-scene-btn"
          onClick={handleEnter}
          className="w-full min-h-[54px] rounded-xl wax-seal-btn font-bold text-sm tracking-wide flex items-center justify-center gap-2.5"
        >
          <Shield className="w-5 h-5" />
          Briser le sceau &amp; entrer sur la scène
        </button>
      </div>
    </div>
  );
}
