import type {
  BaseCaseFile,
  CaseFile,
  ClueHotspot,
  ClueMedia,
  CluedoRoom,
  SuspectRoomPlacement,
} from '../../types/game';

export interface CaseVisualEnrichment {
  sceneImagePath: string;
  sceneMoodLine: string;
  floorPlan: {
    title: string;
    timeLabel: string;
    rooms: CluedoRoom[];
    placements: SuspectRoomPlacement[];
  };
  clueHotspots: Record<string, ClueHotspot>;
  clueMedia: Record<string, ClueMedia>;
}

const BASE = import.meta.env.BASE_URL;

export const CASE_VISUALS: Record<string, CaseVisualEnrichment> = {
  'a-01': {
    sceneImagePath: `${BASE}scenes/a-01.webp`,
    sceneMoodLine:
      'Une vapeur orangée monte du creuset encore tiède. Six objets dans cette pièce racontent ce qui s’est passé entre 20 h 55 et 21 h 20.',
    floorPlan: {
      title: 'Aile des Cornues — Niveau 1',
      timeLabel: '20 h 40 – 21 h 45',
      rooms: [
        { id: 'cornues', name: 'Salle des Cornues', x: 6, y: 12, w: 42, h: 42, isCrimeScene: true, note: 'Creuset dissous' },
        { id: 'serre', name: 'Serre Botanique', x: 52, y: 12, w: 42, h: 36, note: '2 témoins présents' },
        { id: 'cave', name: 'Cave à Charbon', x: 6, y: 58, w: 42, h: 32, note: 'Chaudière active' },
        { id: 'pesee', name: 'Salle de Pesée', x: 52, y: 52, w: 42, h: 38, note: '3e étage horodaté' },
      ],
      placements: [
        { suspectId: 'vane', roomId: 'cornues', timeNote: '20 h 55 – 21 h 20 (seul)', suspicious: true },
        { suspectId: 'lyra', roomId: 'serre', timeNote: '20 h 15 – 21 h 45' },
        { suspectId: 'grims', roomId: 'cave', timeNote: '20 h 40 – 21 h 30' },
        { suspectId: 'soren', roomId: 'pesee', timeNote: '20 h 30 – 21 h 50' },
      ],
    },
    clueHotspots: {
      a01_c1: { x: 15, y: 78, label: 'Traité ancien', icon: 'doc' },
      a01_c2: { x: 82, y: 54, label: 'Gants en cuir E.V.', icon: 'flask' },
      a01_c3: { x: 31, y: 55, label: 'Creuset fumant', icon: 'flask' },
      a01_c4: { x: 16, y: 38, label: 'Registre d’entrées', icon: 'cam' },
      a01_c5: { x: 72, y: 84, label: 'Corbeille à papier', icon: 'tape' },
      a01_c6: { x: 79, y: 20, label: 'Armoire verrouillée', icon: 'key' },
    },
    clueMedia: {
      a01_c2: {
        kind: 'lab',
        variant: 'ph-reactant',
        instruction:
          'Verse le nitrate d’argent sur le prélèvement des gants E.V. puis observe le mélange acide dans le creuset.',
        successBanner:
          'Précipité blanc confirmé : ions chlorure (HCl) + acide nitrique = eau régale !',
      },
      a01_c4: {
        kind: 'video',
        variant: 'timeline-map',
        title: 'Reconstitution · Déplacements de 20 h 30 à 22 h 00',
        timestampLabel: 'SOIRÉE DU 14 OCT.',
        caption: 'Superposition des registres du portier et de la chaudière.',
        frames: [
          { time: '20:40', label: 'Balthazar Grims descend à la cave à charbon (témoin).' },
          { time: '20:55', label: 'Prof. Édouard Vane entre SEUL dans la Salle des Cornues.', highlight: true },
          { time: '21:10', label: 'Silhouette à lunettes aperçue refermant le coffre aux acides.', highlight: true },
          { time: '21:20', label: 'Édouard Vane quitte le labo. Vapeurs orangées dans le conduit.' },
          { time: '21:45', label: 'Lyra quitte la serre et donne l’alerte devant la porte.' },
        ],
      },
      a01_c5: {
        kind: 'audio',
        durationLabel: '0:24',
        style: 'dictaphone',
        synthEffect: 'chime',
        transcript: [
          { time: '00:00', speaker: 'Conseil des Régents', line: '« Mon cher Édouard, la décision est irrévocable. »' },
          { time: '00:07', speaker: 'Conseil des Régents', line: '« La sphère d’or remplacera définitivement votre conférence sur les vapeurs. »' },
          { time: '00:15', speaker: 'Note en marge', line: '« Si cette démonstration échoue, toutefois, le comité réexaminera votre chaire… »' },
        ],
      },
    },
  },

  'a-02': {
    sceneImagePath: `${BASE}scenes/a-02.webp`,
    sceneMoodLine:
      'La coupole sent encore l’huile de camélia fraîche. La nuit est noire d’encre : fouille les 7 recoins de l’Observatoire.',
    floorPlan: {
      title: 'Grand Observatoire & Cour Ouest',
      timeLabel: '21 h 50 – 23 h 15',
      rooms: [
        { id: 'coupole', name: 'Tour / Coupole', x: 6, y: 12, w: 42, h: 42, isCrimeScene: true, note: 'Vitrine ouverte' },
        { id: 'cour', name: 'Loge & Cour Ouest', x: 52, y: 12, w: 42, h: 38, note: 'Aucune lanterne' },
        { id: 'doyen', name: 'Maison du Doyen', x: 6, y: 58, w: 42, h: 32, note: '4 témoins' },
        { id: 'atelier', name: 'Salle des Parchemins', x: 52, y: 54, w: 42, h: 36, note: 'Rez-de-chaussée' },
      ],
      placements: [
        { suspectId: 'nolan', roomId: 'coupole', timeNote: '21 h 55 – 22 h 10 (avec sac)', suspicious: true },
        { suspectId: 'astrid', roomId: 'doyen', timeNote: 'Dortoir après 22 h 30' },
        { suspectId: 'moreau', roomId: 'doyen', timeNote: 'Dîner 20 h 00 – 23 h 40' },
        { suspectId: 'seraphine', roomId: 'cour', timeNote: 'Loge ouest 22 h 00 – 00 h 00', suspicious: true },
        { suspectId: 'tybalt', roomId: 'atelier', timeNote: '21 h 00 – 23 h 30' },
      ],
    },
    clueHotspots: {
      a02_c1: { x: 29, y: 27, label: 'Lunette & ciel noir', icon: 'cam' },
      a02_c2: { x: 88, y: 49, label: 'Engrenages huilés', icon: 'gear' },
      a02_c3: { x: 50, y: 49, label: 'Vitrine vide (1610)', icon: 'lens' },
      a02_c4: { x: 42, y: 89, label: 'Feuillet sur le banc', icon: 'doc' },
      a02_c5: { x: 20, y: 48, label: 'Fenêtre dôme ouest', icon: 'map' },
      a02_c6: { x: 81, y: 81, label: 'Valise d’horloger', icon: 'key' },
      a02_c7: { x: 11, y: 74, label: 'Cartes célestes', icon: 'tape' },
    },
    clueMedia: {
      a02_c1: {
        kind: 'video',
        variant: 'moon-phase',
        title: 'Simulation Astronomique · 9 Nov. 1904',
        timestampLabel: '23 h 00 · ÉPHÉMÉRIDES',
        caption: 'Compare l’illumination réelle de la cour (0 % Nouvelle Lune vs Pleine Lune).',
        frames: [
          { time: '22:00', label: 'Astrid quitte la coupole : visibilité nulle au sol.' },
          { time: '22:30', label: 'Lune alignée côté Soleil : face éclairée invisible depuis la Terre.' },
          { time: '23:00', label: 'NOUVELLE LUNE (0 % lumière) : faux témoignage de Séraphine !', highlight: true },
          { time: '23:15', label: 'Le carillon déclenche l’alarme dans l’obscurité totale.' },
        ],
      },
      a02_c2: {
        kind: 'lab',
        variant: 'clock-delay',
        instruction:
          'Règle le ressort retardateur de Nolan pour voir comment un vol commis à 22 h 10 sonne à 23 h 15.',
        successBanner:
          'Décalage exact : 22 h 10 + 65 min = 23 h 15 ! L’horloge a fabriqué son faux alibi.',
      },
      a02_c7: {
        kind: 'audio',
        durationLabel: '0:21',
        style: 'voice',
        synthEffect: 'chime',
        transcript: [
          { time: '00:00', speaker: 'Doyen', line: '« Je confirme formellement : le Professeur Moreau était à ma table dès 20 h 00. »' },
          { time: '00:08', speaker: 'Doyen', line: '« Trois collègues peuvent en jurer. Il n’a pas quitté le salon avant 23 h 40. »' },
          { time: '00:15', speaker: 'Doyen', line: '« Nous avons entendu le carillon de 23 h 15 depuis le salon ! »' },
        ],
      },
    },
  },

  'a-03': {
    sceneImagePath: `${BASE}scenes/a-03.webp`,
    sceneMoodLine:
      'Les archives humides résonnent sous la voûte. Inspecte les 8 pièces étalées entre la cheminée, les tuyaux et la grande carte.',
    floorPlan: {
      title: 'Cité d’Émeraude — Réseau & Quartiers',
      timeLabel: '1780 – 1784',
      rooms: [
        { id: 'nord', name: 'Quartiers Nord (Aqueduc)', x: 6, y: 12, w: 42, h: 40, isCrimeScene: true, note: '78 % de malades' },
        { id: 'conseil', name: 'Palais du Conseil', x: 52, y: 12, w: 42, h: 36, note: 'Alertes brûlées' },
        { id: 'sud', name: 'Vieux Quartier Sud', x: 6, y: 56, w: 42, h: 34, note: 'Puits pierre (2 %)' },
        { id: 'fonderie', name: 'Fonderie de Plomb', x: 52, y: 52, w: 42, h: 38, note: '29 000 écus' },
      ],
      placements: [
        { suspectId: 'valerien', roomId: 'conseil', timeNote: 'A signé les reçus 1782', suspicious: true },
        { suspectId: 'clementine', roomId: 'conseil', timeNote: 'A sauvé des cendres' },
        { suspectId: 'gaspard', roomId: 'fonderie', timeNote: 'Contrat plomb 1780', suspicious: true },
        { suspectId: 'helene', roomId: 'nord', timeNote: 'Observe le liseré bleu' },
        { suspectId: 'isolde', roomId: 'sud', timeNote: 'Même farine nord/sud' },
        { suspectId: 'alvez', roomId: 'nord', timeNote: 'Rumeur du seigle', suspicious: true },
      ],
    },
    clueHotspots: {
      a03_c1: { x: 62, y: 38, label: 'Carte des aqueducs', icon: 'map' },
      a03_c2: { x: 10, y: 72, label: 'Sacs de seigle', icon: 'flask' },
      a03_c3: { x: 79, y: 63, label: 'Fioles & bandes pH', icon: 'flask' },
      a03_c4: { x: 54, y: 84, label: 'Registre scellé', icon: 'doc' },
      a03_c5: { x: 66, y: 63, label: 'Tuyaux en plomb', icon: 'gear' },
      a03_c6: { x: 21, y: 81, label: 'Pain du quartier sud', icon: 'tape' },
      a03_c7: { x: 45, y: 70, label: 'Balance du marchand', icon: 'doc' },
      a03_c8: { x: 70, y: 89, label: 'Loupe médicale', icon: 'lens' },
    },
    clueMedia: {
      a03_c1: {
        kind: 'video',
        variant: 'city-spread',
        title: 'Cartographie Épidémique · 1781–1784',
        timestampLabel: 'SOURCE NORD vs SUD',
        caption: 'Regarde les cas exploser uniquement le long des nouveaux tuyaux en plomb.',
        frames: [
          { time: '1780', label: 'Inauguration de l’aqueduc Nord (tuyaux en plomb).' },
          { time: '1781', label: 'Premières coliques et fatigue dans les quartiers Nord.' },
          { time: '1782', label: '78 % des malades suivent le tracé nord ; quartier sud intact (2 %).', highlight: true },
          { time: '1784', label: 'Exode massif pendant que le vieux puits sud reste épargné.' },
        ],
      },
      a03_c3: {
        kind: 'lab',
        variant: 'ph-lead',
        instruction:
          'Compare une eau calcaire (pH 7,4) et la source Nord (pH 5,4) en contact avec une conduite en plomb.',
        successBanner:
          'À pH 5,4, aucune croûte protectrice : le plomb se dissout en ions Pb²⁺ invisibles !',
      },
      a03_c6: {
        kind: 'audio',
        durationLabel: '0:26',
        style: 'voice',
        transcript: [
          { time: '00:00', speaker: 'Boulanger du Sud', line: '« On achète exactement la même farine de seigle qu’au nord, chez Maîtresse Isolde. »' },
          { time: '00:10', speaker: 'Boulanger du Sud', line: '« Mais ici on pétrit le pain avec l’eau du vieux puits en pierre. »' },
          { time: '00:18', speaker: 'Boulanger du Sud', line: '« Et nos familles vont parfaitement bien ! Ce n’est pas le pain… »' },
        ],
      },
    },
  },

  's-01': {
    sceneImagePath: `${BASE}scenes/s-01.webp`,
    sceneMoodLine:
      'Le néon grésille au-dessus de la bobine calcinée. Une odeur d’ozone flotte dans le sous-sol B3 : trouve les 6 preuves.',
    floorPlan: {
      title: 'Secteur 83 — Sous-sol B3 & Niveau 0',
      timeLabel: '22 h 00 – 22 h 25',
      rooms: [
        { id: 'reacteur', name: 'Salle Réacteur B3', x: 6, y: 12, w: 42, h: 42, isCrimeScene: true, note: 'Surtension 22 h 14' },
        { id: 'faraday', name: 'Local Blindé Cuivre', x: 52, y: 12, w: 42, h: 36, note: 'Cage de Faraday' },
        { id: 'parking', name: 'Parking Extérieur', x: 6, y: 58, w: 42, h: 32, note: 'Boussoles déviées' },
        { id: 'poste', name: 'Accueil & Bureau 04', x: 52, y: 52, w: 42, h: 38, note: 'Niveau 0 vérifié' },
      ],
      placements: [
        { suspectId: 'lucas', roomId: 'faraday', timeNote: 'Prétend avoir appelé dedans', suspicious: true },
        { suspectId: 'chloe', roomId: 'parking', timeNote: '22 h 00 – 22 h 25' },
        { suspectId: 'voss', roomId: 'poste', timeNote: 'Bureau 04 (confirmé)' },
        { suspectId: 'harper', roomId: 'poste', timeNote: 'Veille radio niveau 0' },
      ],
    },
    clueHotspots: {
      s01_c1: { x: 17, y: 39, label: 'Porte en cuivre', icon: 'key' },
      s01_c2: { x: 71, y: 83, label: 'Badge magnétique', icon: 'doc' },
      s01_c3: { x: 16, y: 77, label: 'Lecteur cassette', icon: 'tape' },
      s01_c4: { x: 86, y: 81, label: 'Dossier d’audit', icon: 'doc' },
      s01_c5: { x: 78, y: 55, label: 'Boussoles déviées', icon: 'cam' },
      s01_c6: { x: 50, y: 46, label: 'Bobine magnétique', icon: 'gear' },
    },
    clueMedia: {
      s01_c1: {
        kind: 'lab',
        variant: 'faraday',
        instruction:
          'Ferme la porte en cuivre (Cage de Faraday) et teste l’émission du talkie-walkie de Lucas.',
        successBanner:
          'Porte fermée = 0 % de signal ! Lucas mentait forcément sur sa position à 22 h 13.',
      },
      s01_c3: {
        kind: 'audio',
        durationLabel: '0:22',
        style: 'cassette',
        synthEffect: 'static_cutoff',
        transcript: [
          { time: '22:12', speaker: 'Audio couloir', line: '« [bruit métallique de tournevis près du réacteur] »' },
          { time: '22:13', speaker: 'Lucas (radio)', line: '« Ici Lucas, ras… signal clair et net… »' },
          { time: '22:14', speaker: 'Interférence EMF', line: '« [GRÉSILLEMENT VIOLENT — BANDE EFFACÉE SUR 10 SECONDES] »' },
        ],
      },
      s01_c5: {
        kind: 'video',
        variant: 'emf-pulse',
        title: 'Relevé EMF · Impulsion 22 h 14',
        timestampLabel: 'CAPTEURS B3 · 40 M',
        caption: 'Observation de la déviation brutale des aiguilles de boussole (effet Ørsted).',
        frames: [
          { time: '22:12', label: 'Champ magnétique ambiant stable (aiguille vers le Nord).' },
          { time: '22:14', label: 'Pic de courant dans la bobine : champ parasite massif !', highlight: true },
          { time: '22:14', label: 'Boussoles déviées jusqu’à 40 m et badge à <1,5 m effacé.', highlight: true },
          { time: '22:15', label: 'Coupure générale : retour lent au Nord magnétique.' },
        ],
      },
    },
  },

  's-02': {
    sceneImagePath: `${BASE}scenes/s-02.webp`,
    sceneMoodLine:
      'L’oscilloscope trace une onde hypnotique dans la nuit d’octobre 85. Chaque appareil sur ce bureau cache une signature.',
    floorPlan: {
      title: 'Station d’Écoute Montclair',
      timeLabel: '23 h 50 – 00 h 20',
      rooms: [
        { id: 'ecoute', name: 'Salle d’Écoute CRT', x: 6, y: 12, w: 42, h: 40, isCrimeScene: true, note: 'Cassette 50 Hz' },
        { id: 'toit', name: 'Terrasse Antenne', x: 52, y: 12, w: 42, h: 36, note: 'Badge 23 h 50' },
        { id: 'ordi', name: 'Salle Disquettes', x: 6, y: 56, w: 42, h: 34, note: 'Antenne Mike' },
        { id: 'radar', name: 'Poste Radar Sud', x: 52, y: 52, w: 42, h: 38, note: '60 Hz stable' },
      ],
      placements: [
        { suspectId: 'elena', roomId: 'toit', timeNote: '23 h 50 – 00 h 20', suspicious: true },
        { suspectId: 'mike', roomId: 'ordi', timeNote: 'Capte le code +3' },
        { suspectId: 'samir', roomId: 'radar', timeNote: 'Veille sud (RAS)' },
        { suspectId: 'briggs', roomId: 'ecoute', timeNote: 'Parle de signal cosmique', suspicious: true },
        { suspectId: 'margo', roomId: 'radar', timeNote: 'Zone publique' },
      ],
    },
    clueHotspots: {
      s02_c1: { x: 42, y: 52, label: 'Oscilloscope 50 Hz', icon: 'tape' },
      s02_c2: { x: 60, y: 27, label: 'Note « PLQXLW »', icon: 'flask' },
      s02_c3: { x: 70, y: 46, label: 'Casque audio HF', icon: 'doc' },
      s02_c4: { x: 18, y: 58, label: 'Magnétophone & mallette', icon: 'key' },
      s02_c5: { x: 81, y: 81, label: 'Plans réseau 60 Hz', icon: 'map' },
      s02_c6: { x: 91, y: 46, label: 'Accès toit antenne', icon: 'cam' },
      s02_c7: { x: 55, y: 54, label: 'Récepteur radio', icon: 'doc' },
    },
    clueMedia: {
      s02_c1: {
        kind: 'audio',
        durationLabel: '0:25',
        style: 'cassette',
        synthEffect: 'hum_50hz',
        transcript: [
          { time: '00:00', speaker: 'Fond sonore', line: '« [bourdonnement électrique continu mesuré à 50,00 Hz — Europe] »' },
          { time: '00:08', speaker: 'Voix synthétique', line: '« P… L… Q… X… L… W… »' },
          { time: '00:18', speaker: 'Analyseur ENF', line: '« Impossible en direct à Montclair (réseau américain = 60 Hz) ! »' },
        ],
      },
      s02_c2: {
        kind: 'lab',
        variant: 'caesar-wheel',
        instruction:
          'Fais glisser le décalage de César pour décrypter la séquence « PLQXLW » entendue sur la bande.',
        successBanner:
          'Décalage -3 confirmé : PLQXLW se traduit par « MINUIT » — c’est un code humain !',
      },
      s02_c6: {
        kind: 'video',
        variant: 'cctv-roof',
        title: 'CAM-TOIT · Accès Terrasse Antenne',
        timestampLabel: '1985-10-18 · 23:50:00',
        caption: 'Enregistrement du lecteur de badge de la porte nord du toit.',
        frames: [
          { time: '23:50', label: 'Badge Elena Rostova ouvre la terrasse Antenne.', highlight: true },
          { time: '00:04', label: 'Voyant rouge du relais directionnel actif vers l’est.' },
          { time: '00:12', label: 'Transmission du signal codé « PLQXLW ».', highlight: true },
          { time: '00:20', label: 'Elena referme la porte et retourne au bureau.' },
        ],
      },
    },
  },

  's-03': {
    sceneImagePath: `${BASE}scenes/s-03.webp`,
    sceneMoodLine:
      'La pluie frappe la vitre donnant sur la carrière et ses fûts rouillés. Inspecte les 8 indices scientifiques de Montclair.',
    floorPlan: {
      title: 'Vallée de Montclair — Flux Souterrain',
      timeLabel: '1983 – 1986',
      rooms: [
        { id: 'carriere', name: 'Carrière Nord-Ouest', x: 6, y: 12, w: 42, h: 40, isCrimeScene: true, note: '38 fûts TCE' },
        { id: 'amont', name: 'Puits « Propres » (Ouest)', x: 52, y: 12, w: 42, h: 36, note: 'EN AMONT (0 µg/L)' },
        { id: 'est', name: 'Quartier Est (Aval)', x: 52, y: 52, w: 42, h: 38, isCrimeScene: true, note: '280 µg/L TCE !' },
        { id: 'usine', name: 'Usine ChemCore', x: 6, y: 56, w: 42, h: 34, note: 'Recyclage stoppé' },
      ],
      placements: [
        { suspectId: 'owen', roomId: 'usine', timeNote: 'Contrat résilié 1983', suspicious: true },
        { suspectId: 'kane', roomId: 'carriere', timeNote: 'Livraisons fûts P.O.' },
        { suspectId: 'finch', roomId: 'amont', timeNote: 'Teste en amont !', suspicious: true },
        { suspectId: 'morales', roomId: 'est', timeNote: 'Prétend 30 ans (argile)', suspicious: true },
        { suspectId: 'nora', roomId: 'est', timeNote: 'Mesures lycée aval' },
        { suspectId: 'holloway', roomId: 'carriere', timeNote: 'Compte 38 fûts' },
      ],
    },
    clueHotspots: {
      s03_c1: { x: 34, y: 35, label: 'Carte de la nappe', icon: 'map' },
      s03_c2: { x: 75, y: 80, label: 'Classeur factures', icon: 'doc' },
      s03_c3: { x: 7, y: 30, label: 'Carottes de sol', icon: 'flask' },
      s03_c4: { x: 20, y: 78, label: 'Flacons d’eau TCE', icon: 'flask' },
      s03_c5: { x: 46, y: 63, label: 'Machine & archive Kane', icon: 'tape' },
      s03_c6: { x: 89, y: 84, label: 'Chronologie démog.', icon: 'doc' },
      s03_c7: { x: 54, y: 34, label: 'Note honoraires', icon: 'key' },
      s03_c8: { x: 74, y: 44, label: 'Fûts dans la carrière', icon: 'cam' },
    },
    clueMedia: {
      s03_c1: {
        kind: 'video',
        variant: 'aquifer-plume',
        title: 'Simulation Hydrogéologique · Nappe NO → SE',
        timestampLabel: 'FLUX 0,85 M/JOUR',
        caption: 'Vois pourquoi les tests de la mairie affichent 0 µg/L alors que le quartier Est est touché.',
        frames: [
          { time: 'Jan 83', label: 'Dépôt des 38 fûts de TCE dans le gravier au Nord-Ouest.' },
          { time: 'Fév 84', label: 'Le panache progresse vers le Sud-Est en passant sous la ville.' },
          { time: 'Juil 84', label: 'Arrivée dans le Quartier Est (450 m en ~18 mois) !', highlight: true },
          { time: 'Juin 86', label: 'La mairie ne prélève qu’à l’Ouest (AMONT) = biais total !', highlight: true },
        ],
      },
      s03_c3: {
        kind: 'lab',
        variant: 'darcy-soil',
        instruction:
          'Compare le temps de parcours du TCE sur 450 m entre l’argile (alléguée par Morales) et le vrai gravier.',
        successBanner:
          'Dans le gravier perméable (0,85 m/j), il ne faut que 17 à 18 mois — pas 30 ans !',
      },
      s03_c5: {
        kind: 'audio',
        durationLabel: '0:20',
        style: 'dictaphone',
        synthEffect: 'static_cutoff',
        transcript: [
          { time: '00:00', speaker: 'Victor Kane', line: '« Dès février 83, on a arrêté les trajets vers Éco-Incinération. »' },
          { time: '00:09', speaker: 'Victor Kane', line: '« On déchargeait la nuit dans la carrière ouest. »' },
          { time: '00:15', speaker: 'Victor Kane', line: '« Tous les bons portaient les initiales P.O. »' },
        ],
      },
    },
  },

  'm-01': {
    sceneImagePath: `${BASE}scenes/m-01.webp`,
    sceneMoodLine:
      'Sous le faisceau violet, le lot suspect luit d’un bleu criard. Fouille les 6 points de l’Imprimerie Royale.',
    floorPlan: {
      title: 'Imprimerie Royale — Plan Écarlate',
      timeLabel: '21 h 00 – 23 h 30',
      rooms: [
        { id: 'reserve', name: 'Réserve Papier', x: 6, y: 12, w: 42, h: 42, isCrimeScene: true, note: 'Échange à 21 h 42' },
        { id: 'encres', name: 'Table des Encres', x: 52, y: 12, w: 42, h: 36, note: 'Caméra continue' },
        { id: 'gravure', name: 'Atelier Gravure', x: 6, y: 58, w: 42, h: 32, note: 'Loupe & plaques' },
        { id: 'presses', name: 'Presses & Repos', x: 52, y: 52, w: 42, h: 38, note: 'Vérins pressés' },
      ],
      placements: [
        { suspectId: 'verone', roomId: 'reserve', timeNote: 'Colis plat à 21 h 42', suspicious: true },
        { suspectId: 'kyoto', roomId: 'encres', timeNote: '21 h 00 – 23 h 30' },
        { suspectId: 'prague', roomId: 'presses', timeNote: 'Pause repos 21 h – 23 h 30' },
        { suspectId: 'sienne', roomId: 'presses', timeNote: 'Réglage presse n°2' },
      ],
    },
    clueHotspots: {
      m01_c1: { x: 45, y: 44, label: 'Lampe UV 365 nm', icon: 'flask' },
      m01_c2: { x: 80, y: 55, label: 'Loupe de graveur', icon: 'lens' },
      m01_c3: { x: 76, y: 81, label: 'Reçu froissé', icon: 'doc' },
      m01_c4: { x: 13, y: 79, label: 'Ramettes coton', icon: 'map' },
      m01_c5: { x: 91, y: 16, label: 'Caméra couloir A', icon: 'cam' },
      m01_c6: { x: 91, y: 87, label: 'Téléphone satellite', icon: 'tape' },
    },
    clueMedia: {
      m01_c1: {
        kind: 'lab',
        variant: 'uv-lamp',
        instruction:
          'Allume ou déplace la lampe UV (365 nm) au-dessus des deux billets pour révéler le faux papier.',
        successBanner:
          'Fluorescence bleu néon détectée ! Le papier contient du bois et des azurants optiques.',
      },
      m01_c5: {
        kind: 'video',
        variant: 'cctv-hall',
        title: 'CAM-01 · Couloir A — Accès Réserve',
        timestampLabel: '21:42:18 · REC',
        caption: 'Extrait horodaté des déplacements devant la réserve de papier.',
        frames: [
          { time: '21:00', label: 'Kyoto reste fixée à la table des encres (aucune sortie).' },
          { time: '21:42', label: 'Vérone quitte la gravure avec un colis plat et entre en réserve !', highlight: true },
          { time: '21:46', label: 'Vérone ressort les mains vides et referme avec un double.' },
          { time: '21:50', label: 'Sienne ajuste la presse n°2 sans quitter le hall.' },
        ],
      },
      m01_c6: {
        kind: 'audio',
        durationLabel: '0:17',
        style: 'dictaphone',
        synthEffect: 'static_cutoff',
        transcript: [
          { time: '00:00', speaker: 'Intermédiaire', line: '« Remplace le coton par du papier ordinaire. »' },
          { time: '00:07', speaker: 'Intermédiaire', line: '« Dès que la police repère un lot brillant sous UV… »' },
          { time: '00:12', speaker: 'Intermédiaire', line: '« … je te garantis un sauf-conduit immédiat. »' },
        ],
      },
    },
  },

  'm-02': {
    sceneImagePath: `${BASE}scenes/m-02.webp`,
    sceneMoodLine:
      'L’eau miroite devant la porte circulaire entrebâillée. La graisse bleu marine sur les volants rouges n’est pas un hasard.',
    floorPlan: {
      title: 'Banque Impériale — Sous-sol –3',
      timeLabel: '02 h 00 – 02 h 20',
      rooms: [
        { id: 'vannes', name: 'Salle des Vannes B', x: 6, y: 12, w: 42, h: 40, isCrimeScene: true, note: 'Graisse bleue' },
        { id: 'coffre', name: 'Sas & Coffre Blindé', x: 52, y: 12, w: 42, h: 40, isCrimeScene: true, note: '+1,2 bar à 02 h 14' },
        { id: 'serveur', name: 'Serveur Isolé', x: 6, y: 56, w: 42, h: 34, note: 'Zéro piratage' },
        { id: 'hall', name: 'Hall & Sortie Nord', x: 52, y: 56, w: 42, h: 34, note: '1,0 bar vérifié' },
      ],
      placements: [
        { suspectId: 'florence', roomId: 'vannes', timeNote: 'Revenue trempée 02 h 19', suspicious: true },
        { suspectId: 'seoul', roomId: 'serveur', timeNote: 'Terminal air-gapped' },
        { suspectId: 'dublin', roomId: 'hall', timeNote: 'Accuse Séoul' },
        { suspectId: 'marseille', roomId: 'hall', timeNote: 'Montre 1,0 bar stable' },
        { suspectId: 'soler', roomId: 'coffre', timeNote: 'Relevé baromètre' },
      ],
    },
    clueHotspots: {
      m02_c1: { x: 74, y: 44, label: 'Terminal serveur', icon: 'doc' },
      m02_c2: { x: 73, y: 82, label: 'Clé à molette', icon: 'key' },
      m02_c3: { x: 82, y: 65, label: 'Plan hydraulique', icon: 'flask' },
      m02_c4: { x: 31, y: 18, label: 'Caméra couloir C', icon: 'cam' },
      m02_c5: { x: 93, y: 85, label: 'Montre de plongée', icon: 'tape' },
      m02_c6: { x: 52, y: 50, label: 'Porte du coffre', icon: 'gear' },
      m02_c7: { x: 16, y: 54, label: 'Vannes à graisse bleue', icon: 'map' },
    },
    clueMedia: {
      m02_c3: {
        kind: 'lab',
        variant: 'pascal-column',
        instruction:
          'Monte la hauteur de la colonne d’eau (principe de Pascal) jusqu’à déclencher l’ouverture mécanique du sas.',
        successBanner:
          '12,2 m d’eau = +1,2 bar ! Le capteur hydrostatique ouvre le coffre sans aucun piratage.',
      },
      m02_c4: {
        kind: 'video',
        variant: 'cctv-vault',
        title: 'CAM-03 · Couloir C — Sous-sol –3',
        timestampLabel: '02:00:00 – 02:19:45',
        caption: 'Séquence de surveillance avant et après la montée en pression du sas.',
        frames: [
          { time: '02:00', label: 'Florence quitte la cafétéria avec sa clé chromée.', highlight: true },
          { time: '02:08', label: 'Chute brutale de débit dans la purge des vannes B.' },
          { time: '02:14', label: 'Seuil +1,2 bar atteint : déverrouillage mécanique du coffre !', highlight: true },
          { time: '02:19', label: 'Florence revient le bas du pantalon trempé.', highlight: true },
        ],
      },
      m02_c5: {
        kind: 'audio',
        durationLabel: '0:18',
        style: 'voice',
        synthEffect: 'static_cutoff',
        transcript: [
          { time: '00:00', speaker: 'Marseille', line: '« Ici la sortie nord. Ma montre de plongée indique 1,0 bar constant depuis 01 h 45. »' },
          { time: '00:10', speaker: 'Marseille', line: '« Impossible que l’eau soit venue de mon côté : tout vient des vannes B. »' },
        ],
      },
    },
  },

  'm-03': {
    sceneImagePath: `${BASE}scenes/m-03.webp`,
    sceneMoodLine:
      'L’argent a disparu des coffres éventrés, mais le cylindre d’eau de la balance d’Archimède ne sait pas mentir.',
    floorPlan: {
      title: 'Hôtel de la Monnaie — Cité de Valdor',
      timeLabel: '1596 – 1598',
      rooms: [
        { id: 'frappe', name: 'Atelier de Frappe', x: 6, y: 12, w: 42, h: 42, isCrimeScene: true, note: 'Alliage Cu/Ag' },
        { id: 'caveau', name: 'Caveau du Trésor', x: 52, y: 12, w: 42, h: 36, isCrimeScene: true, note: '12 t manquantes' },
        { id: 'port', name: 'Port & Amirauté', x: 6, y: 58, w: 42, h: 32, note: 'Cuivre de Chypre' },
        { id: 'halle', name: 'Halle aux Grains', x: 52, y: 52, w: 42, h: 38, note: 'Prix × 2,8' },
      ],
      placements: [
        { suspectId: 'pietro', roomId: 'frappe', timeNote: 'Certifie 99 % argent !', suspicious: true },
        { suspectId: 'paloma', roomId: 'caveau', timeNote: 'Décret & 12 t exportées', suspicious: true },
        { suspectId: 'lorenzo', roomId: 'caveau', timeNote: 'Signature aveugle' },
        { suspectId: 'marco', roomId: 'port', timeNote: 'Payé en pièces cuivre' },
        { suspectId: 'vandijk', roomId: 'frappe', timeNote: 'Test d’Archimède' },
        { suspectId: 'beatriz', roomId: 'halle', timeNote: 'Courbe du blé' },
      ],
    },
    clueHotspots: {
      m03_c1: { x: 49, y: 49, label: 'Balance d’Archimède', icon: 'flask' },
      m03_c2: { x: 80, y: 72, label: 'Courbe des prix', icon: 'cam' },
      m03_c3: { x: 21, y: 85, label: 'Registre maritime', icon: 'doc' },
      m03_c4: { x: 13, y: 60, label: 'Coffres vidés', icon: 'key' },
      m03_c5: { x: 92, y: 79, label: 'Décret royal scellé', icon: 'doc' },
      m03_c6: { x: 80, y: 45, label: 'Creuset & cuivre', icon: 'gear' },
      m03_c7: { x: 28, y: 70, label: 'Pièces rougeâtres', icon: 'tape' },
      m03_c8: { x: 92, y: 52, label: 'Fioles d’essai', icon: 'lens' },
    },
    clueMedia: {
      m03_c1: {
        kind: 'lab',
        variant: 'archimedes',
        instruction:
          'Plonge successivement la pièce de 1596 et celle de 1597 dans l’éprouvette d’Archimède.',
        successBanner:
          '9,52 g/cm³ contre 10,49 g/cm³ pour l’argent pur : près de 60 % de cuivre caché !',
      },
      m03_c2: {
        kind: 'video',
        variant: 'gresham-chart',
        title: 'Archives Marchandes · Prix du Blé (1594–1598)',
        timestampLabel: 'LOI DE GRESHAM',
        caption: 'Observation de la flambée des prix juste après la frappe allégée de janvier 1597.',
        frames: [
          { time: '1594–96', label: 'Prix du sac de blé parfaitement stable à 10 écus.' },
          { time: 'Jan 1597', label: 'Émission massive des pièces coupées au cuivre.', highlight: true },
          { time: 'Mar 1597', label: 'Les anciennes pièces pures disparaissent dans les coffres privés.' },
          { time: '1598', label: 'Le blé atteint 28 écus ! « La mauvaise monnaie chasse la bonne. »', highlight: true },
        ],
      },
      m03_c7: {
        kind: 'audio',
        durationLabel: '0:21',
        style: 'voice',
        transcript: [
          { time: '00:00', speaker: 'Maître Boulanger', line: '« Avant 1597, dix écus suffisaient pour un sac de blé entier. »' },
          { time: '00:09', speaker: 'Maître Boulanger', line: '« Aujourd’hui les pièces rougissent au pouce ! Elles n’ont plus le même poids. »' },
          { time: '00:15', speaker: 'Maître Boulanger', line: '« Ce n’est pas notre avidité : c’est la monnaie qui a perdu sa valeur ! »' },
        ],
      },
    },
  },
};

export function enrichCaseWithVisuals(base: BaseCaseFile): CaseFile {
  const vis = CASE_VISUALS[base.id];
  if (!vis) {
    throw new Error(`Missing visual enrichment for case ${base.id}`);
  }
  return {
    ...base,
    sceneImagePath: vis.sceneImagePath,
    sceneMoodLine: vis.sceneMoodLine,
    floorPlan: vis.floorPlan,
    clues: base.clues.map((clue) => ({
      ...clue,
      hotspot: vis.clueHotspots[clue.id] ?? clue.hotspot,
      media: vis.clueMedia[clue.id] ?? clue.media,
    })),
  };
}
