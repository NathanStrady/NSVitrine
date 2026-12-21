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
    const categories = [
        {
            id: "game-development",
            title: content.ui.projectCategories.gameDevelopment,
            projects: projects.filter((project) => project.category === "gameDevelopment"),
        },
        {
            id: "other-projects",
            title: content.ui.projectCategories.other,
            projects: projects.filter((project) => project.category === "other"),
        },
    ];

    return (
        <div className="relative min-h-screen overflow-clip">
            <TopBackground />
            <main className="relative mx-auto w-full max-w-[1720px] px-5 pb-24 pt-32 md:px-12 md:pt-40 2xl:px-20">
                <Link href="/#Projets" className="project-back-link mb-6 inline-block">
                    <span aria-hidden="true">←</span> {content.ui.backToProjects}
                </Link>
                <Reveal initialY={20}>
                    <>
                        <SectionHeader
                            text={content.ui.sections.miscProjects}
                            highlightText=""
                            eyebrow={content.ui.sections.eyebrow}
                            level={1}
                        />
                        <p className="mb-8 max-w-2xl text-[var(--muted)]">
                            {content.ui.otherProjectsDescription}
                        </p>
                    </>
                </Reveal>
                {categories.map((category, index) => category.projects.length > 0 && (
                    <Reveal initialY={30} delay={index * 0.1} key={category.id}>
                        <section
                            className={`section-backdrop section-backdrop-tone-${index % 3 + 1} secondary-project-category`}
                            aria-labelledby={`${category.id}-heading`}
                        >
                            <div className="project-group-heading">
                                <h2 id={`${category.id}-heading`}>{category.title}</h2>
                            </div>
                            <div className="secondary-project-grid">
                                {category.projects.map((project) => (
                                    <Project key={project.title} {...project} variant="grid" />
                                ))}
                            </div>
                        </section>
                    </Reveal>
                ))}
            </main>
        </div>
    );
}
