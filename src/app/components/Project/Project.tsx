"use client"

import React, {useEffect, useRef, useState} from "react"
import Link from "next/link";
import Skill, { SkillProps } from "@/app/components/Skills/Skill";
import ProjectMedia, {type ProjectMediaType} from "@/app/components/Project/ProjectMedia";
import {useLanguage} from "@/contexts/MainProvider";
import {useReducedMotion} from "framer-motion";

export type Project = {
    title: string;
    description: string;
    hideCardDescription?: boolean;
    media: string;
    mediaType: ProjectMediaType;
    slug?: string;
    sourceUrl?: string;
    year?: number;
    projectType?: "student" | "professional" | "personal";
    teamSize?: number;
    collaborators?: string;
    collaboratorGroups?: Array<{
        title: string
        members: Array<{name: string; url: string; role: string}>
    }>;
    developmentNote?: string;
    personalContributions?: string;
    contributionItems?: Array<string | {
        title: string;
        items: string[];
    }>;
    contributionIntro?: string;
    personalNote?: string;
    personalNoteParagraphs?: string[];
    detailHeadings?: {
        description: string
        collaborators: string
        contributions: string
        personalNote: string
    };
    showDetailCategories?: boolean;
    mainImage?: string;
    coverMedia?: string;
    coverMediaType?: "video" | "image" | "gif";
    coverMediaFit?: "cover" | "contain";
    coverMediaBackground?: string;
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

const ProjectCard = ({
    title,
    description,
    hideCardDescription,
    media,
    mediaType,
    mainImage,
    coverMedia,
    coverMediaType,
    coverMediaFit,
    coverMediaBackground,
    mainVideo,
    skills,
    knowMore,
    year,
    projectType,
    teamSize,
    collaborators,
    variant,
}: ProjectCardProps) => {
    const mediaRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [mediaVisible, setMediaVisible] = useState(false);
    const prefersReducedMotion = useReducedMotion();
    useEffect(() => {
        const element = mediaRef.current;
        if (!element || !("IntersectionObserver" in window)) { setMediaVisible(true); return; }
        const observer = new IntersectionObserver(([entry]) => {
            setMediaVisible(entry.isIntersecting);
            if (!entry.isIntersecting) videoRef.current?.pause();
        }, {rootMargin: "0px"});
        observer.observe(element);
        return () => observer.disconnect();
    }, []);
    const {content} = useLanguage();
    const isSecondary = variant === "grid";
    const projectTypeLabel = content.ui.projectTypes[projectType ?? "student"];
    const renderedSkills = skills.map(({iconOnDark, ...skill}) => (
        <Skill
            key={skill.name}
            {...skill}
            icon={!isSecondary ? iconOnDark ?? skill.icon : skill.icon}
        />
    ));
    const backgroundMedia = coverMedia && (coverMediaType === "image" || coverMediaType === "gif")
        ? {src: coverMedia, type: coverMediaType}
        : mainVideo
        ? {src: mainVideo, type: "video" as const}
        : media && mediaType === "video"
            ? {src: media, type: "video" as const}
            : coverMedia && coverMediaType === "video"
                ? {src: coverMedia, type: "video" as const}
                : mainImage
                    ? {src: mainImage, type: "image" as const}
                    : media && (mediaType === "image" || mediaType === "gif")
                        ? {src: media, type: mediaType}
                        : coverMedia && (coverMediaType === "image" || coverMediaType === "gif")
                            ? {src: coverMedia, type: coverMediaType}
                            : undefined;
    const mediaContent = isSecondary && media && (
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

    if (!isSecondary) {
        const featuredCard = (
            <article className="project-card card featured-project-card">
                <span className="project-type-badge project-type-badge-featured">{projectTypeLabel}</span>
                <div className="featured-project-background" ref={mediaRef} aria-hidden="true" style={coverMediaBackground ? {backgroundColor: coverMediaBackground} : undefined}>
                    {backgroundMedia && ((prefersReducedMotion && backgroundMedia.type === "video") ? mainImage && <ProjectMedia src={mainImage} type="image" alt="" imageProps={{fill: true, sizes: "100vw"}} /> : (
                        <ProjectMedia
                            videoRef={videoRef}
                            src={backgroundMedia.src}
                            type={backgroundMedia.type}
                            alt=""
                            videoProps={{
                                autoPlay: mediaVisible && !prefersReducedMotion,
                                poster: mainImage || undefined,
                                loop: true,
                                muted: true,
                                playsInline: true,
                                preload: mediaVisible ? "metadata" : "none",
                                tabIndex: -1,
                            }}
                            imageProps={{fill: true, sizes: "(max-width: 639px) 100vw, (max-width: 1099px) 50vw, 33vw", style: coverMediaFit ? {objectFit: coverMediaFit} : undefined}}
                            unsupportedVideo={content.ui.actions.unsupportedVideo}
                        />
                    ))}
                    <div className="featured-project-overlay" style={coverMediaBackground ? {background: "none"} : undefined} />
                </div>

                <div className="featured-project-skills">
                    {renderedSkills}
                </div>

                {description && !hideCardDescription && <p className="featured-project-description">{description}</p>}

                <div className="project-card-header featured-project-heading">
                    <div className="flex flex-col items-start gap-1">
                        {(year || teamSize !== undefined) && <p className="project-year">
                            {year}
                            {year && teamSize !== undefined && <span aria-hidden="true"> · </span>}
                            {teamSize !== undefined && content.ui.projectDetailsCategories.teamSize(teamSize)}
                        </p>}
                        <h2 className="projects-section-title">{title}</h2>
                        {collaborators && <p className="project-meta">{collaborators}</p>}
                    </div>
                </div>
            </article>
        );

        return knowMore ? (
            <Link
                href={knowMore}
                className="featured-project-card-link"
                aria-label={title}
            >
                {featuredCard}
            </Link>
        ) : featuredCard;
    }

    return (
        <article className="secondary-project-grid-item">
            <span className="project-type-badge project-type-badge-grid">{projectTypeLabel}</span>
            <div className="secondary-project-header">
                <div className="flex flex-col items-center gap-1">
                    {year && <p className="project-year">{year}</p>}
                    <div className="flex items-center gap-3">
                        <h3 className="projects-section-title">{title}</h3>
                    </div>
                </div>
            </div>

            {mediaContent}

            <div className="secondary-project-skills flex flex-wrap gap-2">
                {renderedSkills}
            </div>

            {description && (
                <div className="project-description space-y-2 secondary-project-description">
                    <div className="whitespace-pre-line text-sm leading-7 text-[var(--muted)] md:text-base">
                        {description}
                    </div>
                </div>
            )}
        </article>
    )
}

export default ProjectCard;
