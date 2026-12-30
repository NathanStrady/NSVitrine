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
        projectTypes: {
            student: string
            professional: string
            personal: string
        }
        projectDetailsCategories: {
            description: string
            collaborators: string
            collaborationIntro: string
            personalContributions: string
            personalNote: string
            emptyPrompt: string
            teamSize: (count: number) => string
        }
        mediaPreview: {
            mainVideo: string
            noGameplayMedia: string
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
        heroGreeting: string
        heroRoleLeadIn: string
        role: string
        subtitle: string
        sourceCode: string
        photoAlt: string
        downloadCv: string
        cvUnavailable: string
        contactMe: string
    },
    projects: {
        descriptions: {
            fenrirHealthMockupAlt: string
            fenrirDashAlt: string
            fenrirWallRunAlt: string
            fenrirMantleAlt: string
            chasseurAuroreUseEnvironmentAlt: string
            chasseurAuroreAttackPatternAlt: string
            chasseurAuroreReachableTilesAlt: string
            chasseurAuroreDebugAlt: string
            chasseurAuroreBaseAttackAlt: string
            chasseurAurorePathfindingAlt: string
            chasseurAurore: string
            neuromancer: string
            fenrir: string
            projectSky: string
            superIsland: string
            secom: string
        }
        caseStudies: {
            chasseurAurore: {
                description: string[]
                developmentNote?: string
                detailHeadings: {
                    description: string
                    collaborators: string
                    contributions: string
                    personalNote: string
                }
                collaboratorGroups: Array<{
                    title: string
                    members: Array<{name: string; url: string; role: string}>
                }>
                contributionItems: Array<string | {
                    title: string
                    items: string[]
                }>
                personalNoteParagraphs: string[]
            }
            neuromancer: {
                description: string[]
                detailHeadings: {
                    description: string
                    collaborators: string
                    contributions: string
                    personalNote: string
                }
                collaboratorGroups: Array<{
                    title: string
                    members: Array<{name: string; url: string; role: string}>
                }>
                contributionItems: Array<string | {
                    title: string
                    items: string[]
                }>
                personalNoteParagraphs: string[]
            }
            fenrir: {
                description: string[]
                detailHeadings: {
                    description: string
                    collaborators: string
                    contributions: string
                    personalNote: string
                }
                collaboratorGroups: Array<{
                    title: string
                    members: Array<{name: string; url: string; role: string}>
                }>
                contributionIntro: string
                contributionItems: Array<string | {
                    title: string
                    items: string[]
                }>
                personalNoteParagraphs: string[]
            }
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
        toolProgramming: string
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
