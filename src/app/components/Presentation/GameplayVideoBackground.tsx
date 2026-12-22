'use client'

import {useEffect, useRef, useState} from "react";

type Props = {
    src?: string
    poster?: string | null
}

const GameplayVideoBackground = ({
    src = "/videos/ChasseurAurore/CA_Proto_2.mp4",
    poster = "/images/chasseur-aurore-card.jpg",
}: Props) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const videoType = src.toLowerCase().split("?")[0].endsWith(".mp4") ? "video/mp4" : "video/webm";
    const [prefersReducedMotion, setPrefersReducedMotion] = useState<boolean | null>(null);
    const [videoUnavailable, setVideoUnavailable] = useState(false);
    const [videoPlaying, setVideoPlaying] = useState(false);

    useEffect(() => {
        const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
        const updateMotionPreference = () => {
            setPrefersReducedMotion(motionPreference.matches);
            if (motionPreference.matches) setVideoPlaying(false);
        };

        updateMotionPreference();
        motionPreference.addEventListener("change", updateMotionPreference);
        return () => motionPreference.removeEventListener("change", updateMotionPreference);
    }, []);

    useEffect(() => {
        if (prefersReducedMotion !== false || videoUnavailable) return;

        const video = videoRef.current;
        if (!video) return;
        if (!video.canPlayType(videoType)) {
            setVideoUnavailable(true);
            return;
        }

        void video.play().catch(() => {
            setVideoUnavailable(true);
            setVideoPlaying(false);
        });
    }, [prefersReducedMotion, videoUnavailable, videoType]);

    return (
        <div className="gameplay-video-background" aria-hidden="true">
            <div
                className="gameplay-video-poster"
                style={poster ? {backgroundImage: `url("${poster}")`} : undefined}
            />
            {prefersReducedMotion === false && !videoUnavailable && (
                <video
                    ref={videoRef}
                    className={`gameplay-video-element${videoPlaying ? " is-playing" : ""}`}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster={poster ?? undefined}
                    tabIndex={-1}
                    onPlaying={() => setVideoPlaying(true)}
                    onError={() => {
                        setVideoUnavailable(true);
                        setVideoPlaying(false);
                    }}
                >
                    <source src={src} type={videoType} />
                </video>
            )}
            <div className="gameplay-video-overlay" />
        </div>
    );
};

export default GameplayVideoBackground;
