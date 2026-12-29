/**
 * Dictionnaire français — référence de typage.
 *
 * Les autres langues sont contraintes par `satisfies Dictionary` : une clé
 * manquante ou surnuméraire est signalée à la compilation.
 */

const fr = {
  meta: {
    siteName: "Mattéo Padalino",
    title: "Mattéo Padalino — Consultant en solutions digitales et automatisation",
    titleTemplate: "%s — Mattéo Padalino",
    description:
      "Développeur full-stack et consultant en solutions digitales. Conception de produits SaaS, intégrations et automatisation de processus.",
    pages: {
      projects: {
        title: "Projets",
        description:
          "Études de cas de produits SaaS, de plateformes et d’expérimentations visuelles : Nashra, Siraj Orient, Ukhtakaful, Mathwa, GEO CINEMA et NEXUS.",
      },
      expertise: {
        title: "Expertise",
        description:
          "Conception de produits digitaux, développement full-stack, SaaS, automatisation, IA appliquée et direction créative. Découvrez la méthode et les compétences de Mattéo Padalino.",
      },
      about: {
        title: "À propos",
        description:
          "Développeur full-stack et créateur de systèmes numériques. La manière dont je raisonne, ce qui guide mes décisions et les terrains que j’explore.",
      },
      contact: {
        title: "Contact",
        description:
          "Quelques questions suffisent pour ouvrir la conversation. Décrivez votre projet et recevez un premier échange adapté à votre besoin.",
      },
    },
  },

  a11y: {
    skipToContent: "Aller au contenu",
    mainNavigation: "Navigation principale",
    languageSelector: "Choisir la langue",
    currentLanguage: "Langue actuelle",
  },

  nav: {
    home: "Accueil",
    projects: "Projets",
    expertise: "Expertise",
    about: "À propos",
    contact: "Contact",
    partners: "Partenaires",
  },

  loader: {
    loading: "Chargement",
    fallback: "Portfolio",
    home: "Accueil",
    projects: "Projets",
    expertise: "Expertise",
    about: "À propos",
    contact: "Contact",
    partners: "Partenaires",
  },

  hero: {
    firstName: "Mattéo",
    lastName: "Padalino",
    role: ["Développement créatif.", "Ingénierie digitale."],
    description: "Applications web, produits SaaS et systèmes automatisés.",
    cta: "Mes réalisations",
    contact: "Parlons de votre projet",
  },

  manifesto: {
    words: ["Imaginer", "Concevoir", "Construire"],
    copy:
      "De l’idée à l’usage réel. Je relie la création, le développement et l’automatisation pour construire des solutions qui ont du sens.",
  },

  studio: {
    playground: {
      title: "Terrain de jeu",
      lead: "Plusieurs disciplines, un même outil : le code.",
      domainsLabel: "Domaines explorés",
    },
    domains: {
      web: {
        label: "Développement web",
        description: "Des interfaces à l’architecture serveur, tout est pensé comme un système cohérent.",
      },
      ai: {
        label: "Intelligence artificielle",
        description:
          "Explorer les possibilités de l’IA et intégrer ses outils lorsque leur usage apporte une valeur concrète.",
      },
      automation: {
        label: "Automatisation",
        description: "Relier les outils, orchestrer les flux et simplifier les tâches répétitives.",
      },
      motion: {
        label: "Motion design",
        description: "Donner du rythme à l’information et mettre le code au service du mouvement.",
      },
      three: {
        label: "3D & WebGL",
        description: "Expérimenter avec le volume, la lumière et les matières générées en temps réel.",
      },
      saas: {
        label: "Produits SaaS",
        description: "Concevoir des produits qui réunissent interface, logique métier et mise en production.",
      },
    },
    process: {
      title: ["Du concept", "au réel"],
      steps: [
        { title: "Idée", body: "Comprendre le besoin et donner une direction claire." },
        { title: "Architecture", body: "Structurer les données, les interfaces et les flux." },
        { title: "Développement", body: "Construire, expérimenter et valider les interactions." },
        { title: "Production", body: "Déployer, tester et rendre le système maintenable." },
      ],
    },
    lab: {
      title: "Laboratoire",
      lead: "Le code comme matière première. Des expériences visuelles générées en temps réel.",
      label: "Expériences visuelles",
      experiments: [
        { title: "Matière", detail: "Reflets et déformations d’une surface numérique" },
        { title: "Champ", detail: "Cartographie de bruit fractal et courbes de niveau" },
        { title: "Signal", detail: "Interférences optiques et pulsations chromatiques" },
      ],
    },
    invitation: {
      label: "Contact",
      title: ["Et si on", "construisait", "quelque chose", "ensemble ?"],
      cta: "Parlons de votre projet",
    },
  },

  expertise: {
    hero: {
      eyebrow: "Expertise · Développement créatif & ingénierie digitale",
      title: ["DU CONCEPT", "AU SYSTÈME"],
      lead: "Je conçois des produits digitaux de bout en bout. De la première question jusqu’à l’expérience, l’architecture et la mise en production.",
      link: "Explorer mon expertise",
      layers: {
        data: "Données / états",
        logic: "Logique / services",
        surface: "Interface / expérience",
      },
      caption: "Une interface visible, un système pensé dans son ensemble.",
      footerLeft: "Conception — construction — évolution",
      footerRight: "Défiler",
    },
    domainsSection: {
      title: ["PLUS QU’UNE", "COMPÉTENCE"],
      lead: "Les domaines que je relie pour transformer un besoin en un produit réel. Sélectionne un domaine pour explorer son rôle.",
      label: "Domaines d’expertise",
      previewAlt: "Aperçu du projet",
      caseAria: "Découvrir l’étude de cas",
    },
    domains: [
      {
        label: "Conception produit",
        title: "Le problème avant l’interface.",
        lead: "Un produit commence par une question : qu’est-ce que l’utilisateur essaie réellement de faire ?",
        detail:
          "Je transforme les usages, les contraintes et les objectifs en parcours concrets. Chaque écran doit avoir une raison d’exister, chaque action doit être compréhensible.",
        skills: ["Cadrage fonctionnel", "Architecture de l’information", "Parcours utilisateurs", "Design d’interface"],
        evidence: "Rendre la recherche de logement à Médine plus directe, avec des fiches et un contact WhatsApp.",
      },
      {
        label: "Ingénierie full-stack",
        title: "Une interface n’est que la surface.",
        lead: "Je construis les fondations qui permettent à un produit de fonctionner au-delà de sa première version.",
        detail:
          "Modélisation de données, logique métier, authentification, intégrations et déploiement. Je relie les décisions techniques aux besoins de l’utilisateur, sans complexifier inutilement le système.",
        skills: ["Next.js · React · TypeScript", "Supabase · PostgreSQL", "Authentification et accès", "API · Webhooks · Vercel"],
        evidence: "Relier réservation, paiement, suivi et remise autour d’un même parcours d’envoi.",
      },
      {
        label: "Produits SaaS",
        title: "Penser en produit, pas en fonctionnalités.",
        lead: "Un SaaS doit rester cohérent de l’inscription jusqu’à l’utilisation quotidienne.",
        detail:
          "Je structure les espaces de travail, les rôles, les offres, les mécanismes d’abonnement et les écrans de pilotage. L’objectif est de créer un produit utilisable et évolutif, pas une accumulation de fonctions.",
        skills: ["Systèmes multi-utilisateurs", "Abonnements et accès", "Stripe · Espaces de travail", "Distribution d’applications"],
        evidence: "Transformer des publications répétitives sur Telegram en un produit structuré autour des campagnes.",
      },
      {
        label: "Automatisation & intégrations",
        title: "Réduire le travail, pas le contrôle.",
        lead: "Automatiser les actions répétitives tout en laissant l’utilisateur comprendre et maîtriser ce qui se passe.",
        detail:
          "Je découpe les processus en étapes explicites : déclencheurs, règles, états, services et retour d’information. Je privilégie les flux compréhensibles, observables et faciles à faire évoluer.",
        skills: ["API · Webhooks", "n8n · Workflows", "Planification et déclencheurs", "Synchronisation et suivi d’état"],
        evidence: "Dissocier une annonce, ses groupes destinataires et son calendrier de diffusion.",
      },
      {
        "label": "IA appliquée & MCP",
        "title": "Des agents au service du métier.",
        "lead": "Relier les modèles d’IA aux données et aux outils d’une entreprise, tout en conservant la maîtrise des actions.",
        "detail": "Je conçois des agents capables de découvrir des outils MCP, de lire des données structurées et de rendre leurs appels observables. Les permissions et la validation humaine encadrent les actions proposées.",
        "skills": [
          "Python · FastAPI",
          "Model Context Protocol",
          "Ollama · Tool calling",
          "RBAC · Audit · SSE"
        ],
        "evidence": "NEXUS — un agent local connecté à PostgreSQL via MCP, avec journal d’audit et validation humaine."
      },
      {
        label: "Direction créative & motion",
        title: "Une expérience qui a sa propre identité.",
        lead: "J’utilise le mouvement, la typographie et la 3D pour donner une présence particulière à une idée.",
        detail:
          "Je compose les transitions et les interactions comme une narration : guider l’attention, révéler la complexité au bon moment et construire un univers visuel cohérent avec le produit.",
        skills: ["GSAP · ScrollTrigger", "Three.js · WebGL", "Remotion · Blender", "Motion design · Shaders"],
        evidence:
          "Explorer une narration géographique à travers une ville en 3D, un mouvement de caméra et une esthétique analogique.",
      },
    ],
    systemSection: {
      title: ["DERRIÈRE", "L’INTERFACE"],
      lead: "Un produit est un enchaînement d’états, de règles et de décisions. Explore la logique de trois parcours concrets.",
      selectorLabel: "Choisir un parcours",
      stepsLabel: "Étapes du parcours",
      play: "Animer le flux",
      replay: "Rejouer le flux",
      idle: "Visualisation interactive du parcours.",
      complete: "Parcours complet — de l’action initiale au retour utilisateur.",
      stepStatus: "Étape {current} sur {total} — {name}",
    },
    flows: [
      {
        label: "Publication",
        title: "Une annonce devient une campagne.",
        intro:
          "Le contenu et ses destinations restent indépendants : une modification ne nécessite pas de reconstruire chaque publication.",
        steps: [
          { name: "Composer", type: "Entrée", body: "Un contenu à publier est conservé comme un objet réutilisable." },
          { name: "Configurer", type: "Règles", body: "Les groupes, la cadence et la date définissent une campagne." },
          { name: "Planifier", type: "Traitement", body: "Le système organise les tâches selon les règles de diffusion." },
          { name: "Suivre", type: "Retour", body: "L’utilisateur retrouve les états et l’historique des publications." },
        ],
      },
      {
        label: "Réservation",
        title: "Une réservation devient un envoi traçable.",
        intro: "La réservation, le paiement et le suivi partagent une référence qui rend le parcours compréhensible.",
        steps: [
          { name: "Sélectionner", type: "Entrée", body: "Le départ et le poids souhaité déterminent la réservation." },
          { name: "Payer", type: "Transaction", body: "Le paiement Stripe confirme la commande et actualise son état." },
          { name: "Identifier", type: "Données", body: "Une référence de suivi et un QR relient la commande à l’envoi." },
          { name: "Suivre", type: "Retour", body: "Les états de livraison donnent une visibilité sur le parcours." },
        ],
      },
      {
        label: "Accès aux contenus",
        title: "Un achat devient un accès organisé.",
        intro: "Le catalogue, la commande et les droits d’accès sont traités comme des systèmes distincts mais reliés.",
        steps: [
          { name: "Découvrir", type: "Entrée", body: "Les formations et ressources sont organisées dans un catalogue." },
          { name: "Commander", type: "Transaction", body: "Le panier et le paiement matérialisent l’achat." },
          { name: "Autoriser", type: "Droits", body: "Les droits d’accès associent le contenu acheté à son utilisateur." },
          { name: "Consulter", type: "Retour", body: "L’espace personnel donne accès aux contenus disponibles." },
        ],
      },
    ],
    methodSection: {
      title: ["MES PRINCIPES", "DE TRAVAIL"],
      lead: "Une technologie peut changer. Les raisons de construire restent les mêmes.",
    },
    principles: [
      {
        title: "Comprendre avant de construire",
        body: "Cartographier les usages, identifier le vrai problème et définir ce que le produit doit permettre. Le choix technique vient ensuite.",
        output: "Cadrage · parcours · priorités",
      },
      {
        title: "Rendre la complexité lisible",
        body: "Séparer les responsabilités, les données et les décisions. Donner une structure aux états et aux erreurs, plutôt que masquer la complexité.",
        output: "Architecture · modèles · règles",
      },
      {
        title: "Créer une expérience cohérente",
        body: "Concevoir l’interface comme un langage commun : navigation, typographie, interactions, feedback, comportement sur mobile.",
        output: "Interface · mouvement · accessibilité",
      },
      {
        title: "Construire pour la suite",
        body: "Penser les intégrations, les évolutions et le déploiement dès le départ. Rendre les changements possibles sans tout reconstruire.",
        output: "Livraison · documentation · évolution",
      },
    ],
    toolkit: {
      title: ["LES OUTILS.", "PAS LA LIMITE"],
      lead: "Je choisis les technologies en fonction du produit, de ses contraintes et de son évolution.",
      items: [
        { term: "Applications web", value: "Next.js · React · TypeScript · Tailwind CSS" },
        { term: "Données & services", value: "Supabase · PostgreSQL · API REST · Webhooks" },
        { term: "Produits & paiement", value: "Stripe · Authentification · Distribution desktop" },
        { term: "Automatisation", value: "n8n · Planification · Intégrations de services" },
        { term: "IA appliquée", value: "Python · MCP · FastAPI · Ollama · SSE" },
        { term: "Motion & 3D", value: "GSAP · Three.js · Remotion · Blender" },
      ],
    },
    final: {
      lead: "Une idée, un besoin, un système à faire évoluer ?",
      title: ["CONSTRUISONS", "LA SUITE"],
      secondary: "Voir les études de cas",
      primary: "Parlons du projet",
    },
  },

  about: {
    hero: {
      metaLeft: "Portrait / 01",
      metaRight: "Indépendant d’esprit · Digital & création",
      kicker: "À propos / Mattéo Padalino",
      title: ["Comprendre.", "Construire."],
      role: ["Développeur full-stack.", "Créateur de systèmes numériques."],
      lead: "Je m’intéresse à ce qui se cache derrière les interfaces : la logique, les usages et les idées qui donnent naissance à un produit.",
      link: "Découvrir mon univers",
      footerLeft: "Développement · Automatisation · Image",
      footerRight: "Scroll",
    },
    vision: {
      kicker: "02 / Vision",
      title: ["La technologie", "n’est pas", "une fin."],
      body: [
        "Ce qui me passionne, c’est le passage d’une idée abstraite à quelque chose de réel. Un outil qui simplifie une journée, un système qui rend un processus plus fiable, une image qui permet de comprendre autrement.",
        "Je ne veux pas opposer l’ingénierie à la création. La rigueur technique donne de la liberté à l’imagination. Et la sensibilité visuelle donne du sens à la technique.",
      ],
    },
    path: {
      kicker: "03 / Parcours — sans chronologie artificielle",
      title: ["Apprendre.", "Relier.", "Créer."],
      cards: [
        {
          title: "Du code au produit",
          body: "Le développement full-stack m’a amené à penser au-delà de l’interface : données, logique métier, accès et expérience utilisateur.",
        },
        {
          title: "Du produit au système",
          body: "Avec Nashra et Siraj Orient, je m’intéresse à la manière dont plusieurs services peuvent former un parcours cohérent.",
        },
        {
          title: "Du système à l’image",
          body: "Remotion et Blender ouvrent un autre terrain d’expérimentation : écrire le mouvement, composer des volumes et raconter par l’image.",
        },
      ],
    },
    reasoning: {
      kicker: "04 / Anatomie d’une idée",
      title: ["Comment", "je", "raisonne."],
      stepsLabel: "Étapes du raisonnement",
      stepIndicator: "ÉTAPE {current} / {total}",
      chapters: [
        {
          title: "Observer",
          question: "Qu’est-ce qui pourrait mieux fonctionner ?",
          body: "Je pars des usages et des frictions. Avant de choisir une technologie, je cherche à comprendre ce qui rend une tâche difficile, répétitive ou inutilement complexe.",
          example: "Nashra — repenser la diffusion de contenus sur Telegram.",
        },
        {
          title: "Décomposer",
          question: "De quoi le problème est-il réellement constitué ?",
          body: "Je sépare les responsabilités, les données et les interactions. Une idée devient un ensemble de décisions que je peux expliquer, tester et remettre en question.",
          example: "Siraj Orient — relier réservation, paiement et suivi.",
        },
        {
          title: "Construire",
          question: "Comment rendre cette idée tangible ?",
          body: "Je passe du raisonnement à une interface, puis à un système fonctionnel. Je préfère confronter rapidement une idée à son usage plutôt que la laisser au stade du concept.",
          example: "Mathwa — rendre la recherche de logement plus directe.",
        },
        {
          title: "Affiner",
          question: "Que peut-on encore retirer ou améliorer ?",
          body: "Je reviens sur les détails, les transitions et la lisibilité. La finition ne consiste pas à ajouter toujours plus, mais à trouver ce qui rend l’ensemble cohérent.",
          example: "GEO CINEMA — travailler le mouvement, la lumière et le rythme.",
        },
      ],
    },
    values: {
      kicker: "05 / Convictions",
      title: ["Ce qui guide", "mes décisions."],
      items: [
        {
          title: "Autonomie",
          body: "Comprendre les outils que j’utilise, plutôt que dépendre aveuglément de leurs abstractions.",
        },
        { title: "Exigence", body: "Accorder autant d’attention à ce qui ne se voit pas qu’à ce qui apparaît à l’écran." },
        { title: "Curiosité", body: "Explorer des disciplines différentes et chercher les liens entre elles." },
        { title: "Clarté", body: "Faire en sorte qu’une idée complexe reste compréhensible pour celui qui l’utilise." },
      ],
    },
    lab: {
      kicker: "06 / Laboratoire personnel",
      title: ["Un autre regard", "sur", "le réel."],
      visuals: [
        { name: "GEO CINEMA", description: "Géographie, volumes, lumière et narration." },
        { name: "KODACHROME", description: "Texture analogique, composition et mouvement." },
      ],
      link: "Explorer le projet",
    },
    curiosity: {
      kicker: "07 / Au-delà du code",
      title: ["Rester", "curieux."],
      body: [
        "Je m’intéresse autant à la manière dont une ville s’organise qu’à celle dont un logiciel fonctionne. L’intelligence artificielle, la cartographie, le cinéma et les systèmes numériques sont autant de façons d’explorer le monde.",
        "J’aime apprendre en fabriquant. Un projet devient l’occasion de découvrir un nouvel outil, de remettre en question une habitude ou de pousser une idée plus loin.",
      ],
    },
    ambition: {
      kicker: "08 / Horizon",
      title: ["Construire", "ce qui", "dure."],
      body: "Mon ambition est de développer des produits utiles, autonomes et soignés, tout en continuant à explorer les frontières entre ingénierie et création.",
    },
    end: {
      kicker: "09 / La suite",
      title: ["Une idée.", "Une rencontre."],
      primary: "Échanger ensemble",
      secondary: "Découvrir mon expertise",
    },
  },

  projects: {
    gallery: {
      title: "PROJETS",
      lead: "Chaque projet raconte une manière de penser, de chercher et de construire.",
      metaLeft: "Produits & expérimentations",
      metaRight: "{count} études de cas",
      ariaLabel: "Études de cas",
      cardOpen: "Découvrir le projet",
      endTitle: ["Le prochain", "projet"],
      endMark: " ?",
      endCta: "Parlons-en",
    },
    story: {
      back: "Tous les projets",
      watchVideo: "Voir la vidéo",
      challengeMeta: "Le point de départ",
      challengeTitle: ["Comprendre avant", "de construire"],
      decisionsMeta: "Les choix de conception",
      decisionsTitle: "Dans ma tête",
      diagramLabel: "Logique du système",
      decisionSelect: "Décision {index}",
      flowTitle: ["Penser", "le parcours"],
      flowLead: "Les étapes essentielles, du premier geste jusqu’au résultat.",
      flowLabel: "Étapes du parcours",
      mediaLabel: "Médias du projet",
      renderCaption: "Rendu original · {title}",
      outcomeMeta: "Ce que j’ai construit",
      outcomeTitle: ["Du concept", "au réel"],
      stackLabel: "Technologies et outils",
      visitSite: "Voir le site",
      lessonMeta: "Ce que ce projet dit de moi",
      nextMeta: "Projet suivant",
      notFound: "Projet introuvable",
    },
  },

  cases: {
    nexus: {
      "title": "NEXUS",
      "kind": "IA appliquée · Business Intelligence",
      "headline": "Des agents connectés aux données. Des décisions sous contrôle.",
      "summary": "Une plateforme d’intelligence décisionnelle qui relie un modèle IA local aux données financières via le Model Context Protocol (MCP).",
      "imageAlt": "NEXUS — tableau de bord financier alimenté par PostgreSQL et MCP",
      "videoTitle": "",
      "secondaryAlt": "",
      "challenge": "Une IA conversationnelle seule ne connaît ni les factures, ni les dépenses, ni les encaissements d’une entreprise. L’enjeu est de lui donner un accès structuré aux données, sans lui confier des actions irréversibles ni considérer ses conclusions comme des faits vérifiés.",
      "intention": "J’ai construit un prototype fonctionnel de bout en bout : un serveur MCP Python, un service d’orchestration FastAPI et une interface de pilotage Next.js. Les données financières sont synthétiques et les actions commerciales sont simulées ; l’inférence locale et les appels MCP sont réellement exécutés.",
      "stack": [
        "Python",
        "MCP",
        "FastAPI",
        "PostgreSQL",
        "SQLAlchemy",
        "Docker",
        "Ollama",
        "Qwen3 8B",
        "Next.js",
        "TypeScript",
        "SSE",
        "JWT / RBAC"
      ],
      "decisions": [
        {
          "question": "Comment connecter un modèle aux données métier ?",
          "response": "Exposer des capacités MCP explicites.",
          "detail": "Le serveur Python expose 10 outils en lecture seule, 4 ressources et 4 prompts. Les schémas définissent les paramètres attendus ; les requêtes financières passent par SQLAlchemy et PostgreSQL plutôt que par du SQL libre généré par le modèle.",
          "nodes": [
            "Agent FastAPI",
            "Serveur MCP · Python",
            "PostgreSQL"
          ]
        },
        {
          "question": "Comment suivre l’exécution de l’agent ?",
          "response": "Rendre chaque appel observable.",
          "detail": "Qwen3 8B tourne localement avec Ollama et sélectionne les outils disponibles. L’agent récupère leurs résultats et diffuse les événements par SSE. Les exécutions, appels d’outils et conversations sont enregistrés pour permettre la vérification des réponses.",
          "nodes": [
            "Qwen3 · Ollama",
            "Appels MCP",
            "Trace SSE · Audit"
          ]
        },
        {
          "question": "Comment garder le contrôle des actions ?",
          "response": "Séparer proposition, décision et exécution.",
          "detail": "Les rôles viewer, analyst et admin déterminent les accès. Une action proposée attend une décision explicite de l’administrateur avant son exécution simulée ; les décisions et résultats sont conservés. Aucun paiement ni message externe n’est envoyé.",
          "nodes": [
            "Proposition",
            "Validation humaine",
            "Exécution simulée"
          ]
        }
      ],
      "flow": [
        {
          "label": "Interroger",
          "description": "L’utilisateur formule une question financière dans l’interface Next.js."
        },
        {
          "label": "Découvrir",
          "description": "L’agent FastAPI découvre les outils MCP et transmet leurs schémas au modèle local."
        },
        {
          "label": "Analyser",
          "description": "Les outils interrogent PostgreSQL ; le modèle synthétise les résultats, à vérifier contre les données sources."
        },
        {
          "label": "Contrôler",
          "description": "La réponse et ses traces sont conservées ; une action proposée peut être soumise à validation humaine."
        }
      ],
      "outcome": "Un prototype intégrant un tableau de bord financier, un agent conversationnel local, un explorateur MCP, un centre de validation et un journal d’audit. Les tests d’intégration ont vérifié la découverte MCP, l’accès aux données, la continuité des conversations, les permissions et le cycle d’approbation.",
      "lesson": "Connecter une IA à des données ne suffit pas. Il faut aussi pouvoir expliquer ce qu’elle a consulté, vérifier ce qu’elle affirme et contrôler ce qu’elle est autorisée à faire.",
      "screenshots": [
        "Intelligence — interface de l’agent et état d’exécution",
        "MCP Explorer — 10 outils, 4 ressources et 4 prompts",
        "Approval Center — décisions humaines et actions simulées",
        "Agent Audit — historique et traçabilité des exécutions"
      ]
    },
    nashra: {
      title: "Nashra",
      kind: "SaaS · Automatisation",
      headline: "Publier moins. Diffuser mieux.",
      summary:
        "Un espace de travail qui transforme la publication répétitive sur Telegram en campagnes organisées.",
      imageAlt: "Capture de la page d’accueil de Nashra",
      videoTitle: "Présentation de Nashra",
      secondaryAlt: "",
      challenge:
        "Publier la même annonce dans différents groupes, à différents moments, demande du temps et de l’attention. Le problème ne se limite pas au nombre de clics : il faut pouvoir anticiper, modifier et suivre ce qui a été envoyé.",
      intention:
        "Je suis parti du travail quotidien de l’utilisateur, pas d’une liste de fonctionnalités. Mon objectif : lui donner un espace de pilotage, et non simplement un bouton qui envoie des messages.",
      stack: ["Next.js", "TypeScript", "Telegram", "Distribution desktop"],
      decisions: [
        {
          question: "Comment transformer une annonce en campagne ?",
          response: "Dissocier le contenu de sa diffusion.",
          detail:
            "Une annonce devient un objet réutilisable ; la sélection des groupes et le calendrier définissent ensuite la campagne. Cette séparation évite de recréer le contenu à chaque publication.",
          nodes: ["Annonce", "Campagne", "Groupes"],
        },
        {
          question: "Comment rester maître de l’automatisation ?",
          response: "Rendre les étapes visibles.",
          detail:
            "Programmations, intervalles et historique permettent de comprendre ce qui doit se passer. L’automatisation doit rester lisible et respecter les règles de la plateforme.",
          nodes: ["Calendrier", "Diffusion", "Historique"],
        },
        {
          question: "Comment en faire un produit durable ?",
          response: "Penser l’accès, les limites et la distribution.",
          detail:
            "J’ai travaillé le parcours d’inscription, la distinction des offres et les modalités de distribution. Un SaaS doit avoir une expérience cohérente au-delà de sa fonctionnalité principale.",
          nodes: ["Compte", "Offre", "Application"],
        },
      ],
      flow: [
        { label: "Composer", description: "Écrire et conserver une annonce." },
        { label: "Sélectionner", description: "Choisir les groupes concernés." },
        { label: "Planifier", description: "Définir une date ou une répétition." },
        { label: "Suivre", description: "Retrouver les campagnes et leur historique." },
      ],
      outcome:
        "Un produit organisé autour des annonces, des groupes, des campagnes et de l’historique. Le travail sur Nashra s’étend aussi à sa commercialisation et à sa distribution.",
      lesson:
        "Automatiser, pour moi, ce n’est pas retirer le contrôle à l’utilisateur. C’est lui rendre du temps tout en lui laissant la maîtrise de son travail.",
    },
    "siraj-orient": {
      title: "Siraj Orient",
      kind: "Plateforme · Logistique",
      headline: "Relier le digital au voyage réel.",
      summary:
        "Une plateforme de réservation de capacité de transport entre voyageurs et expéditeurs, avec paiement, suivi et remise.",
      imageAlt: "Capture de la page d’accueil de Siraj Orient",
      videoTitle: "",
      secondaryAlt: "",
      challenge:
        "Un trajet et une quantité de kilos disponibles ne suffisent pas à créer un service de transport. Il faut organiser les disponibilités, le paiement, les changements de statut et l’échange physique sans perdre la trace de la commande.",
      intention:
        "J’ai abordé Siraj Orient comme un système opérationnel. Chaque événement côté client doit avoir un équivalent compréhensible côté administration et être relié au parcours réel du colis.",
      stack: ["Next.js", "Supabase", "Stripe", "QR", "Cartographie"],
      decisions: [
        {
          question: "Comment lier capacité et réservation ?",
          response: "Construire autour du vol et de la commande.",
          detail:
            "Les départs et leurs disponibilités alimentent le parcours de réservation. Le paiement n’est pas une action isolée : il doit correspondre à une commande et à un état cohérents.",
          nodes: ["Départ", "Réservation", "Paiement"],
        },
        {
          question: "Comment faciliter la remise sans multiplier les comptes ?",
          response: "Créer un parcours QR dédié.",
          detail:
            "Le QR sert à retrouver le bon de remise. Le scan ne confirme pas à lui seul l’opération : le serveur vérifie les conditions et l’utilisation du bon. Un suivi public distinct limite les informations exposées.",
          nodes: ["Bon", "Vérification", "Confirmation"],
        },
        {
          question: "Comment préparer une vraie exploitation ?",
          response: "Traiter les cas limites avant d’élargir le service.",
          detail:
            "Les améliorations ont porté sur les autorisations Supabase, la cohérence des confirmations Stripe, les interfaces d’administration, le suivi public et les pages de destination pour le référencement.",
          nodes: ["Règles d’accès", "États", "Administration"],
        },
      ],
      flow: [
        { label: "Choisir", description: "Trouver un départ et une capacité." },
        { label: "Réserver", description: "Créer la commande et confirmer le paiement." },
        { label: "Remettre", description: "Présenter le QR au moment prévu." },
        { label: "Suivre", description: "Consulter les informations de transport." },
      ],
      outcome:
        "Des parcours distincts pour les départs, la commande, le paiement, l’administration et le suivi, reliés à un même modèle opérationnel.",
      lesson:
        "Un bon produit digital doit tenir compte de ce qui se passe après l’écran. Je conçois les interactions en pensant aussi à leurs conséquences dans le monde réel.",
    },
    ukhtakaful: {
      title: "Ukhtakaful",
      kind: "E-commerce · Transmission",
      headline: "Du savoir à l’expérience.",
      summary:
        "Une plateforme de formations, ressources et livres qui permet de transmettre des contenus et de gérer leur accès.",
      imageAlt: "Capture de la page d’accueil de Ukhtakaful",
      videoTitle: "",
      secondaryAlt: "Visuel de la formation Poser Bébé",
      challenge:
        "Une activité de conseil et de transmission évolue : les accompagnements deviennent des contenus audio, des formations, puis un catalogue et des ressources. Le site doit accompagner cette évolution sans obliger la créatrice à repartir de zéro.",
      intention:
        "Je voulais construire un outil de travail autonome, plutôt qu’une simple vitrine. La présentation des contenus, leur achat et leur accès doivent constituer une même expérience.",
      stack: ["Next.js", "Supabase", "Stripe", "GSAP", "SEO"],
      decisions: [
        {
          question: "Comment rendre l’expertise accessible ?",
          response: "Structurer les connaissances en contenus.",
          detail:
            "Les formations, leurs modules, les ressources et le blog ont chacun leur rôle. Le catalogue aide à choisir ; l’espace membre aide à retrouver et parcourir le contenu acheté.",
          nodes: ["Ressource", "Formation", "Module"],
        },
        {
          question: "Comment éviter une expérience fragmentée ?",
          response: "Relier le paiement au droit d’accès.",
          detail:
            "Le travail a porté sur la création du paiement, sa confirmation, l’accès aux formations et la gestion des remboursements. Les fichiers privés et les droits sont traités séparément de la simple interface.",
          nodes: ["Stripe", "Droit d’accès", "Contenu"],
        },
        {
          question: "Comment accompagner l’évolution de l’activité ?",
          response: "Faire du catalogue un système éditorial.",
          detail:
            "L’ajout du blog, des ressources et de la maktaba étend la plateforme au-delà du premier assortiment de formations. Les parcours et le référencement ont été adaptés progressivement.",
          nodes: ["Blog", "Catalogue", "Espace membre"],
        },
      ],
      flow: [
        { label: "Découvrir", description: "Explorer les sujets et ressources." },
        { label: "Choisir", description: "Trouver la formation ou le livre adapté." },
        { label: "Acheter", description: "Passer par le panier et le paiement." },
        { label: "Accéder", description: "Retrouver les contenus dans son compte." },
      ],
      outcome:
        "Un espace qui combine des contenus éditoriaux, un catalogue, un parcours de vente et un espace membre. Les améliorations techniques permettent de faire évoluer cette base.",
      lesson:
        "La technologie doit servir la personne qui l’utilise et celle qui travaille derrière. Je réfléchis autant à l’autonomie de l’entreprise qu’à l’expérience de ses clients.",
    },
    mathwa: {
      title: "Mathwa",
      kind: "Immobilier · Multilingue",
      headline: "Rendre une ville lisible.",
      summary:
        "Un projet immobilier dédié à la location longue durée à Médine, pensé autour des annonces, des quartiers et de la carte.",
      imageAlt: "Capture de la page d’accueil de Mathwa",
      videoTitle: "",
      secondaryAlt: "",
      challenge:
        "Chercher un logement dans une ville qu’on connaît mal, et parfois dans une langue qu’on ne maîtrise pas, oblige à comprendre bien plus qu’un prix et quelques photos. Le quartier et la localisation font partie de la décision.",
      intention:
        "Mon approche a été de rapprocher l’information géographique, les annonces et le parcours de recherche dans une interface capable de s’adapter à plusieurs publics.",
      stack: ["Next.js", "Supabase", "Leaflet", "next-intl", "Capacitor"],
      decisions: [
        {
          question: "Comment dépasser la simple liste d’annonces ?",
          response: "Faire de la localisation un outil de recherche.",
          detail:
            "Le choix d’une présentation en liste et sur carte, associé aux pages de quartiers, rapproche les logements de leur contexte géographique.",
          nodes: ["Quartier", "Carte", "Annonce"],
        },
        {
          question: "Comment accueillir plusieurs langues ?",
          response: "Concevoir l’internationalisation dès la structure.",
          detail:
            "Les routes localisées et les traductions sont séparées du rendu ; l’arabe demande également une direction de lecture RTL. Le français, l’anglais et le russe complètent les langues prévues.",
          nodes: ["Langue", "Traductions", "Direction"],
        },
        {
          question: "Comment relier recherche et gestion terrain ?",
          response: "Prévoir un outil de publication et de suivi.",
          detail:
            "Les routes d’administration, d’annonces et de prospects prolongent la recherche publique. Le projet inclut aussi un chantier d’application mobile avec Capacitor.",
          nodes: ["Annonce", "Prospect", "Gestion"],
        },
      ],
      flow: [
        { label: "Explorer", description: "Découvrir les secteurs." },
        { label: "Comparer", description: "Naviguer entre carte et liste." },
        { label: "Consulter", description: "Accéder au détail d’une annonce." },
        { label: "Contacter", description: "Poursuivre son projet immobilier." },
      ],
      outcome:
        "Une base multilingue qui réunit les annonces, les quartiers, la recherche cartographique et les outils de gestion.",
      lesson:
        "Partir de la situation réelle de l’utilisateur change complètement la manière de concevoir une interface. Je cherche à rendre une décision complexe plus claire.",
    },
    "geo-cinema": {
      title: "GEO CINEMA",
      kind: "Laboratoire · Motion 3D",
      headline: "La donnée devient une image.",
      summary: "Une expérimentation documentaire où la cartographie, la 3D et le montage génératif se rencontrent.",
      imageAlt: "Rendu 4K de la carte 3D GEO CINEMA",
      videoTitle: "KODACHROME — Chapitre II : Al Khalidiyah",
      secondaryAlt: "Visuel du preset documentaire KODACHROME",
      challenge:
        "Une carte peut informer sans raconter. Pour faire comprendre l’organisation de Médine, il fallait construire un langage visuel capable de guider le regard et de transformer la géographie en séquence documentaire.",
      intention:
        "J’ai expérimenté une chaîne entre données cartographiques, modèles Blender et séquences Remotion. L’objectif était d’utiliser le code comme un outil de réalisation et pas seulement comme une technique web.",
      stack: ["OpenStreetMap", "Blender", "Remotion", "TypeScript", "Motion design"],
      decisions: [
        {
          question: "Comment construire un espace compréhensible ?",
          response: "Simplifier la géographie sans perdre sa structure.",
          detail:
            "Les bâtiments et les routes constituent la scène ; la hiérarchie visuelle guide le regard. Les détails qui détournent de la narration sont réduits.",
          nodes: ["Carte", "Volumes", "Composition"],
        },
        {
          question: "Comment donner une personnalité à la carte ?",
          response: "Traiter mouvement, lumière et matière ensemble.",
          detail:
            "Les essais ont privilégié les volumes clairs, le fond sombre, une touche de couleur et le grain analogique. Les plans et trajets animés aident à raconter l’espace.",
          nodes: ["Caméra", "Lumière", "Texture"],
        },
        {
          question: "Comment réutiliser un style documentaire ?",
          response: "Penser en presets et séquences.",
          detail:
            "Remotion permet de composer des chapitres et des animations paramétrables ; les expérimentations KODACHROME explorent les titres, la texture et la mise en scène documentaire.",
          nodes: ["Preset", "Composition", "Rendu"],
        },
      ],
      flow: [
        { label: "Collecter", description: "Rassembler les données géographiques." },
        { label: "Modéliser", description: "Construire la scène dans Blender." },
        { label: "Animer", description: "Composer les mouvements et les titres." },
        { label: "Rendre", description: "Exporter une séquence documentaire." },
      ],
      outcome:
        "Des rendus et des presets expérimentaux reliant géographie, 3D, graphisme et animation générative. Le laboratoire reste un terrain d’exploration.",
      lesson:
        "J’aime travailler à la frontière du logiciel et de la création visuelle. Une donnée, une fonction ou un modèle peut devenir la matière première d’une narration.",
    },
  },

  contact: {
    metaLeft: "Contact / Brief interactif",
    metaRight: "01 — Premier échange",
    title: ["Construisons", "quelque", "chose."],
    lead: "Une idée, un problème à résoudre, un produit à imaginer. Quelques questions suffisent pour ouvrir la conversation.",
    formLabel: "Questionnaire de projet",
    projectMeta: "Votre projet",
    progressLabel: "Progression",
    completed: "{completed} / 06 renseignés",
    stepsLabel: "Étapes du questionnaire",
    stepAria: "Étape {index} : {title}",
    questionLabel: "QUESTION / {index}",
    previous: "Précédent",
    next: "Continuer",
    reveal: "Voir mon message",
    fields: {
      name: "Nom et prénom",
      namePlaceholder: "Votre nom",
      company: "Entreprise (facultatif)",
      companyPlaceholder: "Votre entreprise",
      description: "Description",
      descriptionPlaceholder: "J’aimerais créer…",
    },
    questions: [
      { title: "Faisons connaissance.", hint: "À qui ai-je le plaisir de parler ?" },
      { title: "Que souhaitez-vous construire ?", hint: "Choisissez le type de projet qui vous correspond." },
      { title: "Où en êtes-vous ?", hint: "Chaque projet a son point de départ." },
      { title: "Quel est votre budget ?", hint: "Une estimation suffit pour orienter notre échange." },
      { title: "Quel est votre horizon ?", hint: "Indiquez votre délai idéal." },
      {
        title: "Racontez-moi votre projet.",
        hint: "Objectifs, fonctionnalités, inspirations : tout détail est utile.",
      },
    ],
    choices: {
      project: {
        showcase: "Site vitrine",
        ecommerce: "E-commerce",
        saas: "SaaS",
        webapp: "Application web",
        automation: "Automatisation",
        ai: "Intelligence artificielle",
        other: "Autre",
      },
      stage: {
        idea: "Une idée",
        defined: "Un projet défini",
        existing: "Un produit existant",
        redesign: "Une refonte",
      },
      budget: {
        under500: "Moins de 500 €",
        from500: "500 – 1 500 €",
        from1500: "1 500 – 5 000 €",
        over5000: "Plus de 5 000 €",
        open: "À définir ensemble",
      },
      timing: {
        asap: "Dès que possible",
        month: "Sous un mois",
        quarter: "Dans 2 à 3 mois",
        flexible: "Flexible",
      },
    },
    preview: {
      live: "Aperçu en direct",
      channel: "WhatsApp",
      title: "Votre brief",
      copy: "Copier le message",
      send: "Envoyer sur WhatsApp",
      ready: "WhatsApp s’ouvrira avec votre message. Vous pourrez le relire avant de l’envoyer.",
      incomplete: "Complétez les six étapes pour envoyer votre brief.",
      copied: "Message copié.",
      copyFailed: "Sélectionnez le texte de l’aperçu pour le copier.",
    },
    footer: {
      label: "Contact",
      direct: "Écrire directement sur WhatsApp",
    },
    /** Générateur du message WhatsApp — formulations naturelles et professionnelles. */
    message: {
      greeting: "Bonjour Mattéo,",
      intro: "Je me permets de vous contacter concernant {project}{company}.",
      company: " pour {name}",
      projectFallback: "un projet que j’aimerais concrétiser",
      project: {
        showcase: "la création d’un site vitrine",
        ecommerce: "un projet de boutique en ligne",
        saas: "le développement d’une solution SaaS",
        webapp: "la création d’une application web",
        automation: "un projet d’automatisation",
        ai: "un projet autour de l’intelligence artificielle",
        other: "un projet numérique",
      },
      stage: {
        idea: "Mon projet est encore au stade de l’idée et j’aimerais échanger avec vous pour le structurer.",
        defined: "J’ai déjà défini les grandes lignes du projet et je souhaite discuter de sa réalisation.",
        existing:
          "Je dispose déjà d’un produit et j’aimerais étudier avec vous les possibilités de le faire évoluer.",
        redesign: "Je souhaite repenser une solution existante et discuter avec vous des améliorations possibles.",
      },
      budget: {
        under500: "Je dispose d’un budget inférieur à 500 €.",
        from500: "Mon budget prévisionnel se situe entre 500 et 1 500 €.",
        from1500: "Mon budget prévisionnel se situe entre 1 500 et 5 000 €.",
        over5000: "Je prévois un budget supérieur à 5 000 €.",
        open: "Concernant le budget, je préférerais le définir avec vous en fonction des besoins du projet.",
      },
      timing: {
        asap: "J’aimerais avancer sur ce projet dès que possible.",
        month: "Idéalement, j’aimerais concrétiser ce projet dans le mois à venir.",
        quarter: "Idéalement, j’aimerais concrétiser ce projet dans les deux à trois prochains mois.",
        flexible: "Je reste flexible sur les délais et ouvert à un calendrier adapté au projet.",
      },
      details: "Voici quelques précisions sur mon projet :\n{description}",
      availability: "Seriez-vous disponible pour échanger à ce sujet ?",
      closing: "Au plaisir d’échanger avec vous.",
    },
  },

  notFound: {
    code: "404",
    title: ["Page", "introuvable."],
    lead: "Cette adresse ne correspond à aucune page du site. Elle a peut-être changé, ou le lien est incomplet.",
    home: "Retour à l’accueil",
    projects: "Voir les projets",
  },
} as const;

export default fr;
