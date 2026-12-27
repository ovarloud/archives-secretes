import type { BaseCaseFile } from '../../types/game';

export const SECTOR83_CASES: BaseCaseFile[] = [
  {
    id: 's-01',
    code: 'S-01',
    universeId: 'sector83',
    difficulty: 1,
    difficultyLabel: 'Apprentie',
    title: 'Qui a saboté le Réacteur Magnétique ?',
    subtitle: 'Laboratoire Souterrain · 1984',
    mysteryQuestion:
      "Qui a inversé la bobine du réacteur à 22 h 14 en provoquant le black-out de tout le sous-sol ?",
    era: 'Novembre 1984',
    location: 'Sous-sol B3, Labo de Montclair',
    discipline: 'Physique · Cage de Faraday & Électromagnétisme',
    estimatedMinutes: 8,
    briefing: [
      "1984. Alerte rouge dans le Secteur 83 : à 22 h 14, le générateur électromagnétique expérimental a sauté. Les boussoles de l'étage pointent vers le mur nord, toutes les horloges analogiques se sont figées et la cassette d'enregistrement du test a été partiellement effacée.",
      "Un seul des quatre techniciens du sous-sol B3 s'est trahi par une erreur élémentaire de physique. Tu as 6 pièces du dossier classifié pour briser son alibi.",
      "Ouvre les indices, repère la loi physique bafouée et confronte le suspect.",
    ],
    sceneSummary:
      "Boussoles déviées, badge magnétique vidé, salle blindée en cuivre et coupure de bande à 22 h 14.",
    suspects: [
      {
        id: 'voss',
        name: 'Dr. Martin Voss',
        role: 'Directeur Scientifique',
        age: 54,
        motive:
          "Voulait retarder le test pour obtenir une rallonge budgétaire de l'État.",
        alibiSummary:
          "Était dans son bureau du rez-de-chaussée ; son badge magnétique est resté parfaitement intact.",
        bio: "Exigeant mais passionné par ses calculs de flux magnétique ; ne se déplace jamais sans son magnétophone.",
        portrait: {
          skin: '#E6C6A8',
          hair: '#696C70',
          hairStyle: 'swept',
          outfit: '#3D4852',
          outfitAccent: '#2FA39A',
          bgTint: '#1F2A2E',
          accessory: 'glasses',
          expression: 'neutral',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'voss_s1',
            topic: 'L’état de son badge',
            text: "Mon badge d'accès fonctionne parfaitement ce matin : il n'a pas été approché de la bobine au moment de la surtension.",
          },
        ],
      },
      {
        id: 'chloe',
        name: 'Chloé Mercer',
        role: 'Stagiaire Radioamateur',
        age: 18,
        motive:
          "Se méfie du réacteur depuis que sa boussole de randonnée s'est déréglée la semaine dernière.",
        alibiSummary:
          "Écoutait les fréquences civiles dans le parking à 22 h 14.",
        bio: "Génie des antennes bricolées et des ondes courtes, elle porte toujours son casque sur les épaules.",
        portrait: {
          skin: '#F0D3BB',
          hair: '#3F271E',
          hairStyle: 'bob',
          outfit: '#263847',
          outfitAccent: '#C93B3B',
          bgTint: '#1F2830',
          accessory: 'headset',
          expression: 'calm',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'chloe_s1',
            topic: 'Le signal de 22 h 14',
            text: "Dans le parking, ma boussole a brusquement tourné vers le sous-sol à 22 h 14 ! La bobine a libéré une impulsion magnétique énorme.",
          },
        ],
      },
      {
        id: 'lucas',
        name: 'Lucas Kowalski',
        role: 'Ingénieur Maintenance',
        age: 31,
        motive:
          "Risquait un licenciement après la découverte d'une erreur de câblage signée de sa main.",
        alibiSummary:
          "Assure être resté enfermé dans le local des serveurs blindé en cuivre pendant la panne.",
        bio: "Bricoleur rapide mais nerveux, il jure qu'il ne s'est pas approché du réacteur ce soir-là.",
        portrait: {
          skin: '#DCB291',
          hair: '#2E231D',
          hairStyle: 'short',
          outfit: '#30363C',
          outfitAccent: '#2FA39A',
          bgTint: '#252B31',
          accessory: 'badge',
          expression: 'tense',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'lucas_s1',
            topic: 'Son alibi radio',
            text: "Je n'étais pas près du réacteur à 22 h 14 ! J'étais enfermé dans le local d'étalonnage blindé en cuivre — et j'ai même discuté au talkie-walkie avec la garde depuis l'intérieur !",
          },
          {
            id: 'lucas_s2',
            topic: 'Le badge démagnétisé',
            text: "Si mon badge est effacé ce matin, c'est juste un vieux défaut plastique. Rien à voir avec un aimant !",
          },
        ],
      },
      {
        id: 'harper',
        name: 'Agent Diane Harper',
        role: 'Cheffe de la Sécurité',
        age: 42,
        motive:
          "Souhaite verrouiller le laboratoire pour reprendre le contrôle du programme.",
        alibiSummary:
          "Assure la veille radio au poste d'accueil du niveau 0.",
        bio: "Méthodique et impartiale, elle tient à ce que chaque anomalie radio soit consignée au cahier.",
        portrait: {
          skin: '#C49374',
          hair: '#1E1A18',
          hairStyle: 'ponytail',
          outfit: '#242B30',
          outfitAccent: '#C93B3B',
          bgTint: '#262124',
          accessory: 'earring',
          expression: 'neutral',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'harper_s1',
            topic: 'Le journal radio',
            text: "Vers 22 h 13, j'ai bien reçu un bref appel grésillant de Lucas — mais jamais aucun signal ne passe à travers les murs en cuivre du local d'étalonnage !",
          },
        ],
      },
    ],
    clues: [
      {
        id: 's01_c1',
        code: 'C-01',
        title: 'Notice technique — Cage de Faraday',
        type: 'document',
        source: 'Porte du local d’étalonnage',
        summary: 'Pourquoi le local blindé bloque-t-il les ondes ?',
        content:
          "« AVERTISSEMENT : Ce local est recouvert de plaques de cuivre reliées à la terre formant une cage de Faraday complète. Les ondes électromagnétiques (radio, talkie-walkie) sont totalement réfléchies ou absorbées par le blindage : AUCUNE communication radio ne peut entrer ni sortir porte fermée. »",
        keyFact:
          'Le local blindé en cuivre est une cage de Faraday : un talkie-walkie ne peut pas émettre depuis l’intérieur.',
        scientificTag: 'Cage de Faraday',
        relatedSuspectIds: ['lucas', 'harper'],
      },
      {
        id: 's01_c2',
        code: 'C-02',
        title: 'Inspection des badges magnétiques',
        type: 'lab_report',
        source: 'Lecteur d’accès B3',
        summary: 'Un seul badge a été effacé par une forte impulsion.',
        content:
          "• Badge Voss : piste magnétique OK.\n• Badge Chloé : piste magnétique OK.\n• Badge Harper : piste magnétique OK.\n• Badge Lucas Kowalski : TOTALEMENT DÉMAGNÉTISÉ (exposé à moins de 1,5 mètre de la bobine lors de la surtension de 22 h 14).",
        keyFact:
          'Seul le badge de Lucas a été démagnétisé à moins de 1,5 m du réacteur.',
        scientificTag: 'Champ magnétique',
        relatedSuspectIds: ['lucas'],
      },
      {
        id: 's01_c3',
        code: 'C-03',
        title: 'Cassette audio — Test B3',
        type: 'artifact',
        source: 'Magnétophone du couloir',
        summary: 'Une coupure étrange à 22 h 14 et une voix.',
        content:
          "22 h 12 : bruit de tournevis métallique près de la console.\n22 h 13 : « Ici Lucas, ras… » (signal fort et net, donc hors de la cage de cuivre).\n22 h 14 : violent grésillement magnétique et bande effacée sur 10 secondes.",
        keyFact:
          'L’appel radio de Lucas à 22 h 13 est arrivé net — impossible depuis la cage de Faraday.',
        scientificTag: 'Bande magnétique',
        relatedSuspectIds: ['lucas', 'harper'],
      },
      {
        id: 's01_c4',
        code: 'C-04',
        title: 'Rapport d’audit interne (brouillon)',
        type: 'document',
        source: 'Corbeille du local maintenance',
        summary: 'Une erreur gênante découverte la veille.',
        content:
          "« Audit électrique : l'inversion de polarité détectée sur le module secondaire est imputable à l'équipe de maintenance (fiche signée L. Kowalski). Mise à pied disciplinaire envisagée après le test de vendredi. »",
        keyFact:
          'Lucas risquait un renvoi immédiat à cause d’une erreur de câblage signée de son nom.',
        scientificTag: 'Mobile',
        relatedSuspectIds: ['lucas'],
      },
      {
        id: 's01_c5',
        code: 'C-05',
        title: 'Relevé des boussoles',
        type: 'map',
        source: 'Couloir B3 & parking',
        summary: 'La portée de l’impulsion électromagnétique.',
        content:
          "À 22 h 14, le courant intense passant dans la bobine a créé un champ magnétique parasite suffisamment fort pour dévier les aiguilles de boussole jusqu'à 40 mètres de distance, et effacer tout support magnétique situé dans la salle.",
        keyFact:
          'Un courant électrique intense génère un champ magnétique capable de dévier une boussole.',
        scientificTag: 'Effet Ørsted',
        relatedSuspectIds: ['chloe', 'lucas'],
      },
      {
        id: 's01_c6',
        code: 'C-06',
        title: 'Registre de ronde du niveau 0',
        type: 'timeline',
        source: 'Poste de garde',
        summary: 'Les présences confirmées en dehors de B3.',
        content:
          "• 21 h 50 – 22 h 30 : Dr. Voss au bureau 04 (confirmé par la secrétaire).\n• 22 h 00 – 22 h 25 : Chloé au parking extérieur (vue par le gardien).\n• 22 h 05 – 22 h 30 : Agent Harper au poste radio.",
        keyFact:
          'Voss, Chloé et Harper étaient tous vérifiés loin du sous-sol B3 à 22 h 14.',
        scientificTag: 'Alibis',
        relatedSuspectIds: ['voss', 'chloe', 'harper'],
      },
    ],
    contradictions: [
      {
        id: 's01_contra_1',
        suspectId: 'lucas',
        statementId: 'lucas_s1',
        clueId: 's01_c1',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Lucas prétend avoir appelé au talkie-walkie depuis l'intérieur du local blindé en cuivre. Or la notice technique (C-01) rappelle que ce local est une cage de Faraday : aucune onde radio ne traverse le cuivre ! S'il a parlé à la radio à 22 h 13, il était dehors — tout près du réacteur.",
        suspectReaction:
          "Lucas déglutit devant la fiche technique : « Je… j'avais oublié le blindage en cuivre… J'étais juste venu cacher mon erreur de câblage avant vendredi ! »",
      },
    ],
    deductionCriteria: [
      { id: 'faraday', shortLabel: 'Radio', fullLabel: 'Ment sur la cage de Faraday' },
      { id: 'badge', shortLabel: 'Badge', fullLabel: 'Badge démagnétisé' },
      { id: 'access', shortLabel: 'B3', fullLabel: 'Présent en B3 à 22 h 14' },
      { id: 'audit', shortLabel: 'Audit', fullLabel: 'Menacé par l’audit interne' },
    ],
    accusation: {
      who: {
        key: 'who',
        prompt: 'Qui a saboté le réacteur magnétique ?',
        options: [
          { id: 'voss', label: 'Dr. Martin Voss' },
          { id: 'chloe', label: 'Chloé Mercer' },
          { id: 'lucas', label: 'Lucas Kowalski' },
          { id: 'harper', label: 'Agent Diane Harper' },
        ],
        correctOptionId: 'lucas',
      },
      how: {
        key: 'how',
        prompt: "Quelle preuve scientifique détruit l'alibi radio du saboteur ?",
        options: [
          {
            id: 'faraday',
            label: 'Le local en cuivre est une cage de Faraday bloquant les ondes radio',
          },
          { id: 'gravity', label: 'La gravité bloque les haut-parleurs sous terre' },
          { id: 'sound', label: 'Un magnétophone ne fonctionne jamais en novembre' },
          { id: 'battery', label: 'Les talkies ne marchent qu’au soleil' },
        ],
        correctOptionId: 'faraday',
      },
      why: {
        key: 'why',
        prompt: 'Pourquoi a-t-il provoqué la panne ?',
        options: [
          { id: 'budget', label: 'Obtenir plus de budget pour le labo' },
          {
            id: 'audit',
            label: 'Masquer une erreur de câblage menaçant son poste',
          },
          { id: 'control', label: 'Faire fermer le laboratoire définitivement' },
          { id: 'compass', label: 'Réparer la boussole de Chloé' },
        ],
        correctOptionId: 'audit',
      },
    },
    hints: [
      {
        level: 1,
        label: 'Piste légère',
        text: "Un des suspects affirme avoir passé un appel radio depuis une pièce très particulière. Relis la notice technique C-01.",
      },
      {
        level: 2,
        label: 'Rapprochement',
        text: "Une cage de Faraday bloque les ondes radio. Regarde la 1re déclaration de Lucas Kowalski et vérifie aussi quel badge a été démagnétisé (C-02).",
      },
      {
        level: 3,
        label: 'Quasi-révélation',
        text: "Confronte la 1re déclaration de Lucas avec C-01 (« Cage de Faraday »). Il a agi pour cacher l'erreur de câblage signalée dans l'audit C-04.",
      },
    ],
    resolutionNarrative:
      "Poussé par la panique de perdre son poste à cause d'une erreur de câblage, Lucas Kowalski a volontairement inversé la bobine pour provoquer une panne générale et effacer ses traces. Son badge magnétique vidé le trahissait déjà, mais c'est la physique qui l'a achevé : impossible d'envoyer un signal talkie-walkie depuis une cage de Faraday fermée !",
    factSheet: {
      title: 'Ørsted (1820) & Cage de Faraday (1836) : électricité et magnétisme liés',
      discipline: 'Physique électromagnétique',
      realFacts: [
        "En 1820, le physicien danois Hans Christian Ørsted remarque par hasard qu'une aiguille de boussole dévie dès qu'un courant électrique traverse un fil voisin. C'est la preuve que l'électricité et le magnétisme forment une seule force.",
        "En 1836, Michael Faraday découvre qu'une enceinte métallique conductrice redistribue les charges électriques sur sa surface extérieure et annule le champ à l'intérieur : c'est la cage de Faraday (exactement le principe qui explique pourquoi votre téléphone capte mal dans un ascenseur métallique ou un tunnel).",
        "À l'inverse, un champ magnétique puissant peut effacer les informations stockées sur une bande magnétique (les anciennes cassettes audio ou la piste noire des cartes et badges d'accès).",
      ],
      keyTakeaway:
        "Les ondes radio, les boussoles et les cassettes audio obéissent toutes aux lois de l'électromagnétisme.",
      historicalReference: 'Copenhague 1820 (Ørsted) · Londres 1836 (Faraday)',
    },
  },
  {
    id: 's-02',
    code: 'S-02',
    universeId: 'sector83',
    difficulty: 2,
    difficultyLabel: 'Détective',
    title: "Le Signal Fantôme de l'Automne 85",
    subtitle: 'Station d’Écoute Montclair · 1985',
    mysteryQuestion:
      'D’où provient réellement la mystérieuse cassette de chiffres captée à minuit — signal extraterrestre ou fuite orchestrée de l’intérieur ?',
    era: 'Octobre 1985',
    location: 'Toit Radio & Salle d’Écoute, Montclair',
    discipline: 'Acoustique · Fréquence 50/60 Hz & Chiffre de César',
    estimatedMinutes: 14,
    briefing: [
      "Automne 1985. Une bande magnétique anonyme est glissée sous la porte du labo de Montclair. On y entend une voix métallique égrenant une suite de lettres étranges avant un bip aigu. L'état-major parle immédiatement d'un « phénomène cosmique » et veut classer le dossier.",
      "Mais un vrai détective scientifique écoute aussi le silence entre les mots : le bourdonnement électrique de fond sur un enregistrement ne trompe jamais sur le continent où il a été capté.",
      "Décode le message, expose les deux mensonges et débloque la disquette secrète cachée au labo.",
    ],
    sceneSummary:
      "Bande audio à analyser sur l'oscilloscope, message crypté `PLQXLW` (+3), bourdonnement réseau à 50 Hz et une taupe parmi les analystes.",
    suspects: [
      {
        id: 'elena',
        name: 'Dr. Elena Rostova',
        role: 'Analyste Fréquences & Audio',
        age: 36,
        motive:
          "Transfère en secret les mesures de la station vers une antenne relais européenne.",
        alibiSummary:
          "Affirme que la bande a été enregistrée en direct dans le sous-sol de Montclair (États-Unis).",
        bio: "D'une intelligence brillante, elle maîtrise parfaitement la synthèse vocale et le filtrage de bruit sur oscilloscope.",
        portrait: {
          skin: '#EED6C2',
          hair: '#221E20',
          hairStyle: 'bob',
          outfit: '#222E35',
          outfitAccent: '#2FA39A',
          bgTint: '#1C262B',
          accessory: 'glasses',
          expression: 'smirk',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'elena_s1',
            topic: 'L’origine de la bande',
            text: "Je vous assure que j'ai enregistré cette bande en direct hier soir dans notre salle électrique de Montclair ! Elle n'a jamais quitté l'Amérique du Nord.",
          },
          {
            id: 'elena_s2',
            topic: 'Les lettres étranges',
            text: "Ces suites de lettres ne veulent rien dire : c'est probablement un bruit aléatoire de la bande magnétique.",
          },
        ],
      },
      {
        id: 'mike',
        name: 'Mike Teller',
        role: 'Technicien Informatique (19 ans)',
        age: 19,
        motive:
          "A bricolé une antenne sur le toit sans autorisation.",
        alibiSummary:
          "Était dans la salle des disquettes en train de copier des sauvegardes de jeu.",
        bio: "Fan de cryptographie et de radios de poche, il est le premier à avoir repéré le décalage d'alphabet.",
        portrait: {
          skin: '#E8C5A5',
          hair: '#4A3122',
          hairStyle: 'curly',
          outfit: '#394148',
          outfitAccent: '#CF9636',
          bgTint: '#252B31',
          accessory: 'headset',
          expression: 'calm',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'mike_s1',
            topic: 'Le code de la bande',
            text: "J'ai essayé un simple décalage de Jules César (+3) sur les lettres captées : ça donne un mot français très clair, pas du bruit cosmique !",
          },
        ],
      },
      {
        id: 'samir',
        name: 'Samir Haddad',
        role: 'Opérateur Radar',
        age: 28,
        motive:
          "A signalé la panne d'un relais radio deux jours plus tôt.",
        alibiSummary:
          "En poste devant le radar sud ; aucun écho aérien inhabituel cette nuit-là.",
        bio: "Rigoureux et calme, il préfère les faits mesurés aux légendes urbaines.",
        portrait: {
          skin: '#C89B7A',
          hair: '#1C1817',
          hairStyle: 'short',
          outfit: '#26343A',
          outfitAccent: '#2FA39A',
          bgTint: '#1F2A2E',
          accessory: 'badge',
          expression: 'neutral',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'samir_s1',
            topic: 'Le courant du labo',
            text: "Ici à Montclair, le réseau électrique américain tourne à 60 Hz très stable. Impossible d'avoir un ronflement à 50 Hz sur nos prises locales.",
          },
        ],
      },
      {
        id: 'briggs',
        name: 'Commandant Roy Briggs',
        role: 'Officier de Liaison',
        age: 51,
        motive:
          "Veut étouffer l'hypothèse d'une fuite humaine pour éviter une enquête interne humiliante.",
        alibiSummary:
          "Supervisait les rondes extérieures pendant la nuit.",
        bio: "Prompt à classer « secret défense » tout ce qui le dérange.",
        portrait: {
          skin: '#D9AE8E',
          hair: '#5B5956',
          hairStyle: 'short',
          outfit: '#2F362C',
          outfitAccent: '#C93B3B',
          bgTint: '#242922',
          accessory: 'collar',
          expression: 'tense',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'briggs_s1',
            topic: 'Nature du signal',
            text: "Oubliez l'espionnage ! Ce signal est un pur phénomène cosmique venu du ciel profond — aucune intervention humaine ni aucun message codé là-dedans !",
          },
        ],
      },
      {
        id: 'margo',
        name: 'Margo Vance',
        role: 'Journaliste Scientifique Locale',
        age: 29,
        motive:
          "A reçu une copie de la cassette pour enquêter sur le laboratoire.",
        alibiSummary:
          "N'a jamais mis les pieds dans la zone sécurisée sans escorte.",
        bio: "Curieuse et tenace, elle connaît les histoires de stations de nombres de la Guerre froide.",
        portrait: {
          skin: '#E6BEA1',
          hair: '#693B2A',
          hairStyle: 'wavy',
          outfit: '#45262B',
          outfitAccent: '#EAE2CF',
          bgTint: '#311E22',
          accessory: 'scarf',
          expression: 'calm',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'margo_s1',
            topic: 'Les stations de nombres',
            text: "Ça ressemble trait pour trait aux « stations de nombres » : des radios ondes courtes bien humaines qui transmettent des messages chiffrés la nuit.",
          },
        ],
      },
    ],
    clues: [
      {
        id: 's02_c1',
        code: 'R-01',
        title: 'Spectre acoustique — Oscilloscope CRT',
        type: 'lab_report',
        source: 'Analyse fréquentielle de la bande',
        summary: 'Le bourdonnement caché dans le silence de la cassette.',
        content:
          "Analyse du bruit de fond : présence d'une onde sinusoïdale continue très nette à 50,00 Hz (avec harmonique à 100 Hz). Rappel technique : le réseau électrique d'Amérique du Nord fonctionne en 60 Hz, tandis que l'Europe (et une grande partie du monde) fonctionne en 50 Hz.",
        keyFact:
          'Le bruit de fond vibre à 50 Hz (réseau européen), pas à 60 Hz (États-Unis).',
        scientificTag: 'ENF 50 Hz vs 60 Hz',
        relatedSuspectIds: ['elena', 'samir'],
      },
      {
        id: 's02_c2',
        code: 'R-02',
        title: 'Transcription chiffrée — « PLQXLW »',
        type: 'document',
        source: 'Relevé audio 00 h 12',
        summary: 'Un message de 6 lettres répété trois fois en fin de bande.',
        content:
          "Séquence vocale : P – L – Q – X – L – W.\nTest de décalage de César (reculer chaque lettre de 3 rangs dans l'alphabet) :\nP → M · L → I · Q → N · X → U · L → I · W → T\nRésultat : « MINUIT » — suivi de l'azimut exact de la boîte aux lettres relais !",
        keyFact:
          'En reculant chaque lettre de 3 rangs (César), PLQXLW signifie « MINUIT ».',
        scientificTag: 'Chiffre de César',
        relatedSuspectIds: ['briggs', 'mike', 'elena'],
      },
      {
        id: 's02_c3',
        code: 'R-03',
        title: 'Archives des stations ondes courtes',
        type: 'document',
        source: 'Dossier Radioamateur',
        summary: 'La vérité sur les transmissions nocturnes en 1985.',
        content:
          "Les « stations de nombres » utilisent des voix synthétiques ou monocordes sur les ondes courtes pour communiquer des rendez-vous chiffrés à des agents. Aucun phénomène naturel ni cosmique ne répète une séquence chiffrée en alphabet latin.",
        keyFact:
          'Les messages répétés à heure fixe sont typiques des transmissions humaines chiffrées.',
        scientificTag: 'Radio HF',
        relatedSuspectIds: ['margo', 'briggs'],
      },
      {
        id: 's02_c4',
        code: 'R-04',
        title: 'Facture de cassette magnétique',
        type: 'artifact',
        source: 'Bureau d’Elena',
        summary: 'Une marque de bande vendue uniquement à Zurich.',
        content:
          "Boîtier vide de marque « Helvetia-Chrome 60 » acheté en Europe — lot identique à la bande déposée sous la porte du labo.",
        keyFact:
          'Elena possède la même marque rare de cassettes européennes.',
        scientificTag: 'Indice matériel',
        relatedSuspectIds: ['elena'],
      },
      {
        id: 's02_c5',
        code: 'R-05',
        title: 'Note de service — Réseau électrique',
        type: 'map',
        source: 'Schéma technique Montclair',
        summary: 'Confirmation de la fréquence du site américain.',
        content:
          "Alimentation générale du Secteur 83 : 120 V / 60 Hz (stabilisé par groupe électrogène américain à 60 Hz). Tout appareil branché sur place laisse une signature de 60 Hz sur une cassette non filtrée.",
        keyFact:
          'Un enregistrement fait à Montclair porte obligatoirement une signature à 60 Hz.',
        scientificTag: 'Réseau électrique',
        relatedSuspectIds: ['samir', 'elena'],
      },
      {
        id: 's02_c6',
        code: 'R-06',
        title: 'Journal d’accès du toit',
        type: 'timeline',
        source: 'Badge porte nord',
        summary: 'Qui est monté à l’antenne à 23 h 50 ?',
        content:
          "• 23 h 50 : Badge d'Elena Rostova — ouverture terrasse Antenne.\n• 00 h 12 : Diffusion/réception du signal « PLQXLW ».\n• 00 h 20 : Retour d'Elena au bureau.",
        keyFact:
          'Elena était seule sur le toit à l’heure exacte de la transmission.',
        scientificTag: 'Chronologie',
        relatedSuspectIds: ['elena'],
      },
      {
        id: 's02_c7',
        code: 'R-07',
        title: 'Aveu prudent de Mike Teller',
        type: 'witness',
        source: 'Salle des ordinateurs',
        summary: 'Il n’est pas la source mais il a tout entendu.',
        content:
          "« Oui, j'avais mon antenne illégale sur le toit, mais je ne suis pas espion ! C'est moi qui ai vu la lumière rouge du relais d'Elena clignoter à minuit pile. »",
        keyFact:
          'Mike confirme l’activité du relais d’Elena à minuit.',
        scientificTag: 'Témoignage',
        relatedSuspectIds: ['mike', 'elena'],
      },
      {
        id: 's02_c8',
        code: 'R-08',
        title: 'Disquette 5"¼ cachée (débloquée)',
        type: 'artifact',
        source: 'Faux plafond du bureau d’Elena',
        summary: 'La preuve numérique de l’échange avec l’Europe !',
        content:
          "Contenu de la disquette « TEST_AUDIO » : plans des fréquences du Secteur 83, clé de décalage César = +3, et journal de transfert indiquant : « Bande maîtresse enregistrée à Genève (50 Hz) puis déposée ici pour tester la couverture cosmique du commandant Briggs. »",
        keyFact:
          'La bande a été préparée en Europe (50 Hz) pour transférer les plans sous couvert d’un « signal cosmique ».',
        scientificTag: 'Pièce maîtresse',
        relatedSuspectIds: ['elena'],
        unlockedByContradictionId: 's02_contra_2',
      },
    ],
    contradictions: [
      {
        id: 's02_contra_1',
        suspectId: 'briggs',
        statementId: 'briggs_s1',
        clueId: 's02_c2',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Le Commandant Briggs soutient que le signal est purement « cosmique », sans aucun message codé. Or la suite « PLQXLW » (R-02) se déchiffre en César (-3) pour donner le mot exact « MINUIT » ! Un phénomène naturel n'emploie pas la cryptographie romaine.",
        suspectReaction:
          "Briggs toussote bruyamment : « Bon sang… un chiffre de César ? J'espérais que ce serait un simple parasite radar… »",
      },
      {
        id: 's02_contra_2',
        suspectId: 'elena',
        statementId: 'elena_s1',
        clueId: 's02_c1',
        dramaticCallout: 'ALIBI BRISÉ !',
        explanation:
          "Elena jure avoir enregistré la bande en direct à Montclair (États-Unis, 60 Hz). Or l'oscilloscope (R-01) révèle un ronflement électrique net à 50 Hz — la signature européenne ! Vous inspectez son faux plafond et débloquez la disquette cachée (R-08).",
        suspectReaction:
          "Elena fixe l'écran vert de l'oscilloscope, médusée : « Personne… personne ne vérifie le bruit de fond en dessous de 100 hertz ! »",
        unlocksClueId: 's02_c8',
      },
    ],
    deductionCriteria: [
      { id: 'hz50', shortLabel: '50 Hz', fullLabel: 'Lien avec la bande 50 Hz' },
      { id: 'roof', shortLabel: 'Toit', fullLabel: 'Sur le toit à 23 h 50' },
      { id: 'cipher', shortLabel: 'Code', fullLabel: 'Connaît le code César +3' },
      { id: 'tape', shortLabel: 'Bande', fullLabel: 'Cassette européenne' },
    ],
    accusation: {
      who: {
        key: 'who',
        prompt: 'Qui orchestrait la fuite du signal fantôme ?',
        options: [
          { id: 'elena', label: 'Dr. Elena Rostova' },
          { id: 'mike', label: 'Mike Teller' },
          { id: 'samir', label: 'Samir Haddad' },
          { id: 'briggs', label: 'Commandant Roy Briggs' },
          { id: 'margo', label: 'Margo Vance' },
        ],
        correctOptionId: 'elena',
      },
      how: {
        key: 'how',
        prompt: 'Comment avez-vous prouvé que la bande venait d’Europe ?',
        options: [
          {
            id: 'enf',
            label: 'Le bourdonnement électrique à 50 Hz (vs 60 Hz aux États-Unis) + César (-3)',
          },
          { id: 'accent', label: 'Par l’accent cosmique de l’étoile' },
          { id: 'ink', label: 'Par la couleur verte de l’étiquette' },
          { id: 'radar', label: 'Le radar sud a photographié le satellite' },
        ],
        correctOptionId: 'enf',
      },
      why: {
        key: 'why',
        prompt: 'Quel était le but réel de cette mise en scène ?',
        options: [
          { id: 'ufo', label: 'Contacter une civilisation lointaine' },
          {
            id: 'leak',
            label: 'Exfiltrer les plans de fréquences en détournant l’attention vers un « signal cosmique »',
          },
          { id: 'game', label: 'Tester un jeu vidéo de cryptographie' },
          { id: 'close', label: 'Faire fermer la cafétéria de nuit' },
        ],
        correctOptionId: 'leak',
      },
    },
    hints: [
      {
        level: 1,
        label: 'Piste légère',
        text: "Décode mentalement PLQXLW en reculant de 3 lettres (R-02), puis regarde le chiffre en Hz repéré sur l'oscilloscope (R-01).",
      },
      {
        level: 2,
        label: 'Rapprochement',
        text: "Le Commandant nie tout code (→ R-02). Elena jure que la bande vient de Montclair aux États-Unis, pourtant elle vibre à 50 Hz (→ R-01).",
      },
      {
        level: 3,
        label: 'Quasi-révélation',
        text: "Confronte Briggs avec R-02 puis Elena avec R-01 pour révéler la disquette R-08 : Elena exfiltrait les plans grâce à un rendez-vous chiffré à MINUIT.",
      },
    ],
    resolutionNarrative:
      "Pas d'extraterrestres à Montclair ! La bande était une opération d'espionnage camouflée derrière le mythe du « signal cosmique » que le Commandant Briggs rêvait d'enterrer. La disquette d'Elena prouve qu'elle transférait les plans de fréquences vers un contact européen — trahie par la minuscule vibration de 50 Hz du réseau électrique imprimée dans le silence de la bande.",
    factSheet: {
      title: 'L’empreinte cachée des prises électriques : analyse ENF (50/60 Hz)',
      discipline: 'Physique acoustique & Criminalistique',
      realFacts: [
        "En Europe, le courant alternatif oscille environ 50 fois par seconde (50 Hz) ; en Amérique du Nord, il oscille à 60 Hz. Cette infime vibration est captée par les micros et les enregistreurs, créant un « bourdonnement » quasi inaudible en arrière-plan.",
        "La police scientifique moderne utilise réellement cette technique — l'ENF (Electric Network Frequency) — pour savoir sur quel continent un enregistrement audio a été réalisé et même, grâce aux micro-variations du réseau, à quelle minute précise !",
        "Le chiffre de César (décaler chaque lettre de +3 rangs) remonte à l'Antiquité romaine, et les célèbres « stations de nombres » sur ondes courtes ont vraiment existé durant toute la Guerre froide.",
      ],
      keyTakeaway:
        "Le bruit de fond d'un enregistrement raconte parfois plus de vérité que la voix enregistrée dessus.",
      historicalReference: 'Criminalistique ENF · Stations de nombres (Guerre froide)',
    },
  },
  {
    id: 's-03',
    code: 'S-03',
    universeId: 'sector83',
    difficulty: 3,
    difficultyLabel: 'Maître',
    title: 'Pourquoi Montclair se vide-t-elle ?',
    subtitle: 'Enquête Environnementale · 1986',
    mysteryQuestion:
      "Pourquoi les puits de Montclair se sont-ils empoisonnés en 1986, et comment l'usine et la mairie ont-elles faussé la science pour le cacher ?",
    era: 'Été 1986',
    location: 'Vallée industrielle de Montclair',
    discipline: 'Hydrogéologie · Panache de pollution & Échantillonnage',
    estimatedMinutes: 20,
    briefing: [
      "Depuis 1985, un tiers des familles du quartier Est de Montclair a déménagé. L'eau du robinet a un léger goût métallique, les poissons du ruisseau ont disparu et les journaux parlent d'une « ville maudite ». Pourtant, la mairie brandit fièrement un rapport officiel proclamant : « Eau parfaitement pure ! »",
      "Comment un rapport de laboratoire peut-il dire « pure » alors que tout un quartier tombe malade ? La réponse se cache dans le sens d'écoulement de la nappe phréatique et dans trois mensonges imbriqués.",
      "Démasque les trois contradictions en cascade et rassemble la preuve hydrogéologique décisive.",
    ],
    sceneSummary:
      "Carte de la nappe phréatique (flux Nord-Ouest → Sud-Est), fûts enfouis dans l'ancienne carrière, factures annulées depuis 1983 et puits de test mal placés.",
    suspects: [
      {
        id: 'finch',
        name: 'Maire Arthur Finch',
        role: 'Maire de Montclair',
        age: 57,
        motive:
          "Veut protéger les emplois de l'usine chimique et sa réélection de novembre 1986.",
        alibiSummary:
          "Brandit un rapport de laboratoire prouvant selon lui que toute l'eau de la ville est saine.",
        bio: "Politique souriant qui répète « aucune preuve scientifique ! » en évitant de montrer la carte des prélèvements.",
        portrait: {
          skin: '#E6C3A4',
          hair: '#7A7976',
          hairStyle: 'swept',
          outfit: '#2F3238',
          outfitAccent: '#C93B3B',
          bgTint: '#262426',
          accessory: 'collar',
          expression: 'smirk',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'finch_s1',
            topic: 'Le rapport « eau pure »',
            text: "Arrêtez la panique ! Notre rapport officiel de juin 1986 est formel : la nappe phréatique sous la carrière est pure et les tests couvrent fidèlement toute la zone habitée !",
          },
        ],
      },
      {
        id: 'owen',
        name: 'Dr. Patricia Owen',
        role: 'Directrice Qualité — Usine ChemCore',
        age: 45,
        motive:
          "Économiser des centaines de milliers de dollars de traitement des solvants chlorés (TCE).",
        alibiSummary:
          "Assure que l'usine fait recycler chaque litre de solvant par un centre agréé.",
        bio: "Froidement méthodique, elle a signé toutes les autorisations logistiques de l'usine depuis 1982.",
        portrait: {
          skin: '#F0D5BE',
          hair: '#3F2D22',
          hairStyle: 'bun',
          outfit: '#243038',
          outfitAccent: '#2FA39A',
          bgTint: '#1E272D',
          accessory: 'glasses',
          expression: 'neutral',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'owen_s1',
            topic: 'L’évacuation des solvants',
            text: "Pas une goutte de TCE n'a touché le sol ! Chaque année depuis 1980, nous payons une société agréée pour incinérer nos fûts en toute légalité.",
          },
          {
            id: 'owen_s2',
            topic: 'La carrière désaffectée',
            text: "Nous n'utilisons plus cette carrière depuis vingt ans. Si des fûts s'y trouvent, ils n'appartiennent pas à ChemCore.",
          },
        ],
      },
      {
        id: 'morales',
        name: 'Ing. Franck Morales',
        role: 'Consultant Géologue Engagé par l’Usine',
        age: 49,
        motive:
          "Touche un contrat très généreux pour publier une étude rassurante.",
        alibiSummary:
          "Soutient qu'une pollution ne pourrait jamais traverser 450 mètres de sol en seulement trois ans.",
        bio: "Spécialiste des sols qui a « oublié » que le sous-sol de Montclair n'est pas de l'argile mais du gravier.",
        portrait: {
          skin: '#D6A885',
          hair: '#2B2421',
          hairStyle: 'short',
          outfit: '#3D352B',
          outfitAccent: '#CF9636',
          bgTint: '#2E2822',
          accessory: 'badge',
          expression: 'smirk',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'morales_s1',
            topic: 'La vitesse de la pollution',
            text: "Scientifiquement impossible ! Dans un sous-sol imperméable, un polluant mettrait 30 ans à parcourir les 450 mètres jusqu'au quartier Est — pas trois ans !",
          },
        ],
      },
      {
        id: 'nora',
        name: 'Nora Chen',
        role: 'Professeure de Sciences au Lycée',
        age: 34,
        motive:
          "Ses élèves ont mesuré la qualité du ruisseau lors d'un projet de classe.",
        alibiSummary:
          "A transmis ses relevés d'analyse indépendants à la presse.",
        bio: "Brillante pédagogue, elle a dressé une carte de la nappe avec de simples mesures de hauteur d'eau.",
        portrait: {
          skin: '#F0D7BF',
          hair: '#1B1A1D',
          hairStyle: 'ponytail',
          outfit: '#26433E',
          outfitAccent: '#EAE2CF',
          bgTint: '#1D2F2C',
          accessory: 'glasses',
          expression: 'calm',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'nora_s1',
            topic: 'Les mesures du quartier Est',
            text: "Avec ma classe, nous avons comparé l'eau en amont et en aval : le polluant (TCE) explose uniquement au sud-est de la carrière !",
          },
        ],
      },
      {
        id: 'kane',
        name: 'Victor Kane',
        role: 'Ancien Chauffeur ChemCore',
        age: 52,
        motive:
          "Souhaite témoigner après avoir été licencié en 1985.",
        alibiSummary:
          "Affirme avoir reçu l'ordre de décharger des fûts de nuit dans la carrière.",
        bio: "Un peu bourru mais précis : il a gardé ses bons de livraison dans sa boîte à gants.",
        portrait: {
          skin: '#CFA080',
          hair: '#4D463F',
          hairStyle: 'short',
          outfit: '#342A24',
          outfitAccent: '#2FA39A',
          bgTint: '#29211D',
          accessory: 'collar',
          expression: 'tense',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'kane_s1',
            topic: 'Les trajets de 1983',
            text: "Dès février 1983, on m'a fait livrer les fûts marqués « SOLVANT-P.O. » dans la carrière nord-ouest au lieu du centre de recyclage.",
          },
        ],
      },
      {
        id: 'holloway',
        name: 'Shérif Jim Holloway',
        role: 'Shérif du Comté',
        age: 46,
        motive:
          "S'inquiète des rumeurs mais ne comprend pas la géologie.",
        alibiSummary:
          "A ouvert les scellés de la carrière après la plainte de Nora Chen.",
        bio: "Honnête mais pragmatique : il veut des preuves mathématiques solides avant d'inculper une usine.",
        portrait: {
          skin: '#DFB695',
          hair: '#5A412C',
          hairStyle: 'swept',
          outfit: '#453B2B',
          outfitAccent: '#C89B3C',
          bgTint: '#2E281F',
          accessory: 'hat',
          expression: 'neutral',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'holloway_s1',
            topic: 'La découverte en carrière',
            text: "En ouvrant le grillage de la carrière, j'ai bien compté 38 fûts rouillés qui fuyaient dans la couche de gravier.",
          },
        ],
      },
    ],
    clues: [
      {
        id: 's03_c1',
        code: 'H-01',
        title: 'Carte hydrogéologique & puits testés',
        type: 'map',
        source: 'Relevés de Nora Chen + Annexe Mairie',
        summary: 'Où les échantillons « eau pure » ont-ils réellement été pris ?',
        content:
          "Sens d'écoulement de la nappe phréatique : du NORD-OUEST vers le SUD-EST.\n• Carrière (fûts) : Nord-Ouest.\n• Quartier Est malade : 450 m au Sud-Est (EN AVAL du flux).\n• Les 3 puits « eau pure » du rapport officiel du Maire : tous creusés à l'Ouest / Nord-Ouest (EN AMONT de la carrière) — donc jamais traversés par l'eau polluée !",
        keyFact:
          'Le Maire n’a testé que des puits situés en amont de la carrière, jamais dans le panache aval.',
        scientificTag: 'Biais d’échantillonnage',
        relatedSuspectIds: ['finch', 'nora'],
      },
      {
        id: 's03_c2',
        code: 'H-02',
        title: 'Registre de facturation du recycleur',
        type: 'document',
        source: 'Société Éco-Incinération Inc.',
        summary: 'La rupture nette des paiements en 1983.',
        content:
          "• 1980 à 1982 : 12 livraisons / an de solvants TCE payées par ChemCore.\n• À partir de janvier 1983 : CONTRAT RÉSILIÉ (0 livraison, 0 facture d'incinération pendant 3 ans) alors que la production de l'usine a augmenté de 20 % !",
        keyFact:
          'ChemCore n’a plus payé aucun recyclage de solvants depuis janvier 1983.',
        scientificTag: 'Audit financier',
        relatedSuspectIds: ['owen', 'kane'],
      },
      {
        id: 's03_c3',
        code: 'H-03',
        title: 'Coupe géologique du sous-sol (Gravier)',
        type: 'lab_report',
        source: 'Service Géologique d’État',
        summary: 'À quelle vitesse l’eau traverse-t-elle vraiment 450 m ?',
        content:
          "Le sous-sol de Montclair n'est pas de l'argile imperméable, mais du gravier sableux très perméable !\nVitesse moyenne d'écoulement calculée : 0,85 m/jour (soit ~310 m/an).\nTemps pour parcourir 450 m : 450 ÷ 310 ≈ 1,45 an (environ 17 à 18 mois). Entre début 1983 et mi-1985, la pollution avait largement atteint le quartier Est !",
        keyFact:
          'Dans le gravier perméable (0,85 m/j), le TCE parcourt 450 m en seulement 18 mois, pas 30 ans.',
        scientificTag: 'Perméabilité & Darcy',
        relatedSuspectIds: ['morales'],
      },
      {
        id: 's03_c4',
        code: 'H-04',
        title: 'Analyse indépendante du TCE (Aval)',
        type: 'lab_report',
        source: 'Université voisine',
        summary: 'Les taux mesurés dans les robinets du quartier Est.',
        content:
          "Trichloréthylène (TCE, solvant industriel dense) :\n• Puits amont : 0 µg/L.\n• Quartier Est (aval) : 280 µg/L (56× la limite de sécurité de 5 µg/L !). Même signature chimique exacte que les résidus des fûts de la carrière.",
        keyFact:
          'TCE à 280 µg/L en aval (56× la limite), identique aux fûts de la carrière.',
        scientificTag: 'Toxicologie TCE',
        relatedSuspectIds: ['nora', 'holloway', 'owen'],
      },
      {
        id: 's03_c5',
        code: 'H-05',
        title: 'Bon de livraison conservé par Kane',
        type: 'artifact',
        source: 'Ancien chauffeur Victor Kane',
        summary: 'Une livraison nocturne vers la carrière.',
        content:
          "Bon du 18 février 1983 : « 12 fûts solvant usagé — Déchargement site B (carrière). Visa : P.O. »",
        keyFact:
          'Des fûts visés P.O. ont été déversés dans la carrière dès février 1983.',
        scientificTag: 'Traçabilité',
        relatedSuspectIds: ['kane', 'owen'],
      },
      {
        id: 's03_c6',
        code: 'H-06',
        title: 'Statistiques démographiques 1982–1986',
        type: 'timeline',
        source: 'Bureau d’état civil',
        summary: 'Pourquoi les habitants ont fui en deux ans.',
        content:
          "1983 : décharges débutent.\nFin 1984 (18 mois plus tard) : premiers goûts étranges et nausées dans le quartier Est.\n1985–1986 : fermeture de l'école primaire est et départ de 34 % des familles.",
        keyFact:
          'Les symptômes éclatent exactement 18 mois après le début du déversement en carrière.',
        scientificTag: 'Chronologie',
        relatedSuspectIds: ['owen', 'morales'],
      },
      {
        id: 's03_c7',
        code: 'H-07',
        title: 'Honoraires de Franck Morales',
        type: 'document',
        source: 'Comptes ChemCore',
        summary: 'Le géologue n’était pas vraiment indépendant.',
        content:
          "Chèque de 42 000 $ versé au cabinet Morales pour « modélisation favorable confirmant l'absence de lien avant novembre 1986 ».",
        keyFact:
          'Morales a été payé 42 000 $ pour fournir un rapport rassurant avant les élections.',
        scientificTag: 'Conflit d’intérêts',
        relatedSuspectIds: ['morales'],
      },
      {
        id: 's03_c8',
        code: 'H-08',
        title: 'Photographie des 38 fûts corrodés',
        type: 'artifact',
        source: 'Constat du Shérif Holloway',
        summary: 'Une infiltration directe dans la nappe.',
        content:
          "Fûts métalliques portant le logo ChemCore effacé à la peinture grise, posés à même le gravier humide. Corrosion avancée et flaques irisées à odeur sucrée caractéristique du TCE.",
        keyFact:
          'Les fûts percés reposent directement sur le gravier alimentant la nappe.',
        scientificTag: 'Preuve terrain',
        relatedSuspectIds: ['holloway', 'owen'],
      },
      {
        id: 's03_c9',
        code: 'H-09',
        title: 'Mémo interne « P.O. » (débloqué)',
        type: 'document',
        source: 'Classeur verrouillé, bureau Qualité',
        summary: 'L’ordre formel d’arrêter le recyclage pour économiser 300 000 $.',
        content:
          "Note confidentielle du 10 janvier 1983 (signée Patricia Owen) : « Le centre d'incinération coûte trop cher (300 000 $/an). Utilisez discrètement la carrière ouest pour stocker les fûts de TCE et résiliez le contrat externe. »",
        keyFact:
          'Patricia Owen a ordonné par écrit de déverser les fûts dans la carrière pour économiser 300 000 $/an.',
        scientificTag: 'Ordre écrit',
        relatedSuspectIds: ['owen'],
        unlockedByContradictionId: 's03_contra_2',
      },
      {
        id: 's03_c10',
        code: 'H-10',
        title: 'Note d’accord Maire / Owen (débloquée)',
        type: 'document',
        source: 'Coffret privé du cabinet Morales',
        summary: 'Comment les puits « propres » ont été choisis exprès.',
        content:
          "Échange faxé en mai 1986 : « Arthur, pour votre rapport rassurant, faites forer uniquement à l'ouest en amont de la carrière. Morales rédigera une note sur de l'argile fictive pour gagner du temps jusqu'à votre réélection ! — P.O. »",
        keyFact:
          'Le Maire, Owen et Morales ont sciemment biaisé les tests pour tromper la ville jusqu’aux élections.',
        scientificTag: 'Pièce maîtresse',
        relatedSuspectIds: ['owen', 'finch', 'morales'],
        unlockedByContradictionId: 's03_contra_3',
      },
    ],
    contradictions: [
      {
        id: 's03_contra_1',
        suspectId: 'finch',
        statementId: 'finch_s1',
        clueId: 's03_c1',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Le Maire jure que ses tests couvrent fidèlement la zone polluée. Or la carte hydrogéologique (H-01) révèle un biais énorme : la nappe coule du Nord-Ouest au Sud-Est, et TOUS les puits testés par la mairie sont situés en AMONT ! Forcément l'eau y est pure.",
        suspectReaction:
          "Le Maire baisse les yeux sur la carte : « Mes conseillers m'avaient dit que l'ouest suffisait pour calmer le journal… »",
      },
      {
        id: 's03_contra_2',
        suspectId: 'owen',
        statementId: 'owen_s1',
        clueId: 's03_c2',
        dramaticCallout: 'ALIBI BRISÉ !',
        explanation:
          "Patricia Owen affirme que tous les solvants sont incinérés légalement chaque année. Or les registres du recycleur (H-02) montrent un contrat résilié dès janvier 1983 ! La perquisition débloque son mémo interne (H-09).",
        suspectReaction:
          "Owen serre son stylo jusqu'à blanchir ses phalanges : « Vous… vous avez appelé le centre de recyclage ? »",
        unlocksClueId: 's03_c9',
      },
      {
        id: 's03_contra_3',
        suspectId: 'morales',
        statementId: 'morales_s1',
        clueId: 's03_c3',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Morales affirme que la pollution mettrait « 30 ans » à atteindre le quartier Est dans un sol « imperméable ». Or la coupe géologique d'État (H-03) prouve qu'il s'agit de gravier perméable : à 0,85 m/j, il ne faut que 18 mois ! Son coffret livre le fax d'entente (H-10).",
        suspectReaction:
          "Morales retire son badge : « J'ai repris le modèle argile… mais oui, tout le monde savait que c'était du gravier ! »",
        unlocksClueId: 's03_c10',
      },
    ],
    deductionCriteria: [
      { id: 'dump', shortLabel: 'Fûts', fullLabel: 'A ordonné le dépôt des fûts' },
      { id: 'money', shortLabel: 'Coûts', fullLabel: 'A économisé 300 000 $/an' },
      { id: 'bias', shortLabel: 'Biais', fullLabel: 'A truqué la carte/les puits' },
      { id: 'tce', shortLabel: 'TCE', fullLabel: 'Responsable direct du TCE' },
    ],
    accusation: {
      who: {
        key: 'who',
        prompt: 'Qui est à l’origine directe du déversement toxique ?',
        options: [
          { id: 'owen', label: 'Dr. Patricia Owen', detail: 'ChemCore' },
          { id: 'finch', label: 'Maire Arthur Finch', detail: 'Mairie (complice)' },
          { id: 'morales', label: 'Ing. Franck Morales', detail: 'Consultant' },
          { id: 'nora', label: 'Nora Chen', detail: 'Professeure' },
          { id: 'kane', label: 'Victor Kane', detail: 'Ancien chauffeur' },
          { id: 'holloway', label: 'Shérif Jim Holloway', detail: 'Shérif' },
        ],
        correctOptionId: 'owen',
      },
      how: {
        key: 'how',
        prompt: 'Comment la vérité a-t-elle été dissimulée au public ?',
        options: [
          { id: 'error', label: 'Une simple erreur d’impression sur les cartes' },
          {
            id: 'upstream',
            label: 'Tests faits uniquement en amont + fausse hypothèse d’argile imperméable',
          },
          { id: 'rain', label: 'Accusation de pluies acides venues de l’océan' },
          { id: 'power', label: 'Panne électrique empêchant les analyses' },
        ],
        correctOptionId: 'upstream',
      },
      why: {
        key: 'why',
        prompt: 'Pourquoi l’usine a-t-elle pris un tel risque ?',
        options: [
          { id: 'science', label: 'Pour étudier le mouvement des nappes' },
          {
            id: 'savings',
            label: 'Économiser 300 000 $/an de recyclage et protéger les élections locales',
          },
          { id: 'space', label: 'Manque de place dans les camions' },
          { id: 'ghost', label: 'Vider la ville pour bâtir un laboratoire secret' },
        ],
        correctOptionId: 'savings',
      },
      keyProof: {
        key: 'keyProof',
        prompt: 'Quelle pièce démolit mathématiquement le rapport officiel de la ville ?',
        options: [
          { id: 'h07', label: 'H-07 · Honoraires du consultant' },
          {
            id: 'h01',
            label: 'H-01 · Carte hydrogéologique montrant les puits testés en amont',
          },
          { id: 'h06', label: 'H-06 · Statistiques démographiques' },
          { id: 'h05', label: 'H-05 · Bon de livraison isolé' },
        ],
        correctOptionId: 'h01',
      },
    },
    hints: [
      {
        level: 1,
        label: 'Piste légère',
        text: "Regarde dans quel sens coule l'eau sous terre (H-01) et où ont été prélevés les échantillons dits « propres ».",
      },
      {
        level: 2,
        label: 'Rapprochement',
        text: "Confronte le Maire avec H-01, Patricia Owen avec les factures annulées (H-02), et le géologue Morales avec le calcul de vitesse dans le gravier (H-03).",
      },
      {
        level: 3,
        label: 'Quasi-révélation',
        text: "La responsable principale est Dr. Patricia Owen (économies de 300 000 $/an). Tests biaisés en amont + sol en gravier nié. Preuve décisive : H-01.",
      },
    ],
    resolutionNarrative:
      "Montclair ne subissait aucune malédiction : ses familles fuyaient un empoisonnement industriel au TCE caché par trois manipulations successives. Patricia Owen avait résilié le recyclage dès 1983 pour économiser 300 000 $ par an, le géologue Morales avait falsifié la perméabilité du gravier, et la mairie n'avait testé que l'eau propre située EN AMONT de la carrière. Grâce à la carte hydrogéologique, la science a fini par rattraper le mensonge.",
    factSheet: {
      title: 'Hydrogéologie, biais d’échantillonnage et vrais scandales environnementaux',
      discipline: 'Sciences de la Terre & Éthique scientifique',
      realFacts: [
        "Une nappe phréatique n'est pas un lac immobile : l'eau circule lentement à travers les pores de la roche (loi de Darcy, 1856). Dans l'argile, elle avance de quelques centimètres par an ; dans le gravier, elle peut parcourir plusieurs centaines de mètres par an !",
        "Tester un polluant en amont d'une usine ou d'une décharge donne presque toujours « 0 % de pollution » : c'est un biais d'échantillonnage classique. Une étude honnête doit toujours mesurer en amont (référence) ET en aval (panache de dispersion).",
        "Cette enquête s'inspire de scandales historiques réels : Love Canal (New York, 1978) et Woburn (Massachusetts, années 1980), où des solvants industriels comme le trichloréthylène (TCE) ont contaminé les nappes phréatiques locales et ont été révélés par des citoyennes et scientifiques obstinés.",
      ],
      keyTakeaway:
        "Devant un graphique « rassurant », la première question d'un esprit critique est toujours : OÙ et COMMENT les mesures ont-elles été prises ?",
      historicalReference: 'Love Canal (1978) · Woburn, Massachusetts (1979–1986)',
    },
  },
];
