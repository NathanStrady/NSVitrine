import type { Dictionary } from "./types"

export const fr: Dictionary = {
    meta: {
        title: "Nathan Strady — Développeur gameplay",
        description: "Portfolio de Nathan Strady, programmeur gameplay diplômé du BUT Informatique et en spécialisation à Rubika.",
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
        projectDetailsCategories: {
            description: "Description du projet",
            collaborator: "Collaborateur",
            teamSize: (count) => `${count} ${count > 1 ? "personnes" : "personne"}`,
        },
        mediaPreview: {
            mainVideo: "Vidéo principale",
            noGameplayMedia: "Aucun extrait de gameplay lié",
        },
        controlsRecommended: "Manette conseillée",
        controlsTitle: "Commandes",
        contentTitle: "Contenu",
    },
    skills: {
        systemArchitecture: "Programmation système et architecture",
        gameplay3C: "Programmation 3C",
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
            chasseurAurore: "Projet de jeu vidéo développé sous Unreal Engine en C++, avec Perforce pour la gestion de version.",
            neuromancer: "Prototype de jeu vidéo développé sous Unreal Engine en C++, avec Perforce pour la gestion de version.",
            fenrir: "Prototype de jeu vidéo développé sous Unreal Engine en C++.",
            projectSky: "Jeu de plateforme 2D réalisé sous Unity, axé sur la physique et la fluidité des déplacements.",
            superIsland:
                "Jeu de plateforme 3D développé en équipe de deux pendant le BUT Informatique, avec des ennemis, des collectibles et des plateformes à effets.",
            secom:
                "Application web interne réalisée chez SKF Aeroengine pour centraliser les données de l’ERP et simplifier les processus de l’usine.",
        },
    },
    parcours: {
        academic: {
            rubika: {
                title: "Rubika : Game Programmer",
                description: "Formation spécialisée en programmation de jeux vidéo. Développement de systèmes de jeu en C++ sous Unreal Engine, au sein d’équipes étudiantes.",
                date: "Septembre 2025 - Aujourd’hui",
            },
            but: {
                title: "BUT Informatique : Campus Universitaire de Maubeuge",
                description: "Diplôme obtenu. Formation au cours de laquelle j’ai approfondi mes compétences en développement informatique, notamment à travers des projets en équipe : création de sites web, développement de logiciels spécifiques et conception de jeux vidéo.",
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
        fullName: "Nathan Strady",
        role: "Gameplay Programmer",
        heroIntro: "Je crée des systèmes de gameplay en C++ et sous Unreal Engine, nourri par mon goût pour les jeux tactiques et les JRPG.",
        influences: {
            title: "Des jeux qui nourrissent mon regard",
            groups: [
                {title: "Jeux tactiques", games: ["Fire Emblem", "XCOM", "The Last Spell"]},
                {title: "JRPG", games: ["Trails", "Final Fantasy", "Tales of"]},
            ],
        },
        subtitle: "J’ai grandi avec les jeux de stratégie comme StarCraft II et les JRPG de la série Tales of. J’aime aussi les jeux tactiques comme Fire Emblem, XCOM et The Last Spell, ainsi que les JRPG comme Trails et Final Fantasy. La profondeur de leurs systèmes m’a orienté vers leur conception et leur implémentation. Diplômé du BUT Informatique à l’IUT de Maubeuge, je poursuis aujourd’hui ma spécialisation en programmation de jeux vidéo à Rubika, où je travaille en C++ avec Unreal Engine.",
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