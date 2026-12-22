'use client'

import {useState} from "react";
import {AnimatePresence, motion, useReducedMotion} from "framer-motion";
import {useLanguage} from "@/contexts/MainProvider";
import type {Project} from "@/app/components/Project/Project";
import ProjectMedia from "@/app/components/Project/ProjectMedia";

type Props = {
    title: string
    mainVideo?: string
    gallery: NonNullable<Project["gallery"]>
}

type GalleryMedia = NonNullable<Project["gallery"]>[number]

const visibleItems = <T,>(items: T[], startIndex: number) =>
    Array.from({length: Math.min(3, items.length)}, (_, offset) => {
        const index = (startIndex + offset) % items.length;
        return {item: items[index], index};
    });

const ProjectMediaGallery = ({title, mainVideo, gallery}: Props) => {
    const {content} = useLanguage();
    const [activeIndex, setActiveIndex] = useState(0);
    const prefersReducedMotion = useReducedMotion();
    const slideTransition = {duration: prefersReducedMotion ? 0 : 0.3, ease: "easeOut" as const};
    const itemCount = gallery.length;
    const slides = visibleItems<GalleryMedia>(gallery, activeIndex).map(({item, index}) => (
            <motion.figure
                className="project-gallery-slide"
                key={item.src}
                initial={prefersReducedMotion ? false : {opacity: 0, x: 20}}
                animate={{opacity: 1, x: 0}}
                exit={prefersReducedMotion ? undefined : {opacity: 0, x: -20}}
                transition={slideTransition}
                layout
            >
                <div className="project-media project-gallery-item">
                    <ProjectMedia
                        src={item.src}
                        type={item.type}
                        alt={item.alt || title}
                        videoProps={{
                            autoPlay: true,
                            loop: true,
                            muted: true,
                            playsInline: true,
                            preload: "metadata",
                            "aria-label": item.alt || title,
                        }}
                        imageProps={{fill: true, sizes: "(max-width: 768px) 33vw, 15vw"}}
                        unsupportedVideo={content.ui.actions.unsupportedVideo}
                    />
                </div>
                <figcaption className="project-gallery-caption">
                    <span>{item.alt || title}</span>
                    <span>{index + 1}</span>
                </figcaption>
            </motion.figure>
        ));

    const move = (offset: number) => {
        setActiveIndex((current) => (current + offset + itemCount) % itemCount);
    };

    return (
        <div className="project-primary-media">
            {mainVideo ? (
                <div className="project-media project-primary-video">
                    <video controls preload="metadata">
                        <source src={mainVideo} />
                        {content.ui.actions.unsupportedVideo}
                    </video>
                </div>
            ) : itemCount === 0 ? (
                <div
                    className="project-placeholder project-detail-placeholder"
                    role="img"
                    aria-label={`${title} — ${content.ui.mediaPreview.noGameplayMedia}`}
                >
                    <span className="project-placeholder-label">
                        {content.ui.mediaPreview.noGameplayMedia}
                    </span>
                    <span className="project-pixel-mark" aria-hidden="true" />
                </div>
            ) : null}

            {itemCount > 0 && (
                <div className="project-gallery">
                    <div className="project-gallery-toolbar">
                        <span className="project-gallery-title">{content.ui.gallery}</span>
                        {itemCount > 3 && (
                            <div className="flex gap-2">
                                <button
                                    className="project-gallery-control"
                                    type="button"
                                    onClick={() => move(-1)}
                                    aria-label={content.ui.actions.previousMedia}
                                >
                                    ‹
                                </button>
                                <button
                                    className="project-gallery-control"
                                    type="button"
                                    onClick={() => move(1)}
                                    aria-label={content.ui.actions.nextMedia}
                                >
                                    ›
                                </button>
                            </div>
                        )}
                    </div>
                    <div className="project-gallery-track" aria-live="polite">
                        <AnimatePresence initial={false} mode="popLayout">
                            {slides}
                        </AnimatePresence>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProjectMediaGallery;
