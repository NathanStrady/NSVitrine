import type { Dictionary } from "@/content";
import type { createSkills } from "./skillCatalog";

type Skills = ReturnType<typeof createSkills>

export const createSkillsGroupsData = (
    skills: Skills,
    sections: Dictionary["ui"]["sections"],
) => [
    {
        title: sections.technicalSkills,
        skills: [skills.csharp, skills.cpp, skills.javascript, skills.vue, skills.threeC, skills.architecture, skills.systems],
    },
    {
        title: sections.softSkills,
        skills: [skills.teamwork, skills.fastLearner, skills.autonomy, skills.curious],
    },
    {
        title: sections.toolsUsed,
        skills: [skills.unity, skills.unreal, skills.git, skills.perforce, skills.rider, skills.visualStudio],
    },
];