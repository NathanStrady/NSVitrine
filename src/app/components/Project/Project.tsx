"use client"

import React from "react"
import Image from "next/image";
import Link from "next/link";
import Skill, { SkillProps } from "@/app/components/Skills/Skill";
import {useLanguage} from "@/contexts/MainProvider";

export type Project = {
    title: string;
    description: string;
    media: string;
    mediaType: "video" | "image" | "";
    slug?: string;
    sourceUrl?: string;
    year?: number;
    teamSize?: number;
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
    const mediaContent = media && (
        <div className={`project-media${isSecondary ? " secondary-project-media" : ""}`}>
            {mediaType === "video" ? (
                <video
                    controls={!isSecondary}
                    autoPlay={isSecondary}
                    loop={isSecondary}
                    preload={isSecondary ? "auto" : "metadata"}
                    muted={isSecondary}
                    playsInline={isSecondary}
                    className="w-full"
                >
                    <source src={media} />
                    {content.ui.actions.unsupportedVideo}
                </video>
            ) : (
                <Image src={media} alt={title} width={1200} height={800} />
            )}
        </div>
    );

    return (
        <article className={isSecondary
            ? "secondary-project-grid-item"
            : "project-card card featured-project-card w-full p-5 md:p-7"}>
            {variant === "featured" && (
                <div className="featured-project-skills">
                    {skills.map((skill) => <Skill key={skill.name} {...skill} />)}
                </div>
            )}

            {variant === "featured" && (
                mainImage ? (
                    <div className="project-card-main-image">
                        <Image src={mainImage} alt={title} fill sizes="(max-width: 768px) 100vw, 45vw" />
                    </div>
                ) : (
                    <div className="project-placeholder" role="img" aria-label={`${title} — Unreal Engine and C++ project`}>
                        <span className="project-placeholder-label">UNREAL ENGINE / C++</span>
                        <span className="project-pixel-mark" aria-hidden="true" />
                        <span className="project-placeholder-index">GAME PROJECT</span>
                    </div>
                )
            )}

            {!isSecondary && mediaContent}

            <div className={isSecondary
                ? "secondary-project-header"
                : "project-card-header flex flex-col items-start justify-between gap-4 md:flex-row md:items-center"}>
                <div className="flex flex-col items-center gap-1">
                    {year && <p className="project-year">{year}</p>}
                    <div className="flex items-center gap-3">
                        {isSecondary ? (
                            <h3 className="projects-section-title">{title}</h3>
                        ) : (
                            <h2 className="projects-section-title">{title}</h2>
                        )}
                    </div>
                    {!isSecondary && teamSize !== undefined && (
                        <p className="project-meta">
                            {content.ui.projectDetailsCategories.teamSize(teamSize)}
                        </p>
                    )}
                </div>
            </div>

            {isSecondary && mediaContent}

            {isSecondary && (
                <div className="secondary-project-skills flex flex-wrap gap-2">
                    {skills.map((skill) => <Skill key={skill.name} {...skill} />)}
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