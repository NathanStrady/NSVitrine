import type { Project } from "@/app/components/Project/Project";
import type { Dictionary } from "@/content";
import type { createSkills } from "@/app/components/Skills/skillCatalog";

type Skills = ReturnType<typeof createSkills>

export const createProjectsData = (t: Dictionary["projects"], skills: Skills) => ({
    featured: [
        {
            title: "Le Chasseur d'Aurore",
            description: t.descriptions.chasseurAurore,
            media: "",
            mediaType: "",
            mainImage: "",
            mainVideo: "",
            gallery: [],
            slug: "le-chasseur-d-aurore",
            skills: [skills.unreal, skills.cpp, skills.perforce],
            knowMore: "/projets/le-chasseur-d-aurore",
        },
        {
            title: "Neuromancer (Prototype)",
            description: t.descriptions.neuromancer,
            media: "",
            mediaType: "",
            mainImage: "",
            mainVideo: "",
            gallery: [],
            slug: "neuromancer",
            skills: [skills.unreal, skills.cpp, skills.perforce],
            knowMore: "/projets/neuromancer",
        },
        {
            title: "Fenrir (Prototype)",
            description: t.descriptions.fenrir,
            media: "",
            mediaType: "",
            mainImage: "",
            mainVideo: "",
            gallery: [],
            slug: "fenrir",
            skills: [skills.unreal, skills.cpp],
            knowMore: "/projets/fenrir",
        },
    ] satisfies Project[],
    misc: [
        {
            title: "Super Island",
            description: t.descriptions.superIsland,
            media: "/videos/Démonstration.webm",
            mediaType: "video",
            slug: "super-island",
            coverMedia: "/videos/Démonstration.webm",
            coverMediaType: "video",
            skills: [skills.unity, skills.csharp],
            knowMore: "",
        },
        {
            title: "Project Sky",
            description: t.descriptions.projectSky,
            media: "/videos/projectsky.webm",
            mediaType: "video",
            slug: "project-sky",
            coverMedia: "/videos/projectsky.webm",
            coverMediaType: "video",
            skills: [skills.unity, skills.csharp],
            knowMore: "",
        },
        {
            title: "Secom",
            description: t.descriptions.secom,
            media: "/images/LoginSecom.png",
            mediaType: "image",
            slug: "secom",
            coverMedia: "/images/LoginSecom.png",
            coverMediaType: "image",
            skills: [skills.vue, skills.javascript, skills.csharp, skills.sql],
            knowMore: "",
        },
    ] satisfies Project[],
})