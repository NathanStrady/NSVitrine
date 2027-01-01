import type { Dictionary } from "@/content";
import type { createSkills } from "./skillCatalog";

type Skills = ReturnType<typeof createSkills>

export const createSkillsGroupsData = (
    skills: Skills,
    sections: Dictionary["ui"]["sections"],
) => ({
    software: {
        title: sections.software,
        skills: [skills.unreal, skills.git, skills.perforce, skills.rider, skills.visualStudio, skills.webstorm],
    },
    skillsCategory: {
        title: sections.skillsCategory,
        softSkillsTitle: sections.softSkills,
        softSkills: [skills.teamwork, skills.fastLearner, skills.autonomy, skills.curious, skills.flexible],
        hardSkillsTitle: sections.hardSkills,
        hardSkills: [skills.ui, skills.threeC, skills.systemArchitecture, skills.toolProgramming, skills.debugging, skills.integration],
    },
    languagesAndFrameworks: {
        title: sections.languagesAndFrameworks,
        skills: [skills.csharp, skills.cpp, skills.blueprints, skills.unity, skills.javascript, skills.vue, skills.sql, skills.typescript, skills.nextjs],
    },
});