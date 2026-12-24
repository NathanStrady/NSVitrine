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
    previewPlaceholder?: boolean
}

type GalleryMedia = NonNullable<Project["gallery"]>[number]
type PreviewMediaType = "image" | "video" | "gif"

const previewMediaTypes: PreviewMediaType[] = ["image", "video", "gif", "image", "video"];

const visibleItems = <T,>(items: T[], startIndex: number) =>
    Array.from({length: Math.min(3, items.length)}, (_, offset) => {
        const index = (startIndex + offset) % items.length;
        return {item: items[index], index};
    });

const ProjectMediaGallery = ({title, mainVideo, gallery, previewPlaceholder = false}: Props) => {
    const {content} = useLanguage();
    const [activeIndex, setActiveIndex] = useState(0);
    const prefersReducedMotion = useReducedMotion();
    const slideTransition = {duration: prefersReducedMotion ? 0 : 0.3, ease: "easeOut" as const};
    const showPreviewPlaceholder = previewPlaceholder && !mainVideo && gallery.length === 0;
    const itemCount = showPreviewPlaceholder ? previewMediaTypes.length : gallery.length;
    const visibleGallery = showPreviewPlaceholder
        ? visibleItems(previewMediaTypes, activeIndex).map(({item, index}) => ({
            kind: "preview" as const,
            type: item,
            index,
        }))
        : visibleItems<GalleryMedia>(gallery, activeIndex).map(({item, index}) => ({
            kind: "media" as const,
            media: item,
            index,
        }));
    const slides = visibleGallery.map((item) => {
        const typeLabel = item.kind === "preview" ? content.ui.mediaPreview[item.type] : undefined;
        const alt = item.kind === "preview"
            ? `${typeLabel} — ${content.ui.mediaPreview.placeholder}`
            : item.media.alt || title;
        const key = item.kind === "preview" ? `${item.type}-${item.index}` : item.media.src;

        return (
            <motion.figure
                className="project-gallery-slide"
                key={key}
                initial={prefersReducedMotion ? false : {opacity: 0, x: 20}}
                animate={{opacity: 1, x: 0}}
                exit={prefersReducedMotion ? undefined : {opacity: 0, x: -20}}
                transition={slideTransition}
                layout
            >
                {item.kind === "preview" ? (
                    <div
                        className={`project-preview-thumbnail project-preview-thumbnail-${(item.index % 3) + 1}`}
                        role="img"
                        aria-label={alt}
                    >
                        <span>{typeLabel}</span>
                        <span>{content.ui.mediaPreview.placeholder}</span>
                    </div>
                ) : (
                    <div className="project-media project-gallery-item">
                        <ProjectMedia
                            src={item.media.src}
                            type={item.media.type}
                            alt={item.media.alt || title}
                            videoProps={{
                                autoPlay: true,
                                loop: true,
                                muted: true,
                                playsInline: true,
                                preload: "metadata",
                                "aria-label": item.media.alt || title,
                            }}
                            imageProps={{fill: true, sizes: "(max-width: 768px) 33vw, 15vw"}}
                            unsupportedVideo={content.ui.actions.unsupportedVideo}
                        />
                    </div>
                )}
                <figcaption className="project-gallery-caption">
                    <span>
                        {item.kind === "preview" ? typeLabel : item.media.alt || title}
                        {item.kind === "media" && item.media.credit && <small className="block">{content.ui.projectDetailsCategories.imageCredit} {item.media.credit}</small>}
                    </span>
                    <span>{item.index + 1}</span>
                </figcaption>
            </motion.figure>
        );
    });

    const move = (offset: number) => {
        setActiveIndex((current) => (current + offset + itemCount) % itemCount);
    };

    return (
        <div className="project-primary-media">
            {showPreviewPlaceholder ? (
                <div
                    className="project-preview-main relative"
                    role="img"
                    aria-label={`${title} — ${content.ui.mediaPreview.mainVideo} — ${content.ui.mediaPreview.placeholder}`}
                >
                    <span className="project-placeholder-label">{content.ui.mediaPreview.mainVideo}</span>
                    <span className="project-preview-play" aria-hidden="true" />
                    <span className="project-placeholder-index">{content.ui.mediaPreview.placeholder}</span>
                </div>
            ) : mainVideo ? (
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
