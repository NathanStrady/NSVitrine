import type { Dictionary } from "./types"

export const en: Dictionary = {
    meta: {
        title: "Nathan Strady — Game Programmer",
        description: "Portfolio of Nathan Strady, gameplay programmer.",
    },
    ui: {
        navigation: {
            home: "Home",
            pathway: "Experience",
            projects: "Projects",
            about: "About",
            otherProjects: "Other projects",
            languageLabel: "Language",
            openMenu: "Open menu",
            closeMenu: "Close menu",
            navigationLabel: "Main navigation",
            skipToContent: "Skip to main content",
        },
        sections: {
            skillsTitle: "Skills",
            pathwayTitle: "My journey",
            academicPath: "Education",
            professionalPath: "Professional",
            projectsTitle: "My projects",
            projectsHighlight: "",
            featuredProjects: "Featured projects",
            miscProjects: "Other projects",
            software: "Software",
            skillsCategory: "Skills",
            languagesAndFrameworks: "Languages and frameworks",
            softSkills: "Soft skills",
            hardSkills: "Hard skills",
        },
        actions: {
            moreInfo: "Explore project",
            unsupportedVideo: "Your browser does not support video playback.",
            viewOtherProjects: "View other projects",
            moreProjects: "And more...",
            previousMedia: "Previous media",
            nextMedia: "Next media",
        },
        about: "About",
        onlineStatus: "Portfolio online",
        gallery: "Gallery",
        workStudy: "Work placement",
        backToProjects: "Back to projects",
        otherProjectsDescription: "A selection of other projects, with a preview, the technologies used and a short description.",
        projectCategories: {
            gameDevelopment: "Game development",
            other: "Other software projects",
        },
        projectTypes: {
            student: "Student",
            professional: "Professional",
            personal: "Personal",
        },
        projectDetailsCategories: {
            description: "Project description",
            collaborators: "Collaborators",
            collaborationIntro: "Developed in collaboration with:",
            personalContributions: "Personal contributions",
            personalNote: "Personal note",
            emptyPrompt: "To be completed",
            teamSize: (count) => `${count} ${count === 1 ? "person" : "people"}`,
        },
        mediaPreview: {
            mainVideo: "Main video",
            noGameplayMedia: "No gameplay capture linked",
            image: "Image",
            video: "Video",
            gif: "GIF",
            placeholder: "Replace with media",
        },
        controlsRecommended: "Controller recommended",
        controlsTitle: "Controls",
        contentTitle: "Features",
    },
    skills: {
        systemArchitecture: "Systems Programming & Architecture",
        gameplay3C: "3C Programming",
        toolProgramming: "Tools Programming",
        debugging: "Debugging",
        integration: "Asset Integration",
        teamwork: "Team Spirit",
        fastLearner: "Fast Learner",
        autonomy: "Self-Taught",
        curious: "Curious",
        flexible: "Flexible",
    },
    projects: {
        descriptions: {
            fenrirHealthMockupAlt: "Health interface created by Tess Lalande and Madina Diop",
            fenrirDashAlt: "Dash",
            fenrirWallRunAlt: "Wall run",
            fenrirMantleAlt: "Mantle",
            chasseurAuroreUseEnvironmentAlt: "Environment use",
            chasseurAuroreAttackPatternAlt: "Attack pattern",
            chasseurAuroreReachableTilesAlt: "Reachable tiles",
            chasseurAuroreDebugAlt: "Debug tools",
            chasseurAuroreBaseAttackAlt: "Basic attack",
            chasseurAurorePathfindingAlt: "Solo pathfinding without movement",
            chasseurAurore: "A train seeks to flee a dangerous night filled with monsters until dawn. Developed with Unreal Engine and C++, using Perforce for version control.",
            neuromancer: "Video game prototype developed with Unreal Engine and C++, using Perforce for version control.",
            fenrir: "Video game prototype developed with Unreal Engine and C++.",
            projectSky: "A 2D Unity platformer focused on physics and responsive movement.",
            superIsland:
                "A 3D platformer made by a two-person team during my computer science degree, featuring enemies, collectibles and interactive platforms.",
            secom:
                "Internal web application developed at SKF Aeroengine to centralize ERP data and simplify factory workflows.",
        },
        caseStudies: {
            chasseurAurore: {
                description: [
                    "A luxury train that never stops, flirting with the abysses of the night and the light of dawn, seeks to escape an ever more dangerous night filled with sea monsters. Welcome on the Chasseur d’Aurore.",
                    "Le Chasseur d’Aurore is a single-player tactical roguelike played with a keyboard and mouse. It is developed by Catfish, a student studio, as part of a fifth-year project at Rubika Valenciennes.",
                    "The game takes inspiration from the genre’s greats, notably Into the Breach and Darkest Dungeon, with a touch of the world of Snowpiercer.",
                ],
                developmentNote: "This game is currently in development. Its visuals and gameplay mechanics are not representative of the final game.",
                detailHeadings: {
                    description: "Description",
                    collaborators: "Collaborators",
                    contributions: "Contributions",
                    personalNote: "Personal notes",
                },
                collaboratorGroups: [
                    {title: "Game Programmers", members: [{name: "Clément LI", url: "https://www.linkedin.com/in/cl%C3%A9ment-li-a793b4222/", role: "UI Programmer - Helps develop the game’s AI behaviour"}]},
                    {title: "Game Designers", members: [
                        {name: "Samuel NAUD", url: "https://www.linkedin.com/in/s-naud/", role: "Vision Owner - Lead Game Designer - Co-Producer"},
                        {name: "Charles DURUY", url: "https://www.linkedin.com/in/charles-duruy-865b4a353/", role: "System Designer & Balancing"},
                        {name: "Mathys SINNESAEL", url: "https://www.linkedin.com/in/mathys-sinnesael-78396a2b4/", role: "Combat Designer"},
                        {name: "Aiden ROMAND", url: "https://www.linkedin.com/in/aiden-romand/", role: "Narrative & System Designer"},
                    ]},
                    {title: "Game Artists", members: [
                        {name: "Camille DARDOIZE", url: "https://www.linkedin.com/in/camilledardoize/", role: "Producer - Lead Game Artist - Character & Creature Artist"},
                        {name: "Lou'ann MINIOU", url: "https://www.linkedin.com/in/lou-ann-miniou/", role: "VFX Artist"},
                        {name: "Guillaume AUFFRET", url: "https://www.linkedin.com/in/guillaume-auffret-851465343/", role: "Environment Artist"},
                        {name: "Maëlann LAFAILLETTE", url: "https://www.linkedin.com/in/ma%C3%ABlann-lafaillette-a67a21369/", role: "Keyframe Animator - Character Artist"},
                        {name: "Inès TRIBOTE", url: "https://www.linkedin.com/in/in%C3%A8s-tribote-a168122a4/", role: "3D Generalist"},
                    ]},
                ],
                contributionItems: [
                    "Conceptualisation of the project architecture, from combat management to the management of a procedurally generated run.",
                    {
                        title: "Development of a plugin called Turn-Based Battle System",
                        items: [
                            "Effect and ability management allowing Game Designers to implement and balance them independently",
                            "Management of effect Gameplay Tags",
                            "Management of effect activation",
                        ],
                    },
                    {
                        title: "Game input management",
                        items: [
                            "Input management using Unreal Gameplay Tags",
                            "Input configuration through Data Assets",
                        ],
                    },
                    {
                        title: "Combat loop development",
                        items: [
                            "Mob spawning",
                            "Mid-round events",
                            "Character abilities",
                            "Character movement",
                            "Turn flow inspired by Sea of Stars",
                        ],
                    },
                    {
                        title: "Development of a plugin called Grid System",
                        items: [
                            "Development of a 3D tactical grid that supports obstacles",
                            "Development of a grid debugging tool to change its size, test features, and more",
                            "Development of pathfinding algorithms for searching targets and selectable tiles (A* and Dijkstra)",
                        ],
                    },
                    "Development of procedural run generation aboard the train, inspired by Slay the Spire’s generation system.",
                    "Set up a Perforce server and a Horde server for version control, testing, and CI/CD.",
                ],
                personalNoteParagraphs: [
                    "This is the first project where I have worked with such a large team. I have always wanted to work on a tactical game, since it has always been one of my favourite genres (Fire Emblem, XCOM, and many more…), and I am very happy to be part of this team developing the game.",
                    "I try to be useful every day by developing tools that are easy to use and well documented for the Game Designers and Game Artists, while making myself available when they run into problems.",
                    "Of my contributions to the project, I am proudest of the tactical grid system. It is fully configurable and customizable to fit the team’s needs, with features such as pathfinding and configurable tile styles and selection, among others. Since the game is still in development, I hope to keep improving it in the future, along with the other systems I have contributed to.",
                ],
            },
            neuromancer: {
                description: [
                    "Neuromancer (working title), inspired by William Gibson’s novel of the same name, is a survival horror game with RPG mechanics. Developed by Liam Lougrada and me, it is a personal project.",
                    "Inspired by Resident Evil and Cyberpunk, the goal was to create a prototype of the game with all of its core mechanics.",
                ],
                detailHeadings: {
                    description: "Description",
                    collaborators: "Collaborators",
                    contributions: "Contributions",
                    personalNote: "Personal notes",
                },
                collaboratorGroups: [
                    {title: "", members: [{name: "Liam Lougrada", url: "https://www.linkedin.com/in/liam-lougrada/", role: "Vision Owner and Game Artist on the project"}]},
                ],
                contributionItems: [
                    "Development of a basic weapon wheel system that supports multiple weapons and preserves their state.",
                    "Development of the hacking system with Unreal Engine’s Gameplay Ability System, allowing effects to be triggered on enemies or allies and enabling interaction with the environment (such as hacking a door).",
                    "Development of a Twin-Stick Shooter controller.",
                    "Development of a fixed-camera system inspired by Resident Evil.",
                ],
                personalNoteParagraphs: [
                    "This project allowed me to discover another whole area of Unreal Engine through the Gameplay Ability System. I learned how Epic Games handled action games with many effects that can interact with the controller.",
                    "Their approach is very inspiring from an architecture standpoint, especially Gameplay Abilities, Gameplay Effects, and the Ability System Component. They allow Designers to work completely independently when creating abilities and their related effects.",
                    "Thanks to this system, I was able to implement the entire hacking feature, with effects that buff or debuff entities, or interact with the environment. To detect entities and apply these effects, I had to get creative with the Resident Evil-style cameras. I added a detection area that can spot entities as long as they aren’t hidden behind an object in the environment.",
                    "I also used Unreal’s Gameplay Tags to filter the detected entities (Interactibles, Enemies, Allies) and display abilities suited to the targeted entity. There are two types of tags: entity tags, which filter targets, and ability tags, which identify the matching abilities to offer. For example, a door can have an “object” tag as well as “open” and “close” tags, allowing it to be opened or closed. It can also receive a “self destruct” tag so it can be destroyed in the world. The abilities themselves are tagged with Gameplay Tags so I can display and trigger the ones that match the targeted entity.",
                    "Setting up this system was exhilarating, because I had to find plenty of ways to work around these constraints.",
                ],
            },
            fenrir: {
                description: [
                    "Fenrir is a fast-paced action game set in a dystopian cyberpunk city. Inspired by Ultrakill and Sonic for its high-speed feel, as well as the world of Cyberpunk, this prototype was meant to showcase the character’s movement mechanics.",
                    "This prototype was developed as part of an application for the fifth-year projects at Rubika Valenciennes.",
                ],
                detailHeadings: {
                    description: "Description",
                    collaborators: "Collaborators",
                    contributions: "Contributions",
                    personalNote: "Personal notes",
                },
                collaboratorGroups: [
                    {title: "", members: [
                        {name: "Tess LALANDE", url: "https://www.linkedin.com/in/tess-lalande/", role: "Game Artist"},
                        {name: "Madina Diop", url: "https://www.linkedin.com/in/madina-diop-a09808341/", role: "Vision Owner - Game Artist"},
                    ]},
                ],
                contributionIntro: "Development of the character controller with a variety of movement abilities, such as:",
                contributionItems: [
                    "Wall Run that follows all surfaces, inspired by Lucio from Overwatch and Titanfall.",
                    "Automatic sprint to simulate the run of a wild animal.",
                    "Dash and air control for traversal and combat.",
                    "Implementation of a mantle climb to get over surfaces more quickly.",
                ],
                personalNoteParagraphs: [
                    "The goal of this prototype was to pass a jury selection for a final-year project at Rubika. Although it did not pass this selection phase, the project greatly improved my skills, especially in the mathematical and physical aspects of a fast-paced controller.",
                    "To develop it, I had to create a custom Character Movement Component in Unreal Engine to support the controller’s core movement mechanics, such as Wall Run, Dash, and Mantle Climb. I also had to apply mathematical and physical principles to create a fast-paced controller, including speed retention to build up more speed and trigonometric calculations for Wall Run (such as detection and sticking to walls).",
                ],
            },
        },
    },
    parcours: {
        academic: {
            rubika: {
                title: "Rubika: Game Programmer",
                description: "Game Programming & Management at Supinfogame Rubika.",
                date: "September 2025 - Present",
            },
            but: {
                title: "BUT Informatique (Computer Science): Maubeuge University Campus",
                description: "Parcours A : Application Development (design, development, and validation).",
                date: "September 2022 - July 2025",
            },
        },
        pro: {
            skfApprentice: {
                title: "Work-study at SKF Aeroengine",
                description: "Continued the work started during the temporary job, developing and improving an internal web application.",
                date: "September 2024 - July 2025",
            },
            skfTemp: {
                title: "Temporary worker at SKF Aeroengine",
                description: "Developed an internal web application acting as a 'toolbox' to make the factory's processes easier and more efficient.",
                date: "July 2024 - August 2024",
            },
            skfIntern: {
                title: "Intern at SKF Aeroengine",
                description: "Built Power BI dashboards to anticipate the factory's future needs and give visibility on its resources.",
                date: "April 2024 - June 2024",
            },
        },
    },
    me: {
        fullName: "Nathan STRADY",
        heroGreeting: "Hi, I'm",
        heroRoleLeadIn: "and I'm a",
        role: "Gameplay Programmer",
        subtitle: "I grew up playing strategy games like StarCraft II and JRPGs like the Tales series. I believe game systems are at the heart of what makes games fun. What also excites me are the emotions a video game can convey: they come as much from a controller’s game feel as from the writing of the story. This ability to evoke emotions is what makes me love the world of video games with all my heart. That’s why I’m a gameplay programmer: to bring those emotions to life as fully as possible.",
        sourceCode: "View source code",
        photoAlt: "Nathan Strady",
        downloadCv: "Download my Resume",
        cvUnavailable: "CV coming soon",
        contactMe: "Contact me",
    },
    footer: {
        title: "Contact me 📩",
        phone: "Phone",
        email: "Email",
        socials: "Socials",
        copyright: (year) => `© ${year} Made by Strady Nathan`,
    },
    projectDetails: {
        superIsland: {
            intro: [
                "This project was completed as part of my BUT Informatique coursework, focusing on 3D programming. Two of us developed the game in just three weeks. It is not perfect, but we are proud of the result.",
                "The goal was to create a 3D platformer with enemies and collectibles. You can try it out just above!",
            ],
            controls: [
                { title: "Focus mode", desc: "Click the game window to enable focus mode, locking the mouse so you can move the camera more easily." },
                { title: "Leave focus mode", desc: "Press Escape to leave this mode." },
                { title: "Move", desc: "WASD / Left stick" },
                { title: "Camera", desc: "Mouse / Right stick" },
                { title: "Jump", desc: "Space / A" },
                { title: "Menu (Move)", desc: "WASD / Left stick" },
                { title: "Menu (Pause)", desc: "E / Start" },
                { title: "Menu (Interact)", desc: "Enter / A" },
            ],
            features: [
                { title: "The world", desc: "A vast level set across floating islands full of danger!" },
                { title: "Collectibles & power-ups", desc: "Power-ups to improve your stats and coins to collect. Can you find all three hidden coins?" },
                { title: "Platforms", desc: "Three types of platforms, each with unique effects." },
            ],
        },
        projectSky: {
            intro: [
                "I worked on this project in my free time. The idea was to create a 2D platformer inspired by Super Meat Boy.",
                "While discovering Unity, I developed my first game and focused on understanding the engine's physics. I worked on fluid movement, including features such as coyote time and a sense of momentum.",
                "Overall, this project was a great starting point for learning Unity!",
            ],
            controls: [
                { title: "Move", desc: "WASD / Left stick" },
                { title: "Jump", desc: "Space / A" },
                { title: "Menu (Move)", desc: "ZQSD / Left stick" },
                { title: "Menu (Pause)", desc: "Escape / Start" },
                { title: "Menu (Interact)", desc: "Enter / A" },
            ],
            features: [
                { title: "Levels", desc: "Five levels to explore freely once unlocked!" },
                { title: "Die & Retry", desc: "A satisfying and fun die-and-retry system!" },
                { title: "Hazards", desc: "Traps such as spikes, saws, and more await you in the game." },
            ],
        },
        secom: {
            intro: [
                "SECOM was developed during my third-year BUT Informatique work-study placement. It is a web-based toolbox for SKF Valenciennes.",
                "It supports a range of operations, including:",
                "Creating different forms (tracking, non-conformities, and more).",
                "Centralizing information across departments.",
                "Displaying ERP data efficiently.",
            ],
        },
    },
}
