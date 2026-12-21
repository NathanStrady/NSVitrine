'use client'

import Link from "next/link";
import Project from "@/app/components/Project/Project";
import {createProjectsData} from "@/app/components/Project/projectsData";
import {createSkills} from "@/app/components/Skills/skillCatalog";
import SectionHeader from "@/app/components/Sections/SectionHeader";
import Reveal from "@/app/components/Reveal/Reveal";
import {useLanguage} from "@/contexts/MainProvider";
import ProjectSkyShowcase from "@/app/components/Project/ProjectSkyShowcase";

export default function OtherProjectsPage() {
    const {content} = useLanguage();
    const skills = createSkills(content.skills);
    const projects = createProjectsData(content.projects, skills).misc;
    const featuredProject = projects.find((project) => project.slug === "project-sky");
    const categories = [
        {
            id: "game-development",
            title: content.ui.projectCategories.gameDevelopment,
            projects: projects.filter((project) => project.category === "gameDevelopment" && project.slug !== "project-sky"),
        },
        {
            id: "other-projects",
            title: content.ui.projectCategories.other,
            projects: projects.filter((project) => project.category === "other"),
        },
    ];

    return (
        <div className="relative min-h-screen overflow-clip">
            <main className="min-h-screen pt-32 md:pt-40">
                <section className="section-backdrop section-backdrop-tone-1">
                    <div className="mx-auto w-full max-w-[1920px] px-5 md:px-10 2xl:px-16">
                        <Link href="/#Projets" className="project-back-link mb-6 inline-block">
                            <span aria-hidden="true">←</span> {content.ui.backToProjects}
                        </Link>
                        <Reveal initialY={20}>
                            <>
                                <SectionHeader
                                    text={content.ui.sections.miscProjects}
                                    highlightText=""
                                    level={1}
                                />
                                <p className="mb-8 max-w-2xl text-[var(--muted)]">
                                    {content.ui.otherProjectsDescription}
                                </p>
                            </>
                        </Reveal>
                    </div>
                </section>
                {featuredProject && (
                    <ProjectSkyShowcase
                        project={featuredProject}
                        favoriteLabel={content.ui.favoriteProject}
                    />
                )}
                {categories.map((category, index) => category.projects.length > 0 && (
                    <Reveal initialY={30} delay={index * 0.1} key={category.id}>
                        <section
                            className={`section-backdrop section-backdrop-tone-${index + 2}`}
                            aria-labelledby={`${category.id}-heading`}
                        >
                            <div className="mx-auto w-full max-w-[1920px] px-5 md:px-10 2xl:px-16">
                                <div className="project-group-heading">
                                    <h2 id={`${category.id}-heading`}>{category.title}</h2>
                                </div>
                                <div className="secondary-project-grid">
                                    {category.projects.map((project) => (
                                        <Project key={project.title} {...project} variant="grid" />
                                    ))}
                                </div>
                            </div>
                        </section>
                    </Reveal>
                ))}
            </main>
        </div>
    );
}
