'use client'

import Link from "next/link";
import Skill from "@/app/components/Skills/Skill";
import ProjectMediaGallery from "@/app/components/Project/ProjectMediaGallery";
import ProjectMedia from "@/app/components/Project/ProjectMedia";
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
    const shouldShowMediaGallery = Boolean(
        project.showDetailCategories || hasPrimaryMedia,
    );
    const categories = content.ui.projectDetailsCategories;

    return (
        <main className="simple-project-page">
            <div className="mx-auto flex w-full max-w-[1920px] flex-col gap-6 px-5 pb-24 pt-32 md:px-10 md:pt-40 2xl:px-16">
                <Link href="/#Projets" className="project-back-link">
                    <span aria-hidden="true">←</span> {content.ui.backToProjects}
                </Link>
                {project.year && <p className="project-year">{project.year}</p>}
                <h1 className="text-3xl font-bold tracking-tight md:text-5xl">{project.title}</h1>
                {!project.showDetailCategories && project.teamSize !== undefined && (
                    <p className="project-meta">
                        {content.ui.projectDetailsCategories.teamSize(project.teamSize)}
                    </p>
                )}

                {project.slug && shouldShowMediaGallery ? (
                    <ProjectMediaGallery
                        title={project.title}
                        mainVideo={project.mainVideo}
                        gallery={project.gallery ?? []}
                        previewPlaceholder={Boolean(project.showDetailCategories && !hasPrimaryMedia)}
                    />
                ) : coverMedia ? (
                    <div className="project-media simple-project-image">
                        <ProjectMedia
                            src={coverMedia}
                            type={coverMediaType}
                            alt={project.title}
                            videoProps={{
                                "aria-label": `${project.title} — ${content.ui.mediaPreview.mainVideo}`,
                                autoPlay: false,
                                controls: true,
                                muted: true,
                                playsInline: true,
                                preload: "metadata",
                            }}
                            imageProps={{width: 1600, height: 900, priority: true}}
                        />
                    </div>
                ) : (
                    <div className="project-placeholder project-detail-placeholder" role="img" aria-label={`${project.title} — ${content.ui.mediaPreview.noGameplayMedia}`}>
                        <span className="project-placeholder-label">{content.ui.mediaPreview.noGameplayMedia}</span>
                        <span className="project-pixel-mark" aria-hidden="true" />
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
                        <article className="project-detail-category">
                            <h2>{categories.description}</h2>
                            <p>{project.description}</p>
                        </article>
                        <article className="project-detail-category">
                            <h2>{categories.collaborators}</h2>
                            {project.teamSize !== undefined && <p>{categories.teamSize(project.teamSize)}</p>}
                            {project.collaborators
                                ? <p>{project.collaborators}</p>
                                : <p>{categories.emptyPrompt}</p>}
                        </article>
                        <article className="project-detail-category">
                            <h2>{categories.personalContributions}</h2>
                            <p>{project.personalContributions || categories.emptyPrompt}</p>
                        </article>
                        <article className="project-detail-category">
                            <h2>{categories.personalNote}</h2>
                            <p>{project.personalNote || categories.emptyPrompt}</p>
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
