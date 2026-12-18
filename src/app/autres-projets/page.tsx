'use client'

import Link from "next/link";
import Project from "@/app/components/Project/Project";
import {createProjectsData} from "@/app/components/Project/projectsData";
import {createSkills} from "@/app/components/Skills/skillCatalog";
import SectionHeader from "@/app/components/Sections/SectionHeader";
import TopBackground from "@/app/components/Presentation/TopBackground";
import Reveal from "@/app/components/Reveal/Reveal";
import {useLanguage} from "@/contexts/MainProvider";

export default function OtherProjectsPage() {
    const {content} = useLanguage();
    const skills = createSkills(content.skills);
    const projects = createProjectsData(content.projects, skills).misc;

    return (
        <div className="relative min-h-screen overflow-clip">
            <TopBackground />
            <main className="relative mx-auto w-full max-w-[1720px] px-5 pb-24 pt-32 md:px-12 md:pt-40 2xl:px-20">
                <Link href="/#Projets" className="project-back-link mb-6 inline-block">
                    <span aria-hidden="true">←</span> {content.ui.backToProjects}
                </Link>
                <SectionHeader
                    text={content.ui.sections.miscProjects}
                    highlightText=""
                    eyebrow={content.ui.sections.eyebrow}
                />
                <p className="mb-8 max-w-2xl text-[var(--muted)]">
                    {content.ui.otherProjectsDescription}
                </p>
                <div className="secondary-project-grid">
                    {projects.map((project, index) => (
                        <Reveal initialY={30} delay={index * 0.1} key={project.title}>
                            <Project {...project} variant="grid" />
                        </Reveal>
                    ))}
                </div>
            </main>
        </div>
    );
}
