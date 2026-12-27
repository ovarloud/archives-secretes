import type { BaseCaseFile } from '../../types/game';

export const ALCHEMISTS_CASES: BaseCaseFile[] = [
  {
    id: 'a-01',
    code: 'A-01',
    universeId: 'alchemists',
    difficulty: 1,
    difficultyLabel: 'Apprentie',
    title: "Qui a saboté l'Élixir d'Or ?",
    subtitle: 'Laboratoire du Cloître Nord · 1892',
    mysteryQuestion:
      "Qui a dissous la sphère d'or pur au cœur de la démonstration annuelle de l'Académie ?",
    era: 'Fin XIXe siècle',
    location: 'Salle des Cornues, Académie des Alchimistes',
    discipline: 'Chimie · Réactifs & Eau régale',
    estimatedMinutes: 8,
    briefing: [
      "Minuit moins dix. À l'aube, les régents de l'Académie doivent assister à la grande démonstration de la sphère d'or pur, symbole de la fondation. En ouvrant le creuset scellé, la directrice ne découvre qu'un liquide jaune-orangé fumant : la sphère d'or a littéralement disparu.",
      "Un seul des quatre présents dans l'aile des cornues ce soir-là possède les connaissances et le matériel pour dissoudre un métal réputé inattaquable. Quelqu'un ment sur ce qu'il a manipulé.",
      "Lis les pièces déposées sur ton bureau, confronte les alibis et trouve la contradiction chimique qui fera tomber le saboteur.",
    ],
    sceneSummary:
      "Creuset vide, vapeurs âcres orangées, registre d'accès intact et quatre suspects présents entre 20 h 30 et 22 h 00.",
    suspects: [
      {
        id: 'vane',
        name: 'Prof. Édouard Vane',
        role: 'Maître des Acides & Cornues',
        age: 52,
        motive:
          "Sa théorie rivale sur la transmutation venait d'être rejetée au profit de la démonstration de la sphère d'or.",
        alibiSummary:
          "A préparé un bain d'acide nitrique pur à 21 h 00 pour nettoyer ses creusets de verre.",
        bio: "Brillant mais amer, il tient son laboratoire au millimètre près et brode ses initiales E.V. sur ses gants de cuir.",
        portrait: {
          skin: '#E6C6A8',
          hair: '#3A3431',
          hairStyle: 'swept',
          outfit: '#1E3A2F',
          outfitAccent: '#C99E44',
          bgTint: '#3A2E23',
          accessory: 'glasses',
          expression: 'smirk',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'vane_s1',
            topic: 'Sa présence à 21 h 00',
            text: "Je ne nie pas être entré dans la Salle des Cornues vers 21 h 00. Je voulais simplement vérifier l'étanchéité de la hotte avant l'aube.",
          },
          {
            id: 'vane_s2',
            topic: 'Les réactifs manipulés',
            text: "Je n'ai pas pu dissoudre la sphère d'or : mon flacon contenait uniquement de l'acide nitrique pur, incapable d'attaquer l'or à lui seul !",
          },
          {
            id: 'vane_s3',
            topic: 'Ses gants de laboratoire',
            text: "Mes gants sont restés accrochés dans mon bureau depuis mardi. Je n'ai touché aucun autre acide cette semaine.",
          },
        ],
      },
      {
        id: 'lyra',
        name: 'Lyra Delacroix',
        role: 'Major des Apprenties (5e année)',
        age: 17,
        motive:
          'A été écartée au dernier moment de la présentation officielle de la sphère.',
        alibiSummary:
          "Révise la classification périodique dans la serre botanique avec deux témoins jusqu'à 21 h 45.",
        bio: "Observatrice redoutable, elle garde toujours un carnet de pH dans la poche de sa cape émeraude.",
        portrait: {
          skin: '#F0D5BC',
          hair: '#5A3122',
          hairStyle: 'wavy',
          outfit: '#264438',
          outfitAccent: '#D8B158',
          bgTint: '#26362E',
          accessory: 'scarf',
          expression: 'calm',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'lyra_s1',
            topic: 'Son alibi en serre',
            text: "J'étais à la serre jusqu'à 21 h 45 pour titrer la sève des fougères. L'arôme d'acide m'a frappée dès que je suis revenue dans le cloître.",
          },
          {
            id: 'lyra_s2',
            topic: 'Le flacon brisé',
            text: "En passant devant la porte entr'ouverte, j'ai vu une silhouette à lunettes refermer le coffre aux acides à 21 h 10.",
          },
        ],
      },
      {
        id: 'grims',
        name: 'Balthazar Grims',
        role: 'Intendant des Réserves',
        age: 61,
        motive:
          "A reçu des menaces de créanciers et vend parfois de vieux flacons d'atelier.",
        alibiSummary:
          "A effectué sa ronde dans la cave à charbon entre 20 h 40 et 21 h 30.",
        bio: "Ancien souffleur de verre aux mains tachées de suie, il ne sait pas lire une formule chimique complexe.",
        portrait: {
          skin: '#D6AE8E',
          hair: '#7A7671',
          hairStyle: 'short',
          outfit: '#3D2A24',
          outfitAccent: '#8F6A3B',
          bgTint: '#2F2620',
          accessory: 'collar',
          expression: 'tense',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'grims_s1',
            topic: 'La clé du coffre',
            text: "Le double de la clé du coffre aux acides est toujours accroché à ma ceinture. Seuls les maîtres de chaire ont leur propre clé en laiton.",
          },
          {
            id: 'grims_s2',
            topic: 'Les vapeurs orangées',
            text: "Je suis redescendu de la cave vers 21 h 30. L'odeur piquante sortait de la cheminée nord, exactement comme quand on chauffe de l'eau forte.",
          },
        ],
      },
      {
        id: 'soren',
        name: 'Soren Valmont',
        role: 'Chercheur en Métallurgie',
        age: 29,
        motive:
          "Voulait emprunter la sphère pour mesurer sa pureté exacte par gravité.",
        alibiSummary:
          'A pesé des échantillons de cuivre au troisième étage, horodaté sur son registre.',
        bio: "Perfectionniste discret, il utilise principalement des solutions basiques et de l'eau distillée.",
        portrait: {
          skin: '#C89B7B',
          hair: '#1F1B1A',
          hairStyle: 'curly',
          outfit: '#3B1E26',
          outfitAccent: '#C99E44',
          bgTint: '#362328',
          accessory: 'badge',
          expression: 'neutral',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'soren_s1',
            topic: 'Ses expériences de la soirée',
            text: "Je n'ai utilisé que de la soude diluée et de l'eau distillée. Mon papier indicateur a viré au bleu toute la soirée — rien d'acide !",
          },
          {
            id: 'soren_s2',
            topic: "La propriété de l'or",
            text: "L'or est un métal noble : ni l'acide nitrique seul, ni l'acide chlorhydrique seul ne le font disparaître. Il faut une réaction bien précise.",
          },
        ],
      },
    ],
    clues: [
      {
        id: 'a01_c1',
        code: 'P-01',
        title: "Extrait du Traité d'Eau Régale",
        type: 'document',
        source: 'Bibliothèque centrale, rayon Chimie',
        summary: 'Quel mélange peut réellement dissoudre l’or pur ?',
        content:
          "« L'or résiste à la corrosion ordinaire. Ni l'acide nitrique pur (HNO₃), ni l'acide chlorhydrique (HCl) pris isolément ne le dissolvent. En revanche, mélangés à raison de 1 volume d'acide nitrique pour 3 volumes d'acide chlorhydrique, ils forment l'eau régale (aqua regia), un liquide jaune-orangé dégageant des vapeurs âcres capable de dissoudre l'or en ions tétrachloroaurate. »",
        keyFact:
          "Acide nitrique + acide chlorhydrique = eau régale (liquide jaune-orangé qui dissout l'or).",
        scientificTag: 'Chimie des acides',
        relatedSuspectIds: ['vane', 'soren'],
      },
      {
        id: 'a01_c2',
        code: 'P-02',
        title: 'Gants de cuir — Étagère B',
        type: 'lab_report',
        source: 'Paillasse dissimulée sous la hotte',
        summary: 'Une paire de gants abandonnée porte des initiales et des traces chimiques.',
        content:
          "Rapport d'analyse : Paire de gants en cuir épais marqués des initiales brodées « E.V. » retrouvée derrière les fioles de l'étagère B. Test au nitrate d'argent positif : forte présence d'ions chlorure issus d'acide chlorhydrique (HCl) concentré, mélangés à des résidus nitriques récents (moins de 3 heures) et des traces microscopiques d'or dissous.",
        keyFact:
          "Les gants brodés E.V. portent des traces fraîches d'acide chlorhydrique (HCl) ET d'acide nitrique.",
        scientificTag: 'Test au nitrate d’argent',
        relatedSuspectIds: ['vane'],
      },
      {
        id: 'a01_c3',
        code: 'P-03',
        title: "Analyse du liquide du creuset",
        type: 'lab_report',
        source: 'Laboratoire d’expertise',
        summary: 'La composition du bain jaune-orangé laissée dans le creuset.',
        content:
          "Couleur : jaune-orangé vif. pH mesuré : inférieur à 1 (acide extrêmement fort). L'évaporation contrôlée d'une goutte laisse un fin dépôt doré au fond du verre de montre. Aucune trace de base (soude) détectée.",
        keyFact:
          "L'or n'a pas été volé : il est dissous dans un mélange ultra-acide (pH < 1).",
        scientificTag: 'pH & Précipité',
        relatedSuspectIds: ['soren', 'vane'],
      },
      {
        id: 'a01_c4',
        code: 'P-04',
        title: 'Registre de présence horodaté',
        type: 'timeline',
        source: 'Loge du portier',
        summary: 'Les entrées et sorties vérifiées entre 20 h 30 et 22 h 00.',
        content:
          "• 20 h 40 – 21 h 30 : Balthazar Grims signe la feuille de la cave à charbon (confirmé par le chauffeur de chaudière).\n• 20 h 15 – 21 h 45 : Lyra Delacroix à la serre botanique (signature de deux professeurs).\n• 20 h 55 – 21 h 20 : Prof. Édouard Vane dans la Salle des Cornues (seul).\n• 20 h 30 – 21 h 50 : Soren Valmont au 3e étage (salle de pesée).",
        keyFact:
          'Seul Édouard Vane était seul dans la Salle des Cornues entre 20 h 55 et 21 h 20.',
        scientificTag: 'Chronologie',
        relatedSuspectIds: ['vane', 'lyra', 'grims', 'soren'],
      },
      {
        id: 'a01_c5',
        code: 'P-05',
        title: 'Note déchirée — Conseil des Régents',
        type: 'document',
        source: 'Corbeille du bureau de Vane',
        summary: 'Un courrier froissé adressé au professeur.',
        content:
          "« Mon cher Édouard, le Conseil maintient sa décision : la présentation de la sphère d'or remplacera définitivement votre conférence sur la théorie des vapeurs. Si cette démonstration échoue, toutefois, le comité devra réexaminer votre chaire… »",
        keyFact:
          "Édouard Vane risque de perdre sa place si la démonstration de la sphère réussit.",
        scientificTag: 'Mobile',
        relatedSuspectIds: ['vane'],
      },
      {
        id: 'a01_c6',
        code: 'P-06',
        title: 'Inventaire du coffre aux acides',
        type: 'artifact',
        source: 'Armoire verrouillée (clé maître)',
        summary: 'Les niveaux des bouteilles ont baissé depuis hier.',
        content:
          "Flacon d'acide nitrique (HNO₃) : –50 mL.\nFlacon d'acide chlorhydrique (HCl) : –150 mL.\nProportion exactement égale à 1 pour 3. La serrure ne présente aucune trace d'effraction : elle a été ouverte avec une clé de maître en laiton.",
        keyFact:
          'Exactement 1 volume de HNO₃ et 3 volumes de HCl ont été prélevés avec une clé maître.',
        scientificTag: 'Proportion 1:3',
        relatedSuspectIds: ['vane', 'grims'],
      },
    ],
    contradictions: [
      {
        id: 'a01_contra_1',
        suspectId: 'vane',
        statementId: 'vane_s2',
        clueId: 'a01_c2',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Le Professeur Vane prétend n'avoir manipulé que de l'acide nitrique pur. Or les gants brodés à ses initiales « E.V. » portent des traces fraîches d'acide chlorhydrique (HCl) ET d'acide nitrique — exactement les deux composants de l'eau régale, seul mélange capable de dissoudre l'or !",
        suspectReaction:
          "Édouard Vane blêmit et ajuste ses lunettes d'une main tremblante : « Ces… ces gants ? Je croyais les avoir rincés ! Impossible que le test au nitrate d'argent… »",
      },
    ],
    deductionCriteria: [
      { id: 'alone', shortLabel: 'Seul', fullLabel: 'Était seul dans la salle' },
      { id: 'key', shortLabel: 'Clé', fullLabel: 'Possède une clé maître' },
      { id: 'hcl', shortLabel: 'Acide', fullLabel: 'Trace d’HCl / eau régale' },
      { id: 'motive', shortLabel: 'Mobile', fullLabel: 'Menacé par la démo' },
    ],
    accusation: {
      who: {
        key: 'who',
        prompt: "Qui a saboté la sphère d'or ?",
        options: [
          { id: 'vane', label: 'Prof. Édouard Vane', detail: 'Maître des Acides' },
          { id: 'lyra', label: 'Lyra Delacroix', detail: 'Major des Apprenties' },
          { id: 'grims', label: 'Balthazar Grims', detail: 'Intendant' },
          { id: 'soren', label: 'Soren Valmont', detail: 'Métallurgiste' },
        ],
        correctOptionId: 'vane',
      },
      how: {
        key: 'how',
        prompt: "Comment a-t-il fait disparaître l'or sans voler la sphère ?",
        options: [
          { id: 'nitric', label: "Avec de l'acide nitrique pur seul" },
          {
            id: 'aqua_regia',
            label: "En le dissolvant dans de l'eau régale (HNO₃ + 3 HCl)",
          },
          { id: 'soda', label: 'En le neutralisant avec de la soude concentrée' },
          { id: 'swap', label: 'En échangeant la sphère contre du cuivre peint' },
        ],
        correctOptionId: 'aqua_regia',
      },
      why: {
        key: 'why',
        prompt: 'Quel était son véritable mobile ?',
        options: [
          { id: 'debt', label: 'Revendre la sphère fondue pour payer ses dettes' },
          {
            id: 'rival',
            label: 'Faire échouer la démo concurrente qui menaçait sa chaire',
          },
          { id: 'excluded', label: 'Se venger d’avoir été exclu de la présentation' },
          { id: 'test', label: 'Tester la pureté du métal avant l’ouverture' },
        ],
        correctOptionId: 'rival',
      },
    },
    hints: [
      {
        level: 1,
        label: 'Piste légère',
        text: "Regarde la couleur du liquide resté dans le creuset et lis attentivement l'extrait du Traité (P-01). L'or a-t-il vraiment été volé ?",
      },
      {
        level: 2,
        label: 'Rapprochement',
        text: "Compare la déclaration du Professeur Vane sur « l'acide nitrique pur » avec les traces retrouvées sur une paire de gants brodés (P-02).",
      },
      {
        level: 3,
        label: 'Quasi-révélation',
        text: "Confronte la 2e déclaration d'Édouard Vane avec l'indice P-02 (« Gants de cuir — Étagère B »). La méthode utilisée est l'eau régale, et son mobile figure dans la note déchirée P-05.",
      },
    ],
    resolutionNarrative:
      "Démasqué par ses propres gants brodés, Édouard Vane finit par avouer. Il savait qu'aucun vol ne tiendrait face aux gardiens : il a donc combiné un volume d'acide nitrique et trois volumes d'acide chlorhydrique pour fabriquer de l'eau régale et faire « s'évaporer » la sphère d'or sous les yeux des régents. Ce qu'il avait oublié ? L'or ne disparaît jamais vraiment : dissous sous forme d'ions, il peut être précipité à nouveau pour retrouver la sphère intacte !",
    factSheet: {
      title: "L'eau régale et les médailles Nobel cachées",
      discipline: 'Chimie minérale & Histoire (1940)',
      realFacts: [
        "L'or est chimiquement très stable : ni l'acide nitrique (HNO₃) ni l'acide chlorhydrique (HCl) seuls ne peuvent l'attaquer.",
        "Mélangés dans une proportion 1:3, ils forment l'eau régale (« eau royale »). L'acide nitrique oxyde quelques atomes d'or tandis que les ions chlorure de l'HCl les capturent immédiatement, permettant à la réaction de continuer.",
        "Histoire vraie : en avril 1940, à Copenhague, le chimiste George de Hevesy a dissous les médailles d'or des prix Nobel Max von Laue et James Franck dans de l'eau régale pour les cacher aux soldats nazis. La fiole orange est restée posée sur une étagère durant toute la guerre ! Après 1945, il a re-précipité l'or et la fondation Nobel a refrappé les médailles.",
      ],
      keyTakeaway:
        "En chimie, rien ne se perd : un métal dissous existe toujours sous forme d'ions invisibles dans la solution.",
      historicalReference: 'Copenhague, Institut Niels Bohr — 1940 (George de Hevesy)',
    },
  },
  {
    id: 'a-02',
    code: 'A-02',
    universeId: 'alchemists',
    difficulty: 2,
    difficultyLabel: 'Détective',
    title: 'Le Vol du Grimoire des Étoiles',
    subtitle: 'Tour de l’Observatoire · 1904',
    mysteryQuestion:
      "Qui a dérobé le manuscrit de 1610 et comment a-t-il piégé le mécanisme de l'horloge stellaire ?",
    era: 'Début XXe siècle',
    location: 'Grand Observatoire, Académie des Alchimistes',
    discipline: 'Astronomie · Phases lunaires & Lunette de Galilée',
    estimatedMinutes: 14,
    briefing: [
      "Le Grimoire des Étoiles — copie annotée d'un traité céleste de 1610 — a disparu de sa vitrine sous cloche à 23 h 15 précises, au moment où le carillon de l'Observatoire a retenti. Pourtant, tous les suspects jurent avoir été loin de la coupole à cette heure-là.",
      "Un témoin prestigieux accuse la jeune observatrice Astrid Solis en affirmant l'avoir « clairement vue à la lumière de la pleine lune ». Mais le ciel ment rarement aux véritables astronomes.",
      "Démasque les deux mensonges pour révéler le carnet secret du voleur et comprendre comment l'heure du crime a été falsifiée.",
    ],
    sceneSummary:
      "Vitrine ouverte sans bris de verre, carillon déclenché à 23 h 15, ciel d'automne et un carnet d'éclipse intact.",
    suspects: [
      {
        id: 'astrid',
        name: 'Astrid Solis',
        role: 'Apprentie Astronome',
        age: 16,
        motive:
          "Est passionnée par le manuscrit et s'est disputée avec la conservatrice pour pouvoir le consulter.",
        alibiSummary:
          "Dort dans son dortoir après 22 h 30 ; la Dame Orlov prétend l'avoir vue sous la pleine lune dans la cour.",
        bio: "Jeune prodige du calcul orbital, elle dessine à la main les quatre satellites de Jupiter découverts en 1610.",
        portrait: {
          skin: '#F2D7BF',
          hair: '#24202B',
          hairStyle: 'braid',
          outfit: '#1E2D40',
          outfitAccent: '#C99E44',
          bgTint: '#1F2A38',
          accessory: 'earring',
          expression: 'tense',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'astrid_s1',
            topic: 'La soirée du vol',
            text: "J'ai quitté la coupole à 22 h 00 parce qu'on ne voyait rien : ce soir-là, c'était la nouvelle lune, la cour était plongée dans le noir absolu !",
          },
          {
            id: 'astrid_s2',
            topic: 'Le témoin qui l’accuse',
            text: "Dame Séraphine me déteste depuis que j'ai corrigé son calcul d'éclipse. Elle invente cette histoire de pleine lune !",
          },
        ],
      },
      {
        id: 'moreau',
        name: 'Prof. Cassien Moreau',
        role: 'Titulaire de Cartographie Céleste',
        age: 58,
        motive:
          "Pense que le Grimoire prouve une ancienne erreur dans ses propres cartes du ciel.",
        alibiSummary:
          'Dîne chez le doyen de l’Académie jusqu’à 23 h 40 (quatre témoins fiables).',
        bio: "Traditionaliste poli, un peu dépassé par les lunettes modernes mais sincèrement attaché à son honneur.",
        portrait: {
          skin: '#DFB99B',
          hair: '#8D8981',
          hairStyle: 'short',
          outfit: '#342426',
          outfitAccent: '#C99E44',
          bgTint: '#2E2223',
          accessory: 'monocle',
          expression: 'neutral',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'moreau_s1',
            topic: 'L’heure du carillon',
            text: "À 23 h 15 j'étais attablé chez le doyen. On entendait très bien les cloches de la Tour, donc le vol a forcément eu lieu à 23 h 15… à moins qu'on n'ait bidouillé l'horloge !",
          },
        ],
      },
      {
        id: 'nolan',
        name: 'Nolan Kestrel',
        role: 'Horloger & Gardien des Automates',
        age: 34,
        motive:
          "Doit une fortune à un collectionneur privé qui réclamait un manuscrit authentique de 1610.",
        alibiSummary:
          "A quitté la Tour à 22 h 10 pour aller jouer aux échecs en ville, mais la vitrine est reliée à son horloge astronomique.",
        bio: "Virtuose des engrenages fins et des ressorts retardés, il transporte toujours une fiole d'huile de camélia.",
        portrait: {
          skin: '#E0BA98',
          hair: '#3A281D',
          hairStyle: 'swept',
          outfit: '#2B2B2B',
          outfitAccent: '#C99E44',
          bgTint: '#2D2720',
          accessory: 'glasses',
          expression: 'smirk',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'nolan_s1',
            topic: 'Son départ de la Tour',
            text: "Je suis parti à 22 h 10 pile, le concierge m'a salué. Impossible d'être là à 23 h 15 quand le carillon a déclenché la vitrine !",
          },
          {
            id: 'nolan_s2',
            topic: 'L’entretien du mécanisme',
            text: "Je n'ai pas touché aux engrenages du carillon ni de la Tour depuis plus de dix jours. Toute huile que vous trouverez doit être vieille et figée.",
          },
        ],
      },
      {
        id: 'seraphine',
        name: 'Dame Séraphine Orlov',
        role: 'Archiviste en Chef',
        age: 49,
        motive:
          "Cherche un bouc émissaire rapide pour masquer la négligence de son service.",
        alibiSummary:
          "Était dans sa loge donnant sur la cour ouest de 22 h 00 à minuit.",
        bio: "Autoritaire et jalouse de son autorité, elle n'accepte jamais d'être contredite par une élève.",
        portrait: {
          skin: '#E8C9B0',
          hair: '#4D2B38',
          hairStyle: 'bun',
          outfit: '#451E28',
          outfitAccent: '#D9B15E',
          bgTint: '#361E24',
          accessory: 'collar',
          expression: 'smirk',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'seraphine_s1',
            topic: 'Ce qu’elle a vu dans la cour',
            text: "J'ai clairement distingué le visage d'Astrid Solis courant vers la Tour à 23 h 00 : la cour était baignée par la lumière éclatante de la pleine lune !",
          },
          {
            id: 'seraphine_s2',
            topic: 'La sécurité du Grimoire',
            text: "Le loquet magnétique de la vitrine est relié à l'horloge du carillon : le système ne sonne que lorsqu'on tourne la clé en laiton.",
          },
        ],
      },
      {
        id: 'tybalt',
        name: 'Tybalt Finch',
        role: 'Messager & Copiste',
        age: 23,
        motive:
          "Rêve de publier un jour un grand ouvrage sur les lunettes astronomiques.",
        alibiSummary:
          "A classé des parchemins au rez-de-chaussée de 21 h 00 à 23 h 30.",
        bio: "Bavard et distrait, mais profondément honnête — il note tout sur ses manches.",
        portrait: {
          skin: '#D4A383',
          hair: '#5B3E28',
          hairStyle: 'curly',
          outfit: '#26392F',
          outfitAccent: '#C99E44',
          bgTint: '#23302A',
          accessory: 'badge',
          expression: 'calm',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'tybalt_s1',
            topic: 'Le code gravé',
            text: "Avant le vol, Nolan me demandait sans cesse en quelle année Galilée avait publié son livre sur la Lune et les lunes de Jupiter. Je lui ai répondu : 1610 !",
          },
        ],
      },
    ],
    clues: [
      {
        id: 'a02_c1',
        code: 'E-01',
        title: 'Éphémérides astronomiques officielles',
        type: 'document',
        source: 'Bureau des Longitudes',
        summary: 'La phase lunaire exacte la nuit du vol.',
        content:
          "Date du vol : nuit du 9 au 10 novembre 1904.\nPhase de la Lune : NOUVELLE LUNE (0 % d'illumination). La Lune est située entre la Terre et le Soleil : sa face éclairée est tournée vers le Soleil, laissant le ciel nocturne totalement obscur.",
        keyFact:
          'La nuit du vol était une nouvelle lune : aucune lumière lunaire dans la cour.',
        scientificTag: 'Phases lunaires',
        relatedSuspectIds: ['seraphine', 'astrid'],
      },
      {
        id: 'a02_c2',
        code: 'E-02',
        title: 'Prélèvement sur le carillon céleste',
        type: 'lab_report',
        source: 'Mécanisme de la Tour, 4e étage',
        summary: 'Un détail technique dans les engrenages de l’horloge.',
        content:
          "Un mince ressort hélicoïdal a été ajouté au marteau du carillon pour retarder son coup de 65 minutes (de 22 h 10 à 23 h 15). Les dents du pignon sont enduites d'une huile de camélia encore liquide et fraîche — déposée depuis moins de 2 heures.",
        keyFact:
          "Ressort retardateur de 65 min + huile de camélia fraîche déposée vers 22 h 00.",
        scientificTag: 'Horlogerie & Temps',
        relatedSuspectIds: ['nolan'],
      },
      {
        id: 'a02_c3',
        code: 'E-03',
        title: 'Feuillet du traité Sidereus Nuncius',
        type: 'artifact',
        source: 'Socle de la vitrine vide',
        summary: 'Une page volante oubliée avec la date 1610 encerclée.',
        content:
          "Extrait copié : « En 1610, Galilée braque sa lunette grossissant 20 fois sur la Lune et découvre ses montagnes et cratères, puis quatre astres tournant autour de Jupiter — preuve que tout ne tourne pas autour de la Terre. » Le nombre 1610 correspond au code à 4 chiffres du cadran de verrouillage.",
        keyFact:
          'Le nombre 1610 (Sidereus Nuncius de Galilée) ouvre le cadenas de la vitrine.',
        scientificTag: 'Astronomie 1610',
        relatedSuspectIds: ['tybalt', 'nolan', 'astrid'],
      },
      {
        id: 'a02_c4',
        code: 'E-04',
        title: "Cahier d'entrées de la loge",
        type: 'timeline',
        source: 'Concierge de la Tour',
        summary: 'Les horaires réels d’accès à la coupole.',
        content:
          "• 21 h 50 : Astrid Solis quitte la Tour (trop sombre pour observer).\n• 21 h 55 : Nolan Kestrel monte avec sa boîte à outils (pour « écouter un bruit d'engrenage »).\n• 22 h 10 : Nolan redescend très vite avec un sac de cuir épais.\n• 23 h 15 : Le carillon sonne et déclenche l'alarme.",
        keyFact:
          "Nolan était dans la Tour avec ses outils à 21 h 55 et est reparti à 22 h 10 avec un sac.",
        scientificTag: 'Chronologie',
        relatedSuspectIds: ['nolan', 'astrid'],
      },
      {
        id: 'a02_c5',
        code: 'E-05',
        title: 'Relevé d’observation — Dôme Ouest',
        type: 'map',
        source: 'Plan de l’Académie',
        summary: 'La fenêtre de Dame Séraphine ne donne que sur une cour sans lanterne.',
        content:
          "Schéma d'éclairage : les lampes à gaz de la cour ouest étaient éteintes pour permettre les mesures d'étoiles faibles. À plus de 30 mètres, sous une nouvelle lune, il est optiquement impossible de reconnaître un visage.",
        keyFact:
          'Sans lune ni lampes, reconnaître un visage à 30 m est physiquement impossible.',
        scientificTag: 'Optique',
        relatedSuspectIds: ['seraphine'],
      },
      {
        id: 'a02_c6',
        code: 'E-06',
        title: 'Lettre d’un créancier genevois',
        type: 'document',
        source: 'Manteau de Nolan (vestiaire)',
        summary: 'Une dette pressante arrive à échéance.',
        content:
          "« M. Kestrel, vos 18 000 francs de dettes s'effacent si un véritable traité de 1610 arrive sur mon bureau avant dimanche. »",
        keyFact:
          'Un collectionneur réclame le manuscrit de 1610 contre l’effacement des dettes de Nolan.',
        scientificTag: 'Mobile financier',
        relatedSuspectIds: ['nolan'],
      },
      {
        id: 'a02_c7',
        code: 'E-07',
        title: 'Témoignage du doyen',
        type: 'witness',
        source: 'Maison du Doyen',
        summary: 'Confirmation de l’alibi de Cassien Moreau.',
        content:
          "« Le Professeur Moreau a dîné avec moi et trois collègues de 20 h 00 à 23 h 40 sans quitter le salon. Il ne pouvait en aucun cas monter à la Tour. »",
        keyFact: 'Cassien Moreau dispose d’un alibi vérifié par quatre témoins.',
        scientificTag: 'Alibi confirmé',
        relatedSuspectIds: ['moreau'],
      },
      {
        id: 'a02_c8',
        code: 'E-08',
        title: 'Carnet secret de Nolan (débloqué)',
        type: 'artifact',
        source: 'Double fond de la boîte à outils',
        summary: 'Les croquis précis du mécanisme retardé !',
        content:
          "Croquis annoté de la main de Nolan : « Code vitrine = 1610 (date de Galilée). Prise du Grimoire à 22 h 05. Poser le ressort de 65 min sur l'arbre du carillon pour faire croire à un vol à 23 h 15 pendant ma partie d'échecs ! »",
        keyFact:
          'Plan complet : vol à 22 h 05 avec le code 1610 et retardateur de 65 minutes.',
        scientificTag: 'Pièce maîtresse',
        relatedSuspectIds: ['nolan'],
        unlockedByContradictionId: 'a02_contra_2',
      },
    ],
    contradictions: [
      {
        id: 'a02_contra_1',
        suspectId: 'seraphine',
        statementId: 'seraphine_s1',
        clueId: 'a02_c1',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Dame Séraphine jure avoir reconnu Astrid à la clarté de la « pleine lune ». Or les éphémérides officielles (E-01) prouvent qu'il s'agissait d'une NOUVELLE LUNE : zéro lumière lunaire ! Son accusation s'effondre et innocente Astrid.",
        suspectReaction:
          "Dame Séraphine rougit vivement : « Eh bien… j'ai peut-être confondu les ombres des arbres… J'étais si contrariée ! »",
      },
      {
        id: 'a02_contra_2',
        suspectId: 'nolan',
        statementId: 'nolan_s2',
        clueId: 'a02_c2',
        dramaticCallout: 'ALIBI BRISÉ !',
        explanation:
          "Nolan affirme ne pas avoir touché aux engrenages depuis dix jours. Mais le prélèvement (E-02) révèle un ressort retardateur fraîchement huilé avec son huile de camélia liquide ! Vous forcez l'ouverture de sa boîte à outils et découvrez son carnet secret (E-08).",
        suspectReaction:
          "Le sourire de Nolan s'efface brusquement : « Comment avez-vous su pour l'huile de camélia ?! Le ressort devait casser au coup de 23 h 15 ! »",
        unlocksClueId: 'a02_c8',
      },
    ],
    deductionCriteria: [
      { id: 'clock', shortLabel: 'Horloge', fullLabel: 'Maîtrise le carillon' },
      { id: 'code', shortLabel: '1610', fullLabel: 'Connaît le code 1610' },
      { id: 'tower', shortLabel: 'Tour', fullLabel: 'Présent à 22 h 00' },
      { id: 'debt', shortLabel: 'Dettes', fullLabel: 'A un motif financier' },
    ],
    accusation: {
      who: {
        key: 'who',
        prompt: 'Qui a dérobé le Grimoire des Étoiles ?',
        options: [
          { id: 'astrid', label: 'Astrid Solis' },
          { id: 'moreau', label: 'Prof. Cassien Moreau' },
          { id: 'nolan', label: 'Nolan Kestrel' },
          { id: 'seraphine', label: 'Dame Séraphine Orlov' },
          { id: 'tybalt', label: 'Tybalt Finch' },
        ],
        correctOptionId: 'nolan',
      },
      how: {
        key: 'how',
        prompt: 'Comment a-t-il truqué l’heure du crime ?',
        options: [
          {
            id: 'delay',
            label: 'Code 1610 à 22 h 05 + ressort retardant le carillon de 65 min',
          },
          { id: 'glass', label: 'En découpant la vitrine depuis la fenêtre ouest' },
          { id: 'moon', label: 'En profitant d’une éclipse totale de pleine lune' },
          { id: 'bribe', label: 'En payant le concierge pour avancer la pendule' },
        ],
        correctOptionId: 'delay',
      },
      why: {
        key: 'why',
        prompt: 'Pourquoi a-t-il visé précisément ce manuscrit ?',
        options: [
          { id: 'rival', label: 'Cacher une erreur de ses cartes célestes' },
          {
            id: 'debt',
            label: 'Effacer 18 000 francs de dettes auprès d’un collectionneur',
          },
          { id: 'frame', label: 'Faire expulser Astrid de l’Académie' },
          { id: 'publish', label: 'Publier le manuscrit sous son propre nom' },
        ],
        correctOptionId: 'debt',
      },
    },
    hints: [
      {
        level: 1,
        label: 'Piste légère',
        text: "Vérifie d'abord la phase de la Lune dans E-01 : un témoin dit avoir vu un visage grâce à la pleine lune… est-ce vrai ?",
      },
      {
        level: 2,
        label: 'Rapprochement',
        text: "Confronte Séraphine avec E-01, puis regarde le mécanisme du carillon (E-02). Qui affirme n'avoir touché aucun engrenage depuis dix jours ?",
      },
      {
        level: 3,
        label: 'Quasi-révélation',
        text: "Confronte la 2e déclaration de Nolan Kestrel avec E-02 pour débloquer son carnet secret (E-08) : tout son plan (heure 22 h 05, code 1610, ressort 65 min) y est détaillé.",
      },
    ],
    resolutionNarrative:
      "Deux mensonges masquaient la vérité : la jalousie de Dame Séraphine qui a faussement accusé Astrid sous une « pleine lune » imaginaire, et surtout le stratagème mécanique de Nolan Kestrel. Muni du code 1610 obtenu innocemment auprès de Tybalt, Nolan a pris le manuscrit dès 22 h 05 et a installé un ressort retardé pour faire sonner l'alarme à 23 h 15 pendant sa partie d'échecs en ville.",
    factSheet: {
      title: '1610 : Galilée, les lunes de Jupiter et la vraie lumière lunaire',
      discipline: 'Histoire de l’astronomie',
      realFacts: [
        "En mars 1610, Galilée publie Sidereus Nuncius (« Le Messager céleste »). Avec sa lunette artisanale grossissant environ 20 fois, il découvre les cratères et montagnes de la Lune ainsi que quatre lunes autour de Jupiter (Io, Europe, Ganymède, Callisto).",
        "Ces quatre lunes prouvaient que tous les astres ne tournent pas autour de la Terre — un séisme scientifique qui a bouleversé la vision du cosmos.",
        "La Lune ne produit aucune lumière : elle reflète celle du Soleil. Lors d'une nouvelle lune, elle se trouve du même côté que le Soleil et sa face éclairée est tournée à l'opposé de la Terre, rendant la nuit particulièrement sombre (idéale pour observer les étoiles faiblement lumineuses !).",
      ],
      keyTakeaway:
        "Vérifier une simple phase lunaire dans les archives suffit à démolir un faux témoignage.",
      historicalReference: 'Venise, mars 1610 — Galileo Galilei, Sidereus Nuncius',
    },
  },
  {
    id: 'a-03',
    code: 'A-03',
    universeId: 'alchemists',
    difficulty: 3,
    difficultyLabel: 'Maître',
    title: "Pourquoi la Cité d'Émeraude a-t-elle décliné ?",
    subtitle: 'Archives Souterraines · 1784',
    mysteryQuestion:
      "Quelle véritable catastrophe a vidé la prospère cité académique d'Émeraude, et qui l'a dissimulée pour s'enrichir ?",
    era: 'XVIIIe siècle',
    location: 'Cité Académique d’Émeraude',
    discipline: 'Épidémiologie · Chimie de l’eau & Saturnisme',
    estimatedMinutes: 20,
    briefing: [
      "Pendant un siècle, la Cité d'Émeraude fut le joyau des savants. Puis, en trois ans à peine, fatigue chronique, pertes de mémoire et déclin démographique frappèrent d'abord les quartiers neufs avant de vider la ville entière. La rumeur officielle accuse une « malédiction du pain de seigle ».",
      "Six acteurs clés se renvoient la responsabilité. Pour exhumer la vérité et comprendre la véritable cause scientifique de la chute d'Émeraude, tu devras briser TROIS alibis en chaîne afin de débloquer les preuves enfouies.",
      "Cette affaire de niveau Maître exige aussi d'identifier la preuve scientifique décisive.",
    ],
    sceneSummary:
      "Archives médicales, nouveaux aqueducs inaugurés en 1780, analyse de l'eau de la source Nord et lettres partiellement brûlées.",
    suspects: [
      {
        id: 'valerien',
        name: 'Archimage Valérien',
        role: 'Gouverneur de la Cité',
        age: 63,
        motive:
          "Craignait que reconnaître une erreur sur ses grands travaux ne provoque la révolte des guildes.",
        alibiSummary:
          "Affirme que le Conseil n'a jamais reçu la moindre alerte médicale écrite avant le départ des habitants.",
        bio: "Grand bâtisseur obsédé par son prestige : il a inauguré l'aqueduc Nord en 1780 en grande pompe.",
        portrait: {
          skin: '#E0C1A3',
          hair: '#9B9893',
          hairStyle: 'swept',
          outfit: '#262030',
          outfitAccent: '#C99E44',
          bgTint: '#26202B',
          accessory: 'collar',
          expression: 'neutral',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'valerien_s1',
            topic: 'Les travaux de 1780',
            text: "Le nouvel aqueduc est mon chef-d'œuvre ! Seul le vieux quartier sud, encore alimenté par les anciens puits, reste épargné… enfin, par simple coïncidence !",
          },
          {
            id: 'valerien_s2',
            topic: 'Les alertes médicales',
            text: "Je jure sur mon sceau que personne au Conseil n'a jamais reçu de lettre d'alerte concernant l'eau ni de demande de fermeture des canaux !",
          },
        ],
      },
      {
        id: 'isolde',
        name: 'Maîtresse Isolde',
        role: 'Intendante des Greniers à Blé',
        age: 44,
        motive:
          "Est accusée par le marchand Alvez d'avoir distribué du seigle contaminé par un champignon.",
        alibiSummary:
          "Affirme avoir stocké ses grains au sec et note que les boulangers du quartier sud utilisent exactement la même farine.",
        bio: "Femme de terrain rigoureuse, elle tient à prouver que ses greniers ne sont pas responsables.",
        portrait: {
          skin: '#EBC8AC',
          hair: '#6B4229',
          hairStyle: 'bun',
          outfit: '#344028',
          outfitAccent: '#C99E44',
          bgTint: '#283121',
          accessory: 'scarf',
          expression: 'tense',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'isolde_s1',
            topic: 'La farine de la cité',
            text: "La totalité des boulangeries d'Émeraude — nord comme sud — achète la même farine de seigle dans mes greniers.",
          },
        ],
      },
      {
        id: 'gaspard',
        name: 'Gaspard Le Brun',
        role: 'Maître Fontainier & Fondeur',
        age: 48,
        motive:
          "A remporté le contrat exclusif des conduites en plomb et a dissimulé le risque chimique pour toucher la prime de chantier.",
        alibiSummary:
          "Soutient que le plomb est un matériau sûr et que le calcaire forme toujours une croûte protectrice.",
        bio: "Négociant habile, propriétaire de la seule fonderie de plomb de la vallée — enrichi de façon fulgurante en 1780.",
        portrait: {
          skin: '#D6AC8C',
          hair: '#2E2520',
          hairStyle: 'short',
          outfit: '#2C2A28',
          outfitAccent: '#B5893D',
          bgTint: '#292421',
          accessory: 'monocle',
          expression: 'smirk',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'gaspard_s1',
            topic: 'Les tuyaux de plomb',
            text: "Les conduites en plomb sont totalement inoffensives ! Dans toutes les eaux de source, le calcaire tapisse immédiatement le métal et empêche la moindre dissolution.",
          },
          {
            id: 'gaspard_s2',
            topic: 'Sa fortune récente',
            text: "Je n'ai fait qu'appliquer le devis voté par le Conseil. Aucune clause ne m'obligeait à tester le pH de la source.",
          },
        ],
      },
      {
        id: 'helene',
        name: 'Dr. Hélène Vance',
        role: 'Médecin de l’Académie',
        age: 37,
        motive:
          "Cherche à réhabiliter ses patients et à dévoiler les rapports enterrés par le Conseil.",
        alibiSummary:
          "A envoyé trois rapports urgents au Gouverneur et examine les symptômes depuis 1781.",
        bio: "Scientifique obstinée, elle a remarqué un fin trait gris-bleu sur les gencives des habitants malades.",
        portrait: {
          skin: '#F2D8C3',
          hair: '#3F2722',
          hairStyle: 'bob',
          outfit: '#1E4C3E',
          outfitAccent: '#D8B45E',
          bgTint: '#1D332C',
          accessory: 'glasses',
          expression: 'calm',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'helene_s1',
            topic: 'Les symptômes observés',
            text: "Ce n'est pas de l'ergotisme ! Mes patients présentent un liseré gris-bleu sur les gencives, des coliques et des troubles de mémoire — tous dans les quartiers reliés à l'aqueduc Nord.",
          },
        ],
      },
      {
        id: 'alvez',
        name: 'Rodrigo Alvez',
        role: 'Marchand Importateur',
        age: 41,
        motive:
          "Veut importer son propre blé hors de prix en faisant fermer les greniers locaux d'Isolde.",
        alibiSummary:
          "Accuse publiquement le pain de seigle local d'être empoisonné par l'ergot.",
        bio: "Beau parleur aux comptes douteux, il a tout à gagner si la foule croit à la rumeur du mauvais grain.",
        portrait: {
          skin: '#CFA07E',
          hair: '#1D1817',
          hairStyle: 'wavy',
          outfit: '#4A2029',
          outfitAccent: '#C99E44',
          bgTint: '#361E24',
          accessory: 'earring',
          expression: 'smirk',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'alvez_s1',
            topic: 'La cause du déclin',
            text: "C'est évident ! Le déclin vient du pain de seigle moisi d'Isolde : l'ergot du seigle est la seule cause des malades d'Émeraude !",
          },
        ],
      },
      {
        id: 'clementine',
        name: 'Clémentine Roy',
        role: 'Scribe des Archives',
        age: 26,
        motive:
          "A sauvé des feuillets calcinés de la cheminée du Conseil au péril de son poste.",
        alibiSummary:
          "Classe le courrier officiel entre la chancellerie et le bureau de l'Archimage.",
        bio: "Discrète mais courageuse, elle connaît par cœur la trace de chaque pli officiel.",
        portrait: {
          skin: '#EAD0B9',
          hair: '#784A32',
          hairStyle: 'ponytail',
          outfit: '#2F3640',
          outfitAccent: '#C99E44',
          bgTint: '#252B33',
          accessory: 'badge',
          expression: 'calm',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'clem_s1',
            topic: 'Le courrier du Dr. Vance',
            text: "J'ai personnellement déposé les trois lettres de la Dre Vance sur le bureau de Valérien en 1782… et j'ai vu Gaspard en sortir juste après avec des cendres sur les manches.",
          },
        ],
      },
    ],
    clues: [
      {
        id: 'a03_c1',
        code: 'M-01',
        title: 'Carte des cas vs réseau d’eau',
        type: 'map',
        source: 'Registre des maladies (1781–1784)',
        summary: 'Où se concentrent exactement les malades ?',
        content:
          "• Quartiers Nord & Centre (reliés au nouvel aqueduc de 1780) : 78 % de malades.\n• Vieux Quartier Sud (puits creusés en pierre, même pain et même marché) : seulement 2 % de cas.\nLe foyer épouse au mètre près le tracé des nouvelles conduites.",
        keyFact:
          'Les malades vivent uniquement le long de l’aqueduc Nord, pas dans le quartier sud.',
        scientificTag: 'Épidémiologie spatiale',
        relatedSuspectIds: ['valerien', 'isolde', 'helene'],
      },
      {
        id: 'a03_c2',
        code: 'M-02',
        title: 'Expertise négative du grain de seigle',
        type: 'lab_report',
        source: 'Botaniste royal',
        summary: 'Analyse des farines d’Isolde et symptômes médicaux.',
        content:
          "Aucun sclérote d'ergot (Claviceps purpurea) détecté dans 40 échantillons de seigle. En revanche, l'examen clinique note un symptôme absent de l'ergotisme mais typique du saturnisme (intoxication au plomb) : le « liseré de Burton » (trait gris-bleu sur les gencives), fatigue nerveuse et pertes cognitives.",
        keyFact:
          'Zéro ergot dans le grain ; les symptômes correspondent au saturnisme (plomb).',
        scientificTag: 'Toxicologie',
        relatedSuspectIds: ['alvez', 'isolde', 'helene'],
      },
      {
        id: 'a03_c3',
        code: 'M-03',
        title: 'Analyse chimique de la source Nord',
        type: 'lab_report',
        source: 'Laboratoire hydrologique',
        summary: 'Le pH et la dureté de l’eau coulant dans le nouvel aqueduc.',
        content:
          "Source Nord (tourbières granitiques) : pH = 5,4 (EAU ACIDE) et quasi absence de calcaire (eau très douce). Contrairement aux eaux calcaires dures qui déposent une croûte protectrice, une eau acide et douce corrode chimiquement le plomb et le dissout sous forme d'ions Pb²⁺ invisibles et inodores ! Concentration relevée aux fontaines nord : 18× le seuil toléré.",
        keyFact:
          'L’eau acide (pH 5,4) et douce dissout les tuyaux en plomb au lieu de les entartrer.',
        scientificTag: 'Chimie pH / Plomb',
        relatedSuspectIds: ['gaspard'],
      },
      {
        id: 'a03_c4',
        code: 'M-04',
        title: 'Registre d’arrivée des lettres officielles',
        type: 'timeline',
        source: 'Chancellerie',
        summary: 'Dates de réception signées pour les alertes du Dr. Vance.',
        content:
          "• 14 mars 1782 : « Rapport urgent sur la corrosion des tuyaux nord » — paraphe de Valérien.\n• 9 juillet 1782 : « Risque d'intoxication saturnine avéré » — tampon de lecture du Conseil.\n• 22 octobre 1782 : « Demande d'arrêt immédiat de l'aqueduc » — classé sans suite.",
        keyFact:
          "Valérien a bel et bien signé et reçu les trois alertes médicales dès mars 1782.",
        scientificTag: 'Archives officielles',
        relatedSuspectIds: ['valerien', 'helene', 'clementine'],
      },
      {
        id: 'a03_c5',
        code: 'M-05',
        title: 'Devis technique de 1780',
        type: 'document',
        source: 'Service des Travaux Publics',
        summary: 'Pourquoi le plomb a-t-il été choisi plutôt que la terre cuite ?',
        content:
          "Option A — Conduites en terre cuite vernissée : 12 000 écus, sans risque de corrosion acide.\nOption B — Conduites en plomb fondu (Gaspard Le Brun) : 29 000 écus, retenues d'urgence par décret signé avant toute étude d'eau.",
        keyFact:
          'La terre cuite était moins chère et sûre, mais le plomb de Gaspard a coûté plus du double.',
        scientificTag: 'Génie civil',
        relatedSuspectIds: ['gaspard', 'valerien'],
      },
      {
        id: 'a03_c6',
        code: 'M-06',
        title: 'Témoignage des boulangers du quartier sud',
        type: 'witness',
        source: 'Corporation des Boulangers',
        summary: 'Même farine, mais santé intacte.',
        content:
          "« Nous achetons la même farine de seigle d'Isolde que ceux du nord, mais nous pétrissons notre pain avec l'eau du vieux puits en pierre (pH 7,3). Nos familles n'ont aucun trouble ! »",
        keyFact:
          "À farine identique, seule l'eau distingue les quartiers malades du quartier sain.",
        scientificTag: 'Groupe témoin',
        relatedSuspectIds: ['isolde', 'alvez'],
      },
      {
        id: 'a03_c7',
        code: 'M-07',
        title: 'Compte de négoce de Rodrigo Alvez',
        type: 'document',
        source: 'Bureau des Douanes',
        summary: 'Les intérêts privés derrière la rumeur du seigle.',
        content:
          "Importation en attente : 40 tonnes de blé étranger payées à crédit. Alvez aurait fait fortune si la population paniquait et abandonnait la farine locale d'Isolde.",
        keyFact:
          'Alvez colporte une fausse rumeur pour vendre son stock de blé à prix fort.',
        scientificTag: 'Désinformation',
        relatedSuspectIds: ['alvez'],
      },
      {
        id: 'a03_c8',
        code: 'M-08',
        title: 'Comparatif médical : Ergot vs Plomb',
        type: 'artifact',
        source: 'Manuel de médecine comparée',
        summary: 'Distinguer deux intoxications historiques célèbres.',
        content:
          "Ergotisme (« feu de Saint-Antoine ») : hallucinations aiguës, brûlures des membres, lié au seigle humide.\nSaturnisme (plomb) : progressif, fatigue extrême, coliques, liseré gris-bleu aux gencives, déclin intellectuel et baisse de fertilité.",
        keyFact:
          'L’ergotisme frappe brutalement ; le saturnisme empoisonne lentement les villes.',
        scientificTag: 'Diagnostic différentiel',
        relatedSuspectIds: ['helene', 'alvez'],
      },
      {
        id: 'a03_c9',
        code: 'M-09',
        title: 'Lettre brûlée — Cheminée du Conseil (débloquée)',
        type: 'artifact',
        source: 'Sauvée par Clémentine Roy',
        summary: 'Gaspard connaissait déjà l’acidité de l’eau dès 1780 !',
        content:
          "Fragment lisible signé G.L.B. (octobre 1780) : « … j'avais mesuré le pH acide avant la fonte : les tuyaux ne tiendront pas, le plomb va passer dans l'eau… Mais ne dis rien au Conseil avant le paiement intégral des 29 000 écus ! »",
        keyFact:
          'Gaspard savait dès 1780 que l’eau acide dissoudrait le plomb et a choisi de se taire.',
        scientificTag: 'Préméditation',
        relatedSuspectIds: ['gaspard'],
        unlockedByContradictionId: 'a03_contra_2',
      },
      {
        id: 'a03_c10',
        code: 'M-10',
        title: 'Pacte secret de dissimulation (débloqué)',
        type: 'document',
        source: 'Coffre muré derrière les registres',
        summary: 'Comment l’Archimage et le Fondeur ont enterré le scandale.',
        content:
          "Accord du 12 juillet 1782 : « Pour éviter le scandale de l'aqueduc Nord, Gaspard Le Brun verse 5 000 écus au trésor personnel de Valérien ; en échange, les rapports du Dr. Vance sont brûlés et la rumeur du seigle d'Alvez est laissée se propager. »",
        keyFact:
          'Gaspard a payé Valérien 5 000 écus pour étouffer les rapports et laisser la ville décliner.',
        scientificTag: 'Pièce maîtresse',
        relatedSuspectIds: ['gaspard', 'valerien'],
        unlockedByContradictionId: 'a03_contra_3',
      },
    ],
    contradictions: [
      {
        id: 'a03_contra_1',
        suspectId: 'alvez',
        statementId: 'alvez_s1',
        clueId: 'a03_c2',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Alvez accuse le seigle d'Isolde d'ergotisme. Or l'expertise (M-02) ne trouve AUCUN ergot dans 40 échantillons, et les symptômes correspondent au saturnisme (liseré de Burton dû au plomb) !",
        suspectReaction:
          "Alvez recule d'un pas : « Je… je répétais ce qu'on disait sur le marché ! Je voulais juste liquider mes stocks de blé… »",
      },
      {
        id: 'a03_contra_2',
        suspectId: 'gaspard',
        statementId: 'gaspard_s1',
        clueId: 'a03_c3',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Gaspard affirme que le calcaire protège toujours les tuyaux en plomb. Or l'analyse (M-03) prouve que l'eau de la source Nord est ACIDE (pH 5,4) et très douce : elle dissout le plomb ! Cela débloque la lettre brûlée (M-09) prouvant qu'il le savait.",
        suspectReaction:
          "Gaspard pâlit en entendant « pH 5,4 » : « C'est de la chimie de bonne femme ! Personne ne devait mesurer cette source… »",
        unlocksClueId: 'a03_c9',
      },
      {
        id: 'a03_contra_3',
        suspectId: 'valerien',
        statementId: 'valerien_s2',
        clueId: 'a03_c4',
        dramaticCallout: 'ALIBI BRISÉ !',
        explanation:
          "L'Archimage Valérien jure n'avoir jamais reçu la moindre alerte. Or le registre officiel (M-04) porte son propre paraphe sur les trois rapports urgents du Dr. Vance dès mars 1782 ! Son coffre est ouvert et livre le pacte secret (M-10).",
        suspectReaction:
          "Valérien s'affaisse sur son fauteuil de velours : « Si nous avions démoli l'aqueduc, ma réputation était anéantie… »",
        unlocksClueId: 'a03_c10',
      },
    ],
    deductionCriteria: [
      { id: 'profit', shortLabel: 'Profit', fullLabel: 'A profité du chantier plomb' },
      { id: 'knew', shortLabel: 'Savait', fullLabel: 'Connaissait le risque pH' },
      { id: 'silence', shortLabel: 'Silence', fullLabel: 'A étouffé les alertes' },
      { id: 'rumor', shortLabel: 'Rumeur', fullLabel: 'A entretenu la fausse piste' },
    ],
    accusation: {
      who: {
        key: 'who',
        prompt: 'Qui est le principal responsable du drame chimique ?',
        options: [
          { id: 'gaspard', label: 'Gaspard Le Brun', detail: 'Maître Fontainier' },
          { id: 'isolde', label: 'Maîtresse Isolde', detail: 'Greniers à blé' },
          { id: 'alvez', label: 'Rodrigo Alvez', detail: 'Marchand' },
          { id: 'helene', label: 'Dr. Hélène Vance', detail: 'Médecin' },
          { id: 'valerien', label: 'Archimage Valérien', detail: 'Gouverneur (complice)' },
          { id: 'clementine', label: 'Clémentine Roy', detail: 'Scribe' },
        ],
        correctOptionId: 'gaspard',
      },
      how: {
        key: 'how',
        prompt: 'Par quel mécanisme réel la cité a-t-elle décliné ?',
        options: [
          { id: 'ergot', label: 'Ergotisme via la farine de seigle humide' },
          {
            id: 'lead_acid',
            label: 'Saturnisme : eau acide (pH 5,4) dissolvant les tuyaux en plomb',
          },
          { id: 'flood', label: 'Rupture totale des puits du quartier sud' },
          { id: 'trade', label: 'Blocus des marchands étrangers' },
        ],
        correctOptionId: 'lead_acid',
      },
      why: {
        key: 'why',
        prompt: 'Pourquoi la catastrophe a-t-elle continué trois ans ?',
        options: [
          { id: 'ignorance', label: 'Personne n’avait jamais observé de lien avec l’eau' },
          {
            id: 'bribe',
            label: 'Gaspard a caché le pH et payé Valérien pour étouffer les alertes',
          },
          { id: 'wheat', label: 'Isolde refusait d’arrêter ses livraisons de seigle' },
          { id: 'war', label: 'Une guerre empêchait de réparer les canaux' },
        ],
        correctOptionId: 'bribe',
      },
      keyProof: {
        key: 'keyProof',
        prompt: 'Quelle pièce prouve de façon irréfutable la cause scientifique ?',
        options: [
          { id: 'm07', label: 'M-07 · Compte de négoce d’Alvez' },
          { id: 'm05', label: 'M-05 · Devis comparatif terre cuite / plomb' },
          {
            id: 'm03',
            label: 'M-03 · Analyse de la source Nord (pH 5,4 dissolvant le plomb)',
          },
          { id: 'm08', label: 'M-08 · Manuel médical général' },
        ],
        correctOptionId: 'm03',
      },
    },
    hints: [
      {
        level: 1,
        label: 'Piste légère',
        text: "Utilise la méthode scientifique : compare le quartier sud (même farine, puits en pierre) et les quartiers nord (M-01 et M-06). Qu'est-ce qui change ?",
      },
      {
        level: 2,
        label: 'Rapprochement',
        text: "Démonte d'abord la rumeur d'Alvez avec M-02, puis attaque la théorie du calcaire de Gaspard avec l'analyse pH (M-03), et enfin le mensonge de Valérien avec M-04.",
      },
      {
        level: 3,
        label: 'Quasi-révélation',
        text: "Le responsable principal est Gaspard Le Brun (conduites en plomb + eau acide pH 5,4 de M-03). Il a soudoyé Valérien pour cacher les alertes (débloqué dans M-09 et M-10). Preuve décisive : M-03.",
      },
    ],
    resolutionNarrative:
      "La Cité d'Émeraude n'a jamais été frappée par une malédiction ni par un mauvais grain de blé. Pour empocher le double du prix de la terre cuite, Gaspard Le Brun a imposé des conduites en plomb malgré une eau de source acide (pH 5,4) capable de dissoudre le métal. Lorsque les habitants ont commencé à souffrir de saturnisme, il a acheté le silence de l'Archimage Valérien pendant que la rumeur d'Alvez détournait la colère publique.",
    factSheet: {
      title: 'Saturnisme, pH acide et chute des cités : un vrai drame historique',
      discipline: 'Chimie de l’eau & Histoire de la santé publique',
      realFacts: [
        "Dans la Rome antique, de nombreuses conduites (fistulae) étaient en plomb. En réalité, l'eau très calcaire de Rome déposait une couche de carbonate de calcium protectrice — ce qui réduisait fortement la dissolution (même si des récipients en plomb pour adoucir le vin restaient toxiques).",
        "À l'inverse, lorsque l'eau est douce et acide (pH inférieur à 6,5), elle attaque directement le métal et libère des ions plomb (Pb²⁺) sans goût ni odeur. C'est exactement ce qui est arrivé lors de la vraie crise de l'eau de Flint (Michigan, 2014) lorsqu'on a changé de source d'eau sans traitement anticorrosion.",
        "L'empoisonnement au plomb (saturnisme) provoque douleurs abdominales, fatigue, troubles de mémoire et parfois un trait gris-bleu sur les gencives appelé le « liseré de Burton ». Aujourd'hui encore, la méthode de comparaison géographique utilisée par le Dr. Vance rappelle celle de John Snow contre le choléra à Londres en 1854 !",
      ],
      keyTakeaway:
        "En science comme en histoire, vérifier un groupe témoin (ici le quartier sud) suffit souvent à écarter une fausse rumeur.",
      historicalReference: 'Londres 1854 (John Snow) · Crise hydrique de Flint (2014)',
    },
  },
];
