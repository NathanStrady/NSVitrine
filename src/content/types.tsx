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
            skills: string
            pathway: string
            projects: string
            otherProjects: string
            languageLabel: string
            openMenu: string
            closeMenu: string
        }
        sections: {
            eyebrow: string
            skillsTitle: string
            pathwayTitle: string
            academicPath: string
            professionalPath: string
            projectsTitle: string
            projectsHighlight: string
            featuredProjects: string
            miscProjects: string
            technicalSkills: string
            softSkills: string
            toolsUsed: string
        }
        actions: {
            exploreProjects: string
            moreInfo: string
            unsupportedVideo: string
            viewOtherProjects: string
            previousMedia: string
            nextMedia: string
        }
        about: string
        onlineStatus: string
        gallery: string
        workStudy: string
        backToProjects: string
        otherProjectsDescription: string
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
        titleIntro: string
        titleHighlight: string
        subtitle: string
        madeWithTitle: string
        sourceCode: string
        photoAlt: string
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
            bac: ParcoursText
        }
        pro: {
            skfApprentice: ParcoursText
            skfTemp: ParcoursText
            skfIntern: ParcoursText
        }
    },
    skills: {
        architecture: string
        systems: string
        teamwork: string
        fastLearner: string
        autonomy: string
        curious: string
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