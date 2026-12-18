'use client'

import {useState} from "react";
import Image from "next/image";
import {useLanguage} from "@/contexts/MainProvider";
import type {Project} from "@/app/components/Project/Project";

type Props = {
    title: string
    mainVideo?: string
    gallery: NonNullable<Project["gallery"]>
    previewPlaceholder?: boolean
}

type GalleryMedia = NonNullable<Project["gallery"]>[number]
type PreviewMedia = {
    type: "image" | "video" | "gif"
    label: string
}

const visibleItems = <T,>(items: T[], startIndex: number) =>
    Array.from({length: Math.min(3, items.length)}, (_, offset) => {
        const index = (startIndex + offset) % items.length;
        return {item: items[index], index};
    });

const ProjectMediaGallery = ({title, mainVideo, gallery, previewPlaceholder = false}: Props) => {
    const {content} = useLanguage();
    const [activeIndex, setActiveIndex] = useState(0);
    const samples: PreviewMedia[] = [
        {type: "image", label: content.ui.mediaPreview.image},
        {type: "video", label: content.ui.mediaPreview.video},
        {type: "gif", label: content.ui.mediaPreview.gif},
        {type: "image", label: content.ui.mediaPreview.image},
        {type: "video", label: content.ui.mediaPreview.video},
    ];
    const itemCount = previewPlaceholder ? samples.length : gallery.length;
    const slides = previewPlaceholder
        ? visibleItems<PreviewMedia>(samples, activeIndex).map(({item, index}) => (
            <figure className="project-gallery-slide" key={`placeholder-${index}`}>
                <div className={`project-gallery-item project-preview-thumbnail project-preview-thumbnail-${index + 1}`}>
                    <span className="project-placeholder-label">{item.label} {String(index + 1).padStart(2, "0")}</span>
                    <span className="project-preview-pixels" aria-hidden="true" />
                    <span className="project-placeholder-index">{content.ui.mediaPreview.placeholder}</span>
                </div>
            </figure>
        ))
        : visibleItems<GalleryMedia>(gallery, activeIndex).map(({item, index}) => (
            <figure className="project-gallery-slide" key={`${item.src}-${index}`}>
                <div className="project-media project-gallery-item">
                    {item.type === "video" ? (
                        <video controls preload="metadata" aria-label={item.alt || title}>
                            <source src={item.src} />
                            {content.ui.actions.unsupportedVideo}
                        </video>
                    ) : (
                        <Image
                            src={item.src}
                            alt={item.alt || title}
                            fill
                            sizes="(max-width: 768px) 33vw, 15vw"
                            unoptimized={item.type === "gif"}
                        />
                    )}
                </div>
                <figcaption className="project-gallery-caption">
                    <span>{item.alt || title}</span>
                    <span>{index + 1}</span>
                </figcaption>
            </figure>
        ));

    const move = (offset: number) => {
        setActiveIndex((current) => (current + offset + itemCount) % itemCount);
    };

    return (
        <div className="project-primary-media">
            {previewPlaceholder ? (
                <div className="project-media project-preview-main" role="img" aria-label={`${title} — ${content.ui.mediaPreview.mainVideo} (${content.ui.mediaPreview.placeholder})`}>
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
                    <div className="project-gallery-track" aria-live="polite">{slides}</div>
                </div>
            )}
        </div>
    );
};

export default ProjectMediaGallery;
