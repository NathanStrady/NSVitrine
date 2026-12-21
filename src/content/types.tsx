type ParcoursText = {
    title: string
    description: string
    date: string
}

type DetailItem = {
    title: string
    desc: string
}

export type Dictionary = {
    meta: {
        title: string
        description: string
    },
    ui: {
        navigation: {
            home: string
            pathway: string
            projects: string
            about: string
            otherProjects: string
            languageLabel: string
            openMenu: string
            closeMenu: string
            navigationLabel: string
            skipToContent: string
        }
        sections: {
            skillsTitle: string
            pathwayTitle: string
            academicPath: string
            professionalPath: string
            projectsTitle: string
            projectsHighlight: string
            featuredProjects: string
            miscProjects: string
            software: string
            skillsCategory: string
            languagesAndFrameworks: string
            softSkills: string
            hardSkills: string
        }
        actions: {
            moreInfo: string
            unsupportedVideo: string
            viewOtherProjects: string
            moreProjects: string
            previousMedia: string
            nextMedia: string
        }
        currentProject: string
        currentProjectGifPlaceholder: string
        about: string
        onlineStatus: string
        gallery: string
        workStudy: string
        backToProjects: string
        otherProjectsDescription: string
        projectCategories: {
            gameDevelopment: string
            other: string
        }
        projectDetailsCategories: {
            description: string
            collaborator: string
            teamSize: (count: number) => string
            contributions: string
            personalNote: string
            toComplete: string
        }
        mediaPreview: {
            mainVideo: string
            image: string
            video: string
            gif: string
            placeholder: string
        }
        controlsRecommended: string
        controlsTitle: string
        contentTitle: string
    }
    me: {
        fullName: string
        role: string
        subtitle: string
        sourceCode: string
        photoAlt: string
        portfolioTechStack: string
        portfolioDeployment: string
        downloadCv: string
        cvUnavailable: string
        contactMe: string
    },
    projects: {
        descriptions: {
            chasseurAurore: string
            neuromancer: string
            fenrir: string
            projectSky: string
            superIsland: string
            secom: string
        }
    },
    parcours: {
        academic: {
            rubika: ParcoursText
            but: ParcoursText
        }
        pro: {
            skfApprentice: ParcoursText
            skfTemp: ParcoursText
            skfIntern: ParcoursText
        }
    },
    skills: {
        systemArchitecture: string
        gameplay3C: string
        debugging: string
        integration: string
        teamwork: string
        fastLearner: string
        autonomy: string
        curious: string
        flexible: string
    },
    footer: {
        title: string
        phone: string
        email: string
        socials: string
        copyright: (year: number) => string
    }
    projectDetails: {
        superIsland: {
            intro: string[]
            controls: DetailItem[]
            features: DetailItem[]
        }
        projectSky: {
            intro: string[]
            controls: DetailItem[]
            features: DetailItem[]
        }
        secom: {
            intro: string[]
        }
    }
}