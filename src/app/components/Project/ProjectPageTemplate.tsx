'use client'

import Image from "next/image";
import Link from "next/link";
import Skill from "@/app/components/Skills/Skill";
import ProjectMediaGallery from "@/app/components/Project/ProjectMediaGallery";
import type {Project} from "@/app/components/Project/Project";
import {useLanguage} from "@/contexts/MainProvider";

type Props = {
    project: Project
}

const ProjectPageTemplate = ({project}: Props) => {
    const {content} = useLanguage();
    const coverMedia = project.coverMedia ?? project.media;
    const coverMediaType = project.coverMediaType ?? project.mediaType;
    const hasPrimaryMedia = Boolean(project.mainVideo || project.gallery?.length);
    const categories = content.ui.projectDetailsCategories;

    return (
        <main className="simple-project-page">
            <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-6 px-5 pb-24 pt-32 md:px-10 md:pt-40 2xl:px-16">
                <Link href="/#Projets" className="project-back-link">
                    <span aria-hidden="true">←</span> {content.ui.backToProjects}
                </Link>
                {project.year && <p className="project-year">{project.year}</p>}
                <h1 className="text-3xl font-bold tracking-tight md:text-5xl">{project.title}</h1>
                {project.teamSize !== undefined && (
                    <p className="project-meta">
                        {content.ui.projectDetailsCategories.teamSize(project.teamSize)}
                    </p>
                )}

                {project.slug && (project.mainVideo || project.gallery?.length || !coverMedia) ? (
                    <ProjectMediaGallery
                        title={project.title}
                        mainVideo={project.mainVideo}
                        gallery={project.gallery ?? []}
                        previewPlaceholder={!hasPrimaryMedia}
                    />
                ) : coverMedia ? (
                    <div className="project-media simple-project-image">
                        {coverMediaType === "video" ? (
                            <video
                                aria-label={`${project.title} — project preview`}
                                autoPlay={false}
                                controls={false}
                                muted
                                playsInline
                                preload="auto"
                            >
                                <source src={coverMedia} />
                            </video>
                        ) : (
                            <Image src={coverMedia} alt={project.title} width={1600} height={900} priority />
                        )}
                    </div>
                ) : (
                    <div className="project-placeholder project-detail-placeholder" role="img" aria-label={`${project.title} — Unreal Engine and C++ project`}>
                        <span className="project-placeholder-label">UNREAL ENGINE / C++</span>
                        <span className="project-pixel-mark" aria-hidden="true" />
                        <span className="project-placeholder-index">GAME PROJECT</span>
                    </div>
                )}

                <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill) => <Skill key={skill.name} {...skill} />)}
                </div>

                {project.sourceUrl && (
                    <div className="flex justify-center">
                        <a
                            href={project.sourceUrl}
                            className="inline-flex items-center gap-2 font-bold text-[var(--primary)] underline underline-offset-[0.2em] transition-colors hover:text-[var(--foreground)]"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {content.me.sourceCode}
                            <span aria-hidden="true">↗</span>
                        </a>
                    </div>
                )}

                {project.showDetailCategories ? (
                    <section className="project-detail-categories" aria-label={content.ui.contentTitle}>
                        <article className="project-detail-category md:col-span-2">
                            <h2>{categories.description}</h2>
                            <p>{project.description}</p>
                        </article>
                        <article className="project-detail-category">
                            <h2>{categories.collaborator}</h2>
                            <p>
                                {project.teamSize !== undefined
                                    ? categories.teamSize(project.teamSize)
                                    : categories.toComplete}
                            </p>
                        </article>
                        <article className="project-detail-category">
                            <h2>{categories.contributions}</h2>
                            <p>{categories.toComplete}</p>
                        </article>
                        <article className="project-detail-category md:col-span-2">
                            <h2>{categories.personalNote}</h2>
                            <p>{categories.toComplete}</p>
                        </article>
                    </section>
                ) : project.description ? (
                    <p className="max-w-3xl text-base leading-7 text-[var(--muted)] md:text-lg">
                        {project.description}
                    </p>
                ) : null}
            </div>
        </main>
    );
};

export default ProjectPageTemplate;
