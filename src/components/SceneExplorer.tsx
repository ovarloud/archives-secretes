import {
  Camera,
  Check,
  Cog,
  Eye,
  FileText,
  FlaskConical,
  KeyRound,
  Map as MapIcon,
  MapPin,
  Mic,
  Search,
  Sparkles,
  Video,
} from 'lucide-react';
import { useState } from 'react';
import type { CaseFile, Clue, ClueHotspot, Suspect } from '../types/game';
import { playDiscoverClue, playPinClick } from '../utils/sound';

function HotspotGlyph({ icon }: { icon?: ClueHotspot['icon'] }) {
  switch (icon) {
    case 'flask':
      return <FlaskConical className="w-3.5 h-3.5" />;
    case 'tape':
      return <Mic className="w-3.5 h-3.5" />;
    case 'cam':
      return <Video className="w-3.5 h-3.5" />;
    case 'map':
      return <MapIcon className="w-3.5 h-3.5" />;
    case 'lens':
      return <Search className="w-3.5 h-3.5" />;
    case 'gear':
      return <Cog className="w-3.5 h-3.5" />;
    case 'key':
      return <KeyRound className="w-3.5 h-3.5" />;
    case 'doc':
    default:
      return <FileText className="w-3.5 h-3.5" />;
  }
}

interface SceneExplorerProps {
  caseFile: CaseFile;
  discoveredClueIds: string[];
  brokenSuspectIds: Set<string>;
  onInspectClue: (clue: Clue, isNewDiscovery: boolean) => void;
  onJumpToSuspect: (suspectId: string) => void;
}

