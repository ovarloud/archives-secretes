import {
  CheckCircle2,
  FlaskConical,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { ClueMedia } from '../types/game';
import {
  playDiscoverClue,
  playHumTone,
  playPinClick,
  playRadioStaticBurst,
} from '../utils/sound';

interface InteractiveEvidenceViewerProps {
  media: ClueMedia;
}

export function InteractiveEvidenceViewer({
  media,
}: InteractiveEvidenceViewerProps) {
  if (media.kind === 'audio') {
    return <AudioEvidencePlayer media={media} />;
  }
  if (media.kind === 'video') {
    return <VideoEvidencePlayer media={media} />;
  }
  return <LabEvidenceExperiment media={media} />;
}

/* ========================= 1. AUDIO PLAYER ========================= */

function AudioEvidencePlayer({
  media,
}: {
  media: Extract<ClueMedia, { kind: 'audio' }>;
}) {
  const [playing, setPlaying] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const timerRef = useRef<number | null>(null);

  const stopPlayback = () => {
    setPlaying(false);
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    try {
      window.speechSynthesis?.cancel();
    } catch {
      // Ignore
    }
  };

  useEffect(() => stopPlayback, []);

  const speakLine = (text: string) => {
    try {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const cleaned = text.replace(/\[.*?\]/g, '').trim();
      if (!cleaned) return;
      const utter = new SpeechSynthesisUtterance(cleaned);
      utter.lang = 'fr-FR';
      utter.rate = 0.96;
      window.speechSynthesis.speak(utter);
    } catch {
      // Silent graceful fallback
    }
  };

  const handleTogglePlay = () => {
    if (playing) {
      stopPlayback();
      return;
    }
    setPlaying(true);
    setActiveIdx(0);
    if (media.synthEffect === 'static_cutoff') {
      playRadioStaticBurst(0.38);
    } else if (media.synthEffect === 'hum_50hz') {
      playHumTone(50, 1.4);
    } else {
      playPinClick();
    }
    if (media.transcript[0]) {
      speakLine(media.transcript[0].line);
    }

    let step = 0;
    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step >= media.transcript.length) {
        if (media.synthEffect === 'static_cutoff') {
          playRadioStaticBurst(0.45);
        }
        stopPlayback();
        return;
      }
      setActiveIdx(step);
      speakLine(media.transcript[step].line);
    }, 3400);
  };

  return (
    <div className="rounded-xl bg-[#161412] border border-[#c89b3c]/35 p-4 text-[#f4ecd8] space-y-3">
      {/* Vintage cassette / dictaphone deck */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <button
            type="button"
            id="audio-play-btn"
            onClick={handleTogglePlay}
            className="w-12 h-12 rounded-full wax-seal-btn flex items-center justify-center shrink-0"
            aria-label={playing ? 'Pause' : 'Écouter la bande'}
          >
            {playing ? (
              <Pause className="w-5 h-5" />
            ) : (
              <Play className="w-5 h-5 ml-0.5" />
            )}
          </button>
          <div>
            <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#d8b158]">
              {media.style === 'cassette'
                ? 'Cassette magnétique'
                : media.style === 'dictaphone'
                  ? 'Enregistrement intercepté'
                  : 'Témoignage audio'}
            </div>
            <div className="text-xs text-[#cfc3ad] font-mono-label">
              Durée : {media.durationLabel} · {playing ? 'Lecture en cours…' : 'Prêt à écouter'}
            </div>
          </div>
        </div>

        {/* Spinning tape reels */}
        <div className="flex items-center gap-1.5 shrink-0">
          {[0, 1].map((n) => (
            <div
              key={n}
              className={`w-8 h-8 rounded-full border-2 border-[#d8b158]/75 bg-[#26201a] flex items-center justify-center ${
                playing ? 'reel-spinning' : ''
              }`}
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#d8b158]/80" />
            </div>
          ))}
        </div>
      </div>

      {/* Live equalizer bars */}
      <div className="flex items-end gap-1 h-7 px-2 bg-black/40 rounded-lg border border-white/10">
        {Array.from({ length: 18 }).map((_, i) => (
          <span
            key={i}
            className={`flex-1 rounded-sm ${playing ? 'eq-bar-anim' : ''}`}
            style={{
              height: `${30 + ((i * 29) % 65)}%`,
              backgroundColor: playing ? '#d8b158' : 'rgba(216,177,88,0.28)',
              animationDelay: `${(i % 6) * 0.11}s`,
            }}
          />
        ))}
      </div>

      {/* Real 50 Hz vs 60 Hz ENF acoustic comparison for S-02 */}
      {media.synthEffect === 'hum_50hz' && (
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            id="play-50hz-btn"
            onClick={() => playHumTone(50, 1.5)}
            className="min-h-[40px] rounded-lg bg-[#2fa39a]/20 border border-[#2fa39a]/60 text-[11px] font-mono-label font-semibold text-[#9cf0e9] flex items-center justify-center gap-1.5"
          >
            <Volume2 className="w-3.5 h-3.5" />
            Son 50 Hz (Europe)
          </button>
          <button
            type="button"
            id="play-60hz-btn"
            onClick={() => playHumTone(60, 1.5)}
            className="min-h-[40px] rounded-lg bg-[#c93b3b]/20 border border-[#c93b3b]/55 text-[11px] font-mono-label font-semibold text-[#f8b4b4] flex items-center justify-center gap-1.5"
          >
            <Radio className="w-3.5 h-3.5" />
            Son 60 Hz (USA)
          </button>
        </div>
      )}

      {/* Timed transcript */}
      <div className="space-y-1.5 pt-1">
        {media.transcript.map((item, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setActiveIdx(idx);
                speakLine(item.line);
              }}
              className={`w-full text-left rounded-lg px-2.5 py-2 text-xs transition-colors border ${
                active
                  ? 'bg-[#c89b3c]/20 border-[#c89b3c]/60 text-[#fdf7e7]'
                  : 'bg-white/[0.03] border-transparent text-[#bfb39d]'
              }`}
            >
              <span className="font-mono-label text-[10px] text-[#d8b158] mr-1.5">
                [{item.time}] {item.speaker} :
              </span>
              <span className="italic">{item.line}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ========================= 2. VIDEO / CCTV PLAYER ========================= */

function VideoEvidencePlayer({
  media,
}: {
  media: Extract<ClueMedia, { kind: 'video' }>;
}) {
  const [playing, setPlaying] = useState(true);
  const [frameIdx, setFrameIdx] = useState(0);

  useEffect(() => {
    if (!playing) return;
    const id = window.setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % media.frames.length);
    }, 2400);
    return () => window.clearInterval(id);
  }, [playing, media.frames.length]);

  const currentFrame = media.frames[frameIdx];

  return (
    <div className="rounded-xl bg-[#0c0e11] border border-white/20 overflow-hidden text-[#edf2f4]">
      {/* Screen */}
      <div className="relative h-44 sm:h-48 w-full bg-[#101417] overflow-hidden flex items-center justify-center p-3">
        {/* Scanlines + moving sweep */}
        <div className="absolute inset-0 cctv-scanlines pointer-events-none z-20 opacity-65" />
        <div
          className="absolute inset-x-0 h-10 pointer-events-none z-20 cctv-sweep"
          style={{
            background:
              'linear-gradient(180deg, transparent 0%, rgba(255,255,255,0.06) 50%, transparent 100%)',
          }}
        />

        {/* Dynamic SVG visualization per video variant */}
        <VideoFrameVisual variant={media.variant} frameIdx={frameIdx} />

        {/* HUD overlay */}
        <div className="absolute top-2.5 left-3 z-30 flex items-center gap-1.5 font-mono-label text-[10px] bg-black/65 px-2 py-0.5 rounded">
          <span className="w-2 h-2 rounded-full bg-[#e04656] rec-dot" />
          <span>REC</span>
        </div>
        <div className="absolute top-2.5 right-3 z-30 font-mono-label text-[10px] text-[#9eeae3] bg-black/65 px-2 py-0.5 rounded">
          {currentFrame.time} · {media.timestampLabel}
        </div>
        <div className="absolute inset-x-3 bottom-2.5 z-30 bg-black/75 border border-white/15 rounded-lg px-2.5 py-1.5">
          <p
            className={`text-[11px] leading-snug font-medium ${
              currentFrame.highlight ? 'text-[#f8d77d]' : 'text-[#e7ecef]'
            }`}
          >
            {currentFrame.label}
          </p>
        </div>
      </div>

      {/* Controls & frame scrubber */}
      <div className="p-3 bg-[#15181d] space-y-2">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              id="video-play-btn"
              onClick={() => setPlaying((p) => !p)}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              aria-label={playing ? 'Pause' : 'Lire'}
            >
              {playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
            </button>
            <button
              type="button"
              onClick={() => {
                setFrameIdx(0);
                setPlaying(true);
              }}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              aria-label="Relancer"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
          <span className="font-mono-label text-[10px] text-[#b4c0c4] truncate">
            {media.title}
          </span>
        </div>

        <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${media.frames.length}, minmax(0, 1fr))` }}>
          {media.frames.map((f, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setFrameIdx(idx);
                setPlaying(false);
              }}
              className={`min-h-[28px] rounded text-[10px] font-mono-label border transition-colors ${
                idx === frameIdx
                  ? 'bg-[#c89b3c] text-[#14100c] border-[#f0d080] font-bold'
                  : f.highlight
                    ? 'bg-[#a62639]/35 text-[#f7b9c2] border-[#a62639]/60'
                    : 'bg-white/5 text-[#9ca7ab] border-white/10'
              }`}
            >
              {f.time}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function VideoFrameVisual({
  variant,
  frameIdx,
}: {
  variant: Extract<ClueMedia, { kind: 'video' }>['variant'];
  frameIdx: number;
}) {
  if (variant === 'moon-phase') {
    return (
      <svg viewBox="0 0 260 120" className="w-full h-full">
        <rect width="260" height="120" fill="#0d1321" />
        {/* Stars */}
        {[24, 52, 85, 130, 195, 228, 162, 68, 210].map((sx, i) => (
          <circle key={i} cx={sx} cy={18 + ((i * 23) % 72)} r={1.2 + (i % 2)} fill="#f4ecd8" opacity="0.8" />
        ))}
        {/* Sun direction */}
        <circle cx="32" cy="60" r="18" fill="#f0b84b" />
        <text x="32" y="92" textAnchor="middle" fill="#f0d080" fontSize="9">SOLEIL</text>
        {/* Moon between sun and Earth */}
        <circle cx="122" cy="60" r="16" fill="#222a38" stroke="#8592ad" strokeWidth="1.2" />
        <path d="M122 44 A16 16 0 0 0 122 76 Z" fill="#f5efe2" opacity={frameIdx === 2 ? 0.95 : 0.7} />
        <text x="122" y="92" textAnchor="middle" fill="#cbd5e1" fontSize="9">NOUVELLE LUNE</text>
        {/* Earth */}
        <circle cx="215" cy="60" r="20" fill="#215e7c" stroke="#7dd3fc" strokeWidth="1" />
        <text x="215" y="92" textAnchor="middle" fill="#7dd3fc" fontSize="9">TERRE (0 %)</text>
        {/* Rays stopped */}
        <line x1="54" y1="60" x2="100" y2="60" stroke="#f0d080" strokeDasharray="4 3" strokeWidth="1.6" />
      </svg>
    );
  }

  if (variant === 'aquifer-plume' || variant === 'city-spread') {
    const spread = Math.min(1, (frameIdx + 1) / 3.5);
    return (
      <svg viewBox="0 0 260 120" className="w-full h-full">
        <rect width="260" height="120" fill="#13191d" />
        <path d="M0 78 Q70 72 135 80 T260 76 L260 120 L0 120 Z" fill="#1e2b33" />
        {/* Source */}
        <circle cx="48" cy="68" r="12" fill="#a62639" opacity="0.85" />
        <text x="48" y="47" textAnchor="middle" fill="#f7b9c2" fontSize="8">
          {variant === 'aquifer-plume' ? 'CARRIÈRE (NO)' : 'AQUEDUC NORD'}
        </text>
        {/* Flowing plume */}
        <ellipse
          cx={48 + spread * 95}
          cy="70"
          rx={18 + spread * 78}
          ry={12 + spread * 14}
          fill={variant === 'aquifer-plume' ? '#2fa39a' : '#c93b3b'}
          opacity={0.45}
        />
        {/* Safe upstream / south well */}
        <rect x="16" y="84" width="12" height="14" rx="2" fill="#2e6f4e" />
        <text x="22" y="110" textAnchor="middle" fill="#9be0bd" fontSize="7.5">
          {variant === 'aquifer-plume' ? 'PUITS AMONT' : 'QUARTIER SUD'}
        </text>
        {/* Affected east */}
        <rect x="196" y="56" width="18" height="22" rx="2" fill={frameIdx >= 2 ? '#c93b3b' : '#4a5568'} />
        <text x="205" y="47" textAnchor="middle" fill="#f8d77d" fontSize="8">
          {variant === 'aquifer-plume' ? 'EST (AVAL)' : 'NORD (78 %)'}
        </text>
        <path d="M62 68 L186 68" stroke="#9eeae3" strokeDasharray="3 3" strokeWidth="1.5" />
      </svg>
    );
  }

  if (variant === 'gresham-chart') {
    const pts = [
      [30, 88],
      [90, 86],
      [150, 62],
      [220, 26],
    ];
    const shown = pts.slice(0, frameIdx + 1);
    const poly = shown.map((p) => p.join(',')).join(' ');
    return (
      <svg viewBox="0 0 260 120" className="w-full h-full">
        <rect width="260" height="120" fill="#171411" />
        <line x1="25" y1="95" x2="235" y2="95" stroke="#6c6356" strokeWidth="1" />
        <line x1="25" y1="20" x2="25" y2="95" stroke="#6c6356" strokeWidth="1" />
        {shown.length > 1 && (
          <polyline points={poly} fill="none" stroke="#e04656" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        )}
        {shown.map(([x, y], i) => (
          <g key={i}>
            <circle cx={x} cy={y} r="4.5" fill="#f5d07a" />
            <text x={x} y={y - 9} textAnchor="middle" fill="#f4ecd8" fontSize="8">
              {['10 écus', 'Frappe', '18 écus', '28 écus'][i]}
            </text>
          </g>
        ))}
        <text x="130" y="112" textAnchor="middle" fill="#b8aa92" fontSize="8.5">
          PRIX DU SAC DE BLÉ (1594 → 1598)
        </text>
      </svg>
    );
  }

  if (variant === 'emf-pulse') {
    const angle = frameIdx === 1 || frameIdx === 2 ? 78 : 0;
    return (
      <svg viewBox="0 0 260 120" className="w-full h-full">
        <rect width="260" height="120" fill="#0d1417" />
        {/* Expanding EMF wave */}
        {(frameIdx === 1 || frameIdx === 2) && (
          <>
            <circle cx="80" cy="60" r="34" fill="none" stroke="#2fa39a" strokeWidth="1.5" opacity="0.65" />
            <circle cx="80" cy="60" r="58" fill="none" stroke="#2fa39a" strokeWidth="1" opacity="0.35" />
          </>
        )}
        <rect x="64" y="42" width="32" height="36" rx="5" fill="#7c472e" stroke="#d8925b" strokeWidth="2" />
        <text x="80" y="92" textAnchor="middle" fill="#f0b84b" fontSize="8">BOBINE B3</text>
        {/* Compass */}
        <g transform="translate(185, 60)">
          <circle r="24" fill="#1b2429" stroke="#d8b158" strokeWidth="2" />
          <g transform={`rotate(${angle})`} style={{ transition: 'transform 0.5s ease' }}>
            <polygon points="0,-18 -4,0 4,0" fill="#e04656" />
            <polygon points="0,18 -4,0 4,0" fill="#cbd5e1" />
          </g>
        </g>
        <text x="185" y="96" textAnchor="middle" fill="#9eeae3" fontSize="8">
          {angle > 0 ? 'DÉVIÉE !' : 'NORD NORMAL'}
        </text>
      </svg>
    );
  }

  // CCTV hallway / roof / vault / timeline-map
  const silhouetteX = 40 + frameIdx * 48;
  return (
    <svg viewBox="0 0 260 120" className="w-full h-full">
      <rect width="260" height="120" fill="#111517" />
      {/* Corridor perspective lines */}
      <line x1="0" y1="15" x2="80" y2="38" stroke="rgba(180,220,210,0.22)" />
      <line x1="260" y1="15" x2="180" y2="38" stroke="rgba(180,220,210,0.22)" />
      <line x1="0" y1="108" x2="80" y2="85" stroke="rgba(180,220,210,0.22)" />
      <line x1="260" y1="108" x2="180" y2="85" stroke="rgba(180,220,210,0.22)" />
      <rect x="80" y="38" width="100" height="47" fill="#171f22" stroke="rgba(180,220,210,0.28)" />
      {/* Moving tracked silhouette */}
      <g transform={`translate(${silhouetteX}, 56)`} style={{ transition: 'transform 0.6s ease' }}>
        <circle cx="0" cy="-14" r="6" fill={frameIdx === 1 || frameIdx === 2 ? '#f08b97' : '#8fb7ad'} />
        <rect x="-7" y="-7" width="14" height="22" rx="4" fill={frameIdx === 1 || frameIdx === 2 ? '#a62639' : '#4a6460'} />
        <rect x="-13" y="-22" width="26" height="42" fill="none" stroke="#f5d07a" strokeWidth="1" strokeDasharray="3 2" />
      </g>
    </svg>
  );
}

/* ========================= 3. INTERACTIVE LABS ========================= */

function LabEvidenceExperiment({
  media,
}: {
  media: Extract<ClueMedia, { kind: 'lab' }>;
}) {
  const [solved, setSolved] = useState(false);

  const markSolved = () => {
    if (!solved) {
      setSolved(true);
      playDiscoverClue();
    }
  };

  return (
    <div className="rounded-xl bg-[#161412] border border-[#c89b3c]/45 p-4 text-[#f4ecd8] space-y-3">
      <div className="flex items-center gap-2">
        <span className="w-8 h-8 rounded-lg bg-[#c89b3c]/20 text-[#f5d07a] flex items-center justify-center shrink-0">
          <FlaskConical className="w-4 h-4" />
        </span>
        <div>
          <div className="font-mono-label text-[10px] uppercase tracking-wider text-[#f5d07a]">
            Expérience interactive
          </div>
          <p className="text-xs text-[#e3d7be] leading-snug">{media.instruction}</p>
        </div>
      </div>

      {media.variant === 'uv-lamp' && <UvLampLab onSolve={markSolved} />}
      {media.variant === 'caesar-wheel' && <CaesarWheelLab onSolve={markSolved} />}
      {media.variant === 'archimedes' && <ArchimedesLab onSolve={markSolved} />}
      {media.variant === 'pascal-column' && <PascalColumnLab onSolve={markSolved} />}
      {media.variant === 'faraday' && <FaradayLab onSolve={markSolved} />}
      {media.variant === 'ph-reactant' && <PhReactantLab onSolve={markSolved} />}
      {media.variant === 'ph-lead' && <PhLeadLab onSolve={markSolved} />}
      {media.variant === 'clock-delay' && <ClockDelayLab onSolve={markSolved} />}
      {media.variant === 'darcy-soil' && <DarcySoilLab onSolve={markSolved} />}

      {solved && (
        <div className="rounded-lg bg-[#2e6f4e]/30 border border-[#49a677] p-2.5 flex items-start gap-2 text-xs text-[#c7f9de] panel-reveal">
          <CheckCircle2 className="w-4 h-4 text-[#5dc08d] shrink-0 mt-0.5" />
          <span className="font-semibold">{media.successBanner}</span>
        </div>
      )}
    </div>
  );
}

function UvLampLab({ onSolve }: { onSolve: () => void }) {
  const [beamX, setBeamX] = useState(22);
  const [uvOn, setUvOn] = useState(false);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.max(8, Math.min(92, ((e.clientX - rect.left) / rect.width) * 100));
    setBeamX(pct);
    setUvOn(true);
    if (pct > 54) onSolve();
  };

  const fakeLit = uvOn && beamX > 50;

  return (
    <div className="space-y-2">
      <div
        onPointerMove={handleMove}
        onPointerDown={handleMove}
        style={{ touchAction: 'none' }}
        className="relative h-28 rounded-xl bg-[#0d0d12] border border-white/15 overflow-hidden grid grid-cols-2 gap-3 p-3 cursor-crosshair select-none"
      >
        {/* Cotton genuine */}
        <div className="rounded-lg border border-white/15 bg-[#202026] flex flex-col items-center justify-center p-2 text-center">
          <span className="font-mono-label text-[10px] text-[#9ea6ad]">100 % Coton</span>
          <span className="text-[11px] font-semibold text-[#c5c8cc] mt-1">
            {uvOn && beamX <= 54 ? 'Reste sombre ✓' : 'Référence'}
          </span>
        </div>
        {/* Fake wood pulp */}
        <div
          className="rounded-lg border flex flex-col items-center justify-center p-2 text-center transition-all duration-200"
          style={{
            backgroundColor: fakeLit ? '#2968ff' : '#24242b',
            borderColor: fakeLit ? '#9bd5ff' : 'rgba(255,255,255,0.15)',
            boxShadow: fakeLit ? '0 0 28px rgba(72,140,255,0.9)' : 'none',
          }}
        >
          <span className="font-mono-label text-[10px] text-white/90">Lot Suspect</span>
          <span className="text-[11px] font-bold text-white mt-1">
            {fakeLit ? 'FLUORESCENCE !' : 'Glisse UV ici'}
          </span>
        </div>

        {/* UV beam spotlight */}
        {uvOn && (
          <div
            className="absolute inset-y-0 w-24 -translate-x-1/2 pointer-events-none"
            style={{
              left: `${beamX}%`,
              background:
                'radial-gradient(circle, rgba(160,110,255,0.48) 0%, rgba(110,70,255,0.08) 70%, transparent 100%)',
            }}
          />
        )}
      </div>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => {
            setUvOn(true);
            setBeamX(74);
            onSolve();
          }}
          className="flex-1 min-h-[40px] rounded-lg bg-[#c89b3c] text-[#17120c] text-xs font-bold flex items-center justify-center gap-1.5"
        >
          <Sparkles className="w-3.5 h-3.5" />
          Balayer le lot suspect aux UV 365 nm
        </button>
      </div>
    </div>
  );
}

function CaesarWheelLab({ onSolve }: { onSolve: () => void }) {
  const [shift, setShift] = useState(0);
  const cipher = 'PLQXLW';
  const decode = (s: string, delta: number) =>
    s
      .split('')
      .map((ch) =>
        String.fromCharCode(((ch.charCodeAt(0) - 65 + delta + 26) % 26) + 65),
      )
      .join('');

  const decoded = decode(cipher, shift);
  const hit = shift === -3;

  useEffect(() => {
    if (hit) onSolve();
  }, [hit, onSolve]);

  return (
    <div className="space-y-3 bg-black/35 rounded-xl p-3 border border-white/10">
      <div className="flex justify-center gap-1.5">
        {decoded.split('').map((ch, i) => (
          <span
            key={i}
            className={`w-9 h-10 rounded-lg font-mono-label text-lg font-bold flex items-center justify-center border ${
              hit
                ? 'bg-[#2e6f4e] border-[#7fe0ad] text-white'
                : 'bg-white/[0.06] border-white/15 text-[#f5d07a]'
            }`}
          >
            {ch}
          </span>
        ))}
      </div>
      <div className="space-y-1">
        <div className="flex justify-between font-mono-label text-[11px] text-[#cfc3ad]">
          <span>Décalage alphabet</span>
          <span>{shift > 0 ? `+${shift}` : shift}</span>
        </div>
        <input
          type="range"
          min={-5}
          max={2}
          step={1}
          value={shift}
          onChange={(e) => {
            playPinClick();
            setShift(Number(e.target.value));
          }}
          className="w-full accent-[#2fa39a]"
          aria-label="Décalage César"
        />
      </div>
    </div>
  );
}

function ArchimedesLab({ onSolve }: { onSolve: () => void }) {
  const [coin, setCoin] = useState<'none' | '1596' | '1597'>('none');

  const density = coin === '1596' ? '10,42 g/cm³' : coin === '1597' ? '9,52 g/cm³' : '—';
  const waterLevel = coin === '1596' ? 58 : coin === '1597' ? 69 : 45;

  return (
    <div className="space-y-2.5">
      <div className="flex items-center gap-4 bg-black/35 rounded-xl p-3 border border-white/10">
        <div className="relative w-16 h-24 rounded-b-lg border-2 border-[#c89b3c]/70 border-t-0 bg-[#0f171e] overflow-hidden shrink-0">
          <div
            className="absolute inset-x-0 bottom-0 transition-all duration-500"
            style={{
              height: `${waterLevel}%`,
              background: 'linear-gradient(180deg, rgba(66,184,224,0.75) 0%, rgba(30,96,145,0.92) 100%)',
            }}
          />
          {coin !== 'none' && (
            <div
              className="absolute left-1/2 -translate-x-1/2 bottom-2 w-8 h-3 rounded-full"
              style={{
                backgroundColor: coin === '1596' ? '#d8dee4' : '#b87654',
                border: '1px solid rgba(255,255,255,0.45)',
              }}
            />
          )}
        </div>
        <div className="space-y-1 text-xs">
          <div className="font-mono-label text-[10px] text-[#d8b158]">
            Masse volumique mesurée
          </div>
          <div className="font-mono-label text-xl font-bold text-white">{density}</div>
          <div className="text-[11px] text-[#cfc3ad]">
            Argent pur attendu : <strong>10,49 g/cm³</strong>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            playPinClick();
            setCoin('1596');
          }}
          className={`min-h-[40px] rounded-lg text-xs font-semibold border ${
            coin === '1596'
              ? 'bg-[#2e6f4e] border-[#7fe0ad] text-white'
              : 'bg-white/[0.06] border-white/15 text-[#e8dfcb]'
          }`}
        >
          Pièce 1596
        </button>
        <button
          type="button"
          onClick={() => {
            setCoin('1597');
            onSolve();
          }}
          className={`min-h-[40px] rounded-lg text-xs font-semibold border ${
            coin === '1597'
              ? 'bg-[#a62639] border-[#f08b97] text-white'
              : 'bg-white/[0.06] border-white/15 text-[#e8dfcb]'
          }`}
        >
          Pièce 1597
        </button>
      </div>
    </div>
  );
}

function PascalColumnLab({ onSolve }: { onSolve: () => void }) {
  const [heightM, setHeightM] = useState(2);
  const bars = Number(((heightM * 9.81) / 100).toFixed(2));
  const triggered = bars >= 1.18;

  useEffect(() => {
    if (triggered) onSolve();
  }, [triggered, onSolve]);

  return (
    <div className="space-y-3 bg-black/35 rounded-xl p-3 border border-white/10">
      <div className="flex items-end gap-4">
        <div className="w-12 h-24 rounded-lg border-2 border-white/30 bg-[#0d141a] overflow-hidden flex items-end shrink-0">
          <div
            className="w-full transition-all duration-200"
            style={{
              height: `${Math.min(100, (heightM / 12.5) * 100)}%`,
              background: triggered
                ? 'linear-gradient(180deg, #49a677 0%, #246848 100%)'
                : 'linear-gradient(180deg, #38bdf8 0%, #0369a1 100%)',
            }}
          />
        </div>
        <div className="space-y-1 text-xs flex-1">
          <div className="font-mono-label text-[10px] text-[#d8b158]">
            ΔP = ρ × g × h
          </div>
          <div className="font-mono-label text-xl font-bold text-white">
            +{bars.toFixed(2)} bar
          </div>
          <div className="text-[11px] text-[#cfc3ad]">
            {triggered ? '🔓 Capteur déclenché : sas ouvert !' : 'Seuil requis : +1,20 bar'}
          </div>
        </div>
      </div>
      <input
        type="range"
        min={0}
        max={12.5}
        step={0.5}
        value={heightM}
        onChange={(e) => setHeightM(Number(e.target.value))}
        className="w-full accent-[#c41e3a]"
        aria-label="Hauteur colonne d'eau"
      />
      <div className="text-[11px] font-mono-label text-[#cfc3ad] text-center">
        Hauteur : {heightM.toFixed(1)} m
      </div>
    </div>
  );
}

function FaradayLab({ onSolve }: { onSolve: () => void }) {
  const [closed, setClosed] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <div className="space-y-2.5 bg-black/35 rounded-xl p-3 border border-white/10">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-mono-label text-[#f0d080]">
          {closed ? 'Cage cuivre FERMÉE' : 'Porte OUVERTE'}
        </span>
        <span
          className={`font-mono-label text-[11px] px-2 py-0.5 rounded ${
            sent
              ? closed
                ? 'bg-[#a62639] text-white'
                : 'bg-[#2e6f4e] text-white'
              : 'bg-white/10 text-[#cfc3ad]'
          }`}
        >
          {sent ? (closed ? 'SIGNAL 0 %' : 'SIGNAL 100 %') : 'En attente'}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            playPinClick();
            setClosed((c) => !c);
            setSent(false);
          }}
          className="min-h-[40px] rounded-lg bg-white/10 border border-white/20 text-xs font-semibold"
        >
          {closed ? 'Ouvrir porte' : 'Fermer cage cuivre'}
        </button>
        <button
          type="button"
          onClick={() => {
            setSent(true);
            if (closed) {
              playRadioStaticBurst(0.3);
              onSolve();
            } else {
              playPinClick();
            }
          }}
          className="min-h-[40px] rounded-lg bg-[#2fa39a] text-[#081514] text-xs font-bold"
        >
          Tester talkie-walkie
        </button>
      </div>
    </div>
  );
}

function PhReactantLab({ onSolve }: { onSolve: () => void }) {
  const [step, setStep] = useState<'none' | 'nitric' | 'hcl'>('none');

  return (
    <div className="space-y-2.5 bg-black/35 rounded-xl p-3 border border-white/10">
      <div
        className="h-14 rounded-lg border border-white/20 flex items-center justify-center font-mono-label text-xs font-bold transition-all duration-300"
        style={{
          backgroundColor:
            step === 'hcl'
              ? '#d97706'
              : step === 'nitric'
                ? '#3b4252'
                : '#1c1f24',
          color: '#ffffff',
        }}
      >
        {step === 'hcl'
          ? 'Eau régale jaune-orangé + Précipité AgCl !'
          : step === 'nitric'
            ? 'Acide nitrique seul : l’or ne réagit PAS'
            : 'Choisis un réactif à verser'}
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            playPinClick();
            setStep('nitric');
          }}
          className="min-h-[40px] rounded-lg bg-white/10 border border-white/20 text-xs font-semibold"
        >
          HNO₃ seul
        </button>
        <button
          type="button"
          onClick={() => {
            setStep('hcl');
            onSolve();
          }}
          className="min-h-[40px] rounded-lg bg-[#c89b3c] text-[#17120c] text-xs font-bold"
        >
          HNO₃ + HCl (gants E.V.)
        </button>
      </div>
    </div>
  );
}

function PhLeadLab({ onSolve }: { onSolve: () => void }) {
  const [water, setWater] = useState<'hard' | 'acid'>('hard');
  return (
    <div className="space-y-2.5 bg-black/35 rounded-xl p-3 border border-white/10">
      <div
        className="h-14 rounded-lg border px-3 flex items-center justify-between text-xs font-semibold transition-colors"
        style={{
          backgroundColor: water === 'acid' ? 'rgba(166,38,57,0.3)' : 'rgba(46,111,78,0.28)',
          borderColor: water === 'acid' ? '#f08b97' : '#5dc08d',
        }}
      >
        <span>{water === 'acid' ? 'pH 5,4 (Source Nord)' : 'pH 7,4 (Calcaire)'}</span>
        <span className="font-mono-label text-[11px]">
          {water === 'acid' ? 'Corrosion : Pb²⁺ !' : 'Dépôt protecteur'}
        </span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            playPinClick();
            setWater('hard');
          }}
          className="min-h-[40px] rounded-lg bg-white/10 border border-white/20 text-xs font-semibold"
        >
          Eau calcaire
        </button>
        <button
          type="button"
          onClick={() => {
            setWater('acid');
            onSolve();
          }}
          className="min-h-[40px] rounded-lg bg-[#a62639] text-white text-xs font-bold"
        >
          Source Nord pH 5,4
        </button>
      </div>
    </div>
  );
}

function ClockDelayLab({ onSolve }: { onSolve: () => void }) {
  const [delay, setDelay] = useState(0);
  const totalMin = 22 * 60 + 10 + delay;
  const hh = String(Math.floor(totalMin / 60)).padStart(2, '0');
  const mm = String(totalMin % 60).padStart(2, '0');
  const hit = delay >= 65;

  useEffect(() => {
    if (hit) onSolve();
  }, [hit, onSolve]);

  return (
    <div className="space-y-2.5 bg-black/35 rounded-xl p-3 border border-white/10">
      <div className="text-center font-mono-label text-2xl font-bold text-[#f5d07a]">
        {hh} h {mm}
      </div>
      <input
        type="range"
        min={0}
        max={65}
        step={5}
        value={delay}
        onChange={(e) => setDelay(Number(e.target.value))}
        className="w-full accent-[#c99e44]"
        aria-label="Retard du ressort"
      />
      <div className="text-[11px] text-center text-[#cfc3ad]">
        Vol réel à 22 h 10 + ressort retardateur : <strong>+{delay} min</strong>
      </div>
    </div>
  );
}

function DarcySoilLab({ onSolve }: { onSolve: () => void }) {
  const [soil, setSoil] = useState<'clay' | 'gravel'>('clay');
  return (
    <div className="space-y-2.5 bg-black/35 rounded-xl p-3 border border-white/10">
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-mono-label">
          <span>{soil === 'gravel' ? 'Gravier (vrai sol)' : 'Argile (alléguée)'}</span>
          <strong className={soil === 'gravel' ? 'text-[#f08b97]' : 'text-[#9be0bd]'}>
            {soil === 'gravel' ? '~18 mois !' : '~30 ans'}
          </strong>
        </div>
        <div className="h-3 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: soil === 'gravel' ? '100%' : '14%',
              backgroundColor: soil === 'gravel' ? '#e04656' : '#2fa39a',
            }}
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => {
            playPinClick();
            setSoil('clay');
          }}
          className="min-h-[40px] rounded-lg bg-white/10 border border-white/20 text-xs font-semibold"
        >
          Argile imperméable
        </button>
        <button
          type="button"
          onClick={() => {
            setSoil('gravel');
            onSolve();
          }}
          className="min-h-[40px] rounded-lg bg-[#2fa39a] text-[#081514] text-xs font-bold"
        >
          Gravier perméable
        </button>
      </div>
    </div>
  );
}
