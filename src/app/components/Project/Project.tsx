"use client"

import React from "react"
import Image from "next/image";
import Link from "next/link";
import Skill, { SkillProps } from "@/app/components/Skills/Skill";
import ProjectMedia, {type ProjectMediaType} from "@/app/components/Project/ProjectMedia";
import {useLanguage} from "@/contexts/MainProvider";

export type Project = {
    title: string;
    description: string;
    media: string;
    mediaType: ProjectMediaType;
    slug?: string;
    sourceUrl?: string;
    year?: number;
    teamSize?: number;
    collaborators?: string;
    personalContributions?: string;
    personalNote?: string;
    showDetailCategories?: boolean;
    mainImage?: string;
    coverMedia?: string;
    coverMediaType?: "video" | "image";
    category?: "gameDevelopment" | "other";
    mainVideo?: string;
    gallery?: Array<{
        src: string
        type: "image" | "gif" | "video"
        alt: string
    }>
    skills: SkillProps[];
    knowMore: string;
};

type ProjectCardProps = Project & {
    variant?: "featured" | "grid"
}

const ProjectCard = ({title, description, media, mediaType, mainImage, skills, knowMore, year, teamSize, variant}: ProjectCardProps) => {
    const {content} = useLanguage();
    const isSecondary = variant === "grid";
    const renderedSkills = skills.map((skill) => <Skill key={skill.name} {...skill} />);
    const mediaContent = media && (
        <div className={`project-media${isSecondary ? " secondary-project-media" : ""}`}>
            <ProjectMedia
                src={media}
                type={mediaType}
                alt={title}
                videoProps={{
                    controls: !isSecondary,
                    autoPlay: isSecondary,
                    loop: isSecondary,
                    preload: isSecondary ? "auto" : "metadata",
                    muted: isSecondary,
                    playsInline: isSecondary,
                    className: "w-full",
                }}
                imageProps={{width: 1200, height: 800}}
                unsupportedVideo={content.ui.actions.unsupportedVideo}
            />
        </div>
    );

    return (
        <article className={isSecondary
            ? "secondary-project-grid-item"
            : "project-card card featured-project-card w-full p-5 md:p-7"}>
            {!isSecondary && (
                <div className="project-card-header featured-project-heading">
                    <div className="flex flex-col items-start gap-1">
                        {year && <p className="project-year">{year}</p>}
                        <h2 className="projects-section-title">{title}</h2>
                        {teamSize !== undefined && (
                            <p className="project-meta">
                                {content.ui.projectDetailsCategories.teamSize(teamSize)}
                            </p>
                        )}
                    </div>
                </div>
            )}

            {variant === "featured" && (
                mainImage ? (
                    <div className="project-card-main-image">
                        <Image src={mainImage} alt={title} fill sizes="(max-width: 768px) 100vw, 45vw" />
                    </div>
                ) : (
                    <div className="project-placeholder" role="img" aria-label={`${title} — ${content.ui.mediaPreview.noGameplayMedia}`}>
                        <span className="project-placeholder-label">{content.ui.mediaPreview.noGameplayMedia}</span>
                        <span className="project-pixel-mark" aria-hidden="true" />
                    </div>
                )
            )}

            {!isSecondary && mediaContent}

            {isSecondary && <div className="secondary-project-header">
                <div className="flex flex-col items-center gap-1">
                    {year && <p className="project-year">{year}</p>}
                    <div className="flex items-center gap-3">
                        <h3 className="projects-section-title">{title}</h3>
                    </div>
                </div>
            </div>}

            {isSecondary && mediaContent}

            {isSecondary && (
                <div className="secondary-project-skills flex flex-wrap gap-2">
                    {renderedSkills}
                </div>
            )}

            {!isSecondary && (
                <div className="featured-project-skills">
                    {renderedSkills}
                </div>
            )}

            {(description || (!isSecondary && knowMore)) && <div className={`project-description space-y-2${isSecondary ? " secondary-project-description" : ""}`}>
                {description && (
                    <div className="whitespace-pre-line text-sm leading-7 text-[var(--muted)] md:text-base">
                        {description}
                    </div>
                )}
                {!isSecondary && knowMore && (
                    <div className="flex flex-wrap justify-center gap-3 pt-2">
                        <Link href={knowMore} className="infos-button flex items-center gap-2.5 p-2.5 font-normal">
                            {content.ui.actions.moreInfo} <span aria-hidden="true">↗</span>
                        </Link>
                    </div>
                )}
            </div>}
        </article>
    )
}

export default ProjectCard;