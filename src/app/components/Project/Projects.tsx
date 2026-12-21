'use client'

import SectionContainer from "@/app/components/Sections/SectionContainer";
import SectionHeader from "@/app/components/Sections/SectionHeader";
import Project from "./Project";
import {createProjectsData} from "./projectsData"
import {createSkills} from "@/app/components/Skills/skillCatalog";
import React from "react";
import Reveal from "@/app/components/Reveal/Reveal";
import {useLanguage} from "@/contexts/MainProvider";
import Link from "next/link";

const Projects = () => {
    const {content} = useLanguage();
    const skills = createSkills(content.skills);
    const projectsData = createProjectsData(content.projects, skills);

    return (
        <SectionContainer id="Projets" tone={2}>
            <div className="flex w-full flex-col">
                <Reveal initialY={35}>
                    <>
                        <SectionHeader
                            text={content.ui.sections.projectsTitle}
                            highlightText={content.ui.sections.projectsHighlight}
                            eyebrow={content.ui.sections.eyebrow}
                        />
                        <div className="project-group-heading">
                            <h3>{content.ui.sections.featuredProjects}</h3>
                        </div>
                        <div className="project-featured-list">
                            {projectsData.featured.map((project) => (
                                <Project key={project.title} {...project} variant="featured" />
                            ))}
                        </div>
                    </>
                </Reveal>
                <div className="mt-10 flex justify-center border-t border-[var(--line)] pt-8">
                    <Link
                        href="/autres-projets"
                        className="infos-button"
                        aria-label={content.ui.actions.viewOtherProjects}
                    >
                        {content.ui.actions.moreProjects}
                        <span aria-hidden="true">↗</span>
                    </Link>
                </div>
            </div>
        </SectionContainer>
    )
}

export default Projects;