import type { Dictionary } from "@/content";
import type { createSkills } from "./skillCatalog";

type Skills = ReturnType<typeof createSkills>

export const createSkillsGroupsData = (
    skills: Skills,
    sections: Dictionary["ui"]["sections"],
) => ({
    software: {
        title: sections.software,
        skills: [skills.unity, skills.unreal, skills.git, skills.perforce, skills.rider, skills.visualStudio, skills.webstorm],
    },
    skillsCategory: {
        title: sections.skillsCategory,
        softSkillsTitle: sections.softSkills,
        softSkills: [skills.teamwork, skills.fastLearner, skills.autonomy, skills.curious],
        hardSkillsTitle: sections.hardSkills,
        hardSkills: [skills.ui, skills.threeC, skills.architecture, skills.systems],
    },
    languagesAndFrameworks: {
        title: sections.languagesAndFrameworks,
        skills: [skills.csharp, skills.cpp, skills.javascript, skills.vue, skills.sql, skills.typescript, skills.nextjs],
    },
});