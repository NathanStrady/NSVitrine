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

    return (
        <main className="simple-project-page">
            <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-5 pb-24 pt-32 md:px-10 md:pt-40">
                <Link href="/#Projets" className="project-back-link">
                    <span aria-hidden="true">←</span> {content.ui.backToProjects}
                </Link>
                <h1 className="text-3xl font-bold tracking-tight md:text-5xl">{project.title}</h1>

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

                {project.description && (
                    <p className="max-w-3xl text-base leading-7 text-[var(--muted)] md:text-lg">
                        {project.description}
                    </p>
                )}
            </div>
        </main>
    );
};

export default ProjectPageTemplate;
