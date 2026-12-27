import type { BaseCaseFile } from '../../types/game';

export const MONNAIE_CASES: BaseCaseFile[] = [
  {
    id: 'm-01',
    code: 'M-01',
    universeId: 'monnaie',
    difficulty: 1,
    difficultyLabel: 'Apprentie',
    title: 'Qui a saboté les billets du Professeur ?',
    subtitle: 'Imprimerie Royale · Plan Écarlate',
    mysteryQuestion:
      "Qui a remplacé le papier de sécurité par du papier ordinaire, risquant de faire repérer tout le plan sous une simple lampe UV ?",
    era: 'Époque contemporaine',
    location: 'Atelier des Presses, Imprimerie Royale',
    discipline: 'Sciences forensiques · Papier fiduciaire & Lumière UV',
    estimatedMinutes: 8,
    briefing: [
      "Le plan du Professeur était millimétré : imprimer des billets indétectables pendant 48 heures. Mais lors du contrôle qualité nocturne, catastrophe : un lot entier de 200 feuilles brille d'un bleu éclatant sous la lampe ultraviolette ! N'importe quel caissier repérerait l'arnaque en une seconde.",
      "Un des quatre membres de l'équipe a saboté le stock pour négocier sa liberté ou trahir le plan. Le coupable jure qu'il n'a jamais touché à la réserve de papier.",
      "Inspecte les indices forensiques, repère l'empreinte qui ne ment pas et confronte le traître.",
    ],
    sceneSummary:
      "Lot de papier fluorescent sous UV, fibres de bois sur une loupe de graveur, facture extérieure et quatre noms de code.",
    suspects: [
      {
        id: 'kyoto',
        name: 'Kyoto',
        role: 'Chimiste des Encres',
        codename: 'Kyoto',
        age: 28,
        motive:
          "Est responsable de la formule des encres magnétiques et veut prouver son innocence.",
        alibiSummary:
          "N'a quitté la table de mélange des pigments qu'à minuit, sous les caméras du couloir A.",
        bio: "Minutieuse et perfectionniste, elle passe ses nuits à doser les pigments infrarouges.",
        portrait: {
          skin: '#F1D8C2',
          hair: '#1A1A1E',
          hairStyle: 'bob',
          outfit: '#8E1C2E',
          outfitAccent: '#F4F1EA',
          bgTint: '#2E1A1E',
          accessory: 'glasses',
          expression: 'calm',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'kyoto_s1',
            topic: 'La fluorescence bleue',
            text: "Mon encre n'a rien à voir là-dedans ! Sous UV, c'est toute la surface blanche de la feuille qui brille — signe qu'on a remplacé le papier coton par du papier ordinaire !",
          },
        ],
      },
      {
        id: 'verone',
        name: 'Vérone',
        role: 'Maître Graveur',
        codename: 'Vérone',
        age: 35,
        motive:
          "Avait contacté discrètement un intermédiaire pour négocier son immunité en sabotant la frappe.",
        alibiSummary:
          "Accuse l'encre de Kyoto et jure n'avoir jamais approché le stock de papier.",
        bio: "Charismatique mais impulsif, il ne travaille jamais sans sa loupe en laiton accrochée au cou.",
        portrait: {
          skin: '#E0B896',
          hair: '#2E221D',
          hairStyle: 'swept',
          outfit: '#A01E34',
          outfitAccent: '#F4F1EA',
          bgTint: '#361B20',
          accessory: 'monocle',
          expression: 'smirk',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'verone_s1',
            topic: 'La cause du défaut',
            text: "C'est forcément l'encre de Kyoto qui brille ! Moi je m'occupe uniquement des plaques de métal : je n'ai touché ni au papier de réserve ni à aucun carton de bois !",
          },
          {
            id: 'verone_s2',
            topic: 'Sa loupe de graveur',
            text: "Ma loupe n'a jamais quitté l'atelier de gravure de toute la soirée.",
          },
        ],
      },
      {
        id: 'prague',
        name: 'Prague',
        role: 'Logisticienne des Stocks',
        codename: 'Prague',
        age: 24,
        motive:
          "Possède la clé de la réserve de papier, ce qui en fait une suspecte évidente.",
        alibiSummary:
          "Dormait dans la pièce de repos entre 21 h 00 et 23 h 30 ; la porte de sa réserve a été ouverte avec un double.",
        bio: "Calme et loyale envers le Professeur, elle note chaque ramette entrée ou sortie.",
        portrait: {
          skin: '#ECD0B6',
          hair: '#69432B',
          hairStyle: 'ponytail',
          outfit: '#7B1E2E',
          outfitAccent: '#D8CFC2',
          bgTint: '#2B1F22',
          accessory: 'badge',
          expression: 'tense',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'prague_s1',
            topic: 'L’inventaire des ramettes',
            text: "À 21 h 00, toutes les ramettes étaient en pur coton sans azurant. Quelqu'un a échangé deux paquets pendant ma pause — et ce n'est pas ma signature sur le bon !",
          },
        ],
      },
      {
        id: 'sienne',
        name: 'Sienne',
        role: 'Technicien des Presses',
        codename: 'Sienne',
        age: 41,
        motive:
          "S'était disputé avec Vérone sur la vitesse de rotation des rouleaux.",
        alibiSummary:
          "Réglait la pression hydraulique de la presse n°2 toute la soirée.",
        bio: "Solide et franc, il reconnaît immédiatement le toucher d'un vrai papier fiduciaire.",
        portrait: {
          skin: '#C89878',
          hair: '#1E1A18',
          hairStyle: 'short',
          outfit: '#262930',
          outfitAccent: '#C41E3A',
          bgTint: '#23252C',
          accessory: 'collar',
          expression: 'neutral',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'sienne_s1',
            topic: 'Le bruit des rouleaux',
            text: "Dès que la feuille est passée sous la presse, elle a fait un craquement sec ! Le vrai papier coton est souple et silencieux.",
          },
        ],
      },
    ],
    clues: [
      {
        id: 'm01_c1',
        code: 'B-01',
        title: 'Test sous lampe ultraviolette (365 nm)',
        type: 'lab_report',
        source: 'Table de contrôle qualité',
        summary: 'Pourquoi le lot brille-t-il en bleu vif ?',
        content:
          "• Vrai billet fiduciaire (100 % fibres de coton) : reste SOMBRE et mat sous UV (aucun azurant optique).\n• Lot saboté : toute la surface blanche s'illumine en bleu néon — preuve d'un papier issu de pulpe de BOIS (lignine) blanchi avec des azurants optiques chimiques. L'encre magnétique de Kyoto, elle, est totalement conforme.",
        keyFact:
          'Le lot brille sous UV à cause du papier bois/azurants optiques, pas à cause de l’encre.',
        scientificTag: 'Fluorescence UV',
        relatedSuspectIds: ['kyoto', 'verone'],
      },
      {
        id: 'm01_c2',
        code: 'B-02',
        title: 'Microscopie de la loupe de Vérone',
        type: 'lab_report',
        source: 'Atelier de gravure',
        summary: 'Les fibres piégées dans la monture en laiton.',
        content:
          "Prélèvement sur la loupe de Vérone : présence de 14 micro-fibres de cellulose de bois blanchies aux azurants optiques — chimiquement IDENTIQUES à celles du faux lot de papier fluorescent — ainsi que de la poussière de carton neuf.",
        keyFact:
          'La loupe de Vérone porte exactement les fibres fluorescentes du papier de bois saboté.',
        scientificTag: 'Microscopie',
        relatedSuspectIds: ['verone'],
      },
      {
        id: 'm01_c3',
        code: 'B-03',
        title: 'Reçu froissé — « Gravure Express »',
        type: 'document',
        source: 'Doublure du tablier rouge de Vérone',
        summary: 'Un achat secret de papier de bureau.',
        content:
          "Reçu de commande express livré hier : « 2 ramettes papier épais blanc extra-brillant (pulpe de bois, azurants optiques) — Réglé en liquide sous le nom Gravure Express / V. »",
        keyFact:
          'Un reçu au nom de l’atelier de gravure prouve l’achat de 2 ramettes à azurants optiques.',
        scientificTag: 'Preuve matérielle',
        relatedSuspectIds: ['verone'],
      },
      {
        id: 'm01_c4',
        code: 'B-04',
        title: 'Fiche sécurité — Papier Coton',
        type: 'document',
        source: 'Manuel du Professeur',
        summary: 'Comment les vrais billets trompent-ils les détecteurs ?',
        content:
          "Un billet authentique (comme l'euro) est fabriqué en fibres de coton pur : il ne contient ni bois ni azurant optique. Il absorbe les UV sans briller, tandis que le papier de bureau ordinaire contient des molécules qui absorbent les UV et réémettent de la lumière bleue visible.",
        keyFact:
          'Le vrai papier fiduciaire est en coton pur et reste sombre sous UV.',
        scientificTag: 'Chimie des matériaux',
        relatedSuspectIds: ['kyoto', 'prague', 'sienne'],
      },
      {
        id: 'm01_c5',
        code: 'B-05',
        title: 'Relevé des caméras du couloir A',
        type: 'timeline',
        source: 'Poste vidéo',
        summary: 'Déplacements autour de la réserve entre 21 h et 23 h.',
        content:
          "• 21 h 00 – 23 h 30 : Kyoto reste devant sa table d'encre.\n• 21 h 42 : Vérone quitte son atelier avec un colis plat et entre dans la réserve.\n• 21 h 50 : Sienne règle les vérins de la presse n°2.",
        keyFact:
          'Vérone est entré seul dans la réserve avec un colis plat à 21 h 42.',
        scientificTag: 'Vidéosurveillance',
        relatedSuspectIds: ['verone', 'kyoto', 'sienne'],
      },
      {
        id: 'm01_c6',
        code: 'B-06',
        title: 'Message chiffré intercepté',
        type: 'artifact',
        source: 'Téléphone satellite de secours',
        summary: 'Pourquoi faire échouer l’impression ?',
        content:
          "SMS effacé à moitié : « Remplace le coton par du papier ordinaire. Si la police trouve un lot brillant, je te garantis un sauf-conduit. »",
        keyFact:
          'Un marché secret promettait l’immunité au saboteur.',
        scientificTag: 'Mobile',
        relatedSuspectIds: ['verone'],
      },
    ],
    contradictions: [
      {
        id: 'm01_contra_1',
        suspectId: 'verone',
        statementId: 'verone_s1',
        clueId: 'm01_c2',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Vérone accuse l'encre de Kyoto et jure n'avoir touché ni au papier ni au bois. Or le microscope (B-02) retrouve sur SA propre loupe des micro-fibres de bois aux azurants optiques rigoureusement identiques à celles du faux lot !",
        suspectReaction:
          "Vérone porte la main à sa loupe avec effroi : « Ces fibres… je les ai pourtant soufflées ! Impossible qu'on les voie encore ! »",
      },
    ],
    deductionCriteria: [
      { id: 'reserve', shortLabel: 'Réserve', fullLabel: 'Entré dans la réserve à 21 h 42' },
      { id: 'fibers', shortLabel: 'Fibres', fullLabel: 'Fibres de bois fluorescentes' },
      { id: 'receipt', shortLabel: 'Reçu', fullLabel: 'Achat de papier ordinaire' },
      { id: 'deal', shortLabel: 'Deal', fullLabel: 'Négociait un sauf-conduit' },
    ],
    accusation: {
      who: {
        key: 'who',
        prompt: 'Qui a saboté le lot de billets ?',
        options: [
          { id: 'kyoto', label: 'Kyoto', detail: 'Chimiste des Encres' },
          { id: 'verone', label: 'Vérone', detail: 'Maître Graveur' },
          { id: 'prague', label: 'Prague', detail: 'Logisticienne' },
          { id: 'sienne', label: 'Sienne', detail: 'Presses' },
        ],
        correctOptionId: 'verone',
      },
      how: {
        key: 'how',
        prompt: 'Comment le lot aurait-il été repéré immédiatement ?',
        options: [
          { id: 'ink', label: 'L’encre de Kyoto s’efface à l’eau chaude' },
          {
            id: 'uv',
            label: 'Le papier de bois aux azurants optiques brille en bleu sous UV (vs coton mat)',
          },
          { id: 'size', label: 'Les billets étaient deux fois trop grands' },
          { id: 'weight', label: 'Les billets étaient imprimés sur du carton' },
        ],
        correctOptionId: 'uv',
      },
      why: {
        key: 'why',
        prompt: 'Pourquoi a-t-il trahi le plan du Professeur ?',
        options: [
          { id: 'mistake', label: 'Par étourderie en commandant le papier' },
          {
            id: 'deal',
            label: 'Pour obtenir un sauf-conduit en faisant repérer le lot',
          },
          { id: 'ink_fight', label: 'Pour faire renvoyer Sienne' },
          { id: 'save_money', label: 'Pour économiser sur le coton' },
        ],
        correctOptionId: 'deal',
      },
    },
    hints: [
      {
        level: 1,
        label: 'Piste légère',
        text: "Regarde la différence entre un vrai billet en coton et du papier ordinaire sous UV (B-01 et B-04). Est-ce vraiment l'encre le problème ?",
      },
      {
        level: 2,
        label: 'Rapprochement',
        text: "Vérone jure n'avoir touché ni au papier ni à aucun carton de bois. Compare sa 1re déclaration avec l'analyse microscopique de sa loupe (B-02).",
      },
      {
        level: 3,
        label: 'Quasi-révélation',
        text: "Confronte la 1re déclaration de Vérone avec B-02. Il a échangé le coton contre du papier bois à azurants optiques pour obtenir un sauf-conduit (B-06).",
      },
    ],
    resolutionNarrative:
      "Le Professeur avait prévu une marge de sécurité imparable : le test UV avant expédition. En remplaçant le coton pur par du papier ordinaire blanchi aux azurants optiques, Vérone a trahi l'équipe pour négocier sa propre liberté — mais les micro-fibres collées sur sa loupe de graveur ont parlé à sa place.",
    factSheet: {
      title: 'Comment fonctionne un vrai billet sous une lampe UV ?',
      discipline: 'Physique optique & Sécurité fiduciaire',
      realFacts: [
        "Les billets en euros ne sont pas en papier de bois ordinaire, mais en fibres de coton 100 % pur. Cela leur donne une texture craquante particulière et une grande résistance au pliage et à l'eau.",
        "Le papier blanc de bureau contient des « azurants optiques » : des molécules qui absorbent le rayonnement ultraviolet invisible et réémettent une lumière bleue (fluorescence), le faisant paraître plus blanc que blanc.",
        "Les vrais billets n'utilisent pas d'azurants : sous une lampe UV (365 nm), le fond reste sombre et terne, tandis que seules de minuscules fibres fluorescentes rouges, bleues et vertes intégrées dans la pâte s'allument volontairement.",
      ],
      keyTakeaway:
        "Les sciences forensiques utilisent la lumière invisible (UV, infrarouge) pour révéler ce que l'œil nu ne voit jamais.",
      historicalReference: 'Banque centrale européenne — Éléments de sécurité des billets en euros',
    },
  },
  {
    id: 'm-02',
    code: 'M-02',
    universeId: 'monnaie',
    difficulty: 2,
    difficultyLabel: 'Détective',
    title: "L'Énigme du Coffre Submergé",
    subtitle: 'Banque Impériale · Sous-sol –3',
    mysteryQuestion:
      'Qui a noyé le couloir du coffre pour faire sauter la porte blindée sans jamais pirater l’ordinateur central ?',
    era: 'Époque contemporaine',
    location: 'Salle des Vannes & Sas Blindé',
    discipline: 'Physique des fluides · Pression & Principe de Pascal',
    estimatedMinutes: 14,
    briefing: [
      "Le coffre principal de la Banque Impériale est réputé inviolable : ses verrous ne s'ouvrent que lorsqu'une différence de pression précise déclenche le protocole d'évacuation d'urgence. Cette nuit, la salle des vannes B a été saturée, forçant l'ouverture automatique du sas en plein blackout.",
      "Un membre de l'équipe accuse immédiatement un piratage logiciel. Mais la physique des fluides laisse des traces bien plus grasses et concrètes qu'une ligne de code.",
      "Démolis les deux faux alibis pour ouvrir le carnet de calculs caché et comprendre l'astuce hydraulique.",
    ],
    sceneSummary:
      "Vannes B forcées à la clé, journaux numériques intacts, baromètre figé sur 1013 hPa et graisse bleue marine.",
    suspects: [
      {
        id: 'florence',
        name: 'Florence',
        role: 'Ingénieure Hydraulique',
        codename: 'Florence',
        age: 32,
        motive:
          "Voulait doubler le Professeur et vider seule la réserve de lingots de la salle interne.",
        alibiSummary:
          "Soutient qu'elle n'a jamais mis les pieds dans la salle des vannes B et qu'un pirate a déclenché la porte à distance.",
        bio: "Brillante spécialiste des surpresseurs, elle manie sa clé à molette chromatée avec une précision chirurgicale.",
        portrait: {
          skin: '#EBC8B0',
          hair: '#4A2B1D',
          hairStyle: 'wavy',
          outfit: '#A01E34',
          outfitAccent: '#F4F1EA',
          bgTint: '#341A20',
          accessory: 'earring',
          expression: 'smirk',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'florence_s1',
            topic: 'La salle des vannes B',
            text: "Je n'ai même pas franchi le seuil de la salle des vannes B cette nuit ! Mes outils n'ont jamais touché une seule conduite hydraulique !",
          },
          {
            id: 'florence_s2',
            topic: 'Le système informatique',
            text: "Si le coffre s'est ouvert, ce n'est pas à cause de l'eau — demandez plutôt à Séoul ce qu'elle a trafiqué sur le terminal !",
          },
        ],
      },
      {
        id: 'dublin',
        name: 'Dublin',
        role: 'Chef de Sécurité Terrain',
        codename: 'Dublin',
        age: 39,
        motive:
          "Déteste les systèmes automatisés et se méfie de l'informatique de Séoul.",
        alibiSummary:
          "Garde le hall principal pendant toute la séquence.",
        bio: "Prompt à accuser les hackers dès qu'un mécanisme physique lui échappe.",
        portrait: {
          skin: '#DFB695',
          hair: '#3A302B',
          hairStyle: 'short',
          outfit: '#262930',
          outfitAccent: '#C41E3A',
          bgTint: '#25262B',
          accessory: 'badge',
          expression: 'tense',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'dublin_s1',
            topic: 'L’origine de l’ouverture',
            text: "C'est forcément un piratage logiciel de Séoul ! Le terminal a forcé le coffre à distance pendant une chute brusque de pression atmosphérique !",
          },
        ],
      },
      {
        id: 'marseille',
        name: 'Marseille',
        role: 'Plongeur & Spécialiste Sas',
        codename: 'Marseille',
        age: 34,
        motive:
          "Possède la combinaison étanche, mais n'avait pas la clé de la salle B.",
        alibiSummary:
          "Testait l'étanchéité de la sortie nord avec une montre de plongée.",
        bio: "Discret et loyal, il explique volontiers comment une colonne d'eau multiplie la pression.",
        portrait: {
          skin: '#D4A584',
          hair: '#24201E',
          hairStyle: 'curly',
          outfit: '#222E36',
          outfitAccent: '#F4F1EA',
          bgTint: '#1F272D',
          accessory: 'collar',
          expression: 'calm',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'marseille_s1',
            topic: 'La physique du sas',
            text: "10 mètres de colonne d'eau ajoutent 1 bar entier — de quoi déclencher le capteur mécanique d'évacuation sans toucher au moindre câble informatique !",
          },
        ],
      },
      {
        id: 'seoul',
        name: 'Séoul',
        role: 'Informaticienne',
        codename: 'Séoul',
        age: 25,
        motive:
          "Accusée à tort par Dublin et Florence d'avoir piraté les verrous.",
        alibiSummary:
          "Restée devant le serveur principal : aucun ordre d'ouverture logicielle n'a été émis.",
        bio: "Vive et logique, elle enregistre une empreinte numérique inviolable de chaque commande.",
        portrait: {
          skin: '#F3DBC5',
          hair: '#1D1D24',
          hairStyle: 'bob',
          outfit: '#8E1C2E',
          outfitAccent: '#F4F1EA',
          bgTint: '#2E1B20',
          accessory: 'glasses',
          expression: 'calm',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'seoul_s1',
            topic: 'Les journaux du serveur',
            text: "Zéro intrusion ! La porte s'est ouverte uniquement via le capteur mécanique de surpression — pas par le réseau.",
          },
        ],
      },
      {
        id: 'soler',
        name: 'Commissaire Soler',
        role: 'Inspectrice Indépendante (témoin)',
        codename: 'Soler',
        age: 47,
        motive:
          "Veut comprendre comment le sas a pu céder sans explosif.",
        alibiSummary:
          "Intervenue après l'inondation pour relever le baromètre du sous-sol.",
        bio: "Redoutablement précise sur les relevés techniques.",
        portrait: {
          skin: '#E0BA9B',
          hair: '#5A4032',
          hairStyle: 'bun',
          outfit: '#2F333B',
          outfitAccent: '#C89B3C',
          bgTint: '#262930',
          accessory: 'scarf',
          expression: 'neutral',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'soler_s1',
            topic: 'La graisse des vannes',
            text: "Les volants de la salle des vannes B sont enduits d'une graisse marine bleue unique, conçue pour résister à l'eau sous pression.",
          },
        ],
      },
    ],
    clues: [
      {
        id: 'm02_c1',
        code: 'V-01',
        title: 'Logs serveur & relevé barométrique',
        type: 'lab_report',
        source: 'Serveur central (hash vérifié)',
        summary: 'Piratage informatique ou capteur physique ?',
        content:
          "• Journal logiciel (horodaté et signé) : 0 commande d'ouverture distante, 0 échec de mot de passe.\n• Baromètre de la salle : pression atmosphérique constante à 1013 hPa toute la nuit.\n• Déclencheur enregistré à 02 h 14 : « Capteur hydrostatique — seuil +1,2 bar atteint dans le sas ! »",
        keyFact:
          'Aucun piratage ni chute barométrique : seule la pression hydrostatique (+1,2 bar) a ouvert le coffre.',
        scientificTag: 'Logs & Barométrie',
        relatedSuspectIds: ['dublin', 'seoul'],
      },
      {
        id: 'm02_c2',
        code: 'V-02',
        title: 'Analyse de la clé à molette de Florence',
        type: 'lab_report',
        source: 'Sac à outils (trouvé près du vestiaire)',
        summary: 'Un résidu impossible à trouver ailleurs que dans la salle B.',
        content:
          "Mâchoire de la clé : dépôt récent de graisse hydrofuge bleu marine (formule au lithium utilisée exclusivement sur les écrous des vannes de surpression de la salle B), avec micro-copeaux de peinture rouge des volants.",
        keyFact:
          'La clé de Florence porte la graisse bleue exclusive de la salle des vannes B.',
        scientificTag: 'Trace chimique',
        relatedSuspectIds: ['florence', 'soler'],
      },
      {
        id: 'm02_c3',
        code: 'V-03',
        title: 'Schéma du système de surpression',
        type: 'map',
        source: 'Plan d’architecte — Sous-sol –3',
        summary: 'Comment déclencher +1,2 bar sans pompe électrique ?',
        content:
          "Loi de l'hydrostatique (ΔP = ρ × g × h) : en détournant une colonne d'eau de 12 mètres de haut dans un tuyau étroit vers le sas fermé, on génère environ 1,2 bar de pression supplémentaire (principe de Pascal : la pression se transmet intégralement dans le fluide).",
        keyFact:
          '12 mètres de colonne d’eau suffisent à générer +1,2 bar et déverrouiller le sas.',
        scientificTag: 'Principe de Pascal',
        relatedSuspectIds: ['marseille', 'florence'],
      },
      {
        id: 'm02_c4',
        code: 'V-04',
        title: 'Minuteur des caméras couloir C',
        type: 'timeline',
        source: 'Bande de secours',
        summary: 'L’absence inexpliquée entre 02 h 00 et 02 h 20.',
        content:
          "• 02 h 00 : Florence quitte la cafétéria avec sa clé.\n• 02 h 14 : Ouverture mécanique du coffre (+1,2 bar).\n• 02 h 19 : Retour de Florence, bas du pantalon trempé.",
        keyFact:
          'Florence est revenue trempée cinq minutes après l’ouverture du coffre.',
        scientificTag: 'Chronologie',
        relatedSuspectIds: ['florence'],
      },
      {
        id: 'm02_c5',
        code: 'V-05',
        title: 'Témoignage de l’horloge de plongée',
        type: 'witness',
        source: 'Marseille',
        summary: 'L’alibi du plongeur est validé.',
        content:
          "« Mon ordinateur de plongée prouve que je suis resté à la sortie nord (pression 1,0 bar stable) jusqu'à 02 h 30. »",
        keyFact: 'L’alibi technique de Marseille est confirmé.',
        scientificTag: 'Alibi technique',
        relatedSuspectIds: ['marseille'],
      },
      {
        id: 'm02_c6',
        code: 'V-06',
        title: 'Message codé dans le casier de Florence',
        type: 'artifact',
        source: 'Vestiaire niveau –1',
        summary: 'Un billet de bateau vers un port étranger.',
        content:
          "Billet simple aller pour 06 h 00 du matin + mot griffonné : « Pas besoin des autres : un seul sac de lingots suffit pour recommencer. »",
        keyFact:
          'Florence prévoyait de fuir seule dès l’aube avec une partie du butin.',
        scientificTag: 'Mobile',
        relatedSuspectIds: ['florence'],
      },
      {
        id: 'm02_c7',
        code: 'V-07',
        title: 'Attestation de Séoul',
        type: 'document',
        source: 'Console principale',
        summary: 'L’impossibilité d’une intrusion numérique.',
        content:
          "L'ordinateur est isolé physiquement du réseau externe (air-gapped). Seule une modification directe de la vanne manuelle en salle B pouvait injecter l'eau.",
        keyFact:
          'Système hors réseau : l’attaque était forcément mécanique/hydraulique.',
        scientificTag: 'Sécurité système',
        relatedSuspectIds: ['seoul', 'dublin'],
      },
      {
        id: 'm02_c8',
        code: 'V-08',
        title: 'Carnet de calculs de pression (débloqué)',
        type: 'artifact',
        source: 'Doublure étanche du sac de Florence',
        summary: 'Les formules exactes tracées de sa main !',
        content:
          "« Seuil sécurité sas = 1,2 bar. Hauteur colonne eau = 12,2 m → ρ·g·h ≈ 120 000 Pa = 1,2 bar ! Fermer purge B à 02 h 08, détourner la conduite principale, attendre 6 minutes → ouverture propre sans explosif et accusations vers Séoul ! »",
        keyFact:
          'Calcul complet de la colonne de 12,2 m (1,2 bar) signé de la main de Florence.',
        scientificTag: 'Pièce maîtresse',
        relatedSuspectIds: ['florence'],
        unlockedByContradictionId: 'm02_contra_2',
      },
    ],
    contradictions: [
      {
        id: 'm02_contra_1',
        suspectId: 'dublin',
        statementId: 'dublin_s1',
        clueId: 'm02_c1',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Dublin accuse un piratage de Séoul accompagné d'une chute de pression atmosphérique. Or les logs signés et le baromètre (V-01) prouvent : zéro commande logicielle et pression constante à 1013 hPa ! Seul le capteur hydrostatique (+1,2 bar d'eau) a ouvert le coffre.",
        suspectReaction:
          "Dublin se passe la main sur le visage : « D'accord, Séoul est hors de cause… Quelqu'un a donc bel et bien ouvert la vanne ! »",
      },
      {
        id: 'm02_contra_2',
        suspectId: 'florence',
        statementId: 'florence_s1',
        clueId: 'm02_c2',
        dramaticCallout: 'ALIBI BRISÉ !',
        explanation:
          "Florence jure n'avoir jamais approché la salle des vannes B. Or sa clé à molette (V-02) est couverte de la graisse bleue marine EXCLUSIVE des vannes de surpression B ! L'inspection de son sac débloque son carnet de calculs (V-08).",
        suspectReaction:
          "Florence lâche un rire nerveux : « La graisse au lithium… Maîtriser Pascal, c'est plus facile que de laver une clé à molette. »",
        unlocksClueId: 'm02_c8',
      },
    ],
    deductionCriteria: [
      { id: 'hydro', shortLabel: 'Fluides', fullLabel: 'Maîtrise le calcul de pression' },
      { id: 'grease', shortLabel: 'Graisse', fullLabel: 'Graisse bleue de la salle B' },
      { id: 'wet', shortLabel: 'Eau', fullLabel: 'Revenue trempée à 02 h 19' },
      { id: 'escape', shortLabel: 'Fuite', fullLabel: 'Billet de départ dès l’aube' },
    ],
    accusation: {
      who: {
        key: 'who',
        prompt: 'Qui a forcé le coffre submergé ?',
        options: [
          { id: 'florence', label: 'Florence', detail: 'Ingénieure hydraulique' },
          { id: 'dublin', label: 'Dublin', detail: 'Chef sécurité' },
          { id: 'marseille', label: 'Marseille', detail: 'Plongeur' },
          { id: 'seoul', label: 'Séoul', detail: 'Informaticienne' },
          { id: 'soler', label: 'Commissaire Soler', detail: 'Témoin' },
        ],
        correctOptionId: 'florence',
      },
      how: {
        key: 'how',
        prompt: 'Comment a-t-elle déclenché le mécanisme blindé ?',
        options: [
          { id: 'hack', label: 'En piratant le serveur hors réseau' },
          {
            id: 'pascal',
            label: 'En créant +1,2 bar grâce à une colonne d’eau de 12 m (salle des vannes B)',
          },
          { id: 'bomb', label: 'Avec un explosif silencieux sous le sas' },
          { id: 'weather', label: 'En attendant un orage et une chute barométrique' },
        ],
        correctOptionId: 'pascal',
      },
      why: {
        key: 'why',
        prompt: 'Quel était son mobile ?',
        options: [
          {
            id: 'solo',
            label: 'Trahir l’équipe et fuir seule dès l’aube avec un sac de lingots',
          },
          { id: 'arrest', label: 'Faire arrêter Dublin par la police' },
          { id: 'repair', label: 'Tester gratuitement le détecteur d’eau' },
          { id: 'flood', label: 'Détruire les billets du coffre par vengeance' },
        ],
        correctOptionId: 'solo',
      },
    },
    hints: [
      {
        level: 1,
        label: 'Piste légère',
        text: "Regarde V-01 : le coffre s'est-il ouvert à cause d'un ordinateur ou à cause de la pression de l'eau ?",
      },
      {
        level: 2,
        label: 'Rapprochement',
        text: "Innocente Séoul en confrontant Dublin avec V-01, puis regarde quelle trace physique relie Florence aux vannes B (V-02).",
      },
      {
        level: 3,
        label: 'Quasi-révélation',
        text: "Confronte la 1re déclaration de Florence avec V-02 pour débloquer son carnet (V-08) : 12,2 m d'eau = 1,2 bar (principe de Pascal).",
      },
    ],
    resolutionNarrative:
      "Pas besoin d'un pirate informatique quand on connaît Blaise Pascal ! Florence a détourné une colonne d'eau de 12 mètres pour exercer 1,2 bar de pression sur le capteur de secours du coffre, tout en espérant accuser Séoul avant de s'enfuir dès l'aube. La graisse marine bleue sur sa clé à molette et son carnet de calculs ont scellé son sort.",
    factSheet: {
      title: 'Principe de Pascal & pression hydrostatique : l’expérience du tonneau',
      discipline: 'Physique des fluides (XVIIe siècle)',
      realFacts: [
        "En 1646, Blaise Pascal aurait démontré un phénomène stupéfiant : en remplissant d'eau un simple tube fin de 10 mètres planté dans un tonneau plein et fermé, la pression au fond monte si fort qu'elle fait éclater le tonneau en bois !",
        "La pression hydrostatique dépend de la HAUTEUR de la colonne de liquide (ΔP = ρ × g × h), et non de sa largeur ou de son volume total. Environ 10 mètres d'eau douce ajoutent 1 bar (100 000 Pa), soit à peu près la pression de toute l'atmosphère terrestre.",
        "Ce même principe de Pascal permet aujourd'hui aux freins hydrauliques des voitures et aux vérins industriels de démultiplier une petite force sur une grande surface.",
      ],
      keyTakeaway:
        "En physique, ce n'est pas la quantité totale d'eau qui crée la pression, mais la hauteur de la colonne !",
      historicalReference: 'Blaise Pascal, Traité de l’équilibre des liqueurs (1663)',
    },
  },
  {
    id: 'm-03',
    code: 'M-03',
    universeId: 'monnaie',
    difficulty: 3,
    difficultyLabel: 'Maître',
    title: 'La Chute de la Cité Marchande de Valdor',
    subtitle: 'Trésor Royal · 1598',
    mysteryQuestion:
      "Pourquoi la monnaie de la puissante cité de Valdor s'est-elle effondrée en deux ans, et qui a organisé la fuite de l'argent pur ?",
    era: 'Fin XVIe siècle (1598)',
    location: 'Hôtel de la Monnaie, Cité de Valdor',
    discipline: 'Histoire économique · Archimède & Loi de Gresham',
    estimatedMinutes: 20,
    briefing: [
      "1598. Valdor était la banque la plus respectée de la Méditerranée. Soudain, les prix du pain et des étoffes triplent, les étrangers refusent ses pièces et le Trésor se retrouve vide. Le Doge blâme « l'avidité des marchands ».",
      "Mais quand une monnaie s'effondre, la physique d'Archimède (masse volumique des métaux) et l'économie (loi de Gresham) disent toujours exactement qui triche dans les ateliers de frappe.",
      "Démasque les trois mensonges imbriqués pour retrouver les 12 tonnes d'argent pur volées et désigner la preuve scientifique décisive.",
    ],
    sceneSummary:
      "Pièces « argent 99 % » d'une densité suspecte (9,2 g/cm³), inflation galopante, flotte payée en fausse monnaie et coffres vidés.",
    suspects: [
      {
        id: 'lorenzo',
        name: 'Le Doge Lorenzo',
        role: 'Chef de la République de Valdor',
        age: 60,
        motive:
          "Refuse d'avouer que la frappe secrète de nouvelles pièces allégées a détruit la confiance.",
        alibiSummary:
          "Blâme publiquement les marchands étrangers pour la hausse des prix.",
        bio: "Orateur habile mais négligent sur les comptes, il a laissé la trésorerie à sa favorite financière.",
        portrait: {
          skin: '#E0BA9B',
          hair: '#87837E',
          hairStyle: 'swept',
          outfit: '#451922',
          outfitAccent: '#C99E44',
          bgTint: '#32171D',
          accessory: 'collar',
          expression: 'smirk',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'lorenzo_s1',
            topic: 'La flambée des prix',
            text: "La qualité de notre monnaie n'a jamais changé ! La hausse des prix vient uniquement de la malice des marchands étrangers — jamais d'un excès de pièces dégradées !",
          },
        ],
      },
      {
        id: 'paloma',
        name: 'Paloma de Tolède',
        role: 'Trésorière Générale',
        codename: 'Tolède',
        age: 34,
        motive:
          "A détourné l'argent pur récupéré lors de la refonte pour l'exporter en secret vers ses comptes privés.",
        alibiSummary:
          "Soutient que l'argent pur manquant a servi à payer d'urgence la flotte de guerre de l'Amiral.",
        bio: "Brillante stratège comptable qui a conçu tout le schéma d'altération monétaire dans l'ombre.",
        portrait: {
          skin: '#E8C4A8',
          hair: '#1D1819',
          hairStyle: 'braid',
          outfit: '#A01E34',
          outfitAccent: '#F4F1EA',
          bgTint: '#361A20',
          accessory: 'earring',
          expression: 'calm',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'paloma_s1',
            topic: 'L’argent pur manquant',
            text: "Je n'ai pas détourné un seul gramme d'argent ! Les 12 tonnes manquantes dans le caveau ont servi intégralement à payer la solde de la flotte de l'Amiral Marco !",
          },
        ],
      },
      {
        id: 'marco',
        name: 'Amiral Marco',
        role: 'Commandant de la Flotte',
        age: 47,
        motive:
          "Furieux que ses marins refusent d'être payés avec des pièces qui rouillent légèrement.",
        alibiSummary:
          "Était en mer pendant la frappe de 1597.",
        bio: "Homme de mer droit et pragmatique, il a gardé les coffres de paie de son équipage.",
        portrait: {
          skin: '#CFA07E',
          hair: '#3F342E',
          hairStyle: 'short',
          outfit: '#1E2D3E',
          outfitAccent: '#C99E44',
          bgTint: '#1D2733',
          accessory: 'badge',
          expression: 'tense',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'marco_s1',
            topic: 'La paie des marins',
            text: "C'est un scandale ! Paloma nous a payés en pièces rougeâtres de 1597 que même les tavernes du port refusent — aucun lingot pur n'a jamais atteint mes navires !",
          },
        ],
      },
      {
        id: 'vandijk',
        name: 'Henri Van Dijk',
        role: 'Banquier & Essayeur Indépendant',
        age: 50,
        motive:
          "Cherche à comprendre pourquoi les bonnes pièces d'avant 1596 ont soudain disparu du marché.",
        alibiSummary:
          "A réalisé les tests d'immersion d'Archimède sur les nouvelles pièces.",
        bio: "Froid et scientifique, il ne croit qu'au poids et au volume déplacé dans l'eau.",
        portrait: {
          skin: '#EED6C0',
          hair: '#69533E',
          hairStyle: 'short',
          outfit: '#2C2F36',
          outfitAccent: '#C89B3C',
          bgTint: '#25272E',
          accessory: 'glasses',
          expression: 'neutral',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'vandijk_s1',
            topic: 'La disparition des vieilles pièces',
            text: "Toutes les bonnes pièces d'argent pur d'avant 1596 sont gardées dans les coffres privés : les marchands ne payent plus qu'avec les mauvaises pièces de 1597 !",
          },
        ],
      },
      {
        id: 'beatriz',
        name: 'Dona Beatriz',
        role: 'Représentante des Guildes de Marchands',
        age: 39,
        motive:
          "Refuse que le Doge fasse porter le chapeau de l'inflation aux commerçants.",
        alibiSummary:
          "Tient la courbe exacte du prix du quintal de blé de 1594 à 1598.",
        bio: "Courageuse et éloquente, elle a compilé dix ans de prix sur un parchemin.",
        portrait: {
          skin: '#E5BD9E',
          hair: '#3E231D',
          hairStyle: 'bun',
          outfit: '#342429',
          outfitAccent: '#F4F1EA',
          bgTint: '#2C1E23',
          accessory: 'scarf',
          expression: 'tense',
          genderPresentation: 'f',
        },
        statements: [
          {
            id: 'beatriz_s1',
            topic: 'La courbe des prix',
            text: "Le blé était parfaitement stable jusqu'à fin 1596. Il a bondi dès le lendemain de l'émission des nouvelles pièces de 1597 !",
          },
        ],
      },
      {
        id: 'pietro',
        name: 'Maître Orfèvre Pietro',
        role: 'Directeur de la Frappe',
        age: 44,
        motive:
          "A reçu des sacs d'or privés de Paloma pour remplacer en secret 60 % d'argent par du cuivre.",
        alibiSummary:
          "Certifie par serment que les nouvelles pièces sont frappées à 99 % d'argent pur.",
        bio: "Expert en alliages qui connaît parfaitement la différence entre la densité du cuivre et celle de l'argent.",
        portrait: {
          skin: '#D6AB8B',
          hair: '#2A2320',
          hairStyle: 'swept',
          outfit: '#3D3126',
          outfitAccent: '#C99E44',
          bgTint: '#2E251D',
          accessory: 'monocle',
          expression: 'smirk',
          genderPresentation: 'm',
        },
        statements: [
          {
            id: 'pietro_s1',
            topic: 'La pureté des pièces de 1597',
            text: "Je certifie sur mon honneur d'orfèvre que toutes les pièces de 1597 sont frappées à 99 % d'argent pur — pas un gramme de cuivre ajouté !",
          },
        ],
      },
    ],
    clues: [
      {
        id: 'm03_c1',
        code: 'T-01',
        title: 'Test hydrostatique d’Archimède (1597)',
        type: 'lab_report',
        source: 'Cabinet d’Henri Van Dijk',
        summary: 'La vraie masse volumique des nouvelles pièces.',
        content:
          "Mesure par déplacement d'eau (masse ÷ volume) :\n• Argent pur : 10,49 g/cm³.\n• Cuivre : 8,96 g/cm³.\n• Pièces de Valdor 1596 (anciennes) : 10,42 g/cm³.\n• Pièces de Valdor 1597 (nouvelles) : 9,52 g/cm³ → elles contiennent en réalité environ 60 % de cuivre pour seulement 40 % d'argent en masse !",
        keyFact:
          'Test d’Archimède : 9,52 g/cm³ au lieu de 10,49 g/cm³ → environ 60 % de cuivre caché dans les pièces de 1597 !',
        scientificTag: 'Masse volumique',
        relatedSuspectIds: ['pietro', 'vandijk'],
      },
      {
        id: 'm03_c2',
        code: 'T-02',
        title: 'Courbe des prix & Loi de Gresham',
        type: 'timeline',
        source: 'Registres des Guildes (Dona Beatriz)',
        summary: 'Pourquoi les prix ont explosé juste après la frappe.',
        content:
          "• 1594–1596 : blé = 10 écus le sac (stabilité totale).\n• Janvier 1597 : frappe massive des nouvelles pièces « légères ».\n• Mars 1597 – 1598 : les anciennes pièces pures disparaissent (thésaurisées) et les prix flambent à 28 écus ! Application exacte de la loi de Gresham : « la mauvaise monnaie chasse la bonne. »",
        keyFact:
          'L’inflation éclate dès l’émission des mauvaises pièces de 1597 — pas avant.',
        scientificTag: 'Loi de Gresham',
        relatedSuspectIds: ['lorenzo', 'beatriz', 'vandijk'],
      },
      {
        id: 'm03_c3',
        code: 'T-03',
        title: 'Livre de paie de la Flotte (1597)',
        type: 'document',
        source: 'Coffre de bord de l’Amiral Marco',
        summary: 'Avec quel métal les marins ont-ils vraiment été payés ?',
        content:
          "Reçu signé en février 1597 : « Paie de la flotte réglée exclusivement en écus frappés en 1597 (densité 9,52 g/cm³). Aucun lingot d'argent pur issu du caveau central n'a été remis à l'Amirauté. »",
        keyFact:
          'La flotte n’a jamais reçu l’argent pur : elle a été payée avec les pièces coupées au cuivre.',
        scientificTag: 'Comptabilité maritime',
        relatedSuspectIds: ['paloma', 'marco'],
      },
      {
        id: 'm03_c4',
        code: 'T-04',
        title: 'Bilan du caveau central de Valdor',
        type: 'document',
        source: 'Inventaire du Trésor',
        summary: 'Un trou de 12 tonnes de métal précieux.',
        content:
          "Réserve 1596 : 20 tonnes d'argent fin.\nFrappe 1597 : 20 tonnes de pièces composées de 12 tonnes de cuivre + 8 tonnes d'argent. Bilan : 12 tonnes d'argent pur se sont volatilisées du caveau.",
        keyFact:
          '12 tonnes d’argent pur manquent physiquement dans les réserves.',
        scientificTag: 'Bilan matière',
        relatedSuspectIds: ['paloma', 'pietro'],
      },
      {
        id: 'm03_c5',
        code: 'T-05',
        title: 'Décret d’autorisation signé en blanc',
        type: 'document',
        source: 'Chancellerie du Doge',
        summary: 'Lorenzo a signé sans vérifier les mesures.',
        content:
          "Ordre de refonte de 1597 portant le sceau du Doge Lorenzo, rédigé de la main de Paloma de Tolède : « Autorisation de frapper les nouveaux écus sous la seule certification orale de la Trésorière et du Maître Orfèvre. »",
        keyFact:
          'Paloma a rédigé le décret de refonte et obtenu la signature aveugle du Doge.',
        scientificTag: 'Gouvernance',
        relatedSuspectIds: ['lorenzo', 'paloma'],
      },
      {
        id: 'm03_c6',
        code: 'T-06',
        title: 'Achat massif de cuivre à Chypre',
        type: 'artifact',
        source: 'Registre douanier du port',
        summary: 'Qui a importé le cuivre pour la fraude ?',
        content:
          "Novembre 1596 : importation discrète de 12 tonnes de cuivre pur payée par un mandat issu du cabinet de la Trésorière Générale (Paloma).",
        keyFact:
          '12 tonnes de cuivre ont été commandées en secret par le cabinet de Paloma fin 1596.',
        scientificTag: 'Flux commerciaux',
        relatedSuspectIds: ['paloma'],
      },
      {
        id: 'm03_c7',
        code: 'T-07',
        title: 'Témoignage des boulangers',
        type: 'witness',
        source: 'Halle aux Grains',
        summary: 'Pourquoi les commerçants augmentent-ils les prix ?',
        content:
          "« Comme les pièces de 1597 contiennent moins d'argent pur, nous sommes obligés d'en demander presque deux fois plus pour la même quantité de farine ! »",
        keyFact:
          'Les prix montent parce que chaque pièce contient réellement moins de valeur métallique.',
        scientificTag: 'Inflation métallique',
        relatedSuspectIds: ['beatriz', 'lorenzo'],
      },
      {
        id: 'm03_c8',
        code: 'T-08',
        title: 'Note d’essai — Formule du mélange',
        type: 'lab_report',
        source: 'Table d’alchimie de Pietro',
        summary: 'Vérification mathématique de l’alliage.',
        content:
          "Pour 1 g d'un alliage composé de 40 % d'argent (10,49 g/cm³) et 60 % de cuivre (8,96 g/cm³) en masse :\nVolume = 0,40 / 10,49 + 0,60 / 8,96 ≈ 0,1051 cm³.\nMasse volumique = 1 ÷ 0,1051 ≈ 9,52 g/cm³ — exactement le chiffre mesuré par Van Dijk !",
        keyFact:
          'Un mélange 40 % argent / 60 % cuivre donne exactement 9,52 g/cm³.',
        scientificTag: 'Calcul d’alliage',
        relatedSuspectIds: ['pietro', 'vandijk'],
      },
      {
        id: 'm03_c9',
        code: 'T-09',
        title: 'Lettre de corruption d’atelier (débloquée)',
        type: 'artifact',
        source: 'Double fond du creuset de Pietro',
        summary: 'Paloma a payé Pietro pour trafiquer la frappe !',
        content:
          "Billette cachetée signée « Tolède » : « Pietro, intègre le cuivre chypriote dans toute la série 1597. Le Doge ne lit jamais les mesures. Tu toucheras 5 % des lingots d'argent pur économisés ! »",
        keyFact:
          'Paloma a soudoyé Pietro pour couper les pièces au cuivre et récupérer l’argent pur.',
        scientificTag: 'Corruption',
        relatedSuspectIds: ['pietro', 'paloma'],
        unlockedByContradictionId: 'm03_contra_2',
      },
      {
        id: 'm03_c10',
        code: 'T-10',
        title: 'Bordereau secret des 12 tonnes exportées (débloqué)',
        type: 'document',
        source: 'Coffre maritime scellé de Tolède',
        summary: 'La destination finale du trésor de Valdor !',
        content:
          "Manifeste secret du navire Santa Elena (avril 1597) : « 12 tonnes de lingots d'argent pur 99 % transférées vers la banque privée de Paloma de Tolède à Venise. Laisser croire que la flotte a tout dépensé. »",
        keyFact:
          'Les 12 tonnes d’argent pur ont été exportées à Venise sur un compte privé de Paloma.',
        scientificTag: 'Pièce maîtresse',
        relatedSuspectIds: ['paloma'],
        unlockedByContradictionId: 'm03_contra_3',
      },
    ],
    contradictions: [
      {
        id: 'm03_contra_1',
        suspectId: 'lorenzo',
        statementId: 'lorenzo_s1',
        clueId: 'm03_c2',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Le Doge prétend que la monnaie n'a pas changé et blâme la « malice des marchands ». Or la courbe des prix (T-02) prouve une stabilité parfaite jusqu'à fin 1596, suivie d'une flambée immédiate dès la frappe des mauvaises pièces de 1597 (loi de Gresham).",
        suspectReaction:
          "Le Doge blêmit devant le parchemin de Dona Beatriz : « Mais… Tolède m'avait assuré que la refonte renforcerait la cité ! »",
      },
      {
        id: 'm03_contra_2',
        suspectId: 'pietro',
        statementId: 'pietro_s1',
        clueId: 'm03_c1',
        dramaticCallout: 'ALIBI BRISÉ !',
        explanation:
          "Pietro certifie des pièces à « 99 % d'argent pur ». Or le test d'Archimède (T-01) mesure 9,52 g/cm³ contre 10,49 g/cm³ pour l'argent pur ! Son atelier livre la lettre de corruption signée Tolède (T-09).",
        suspectReaction:
          "Pietro laisse tomber son monocle : « Archimède soit maudit… On aurait dû les fondre plus lourdes ! »",
        unlocksClueId: 'm03_c9',
      },
      {
        id: 'm03_contra_3',
        suspectId: 'paloma',
        statementId: 'paloma_s1',
        clueId: 'm03_c3',
        dramaticCallout: 'CONTRADICTION !',
        explanation:
          "Paloma affirme avoir payé la flotte avec les 12 tonnes d'argent pur. Or le livre de paie de l'Amiral Marco (T-03) prouve que les marins n'ont reçu que des pièces dégradées de 1597 ! La fouille de son coffre débloque le bordereau vers Venise (T-10).",
        suspectReaction:
          "Paloma sourit avec une froide élégance : « Un beau coup… sauf que personne n'était censé plonger mes pièces dans un bac d'eau. »",
        unlocksClueId: 'm03_c10',
      },
    ],
    deductionCriteria: [
      { id: 'copper', shortLabel: 'Cuivre', fullLabel: 'A commandé/mêlé le cuivre' },
      { id: 'decree', shortLabel: 'Décret', fullLabel: 'A rédigé le décret aveugle' },
      { id: 'export', shortLabel: '12 t', fullLabel: 'A détourné l’argent pur' },
      { id: 'lie', shortLabel: 'Flotte', fullLabel: 'Ment sur la paie de la flotte' },
    ],
    accusation: {
      who: {
        key: 'who',
        prompt: 'Qui est le cerveau du détournement qui a ruiné Valdor ?',
        options: [
          { id: 'paloma', label: 'Paloma de Tolède', detail: 'Trésorière Générale' },
          { id: 'lorenzo', label: 'Le Doge Lorenzo', detail: 'Chef de la cité' },
          { id: 'pietro', label: 'Maître Orfèvre Pietro', detail: 'Complice' },
          { id: 'marco', label: 'Amiral Marco', detail: 'Flotte' },
          { id: 'vandijk', label: 'Henri Van Dijk', detail: 'Banquier' },
          { id: 'beatriz', label: 'Dona Beatriz', detail: 'Guildes' },
        ],
        correctOptionId: 'paloma',
      },
      how: {
        key: 'how',
        prompt: 'Quel stratagème a provoqué l’effondrement économique ?',
        options: [
          { id: 'theft', label: 'Un simple vol nocturne par les toits' },
          {
            id: 'debase',
            label: 'Remplacement de l’argent par du cuivre (densité 9,52 g/cm³), chassant la bonne monnaie',
          },
          { id: 'harvest', label: 'Deux mauvaises récoltes de blé successives' },
          { id: 'pirates', label: 'Une attaque de pirates sur le port' },
        ],
        correctOptionId: 'debase',
      },
      why: {
        key: 'why',
        prompt: 'Où sont passées les 12 tonnes d’argent pur ?',
        options: [
          { id: 'ships', label: 'Elles ont financé les navires de l’Amiral Marco' },
          {
            id: 'venice',
            label: 'Exportées secrètement vers un compte privé à Venise',
          },
          { id: 'palace', label: 'Fondues dans la toiture du palais' },
          { id: 'lost', label: 'Perdues lors d’un naufrage' },
        ],
        correctOptionId: 'venice',
      },
      keyProof: {
        key: 'keyProof',
        prompt: 'Quelle preuve scientifique démontre instantanément la fraude sur les pièces ?',
        options: [
          { id: 't07', label: 'T-07 · Témoignage des boulangers' },
          {
            id: 't01',
            label: 'T-01 · Test de masse volumique d’Archimède (9,52 vs 10,49 g/cm³)',
          },
          { id: 't05', label: 'T-05 · Décret signé en blanc' },
          { id: 't04', label: 'T-04 · Inventaire global du caveau' },
        ],
        correctOptionId: 't01',
      },
    },
    hints: [
      {
        level: 1,
        label: 'Piste légère',
        text: "Compare la masse volumique mesurée des pièces de 1597 (T-01) à celle de l'argent pur, et observe quand l'inflation commence vraiment (T-02).",
      },
      {
        level: 2,
        label: 'Rapprochement',
        text: "Confronte le Doge avec T-02, l'orfèvre Pietro avec T-01 (ce qui débloque T-09), et la Trésorière Paloma avec le livre de paie de la flotte (T-03).",
      },
      {
        level: 3,
        label: 'Quasi-révélation',
        text: "Le cerveau est Paloma de Tolède : pièces coupées au cuivre révélées par T-01 (Archimède) et 12 tonnes d'argent pur exportées à Venise (T-10).",
      },
    ],
    resolutionNarrative:
      "Valdor n'a pas été victime d'une malédiction ni de marchands cupides. Paloma de Tolède a convaincu le Doge de signer une refonte à l'aveugle, payé Pietro pour remplacer l'argent par du cuivre chypriote et exporté 12 tonnes de métal pur vers Venise. Ce détournement massif a déclenché la loi de Gresham : la bonne monnaie s'est cachée, les prix ont triplé et la confiance s'est effondrée.",
    factSheet: {
      title: 'Principe d’Archimède, loi de Gresham et dévaluation des empires',
      discipline: 'Physique & Histoire économique (XVIe siècle)',
      realFacts: [
        "La légende raconte qu'Archimède (IIIe s. av. J.-C.) découvrit dans son bain comment vérifier si une couronne était en or pur sans la casser : en plongeant un objet dans l'eau, son volume exact se mesure par déplacement, ce qui permet de calculer sa masse volumique (ρ = m / V).",
        "L'altération monétaire (réduire la part d'or ou d'argent des pièces) a réellement fragilisé l'Empire romain puis plusieurs royaumes européens. En 1558, le financier Thomas Gresham formule une loi célèbre : « la mauvaise monnaie chasse la bonne » — les gens gardent les pièces pures et ne dépensent que les pièces allégées.",
        "Au XVIe siècle, l'arrivée massive de métal précieux depuis les mines américaines (comme Potosí via Séville) a aussi déclenché la grande « Révolution des prix » : quand beaucoup plus de monnaie circule sans plus de biens à acheter, les prix montent (inflation).",
      ],
      keyTakeaway:
        "Mesurer la masse volumique (m ÷ V) permet de démasquer un faux métal sans jamais l'abîmer.",
      historicalReference: 'Archimède (Syracuse) · Thomas Gresham (1558) · Révolution des prix (XVIe s.)',
    },
  },
];