export function SceneExplorer({
  caseFile,
  discoveredClueIds,
  brokenSuspectIds,
  onInspectClue,
  onJumpToSuspect,
}: SceneExplorerProps) {
  const [viewMode, setViewMode] = useState<'photo' | 'map'>('photo');
  const [loupeMode, setLoupeMode] = useState(false);
  const [focusedClueId, setFocusedClueId] = useState<string | null>(null);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(
    caseFile.floorPlan.rooms.find((r) => r.isCrimeScene)?.id ??
      caseFile.floorPlan.rooms[0]?.id ??
      null,
  );

  const sceneClues = caseFile.clues.filter(
    (c) => !c.unlockedByContradictionId && Boolean(c.hotspot),
  );
  const discoveredSet = new Set(discoveredClueIds);
  const foundCount = sceneClues.filter((c) => discoveredSet.has(c.id)).length;
  const totalCount = sceneClues.length;
  const progressPct = totalCount > 0 ? Math.round((foundCount / totalCount) * 100) : 100;

  const handleHotspotClick = (clue: Clue) => {
    const isNew = !discoveredSet.has(clue.id);
    setFocusedClueId(clue.id);
    if (isNew) {
      playDiscoverClue();
    } else {
      playPinClick();
    }
    window.setTimeout(() => {
      setFocusedClueId(null);
      onInspectClue(clue, isNew);
    }, isNew ? 220 : 80);
  };

  const selectedRoom =
    caseFile.floorPlan.rooms.find((r) => r.id === selectedRoomId) ?? null;
  const selectedRoomPlacements = selectedRoom
    ? caseFile.floorPlan.placements.filter((p) => p.roomId === selectedRoom.id)
    : [];

  const getSuspect = (id: string): Suspect | undefined =>
    caseFile.suspects.find((s) => s.id === id);

  return (
    <section className="space-y-3" aria-label="Exploration visuelle de la scène">
      {/* Mode Switch + Live Discovery Counter */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="inline-flex rounded-xl bg-white/[0.06] p-1 border border-[var(--border-subtle)]">
          <button
            type="button"
            id="scene-mode-photo"
            onClick={() => {
              playPinClick();
              setViewMode('photo');
            }}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap ${
              viewMode === 'photo'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <Camera className="w-3.5 h-3.5 shrink-0" />
            Photo
          </button>
          <button
            type="button"
            id="scene-mode-map"
            onClick={() => {
              playPinClick();
              setViewMode('map');
            }}
            className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold flex items-center gap-1.5 whitespace-nowrap ${
              viewMode === 'map'
                ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                : 'text-[var(--text-secondary)]'
            }`}
          >
            <MapIcon className="w-3.5 h-3.5 shrink-0" />
            Plan Cluedo
          </button>
        </div>

        <div className="flex items-center gap-2">
          {viewMode === 'photo' && foundCount < totalCount && (
            <button
              type="button"
              id="toggle-loupe-btn"
              onClick={() => {
                playPinClick();
                setLoupeMode((prev) => !prev);
              }}
              className={`min-h-[38px] px-2.5 rounded-xl text-[11px] font-semibold border flex items-center gap-1 whitespace-nowrap transition-colors ${
                loupeMode
                  ? 'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]'
                  : 'bg-white/[0.05] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              Loupe
            </button>
          )}
          <div className="min-h-[38px] px-3 rounded-xl bg-black/35 border border-[var(--border-subtle)] flex items-center gap-1.5 font-mono-label text-xs text-[var(--text-primary)] whitespace-nowrap">
            <Search className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>
              {foundCount}/{totalCount}
            </span>
          </div>
        </div>
      </div>

      {/* Slim discovery bar */}
      <div className="h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${progressPct}%`,
            backgroundColor: foundCount === totalCount ? '#49a677' : 'var(--accent)',
          }}
        />
      </div>

      {viewMode === 'photo' ? (
        <div className="space-y-2.5">
          {/* Interactive Room Photograph */}
          <div className="relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[#0c0a09] shadow-2xl">
            <div className="relative w-full aspect-[16/9]">
              <img
                src={caseFile.sceneImagePath}
                alt={`Scène d’enquête : ${caseFile.location}`}
                className="w-full h-full object-cover select-none transition-transform duration-500"
                style={{
                  transform: focusedClueId ? 'scale(1.06)' : 'scale(1)',
                }}
              />

              {/* Subtle moody vignette */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, transparent 45%, rgba(10,8,6,0.48) 100%)',
                }}
              />

              {/* Clickable object hotspots */}
              {sceneClues.map((clue) => {
                const hs = clue.hotspot!;
                const found = discoveredSet.has(clue.id);
                const hasMedia = Boolean(clue.media);

                return (
                  <button
                    key={clue.id}
                    type="button"
                    id={`hotspot-${clue.id}`}
                    onClick={() => handleHotspotClick(clue)}
                    aria-label={
                      found
                        ? `Revoir ${clue.code} : ${hs.label}`
                        : `Examiner l’objet : ${hs.label}`
                    }
                    className={`absolute -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center rounded-full transition-transform duration-150 active:scale-90 ${
                      found
                        ? 'w-6 h-6 sm:w-8 sm:h-8 bg-[#2e6f4e]/92 text-[#f4f1ea] border border-[#9be0bd]/80 shadow-lg'
                        : 'w-7 h-7 sm:w-9 sm:h-9 hotspot-pulse bg-[#14100d]/85 text-[#f5d07a] border-2 border-[#f5d07a] shadow-[0_0_14px_rgba(200,155,60,0.65)]'
                    }`}
                    style={{
                      left: `${hs.x}%`,
                      top: `${hs.y}%`,
                      ...(hasMedia && !found
                        ? {
                            borderColor: '#f08b97',
                            color: '#ffd6db',
                            backgroundColor: 'rgba(130, 22, 38, 0.88)',
                          }
                        : {}),
                    }}
                  >
                    {found ? (
                      <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.5]" />
                    ) : (
                      <HotspotGlyph icon={hs.icon} />
                    )}

                    {/* Media indicator dot */}
                    {hasMedia && !found && (
                      <span
                        className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#f4ecd8] border border-[#8a2432]"
                        aria-hidden="true"
                      />
                    )}

                    {/* Loupe mode label pill: compact code on narrow phones, full label on sm+ */}
                    {loupeMode && (
                      <span
                        className={`absolute whitespace-nowrap font-mono-label text-[9px] font-bold px-1.5 py-0.5 rounded shadow-md pointer-events-none ${
                          hs.y < 20 ? 'top-full mt-1' : 'bottom-full mb-1'
                        } ${
                          hs.x > 72 ? 'right-0' : hs.x < 28 ? 'left-0' : 'left-1/2 -translate-x-1/2'
                        } ${
                          found
                            ? 'bg-[#2e6f4e] text-white'
                            : 'bg-[#12100e]/95 text-[#f7e5b8] border border-[#c89b3c]/75'
                        }`}
                      >
                        <span className="sm:hidden">{clue.code}</span>
                        <span className="hidden sm:inline">{found ? clue.code : hs.label}</span>
                      </span>
                    )}
                  </button>
                );
              })}

              {/* Top-left subtle location stamp */}
              <div className="absolute top-2.5 left-2.5 pointer-events-none px-2.5 py-1 rounded-lg bg-black/62 backdrop-blur-sm border border-white/15 flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-[var(--accent)] shrink-0" />
                <span className="font-mono-label text-[9px] sm:text-[10px] uppercase tracking-wider text-[#f5efe2]">
                  {caseFile.era}
                </span>
              </div>
            </div>

            {/* Bottom scene caption bar */}
            <div className="px-3.5 py-2.5 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
              <p className="text-[11px] sm:text-xs text-[var(--text-secondary)] leading-snug">
                {foundCount === totalCount ? (
                  <span className="text-[#8ee0b5] font-semibold inline-flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    Tous les objets de la pièce ont été examinés !
                  </span>
                ) : (
                  caseFile.sceneMoodLine
                )}
              </p>
            </div>
          </div>

          {/* Quick hint chip row of undiscovered objects */}
          {foundCount < totalCount && (
            <div className="flex flex-wrap gap-1.5">
              {sceneClues.map((clue) => {
                const found = discoveredSet.has(clue.id);
                const mediaTag =
                  clue.media?.kind === 'audio'
                    ? 'Audio'
                    : clue.media?.kind === 'video'
                      ? 'Vidéo'
                      : clue.media?.kind === 'lab'
                        ? 'Labo'
                        : null;
                return (
                  <button
                    key={clue.id}
                    type="button"
                    onClick={() => handleHotspotClick(clue)}
                    className={`min-h-[34px] px-2.5 rounded-lg text-[11px] font-medium border flex items-center gap-1.5 transition-colors ${
                      found
                        ? 'bg-[#2e6f4e]/22 border-[#2e6f4e]/55 text-[#a9ebd0]'
                        : 'bg-white/[0.04] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent)]'
                    }`}
                  >
                    <span className="font-mono-label text-[10px]">
                      {found ? '✓' : '◎'}
                    </span>
                    <span>{found ? `${clue.code} · ${clue.hotspot!.label}` : clue.hotspot!.label}</span>
                    {mediaTag && (
                      <span className="font-mono-label text-[9px] px-1.5 py-0.5 rounded bg-[var(--crimson-soft)] text-[#f5b8c0]">
                        {mediaTag}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Cluedo-style Interactive Floor Plan */
        <div className="archival-card rounded-2xl p-3.5 sm:p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <div className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
                Plan Cluedo · {caseFile.floorPlan.timeLabel}
              </div>
              <h3 className="font-display text-lg font-bold text-[var(--text-primary)] leading-tight">
                {caseFile.floorPlan.title}
              </h3>
            </div>
            <span className="font-mono-label text-[10px] px-2 py-0.5 rounded bg-[var(--crimson-soft)] text-[#f2a6b0] border border-[var(--crimson)]/40">
              Scène en rouge
            </span>
          </div>

          <div className="relative rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[#191612]">
            <svg
              viewBox="0 0 100 100"
              className="w-full h-auto block aspect-[4/3] sm:aspect-[16/10]"
              role="img"
              aria-label={`Plan Cluedo : ${caseFile.floorPlan.title}`}
            >
              {/* Subtle drafting paper background lines */}
              <defs>
                <pattern
                  id={`fp-grid-${caseFile.id}`}
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 8 0 L 0 0 0 8"
                    fill="none"
                    stroke="rgba(244,236,216,0.06)"
                    strokeWidth="0.35"
                  />
                </pattern>
              </defs>
              <rect width="100" height="100" fill={`url(#fp-grid-${caseFile.id})`} />

              {/* Central hallway corridors */}
              <rect
                x="48"
                y="12"
                width="4"
                height="78"
                fill="rgba(244,236,216,0.07)"
              />
              <rect
                x="6"
                y="50"
                width="88"
                height="4"
                fill="rgba(244,236,216,0.07)"
              />

              {caseFile.floorPlan.rooms.map((room) => {
                const isSelected = room.id === selectedRoomId;
                const placements = caseFile.floorPlan.placements.filter(
                  (p) => p.roomId === room.id,
                );

                return (
                  <g
                    key={room.id}
                    onClick={() => {
                      playPinClick();
                      setSelectedRoomId(room.id);
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <rect
                      x={room.x}
                      y={room.y}
                      width={room.w}
                      height={room.h}
                      rx="2"
                      fill={
                        room.isCrimeScene
                          ? isSelected
                            ? 'rgba(166,38,57,0.34)'
                            : 'rgba(166,38,57,0.2)'
                          : isSelected
                            ? 'rgba(200,155,60,0.22)'
                            : 'rgba(244,236,216,0.07)'
                      }
                      stroke={
                        isSelected
                          ? '#f0d080'
                          : room.isCrimeScene
                            ? '#c73549'
                            : 'rgba(244,236,216,0.32)'
                      }
                      strokeWidth={isSelected ? '1.3' : '0.8'}
                    />
                    <text
                      x={room.x + room.w / 2}
                      y={room.y + 7.5}
                      textAnchor="middle"
                      fill={room.isCrimeScene ? '#f8b9c1' : '#f4ecd8'}
                      fontSize="3.8"
                      fontWeight="700"
                      style={{ fontFamily: 'var(--font-mono)' }}
                    >
                      {room.name.toUpperCase()}
                    </text>
                    {room.note && (
                      <text
                        x={room.x + room.w / 2}
                        y={room.y + 12.8}
                        textAnchor="middle"
                        fill="rgba(244,236,216,0.65)"
                        fontSize="2.8"
                      >
                        {room.note}
                      </text>
                    )}

                    {/* Cluedo-style suspect pawn tokens inside the room */}
                    {placements.map((pl, idx) => {
                      const suspect = getSuspect(pl.suspectId);
                      if (!suspect) return null;
                      const cols = Math.min(3, placements.length);
                      const row = Math.floor(idx / 3);
                      const col = idx % 3;
                      const spacing = room.w / (cols + 1);
                      const cx = room.x + spacing * (col + 1);
                      const cy = room.y + 23 + row * 12;
                      const broken = brokenSuspectIds.has(suspect.id);

                      return (
                        <g key={pl.suspectId}>
                          <circle
                            cx={cx}
                            cy={cy}
                            r="4.8"
                            fill={broken ? '#a62639' : suspect.portrait.outfit}
                            stroke={
                              pl.suspicious || broken
                                ? '#f5d07a'
                                : 'rgba(244,236,216,0.75)'
                            }
                            strokeWidth="0.9"
                          />
                          <text
                            x={cx}
                            y={cy + 1.4}
                            textAnchor="middle"
                            fill="#ffffff"
                            fontSize="3.2"
                            fontWeight="700"
                          >
                            {(suspect.codename ?? suspect.name).slice(0, 2).toUpperCase()}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected room suspects detail */}
          {selectedRoom && (
            <div className="rounded-xl bg-white/[0.04] border border-[var(--border-subtle)] p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--text-primary)]">
                  {selectedRoom.name}
                </span>
                {selectedRoom.isCrimeScene && (
                  <span className="text-[10px] font-mono-label text-[#f2a6b0]">
                    Lieu clé
                  </span>
                )}
              </div>
              {selectedRoomPlacements.length === 0 ? (
                <p className="text-xs text-[var(--text-muted)]">
                  Aucun suspect localisé ici sur la plage horaire.
                </p>
              ) : (
                <div className="space-y-1.5">
                  {selectedRoomPlacements.map((pl) => {
                    const s = getSuspect(pl.suspectId);
                    if (!s) return null;
                    return (
                      <button
                        key={pl.suspectId}
                        type="button"
                        onClick={() => onJumpToSuspect(s.id)}
                        className="w-full text-left rounded-lg px-3 py-2 bg-black/25 hover:bg-black/45 border border-[var(--border-subtle)] flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <span className="text-xs font-semibold text-[var(--text-primary)]">
                            {s.name}
                          </span>
                          <span className="block text-[11px] text-[var(--text-secondary)]">
                            {pl.timeNote}
                          </span>
                        </div>
                        <span className="text-[10px] font-mono-label text-[var(--accent)] shrink-0">
                          Interroger →
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
