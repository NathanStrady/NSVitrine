import type { Dictionary } from "./types"

export const fr: Dictionary = {
    meta: {
        title: "Strady Nathan",
        description: "Portfolio de Strady Nathan",
    },
    ui: {
        navigation: {
            home: "Accueil",
            skills: "Compétences",
            pathway: "Parcours",
            projects: "Projets",
            otherProjects: "Autres projets",
            languageLabel: "Langue",
            openMenu: "Ouvrir le menu",
            closeMenu: "Fermer le menu",
        },
        sections: {
            eyebrow: "Portfolio / sélection",
            skillsTitle: "Compétences",
            pathwayTitle: "Parcours",
            academicPath: "Académique",
            professionalPath: "Professionnel",
            projectsTitle: "Mes projets de",
            projectsHighlight: "développement",
            featuredProjects: "Projets principaux",
            miscProjects: "Autres projets",
            technicalSkills: "Compétences techniques",
            softSkills: "Compétences humaines",
            toolsUsed: "Outils utilisés",
        },
        actions: {
            exploreProjects: "Explorer mes projets",
            moreInfo: "Découvrir le projet",
            unsupportedVideo: "Votre navigateur ne supporte pas la lecture des vidéos.",
            viewOtherProjects: "Voir les autres projets",
            previousMedia: "Média précédent",
            nextMedia: "Média suivant",
        },
        about: "À propos",
        onlineStatus: "Portfolio en ligne",
        gallery: "Galerie",
        workStudy: "Alternance",
        backToProjects: "Retour aux projets",
        otherProjectsDescription: "Une sélection d'autres réalisations, avec un aperçu, les technologies utilisées et une courte description.",
        mediaPreview: {
            mainVideo: "Vidéo principale",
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
        architecture: "Architecture de Code",
        systems: "Systèmes",
        teamwork: "Esprit d'équipe",
        fastLearner: "Apprend Vite",
        autonomy: "Autodidacte",
        curious: "Curieux",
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
            bac: {
                title: "Baccalauréat Général : Lycée Alfred Kastler",
                description: "Acquisition des bases de l’informatique et de la programmation à travers la spécialité NSI. Obtention du Baccalauréat avec Mention Assez Bien.",
                date: "Septembre 2019 - Juillet 2022",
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
        titleIntro: "Salutations ! Je me nomme Nathan Strady et j’aime",
        titleHighlight: "développer",
        subtitle: "Passionné par l’informatique depuis le lycée, mon rêve est de développer mon propre jeu vidéo.",
        madeWithTitle: "Ce site portfolio est fait avec :",
        sourceCode: "Voir le code source",
        photoAlt: "Nathan Strady",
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