export type UniverseId = 'alchemists' | 'sector83' | 'monnaie';

export type DifficultyLevel = 1 | 2 | 3;

export type ClueType =
  | 'document'
  | 'lab_report'
  | 'witness'
  | 'artifact'
  | 'timeline'
  | 'map';

export type GridMark = 'unknown' | 'yes' | 'no' | 'doubt';

export type SuspectMark = 'unknown' | 'cleared' | 'suspect' | 'prime';

export interface PortraitStyle {
  skin: string;
  hair: string;
  hairStyle:
    | 'bob'
    | 'bun'
    | 'curly'
    | 'short'
    | 'wavy'
    | 'ponytail'
    | 'swept'
    | 'hood'
    | 'braid';
  outfit: string;
  outfitAccent: string;
  bgTint: string;
  accessory?: 'glasses' | 'monocle' | 'scarf' | 'badge' | 'headset' | 'collar' | 'earring' | 'hat';
  expression?: 'calm' | 'smirk' | 'tense' | 'neutral';
  genderPresentation?: 'f' | 'm' | 'n';
}

export interface Statement {
  id: string;
  text: string;
  topic: string;
}

export interface Suspect {
  id: string;
  name: string;
  role: string;
  codename?: string;
  age: number;
  motive: string;
  alibiSummary: string;
  bio: string;
  portrait: PortraitStyle;
  statements: Statement[];
}

export interface ClueHotspot {
  x: number;
  y: number;
  label: string;
  icon?: 'flask' | 'doc' | 'tape' | 'cam' | 'map' | 'lens' | 'gear' | 'key';
}

export type ClueMedia =
  | {
      kind: 'audio';
      durationLabel: string;
      style: 'cassette' | 'dictaphone' | 'voice';
      transcript: { time: string; speaker: string; line: string }[];
      synthEffect?: 'static_cutoff' | 'hum_50hz' | 'chime';
    }
  | {
      kind: 'video';
      variant:
        | 'timeline-map'
        | 'moon-phase'
        | 'city-spread'
        | 'emf-pulse'
        | 'cctv-roof'
        | 'aquifer-plume'
        | 'cctv-hall'
        | 'cctv-vault'
        | 'gresham-chart';
      title: string;
      timestampLabel: string;
      caption: string;
      frames: { time: string; label: string; highlight?: boolean }[];
    }
  | {
      kind: 'lab';
      variant:
        | 'ph-reactant'
        | 'clock-delay'
        | 'ph-lead'
        | 'faraday'
        | 'caesar-wheel'
        | 'darcy-soil'
        | 'uv-lamp'
        | 'pascal-column'
        | 'archimedes';
      instruction: string;
      successBanner: string;
    };

export interface CluedoRoom {
  id: string;
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
  isCrimeScene?: boolean;
  note?: string;
}

export interface SuspectRoomPlacement {
  suspectId: string;
  roomId: string;
  timeNote: string;
  suspicious?: boolean;
}

export interface Clue {
  id: string;
  code: string;
  title: string;
  type: ClueType;
  source: string;
  summary: string;
  content: string;
  keyFact: string;
  scientificTag: string;
  relatedSuspectIds: string[];
  unlockedByContradictionId?: string;
  hotspot?: ClueHotspot;
  media?: ClueMedia;
}

export interface Contradiction {
  id: string;
  suspectId: string;
  statementId: string;
  clueId: string;
  dramaticCallout: string;
  explanation: string;
  suspectReaction: string;
  unlocksClueId?: string;
}

export interface AccusationOption {
  id: string;
  label: string;
  detail?: string;
}

export interface AccusationQuestion {
  key: 'who' | 'how' | 'why' | 'keyProof';
  prompt: string;
  options: AccusationOption[];
  correctOptionId: string;
}

export interface HintStep {
  level: 1 | 2 | 3;
  label: string;
  text: string;
}

export interface HistoricalFactSheet {
  title: string;
  discipline: string;
  realFacts: string[];
  keyTakeaway: string;
  historicalReference: string;
}

export interface DeductionCriterion {
  id: string;
  shortLabel: string;
  fullLabel: string;
}

export interface CaseFile {
  id: string;
  code: string;
  universeId: UniverseId;
  difficulty: DifficultyLevel;
  difficultyLabel: 'Apprentie' | 'Détective' | 'Maître';
  title: string;
  subtitle: string;
  mysteryQuestion: string;
  era: string;
  location: string;
  discipline: string;
  estimatedMinutes: number;
  sceneImagePath: string;
  sceneMoodLine: string;
  floorPlan: {
    title: string;
    timeLabel: string;
    rooms: CluedoRoom[];
    placements: SuspectRoomPlacement[];
  };
  briefing: string[];
  sceneSummary: string;
  suspects: Suspect[];
  clues: Clue[];
  contradictions: Contradiction[];
  deductionCriteria: DeductionCriterion[];
  accusation: {
    who: AccusationQuestion;
    how: AccusationQuestion;
    why: AccusationQuestion;
    keyProof?: AccusationQuestion;
  };
  hints: [HintStep, HintStep, HintStep];
  resolutionNarrative: string;
  factSheet: HistoricalFactSheet;
  wrongClueNudge?: string;
}

export type BaseCaseFile = Omit<
  CaseFile,
  'sceneImagePath' | 'sceneMoodLine' | 'floorPlan'
>;

export interface UniverseMeta {
  id: UniverseId;
  title: string;
  shortTitle: string;
  inspiration: string;
  tagline: string;
  periodLabel: string;
  artworkPath: string;
  accentHex: string;
  secondaryHex: string;
}

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  icon: 'compass' | 'zap' | 'star' | 'flask' | 'moon' | 'radio' | 'vault' | 'crown' | 'shield';
  accent: string;
}

export interface CaseProgress {
  caseId: string;
  startedAt: number;
  solvedAt?: number;
  discoveredClueIds: string[];
  readClueIds: string[];
  pinnedClueIds: string[];
  foundContradictionIds: string[];
  suspectMarks: Record<string, SuspectMark>;
  gridMarks: Record<string, GridMark>;
  hintsUsed: number;
  wrongAccusations: number;
  wrongContradictions: number;
  stars: number;
  bestStars: number;
  draftAccusation: Partial<Record<'who' | 'how' | 'why' | 'keyProof', string>>;
}

export interface PlayerProfile {
  id: string;
  name: string;
  sealIcon: 'wax' | 'compass' | 'key' | 'eye' | 'feather' | 'flask';
  sealColor: string;
  createdAt: number;
  progressByCase: Record<string, CaseProgress>;
}

export interface AppStorageState {
  version: 1;
  activeProfileId: string | null;
  profiles: PlayerProfile[];
}

export type AccusationAnswers = Partial<
  Record<'who' | 'how' | 'why' | 'keyProof', string>
>;
