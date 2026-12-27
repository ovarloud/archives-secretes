import type { BadgeDef, UniverseId, UniverseMeta } from '../types/game';

export const UNIVERSES: UniverseMeta[] = [
  {
    id: 'alchemists',
    title: "L'Académie des Alchimistes",
    shortTitle: 'Académie',
    inspiration: 'Ambiance grimoires & sortilèges',
    tagline: 'Potions piégées, astrolabes volés et cité maudite sous la lune.',
    periodLabel: 'XVIIe – XIXe s.',
    artworkPath: `${import.meta.env.BASE_URL}art/alchemists.webp`,
    accentHex: '#C99E44',
    secondaryHex: '#1E5641',
  },
  {
    id: 'sector83',
    title: 'Secteur 83 : Labo de Montclair',
    shortTitle: 'Secteur 83',
    inspiration: 'Ambiance labo secret années 80',
    tagline: 'Réacteurs magnétiques, cassettes cryptées et eau contaminée.',
    periodLabel: '1984 – 1986',
    artworkPath: `${import.meta.env.BASE_URL}art/sector83.webp`,
    accentHex: '#2FA39A',
    secondaryHex: '#C93B3B',
  },
  {
    id: 'monnaie',
    title: 'Opération Monnaie Royale',
    shortTitle: 'Monnaie Royale',
    inspiration: 'Ambiance braquage & stratagème',
    tagline: 'Faux billets, coffre sous pression et ruine d’une cité marchande.',
    periodLabel: 'Renaissance & Moderne',
    artworkPath: `${import.meta.env.BASE_URL}art/monnaie.webp`,
    accentHex: '#C41E3A',
    secondaryHex: '#5A6270',
  },
];

export const UNIVERSE_MAP: Record<UniverseId, UniverseMeta> = {
  alchemists: UNIVERSES[0],
  sector83: UNIVERSES[1],
  monnaie: UNIVERSES[2],
};

export const BADGE_DEFS: BadgeDef[] = [
  {
    id: 'first_case',
    title: 'Première Affaire',
    description: 'Classer ta toute première enquête des Archives Secrètes.',
    icon: 'compass',
    accent: '#C89B3C',
  },
  {
    id: 'alibi_breaker',
    title: "Briseuse d'Alibis",
    description: 'Découvrir au moins 5 contradictions face aux suspects.',
    icon: 'zap',
    accent: '#C41E3A',
  },
  {
    id: 'flawless',
    title: 'Sans Faute',
    description: 'Résoudre une enquête avec 3 étoiles (0 indice, 0 erreur).',
    icon: 'star',
    accent: '#D4A843',
  },
  {
    id: 'science_mind',
    title: 'Esprit Scientifique',
    description: 'Réussir au moins une enquête de chaque niveau (1, 2 et 3).',
    icon: 'flask',
    accent: '#2FA39A',
  },
  {
    id: 'academy_grad',
    title: "Diplômée de l'Académie",
    description: "Classer les 3 enquêtes de L'Académie des Alchimistes.",
    icon: 'moon',
    accent: '#C99E44',
  },
  {
    id: 'sector_agent',
    title: 'Agent du Secteur 83',
    description: 'Classer les 3 enquêtes du Labo de Montclair.',
    icon: 'radio',
    accent: '#2FA39A',
  },
  {
    id: 'heist_mind',
    title: 'Cerveau du Braquage',
    description: "Classer les 3 enquêtes d'Opération Monnaie Royale.",
    icon: 'vault',
    accent: '#C41E3A',
  },
  {
    id: 'master_archives',
    title: 'Maître des Archives',
    description: 'Résoudre intégralement les 9 enquêtes du catalogue.',
    icon: 'crown',
    accent: '#E0B857',
  },
];
