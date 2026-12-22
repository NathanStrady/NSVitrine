import Image, {type ImageProps} from "next/image";
import type {ReactNode, VideoHTMLAttributes} from "react";

export type ProjectMediaType = "video" | "image" | "gif" | "";

type Props = {
    src: string
    type: ProjectMediaType
    alt: string
    videoProps?: VideoHTMLAttributes<HTMLVideoElement>
    imageProps?: Omit<ImageProps, "src" | "alt">
    unsupportedVideo?: ReactNode
}

const ProjectMedia = ({src, type, alt, videoProps, imageProps, unsupportedVideo}: Props) => (
    type === "video" ? (
        <video {...videoProps}>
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
