'use client'

import SectionContainer from "@/app/components/Sections/SectionContainer";
import SectionHeader from "@/app/components/Sections/SectionHeader";
import { createSkillsGroupsData } from "./skillsData"
import {createSkills} from "./skillCatalog";
import React from "react";
import SkillsGroups from "@/app/components/Skills/SkillsGroup";
import Reveal from "@/app/components/Reveal/Reveal";
import {useLanguage} from "@/contexts/MainProvider";

const Skills = () => {
    const {content} = useLanguage();
    const skills = createSkills(content.skills);
    const skillsGroupsData = createSkillsGroupsData(skills, content.ui.sections);

    return (
        <SectionContainer id="Compétences">
            <div className="flex w-full flex-col">
                <SectionHeader text="" highlightText={content.ui.sections.skillsTitle} eyebrow={content.ui.sections.eyebrow} />
                <div className="section-content p-2 space-y-5">
                    {skillsGroupsData.map((item, i) => (
                        <Reveal initialX={i % 2 === 0 ? -60 : 60} delay={i * 0.3} key={i}>
                            <SkillsGroups title={item.title} skills={item.skills} />
                        </Reveal>
                    ))}
                </div>
            </div>
        </SectionContainer>
    )
}

export default Skills;