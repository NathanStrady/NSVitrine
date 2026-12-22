"use client"

import React, {useEffect, useRef, useState} from "react"
import Link from "next/link";
import Skill, { SkillProps } from "@/app/components/Skills/Skill";
import ProjectMedia, {type ProjectMediaType} from "@/app/components/Project/ProjectMedia";
import {useLanguage} from "@/contexts/MainProvider";
import {useReducedMotion} from "framer-motion";

export type Project = {
    title: string;
    featured?: boolean;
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
    coverMediaType?: "video" | "image" | "gif";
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
    featured,
    description,
    media,
    mediaType,
    mainImage,
    coverMedia,
    coverMediaType,
    mainVideo,
    skills,
    knowMore,
    year,
    teamSize,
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
        }, {rootMargin: "120px"});
        observer.observe(element);
        return () => observer.disconnect();
    }, []);
    const {content} = useLanguage();
    const isSecondary = variant === "grid";
    const renderedSkills = skills.map((skill) => <Skill key={skill.name} {...skill} />);
    const backgroundMedia = mainVideo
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
            <article className={`project-card card featured-project-card${featured ? " is-flagship" : ""}`}>
                <div className="featured-project-background" ref={mediaRef} aria-hidden="true">
                    {backgroundMedia && ((prefersReducedMotion && backgroundMedia.type === "video") ? mainImage && <ProjectMedia src={mainImage} type="image" alt="" imageProps={{fill: true, sizes: "100vw"}} /> : (
                        <ProjectMedia
                            videoRef={videoRef}
                            src={backgroundMedia.src}
                            type={backgroundMedia.type}
                            alt=""
                            videoProps={{
                                autoPlay: mediaVisible && !prefersReducedMotion,
                                loop: true,
                                muted: true,
                                playsInline: true,
                                preload: mediaVisible ? "metadata" : "none",
                                tabIndex: -1,
                            }}
                            imageProps={{fill: true, sizes: "(max-width: 639px) 100vw, (max-width: 1099px) 50vw, 33vw"}}
                            unsupportedVideo={content.ui.actions.unsupportedVideo}
                        />
                    ))}
                    <div className="featured-project-overlay" />
                </div>

                <div className="featured-project-skills">
                    {renderedSkills}
                </div>

                {description && <p className="featured-project-description">{description}</p>}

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
