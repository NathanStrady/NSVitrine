import type { Dictionary } from "./types"

export const en: Dictionary = {
    meta: {
        title: "Nathan Strady — Game Programmer",
        description: "Portfolio of Nathan Strady, a gameplay programmer with a BUT in Computer Science, now specializing at Rubika.",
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
        projectDetailsCategories: {
            description: "Project description",
            collaborator: "Collaborator",
            teamSize: (count) => `${count} ${count === 1 ? "person" : "people"}`,
        },
        mediaPreview: {
            mainVideo: "Main video",
            noGameplayMedia: "No gameplay capture linked",
        },
        controlsRecommended: "Controller recommended",
        controlsTitle: "Controls",
        contentTitle: "Features",
    },
    skills: {
        systemArchitecture: "Systems Programming & Architecture",
        gameplay3C: "3C Programming",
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
            chasseurAurore: "Video game project developed with Unreal Engine and C++, using Perforce for version control.",
            neuromancer: "Video game prototype developed with Unreal Engine and C++, using Perforce for version control.",
            fenrir: "Video game prototype developed with Unreal Engine and C++.",
            projectSky: "A 2D Unity platformer focused on physics and responsive movement.",
            superIsland:
                "A 3D platformer made by a two-person team during my computer science degree, featuring enemies, collectibles and interactive platforms.",
            secom:
                "Internal web application developed at SKF Aeroengine to centralize ERP data and simplify factory workflows.",
        },
    },
    parcours: {
        academic: {
            rubika: {
                title: "Rubika: Game Programmer",
                description: "Specialized video game programming program. Development of gameplay systems in C++ with Unreal Engine, within student teams.",
                date: "September 2025 - Present",
            },
            but: {
                title: "BUT Informatique (Computer Science): Maubeuge University Campus",
                description: "Degree obtained. A program during which I deepened my software development skills, notably through team projects: building websites, developing custom software and designing video games.",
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
        fullName: "Nathan Strady",
        role: "Gameplay Programmer",
        heroIntro: "I build gameplay systems with C++ and Unreal Engine, guided by a love of tactical games and JRPGs.",
        influences: {
            title: "Games that shaped my taste",
            groups: [
                {title: "Tactical games", games: ["Fire Emblem", "XCOM", "The Last Spell"]},
                {title: "JRPGs", games: ["Trails", "Final Fantasy", "Tales of"]},
            ],
        },
        subtitle: "I grew up playing strategy games like StarCraft II and JRPGs from the Tales series. I’m also a fan of tactical games like Fire Emblem, XCOM and The Last Spell, and JRPGs like Trails and Final Fantasy. The depth of their systems led me to focus on designing and implementing gameplay systems. After earning a BUT in Computer Science at the IUT de Maubeuge, I’m now specializing in game programming at Rubika, where I work in C++ with Unreal Engine.",
        sourceCode: "View source code",
        photoAlt: "Nathan Strady",
        downloadCv: "Download my CV",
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