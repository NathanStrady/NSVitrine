'use client'

import { createSkillsGroupsData } from "./skillsData"
import {createSkills} from "./skillCatalog";
import React from "react";
import SkillsGroups from "@/app/components/Skills/SkillsGroup";
import {useLanguage} from "@/contexts/MainProvider";

const Skills = () => {
    const {content} = useLanguage();
    const skills = createSkills(content.skills);
    const skillsGroupsData = createSkillsGroupsData(skills, content.ui.sections);

    return (
        <div id="CompÃƒÂ©tences" className="flex flex-col gap-5">
            <div className="skills-reference-layout">
                <SkillsGroups
                    title={skillsGroupsData.skillsCategory.title}
                    skills={[
                        skills.unreal,
                        skills.unity,
                        skills.cpp,
                        skills.blueprints,
                        skills.threeC,
                        skills.systemArchitecture,
                        skills.debugging,
                        skills.integration,
                        skills.perforce,
                    ]}
                    variant="skill"
                />
            </div>
        </div>
    )
}

export default Skills;