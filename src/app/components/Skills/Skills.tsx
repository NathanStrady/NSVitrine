'use client'

import { createSkillsGroupsData } from "./skillsData"
import {createSkills} from "./skillCatalog";
import React from "react";
import Skill from "@/app/components/Skills/Skill";
import SkillsGroups from "@/app/components/Skills/SkillsGroup";
import {useLanguage} from "@/contexts/MainProvider";

const Skills = () => {
    const {content} = useLanguage();
    const skills = createSkills(content.skills);
    const skillsGroupsData = createSkillsGroupsData(skills, content.ui.sections);

    return (
        <div id="Compétences" className="flex flex-col gap-5">
            <div className="skills-reference-layout">
                <div className="skills-reference-tools">
                    <SkillsGroups title={skillsGroupsData.software.title} skills={skillsGroupsData.software.skills} />
                    <SkillsGroups
                        title={skillsGroupsData.languagesAndFrameworks.title}
                        skills={skillsGroupsData.languagesAndFrameworks.skills}
                    />
                </div>
                <section className="skills-reference-group" aria-labelledby="skills-category-title">
                    <h4 id="skills-category-title" className="skills-reference-title">
                        {skillsGroupsData.skillsCategory.title}
                    </h4>
                    <div className="skills-reference-split">
                        <section aria-labelledby="soft-skills-title">
                            <h5 id="soft-skills-title" className="skills-reference-subtitle">
                                {skillsGroupsData.skillsCategory.softSkillsTitle}
                            </h5>
                            <div className="skills-reference-items skills-reference-items-stacked">
                                {skillsGroupsData.skillsCategory.softSkills.map((skill) => (
                                    <Skill key={skill.name} {...skill} variant="skill" />
                                ))}
                            </div>
                        </section>
                        <section aria-labelledby="hard-skills-title">
                            <h5 id="hard-skills-title" className="skills-reference-subtitle">
                                {skillsGroupsData.skillsCategory.hardSkillsTitle}
                            </h5>
                            <div className="skills-reference-items skills-reference-items-stacked">
                                {skillsGroupsData.skillsCategory.hardSkills.map((skill) => (
                                    <Skill key={skill.name} {...skill} variant="skill" />
                                ))}
                            </div>
                        </section>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Skills;