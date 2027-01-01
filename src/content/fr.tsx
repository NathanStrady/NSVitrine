import type { Dictionary } from "./types"

export const fr: Dictionary = {
    meta: {
        title: "Nathan Strady — Gameplay Programmer",
        description: "Portfolio de Nathan Strady, Gameplay Programmer.",
    },
    ui: {
        navigation: {
            home: "Accueil",
            pathway: "Parcours",
            projects: "Projets",
            about: "À propos",
            otherProjects: "Autres projets",
            languageLabel: "Langue",
            openMenu: "Ouvrir le menu",
            closeMenu: "Fermer le menu",
            navigationLabel: "Navigation principale",
            skipToContent: "Aller au contenu principal",
        },
        sections: {
            skillsTitle: "Compétences",
            pathwayTitle: "Parcours",
            academicPath: "Éducation",
            professionalPath: "Professionnel",
            projectsTitle: "Mes projets",
            projectsHighlight: "",
            featuredProjects: "Projets principaux",
            miscProjects: "Autres projets",
            software: "Logiciels",
            skillsCategory: "Compétences",
            languagesAndFrameworks: "Langages et frameworks",
            softSkills: "Soft skills",
            hardSkills: "Hard skills",
        },
        actions: {
            moreInfo: "Découvrir le projet",
            unsupportedVideo: "Votre navigateur ne supporte pas la lecture des vidéos.",
            viewOtherProjects: "Voir les autres projets",
            moreProjects: "Et plus...",
            previousMedia: "Média précédent",
            nextMedia: "Média suivant",
        },
        about: "À propos",
        onlineStatus: "Portfolio en ligne",
        gallery: "Galerie",
        workStudy: "Alternance",
        backToProjects: "Retour aux projets",
        otherProjectsDescription: "Une sélection d'autres réalisations, avec un aperçu, les technologies utilisées et une courte description.",
        projectCategories: {
            gameDevelopment: "Développement de jeux vidéo",
            other: "Autres projets informatiques",
        },
        projectTypes: {
            student: "Étudiant",
            professional: "Professionnel",
            personal: "Personnel",
        },
        projectDetailsCategories: {
            description: "Description du projet",
            collaborators: "Collaborateurs",
            collaborationIntro: "Développé en collaboration avec :",
            personalContributions: "Contributions personnelles",
            personalNote: "Note personnelle",
            emptyPrompt: "À compléter",
            teamSize: (count) => `${count} ${count > 1 ? "personnes" : "personne"}`,
        },
        mediaPreview: {
            mainVideo: "Vidéo principale",
            noGameplayMedia: "Aucun extrait de gameplay lié",
            image: "Image",
            video: "Vidéo",
            gif: "GIF",
            placeholder: "Aperçu à remplacer",
        },
        controlsRecommended: "Manette conseillée",
        controlsTitle: "Commandes",
        contentTitle: "Contenu",
    },
    skills: {
        systemArchitecture: "Programmation système et architecture",
        gameplay3C: "Programmation 3C",
        toolProgramming: "Programmation d’outils",
        debugging: "Débogage",
        integration: "Intégration d’assets",
        teamwork: "Esprit d'équipe",
        fastLearner: "Apprend Vite",
        autonomy: "Autodidacte",
        curious: "Curieux",
        flexible: "Flexible",
    },
    projects: {
        descriptions: {
            fenrirHealthMockupAlt: "Interface de santé réalisée par Tess Lalande et Madina Diop",
            fenrirDashAlt: "Dash",
            fenrirWallRunAlt: "Wall run",
            fenrirMantleAlt: "Mantle",
            chasseurAuroreUseEnvironmentAlt: "Utilisation de l’environnement",
            chasseurAuroreAttackPatternAlt: "Pattern d’attaque",
            chasseurAuroreReachableTilesAlt: "Cases atteignables",
            chasseurAuroreDebugAlt: "Outils de debug",
            chasseurAuroreBaseAttackAlt: "Attaque de base",
            chasseurAurorePathfindingAlt: "Pathfinding solo sans déplacement",
            chasseurAurore: "Un train cherche à fuir une nuit dangereuse remplie de monstres jusqu'à l'aurore. Projet développé sous Unreal Engine en C++, avec Perforce pour la gestion de version.",
            neuromancer: "Prototype de jeu vidéo développé sous Unreal Engine en C++, avec Perforce pour la gestion de version.",
            fenrir: "Prototype de jeu vidéo développé sous Unreal Engine en C++.",
            projectSky: "Jeu de plateforme 2D réalisé sous Unity, axé sur la physique et la fluidité des déplacements.",
            superIsland:
                "Jeu de plateforme 3D développé en équipe de deux pendant mon BUT Informatique, avec des ennemis, des collectibles et des plateformes à effets.",
            secom:
                "Application web interne réalisée chez SKF Aeroengine pour centraliser les données de l’ERP et simplifier les processus de l’usine.",
        },
        caseStudies: {
            chasseurAurore: {
                description: [
                    "Un train de luxe qui ne s’arrête jamais, flirtant avec les abysses de la nuit et la lumière de l’aurore, cherchant à fuir une nuit toujours plus dangereuse remplie de monstres marins. Bienvenue dans le Chasseur d’Aurore.",
                    "Le Chasseur d’Aurore est un tactical roguelike qui se joue en solo, au clavier et à la souris. Il est développé par Catfish, un studio étudiant, dans le cadre d’un projet de 5e année à Rubika Valenciennes.",
                    "Ce jeu est inspiré par les cadors du genre, notamment Into the Breach et Darkest Dungeon, le tout saupoudré de l’univers du Transperceneige.",
                ],
                developmentNote: "Ce jeu est en cours de développement, les visuels ainsi que les mécaniques de gameplay ne sont absolument pas représentatifs de l’état final que sera le jeu.",
                detailHeadings: {
                    description: "Description",
                    collaborators: "Collaborateur",
                    contributions: "Contributions",
                    personalNote: "Remarques personnelles",
                },
                collaboratorGroups: [
                    {title: "Game Programmers", members: [{name: "Clément LI", url: "https://www.linkedin.com/in/cl%C3%A9ment-li-a793b4222/", role: "UI Programmer - Aide au développement du comportement de l’IA du jeu"}]},
                    {title: "Game Designers", members: [
                            {name: "Samuel NAUD", url: "https://www.linkedin.com/in/s-naud/", role: "Vision Owner - Lead Game Designer - Co-Producer"},
                            {name: "Charles DURUY", url: "https://www.linkedin.com/in/charles-duruy-865b4a353/", role: "System Designer & Balancing"},
                            {name: "Mathys SINNESAEL", url: "https://www.linkedin.com/in/mathys-sinnesael-78396a2b4/", role: "Combat Designer"},
                            {name: "Aiden ROMAND", url: "https://www.linkedin.com/in/aiden-romand/", role: "Narrative & System Designer"},
                    ]},
                    {title: "Game Artists", members: [
                        {name: "Camille DARDOIZE", url: "https://www.linkedin.com/in/camilledardoize/", role: "Lead Producer - Lead Game Artist - Chara and Creature Artist"},
                        {name: "Lou'ann MINIOU", url: "https://www.linkedin.com/in/lou-ann-miniou/", role: "VFX Artist"},
                        {name: "Guillaume AUFFRET", url: "https://www.linkedin.com/in/guillaume-auffret-851465343/", role: "Enviro Artist"},
                        {name: "Maëlann LAFAILLETTE", url: "https://www.linkedin.com/in/ma%C3%ABlann-lafaillette-a67a21369/", role: "Animator Key Framer - Chara Artist"},
                        {name: "Inès TRIBOTE", url: "https://www.linkedin.com/in/in%C3%A8s-tribote-a168122a4/", role: "3D Generalist"},
                    ]},
                ],
                contributionItems: [
                    "Conceptualisation de l’architecture du projet, allant de la gestion d’un combat jusqu’à la gestion d’une run générée procéduralement.",
                    {
                        title: "Développement d’un plugin nommé Turn-Based Battle System",
                        items: [
                            "Gestion des effets et des compétences pour permettre aux Game Designers de les implémenter et de les équilibrer eux-mêmes",
                            "Gestion des Gameplay Tags d’effets",
                            "Gestion du déclenchement des effets",
                        ],
                    },
                    {
                        title: "Gestion des inputs du jeu",
                        items: [
                            "Gestion des inputs via les Gameplay Tags d’Unreal",
                            "Paramétrage des inputs via des Data Assets",
                        ],
                    },
                    {
                        title: "Développement de la boucle de combat",
                        items: [
                            "Apparition des mobs",
                            "Événements au milieu des rounds",
                            "Compétences des personnages",
                            "Mouvement des personnages",
                            "Déroulement des tours inspiré de Sea of Stars",
                        ],
                    },
                    {
                        title: "Développement d’un plugin nommé le Grid System",
                        items: [
                            "Développement d’une grille tactique en 3D qui supporte les obstacles",
                            "Développement d’un outil de debug de la grille pour modifier sa taille et ses propriétés, tester des fonctionnalités, etc.",
                            "Développement d’algorithmes de pathfinding pour la recherche de cibles et de cases sélectionnables (A*, Dijkstra)",
                        ],
                    },
                    "Développement de la génération procédurale d’une run dans le train, inspirée par celle de Slay the Spire.",
                    "Mise en place d’un serveur Perforce ainsi que d’un serveur Horde pour la gestion de versions, les tests et la CI/CD.",
                ],
                personalNoteParagraphs: [
                    "C’est le véritable premier projet dans lequel j’ai travaillé avec une aussi grosse équipe de personnes. J’ai toujours voulu travailler sur un tactical, qui fait partie de mes jeux de cœur depuis toujours (Fire Emblem, XCOM et j’en passe…), et je suis très heureux de faire partie de cette équipe pour développer ce jeu.",
                    "J’essaie de me rendre utile tous les jours en développant des outils facilement utilisables et documentés pour les Game Designers et les Game Artists, tout en me rendant disponible pour les voir s’il y a des problèmes.",
                    "Parmi mes contributions dans le projet, celle dont je suis le plus fier est le système de grille tactique, qui est entièrement configurable et paramétrable pour s’adapter aux besoins de l’équipe, avec des fonctionnalités comme le pathfinding, le paramétrage du style et de la sélection des cases, et j’en passe… Le jeu étant en cours de développement, j’espère pouvoir l’améliorer encore plus dans le futur, tout comme le reste des systèmes auxquels j’ai contribué.",
                ],
            },
            neuromancer: {
                description: [
                    "Neuromancer (titre non définitif), inspiré du roman du même nom de William Gibson, est un survival horror avec des mécaniques de RPG. Développé à deux avec Liam Lougrada, c’est un projet personnel.",
                    "Inspiré de Resident Evil ou encore de Cyberpunk, l’objectif était de réaliser un prototype du jeu avec toutes les mécaniques core de ce dernier.",
                ],
                detailHeadings: {
                    description: "Description",
                    collaborators: "Collaborateur",
                    contributions: "Contributions",
                    personalNote: "Remarques personnelles",
                },
                collaboratorGroups: [
                    {title: "", members: [{name: "Liam Lougrada", url: "https://www.linkedin.com/in/liam-lougrada/", role: "Responsable de la vision et Game Artist sur le projet"}]},
                ],
                contributionItems: [
                    "Développement d’un système de roue d’armes basique permettant d’avoir plusieurs armes et d’en conserver l’état.",
                    "Développement du système de hack avec l’aide du Gameplay Ability System d’Unreal Engine, permettant d’enclencher des effets sur des ennemis ou des alliés et d’interagir avec les éléments du décor (comme hacker une porte).",
                    "Développement d’un contrôleur Twin-Stick Shooter.",
                    "Développement d’un système de caméra fixe inspiré de Resident Evil.",
                ],
                personalNoteParagraphs: [
                    "C’était un projet qui m’a permis de découvrir tout un pan supplémentaire d’Unreal Engine avec le Gameplay Ability System. J’ai pu découvrir comment Epic Games faisait pour gérer les jeux d’action avec de nombreux effets pouvant interagir avec le contrôleur.",
                    "Leur manière de faire est très inspirante au niveau de l’architecture, notamment avec les Gameplay Abilities, les Gameplay Effects et l’Ability System Component, pour permettre aux Designers d’être complètement autonomes dans la réalisation des compétences et des effets qui y sont liés.",
                    "C’est grâce à ce système que j’ai pu implémenter toute la partie de hacking, avec des effets qui buffent ou debuffent les entités, ou qui interagissent avec le décor. D’ailleurs, pour détecter les entités et leur appliquer ces effets, j’ai dû ruser avec les caméras à la Resident Evil. J’y ai ajouté toute une zone de détection qui permet de repérer les entités si elles ne sont pas cachées par un élément du décor.",
                    "J’ai aussi utilisé les Gameplay Tags d’Unreal pour filtrer les entités détectées (Interactibles, Ennemies, Alliés) et afficher les compétences adaptées à l’entité ciblée. Il y a donc deux types de tags : les tags d’entité, qui permettent de filtrer les cibles, et les tags de compétence, qui permettent de proposer les compétences correspondantes. Par exemple, une porte peut porter un tag « objet » ainsi que les tags « open » et « close » pour permettre de l’ouvrir ou de la fermer. Elle peut aussi recevoir un tag « self destruct » pour être détruite dans le monde. Les compétences elles-mêmes sont taguées avec les Gameplay Tags pour que je puisse afficher et déclencher celles qui correspondent à l’entité ciblée.",
                    "Ce système était grisant à mettre en place, car j’ai dû trouver plein de manières de contourner ces contraintes.",
                ],
            },
            fenrir: {
                description: [
                    "Fenrir est un jeu d’action nerveux se passant dans une ville cyberpunk dystopique. Inspiré d’Ultrakill et de Sonic pour son côté nerveux, ainsi que de l’univers de Cyberpunk, ce prototype avait pour but de montrer les mécaniques de déplacement du personnage dans le jeu.",
                    "Ce prototype a été développé dans le cadre d’une candidature pour les projets de 5e année à Rubika Valenciennes.",
                ],
                detailHeadings: {
                    description: "Description",
                    collaborators: "Collaborateurs",
                    contributions: "Contributions",
                    personalNote: "Remarques personnelles",
                },
                collaboratorGroups: [
                    {title: "", members: [
                        {name: "Tess LALANDE", url: "https://www.linkedin.com/in/tess-lalande/", role: "Game Artist"},
                        {name: "Madina Diop", url: "https://www.linkedin.com/in/madina-diop-a09808341/", role: "Responsable de la vision - Game Artist"},
                    ]},
                ],
                contributionIntro: "Développement du contrôleur avec des capacités de déplacement diverses et variées, comme :",
                contributionItems: [
                    "Wall Run qui suit toutes les surfaces, inspiré de Lucio d’Overwatch et de Titanfall.",
                    "Sprint automatique pour simuler la course d’un animal sauvage.",
                    "Dash et contrôle aérien pour le parcours et le combat.",
                    "Implémentation d’un mantle climb pour grimper sur des surfaces plus rapidement.",
                ],
                personalNoteParagraphs: [
                    "Ce prototype avait pour but de passer la sélection d’un panel de jury comme projet de fin d’études à Rubika. Bien qu’il n’ait pas réussi à passer cette phase de sélection, ce projet m’a grandement apporté en compétences, notamment sur l’aspect mathématique et physique d’un contrôleur nerveux.",
                    "Pour son développement, j’ai dû créer un Character Movement Component custom dans Unreal Engine afin de supporter les mécaniques de déplacement core du contrôleur, comme le Wall Run, le Dash ou encore le Mantle Climb. J’ai aussi dû utiliser des principes mathématiques et physiques pour pouvoir développer un contrôleur nerveux, notamment sur la rétention de la vitesse pour courir de plus en plus vite ou les calculs de trigonométrie pour le Wall Run (comme la détection ou le fait de se scotcher aux murs).",
                ],
            },
        },
    },
    parcours: {
        academic: {
            rubika: {
                title: "Rubika : Game Programmer",
                description: "Game Programming & Management Supinfogame Rubika.",
                date: "Septembre 2025 - Aujourd’hui",
            },
            but: {
                title: "BUT Informatique : Campus Universitaire de Maubeuge",
                description: "Parcours A : Réalisation d’applications (conception, développement et validation).",
                date: "Septembre 2022 - Juillet 2025",
            },
        },
        pro: {
            skfApprentice: {
                title: "Alternant chez SKF Aeroengine",
                description: "Poursuite des missions réalisées lors de l'intérim, avec le développement et l'amélioration d'une application web interne.",
                date: "Septembre 2024 - Juillet 2025",
            },
            skfTemp: {
                title: "Intérimaire chez SKF Aeroengine",
                description: "Développement d'une application web interne servant de 'boîte à outils' afin de faciliter et optimiser les processus de l'usine.",
                date: "Juillet 2024 - Août 2024",
            },
            skfIntern: {
                title: "Stagiaire chez SKF Aeroengine",
                description: "Mise en place de tableaux de bord Power BI permettant d'anticiper les futurs besoins de l'usine et d'avoir une vision sur ces ressources.",
                date: "Avril 2024 - Juin 2024",
            },
        },
    },
    me: {
        fullName: "Nathan STRADY",
        heroGreeting: "Salut, je suis",
        heroRoleLeadIn: "et je suis",
        role: "Gameplay Programmer",
        subtitle: "J’ai grandi avec des jeux de stratégie comme StarCraft II et des JRPG comme la série Tales of. Je considère que les systèmes de jeu sont au cœur du plaisir." +
            " Ce qui me passionne aussi, ce sont les émotions qu’un jeu vidéo peut transmettre : " +
            "elles passent autant par le game feel d’un contrôleur que par l’écriture de l’histoire. C’est cette capacité à faire vivre des émotions qui me fait aimer de tout cœur le monde du jeu vidéo." +
            " C'est pour retransmettre à fond ces emotions, que je suis Gameplay Programmer.",
        sourceCode: "Voir le code source",
        photoAlt: "Nathan Strady",
        downloadCv: "Télécharger mon CV",
        cvUnavailable: "CV bientôt disponible",
        contactMe: "Me contacter",
    },
    footer: {
        title: "Me contacter 📩",
        phone: "Téléphone",
        email: "Email",
        socials: "Réseaux",
        copyright: (year) => `© ${year} Fait par Strady Nathan`,
    },
    projectDetails: {
        superIsland: {
            intro: [
                "Ce projet a été réalisé dans le cadre de mes cours en BUT Informatique, spécifiquement sur la programmation 3D. Nous étions deux à développer ce jeu en seulement 3 semaines. Bien que tout ne soit pas parfait, nous sommes fiers du résultat.",
                "L’objectif était de créer un jeu de plateforme en 3D avec des ennemis et des collectibles. Vous pouvez l’essayer par vous-même juste au-dessus !",
            ],
            controls: [
                { title: "Mode Focus", desc: "Cliquez sur la fenêtre du jeu pour activer le mode focus, ce qui permettra de verrouiller la souris et de déplacer la caméra plus facilement." },
                { title: "Quitter le mode Focus", desc: "Appuyez sur Echap pour quitter ce mode." },
                { title: "Se déplacer", desc: "WASD / Stick Gauche" },
                { title: "Caméra", desc: "Souris / Stick Droit" },
                { title: "Sauter", desc: "Espace / A" },
                { title: "Menu (Déplacement)", desc: "WASD / Stick Gauche" },
                { title: "Menu (Pause)", desc: "E / Start" },
                { title: "Menu (Intéraction)", desc: "Entrée / A" },
            ],
            features: [
                { title: "Le Monde", desc: "Un vaste niveau sur des îles flottantes truffées de dangers !" },
                { title: "Collectibles & Power-ups", desc: "Des power-ups pour améliorer vos statistiques et des pièces à collecter. Saurez-vous trouver les trois pièces cachées ?" },
                { title: "Plateformes", desc: "Trois types de plateformes, chacun avec des effets uniques." },
            ],
        },
        projectSky: {
            intro: [
                "Ce projet a été réalisé pendant mon temps libre. Mon idée était de créer un jeu de plateforme en 2D inspiré de Super Meat Boy.",
                "Dans cette optique, j’ai développé mon premier jeu tout en découvrant Unity. Mon objectif était de bien comprendre la physique du moteur, c’est pourquoi j’ai mis l’accent sur des déplacements fluides en intégrant des éléments comme le Coyote Time et une sensation d’inertie.",
                "En résumé, je pense que ce projet était un excellent point de départ pour apprendre Unity !",
            ],
            controls: [
                { title: "Se déplacer", desc: "WASD / Stick Gauche" },
                { title: "Sauter", desc: "Espace / A" },
                { title: "Menu (Déplacement)", desc: "ZQSD / Stick Gauche" },
                { title: "Menu (Pause)", desc: "Échap / Start" },
                { title: "Menu (Intéraction)", desc: "Entrée / A" },
            ],
            features: [
                { title: "Niveaux", desc: "Cinq niveaux à explorer librement une fois terminés !" },
                { title: "Die & Retry", desc: "Un système de Die & Retry à la fois satisfaisant et amusant !" },
                { title: "Dangers", desc: "Des pièges tels que des pics, des scies et bien d’autres vous attendent dans ce jeu." },
            ],
        },
        secom: {
            intro: [
                "SECOM, projet réalisé durant mon alternance en 3e année de BUT Informatique, est un site web servant de boîte à outils pour le site de SKF Valenciennes.",
                "Elle permet de faire de nombreuses opérations comme :",
                "Créer différentes fiches (suivi, non-conformités, etc.).",
                "Centraliser les informations entre les services.",
                "Afficher efficacement les données de l’ERP.",
            ],
        },
    },
}
