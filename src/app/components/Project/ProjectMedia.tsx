import Image, {type ImageProps} from "next/image";
import type {ReactNode, Ref, VideoHTMLAttributes} from "react";

export type ProjectMediaType = "video" | "image" | "gif" | "";

type Props = {
    src: string
    type: ProjectMediaType
    alt: string
    videoProps?: VideoHTMLAttributes<HTMLVideoElement>
    imageProps?: Omit<ImageProps, "src" | "alt">
    unsupportedVideo?: ReactNode
    videoRef?: Ref<HTMLVideoElement>
}

const ProjectMedia = ({src, type, alt, videoProps, imageProps, unsupportedVideo, videoRef}: Props) => (
    type === "video" ? (
        <video {...videoProps} ref={videoRef}>
            <source src={src} />
            {unsupportedVideo}
        </video>
    ) : (
        <Image
            src={src}
            alt={alt}
            {...imageProps}
            unoptimized={type === "gif" || imageProps?.unoptimized}
        />
    )
);

export default ProjectMedia;
