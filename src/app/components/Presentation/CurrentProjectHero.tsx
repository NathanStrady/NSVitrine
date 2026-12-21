'use client'

import {useEffect, useRef, useState} from "react";
import {useLanguage} from "@/contexts/MainProvider";

const CurrentProjectHero = () => {
    const {content} = useLanguage();
    const videoRef = useRef<HTMLVideoElement>(null);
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
        if (!video.canPlayType("video/webm")) {
            setVideoUnavailable(true);
            return;
        }

        void video.play().catch(() => {
            setVideoUnavailable(true);
            setVideoPlaying(false);
        });
    }, [prefersReducedMotion, videoUnavailable]);

    return (
        <section
            id="Home"
            className="section-backdrop section-backdrop-tone-1 current-project-hero"
        >
            <div className="hero-media-poster" aria-hidden="true" />
            {prefersReducedMotion === false && !videoUnavailable && (
                <video
                    ref={videoRef}
                    className={`hero-media-video${videoPlaying ? " is-playing" : ""}`}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    poster="/images/gameplay-hero-poster.webp"
                    aria-hidden="true"
                    tabIndex={-1}
                    onPlaying={() => setVideoPlaying(true)}
                    onError={() => {
                        setVideoUnavailable(true);
                        setVideoPlaying(false);
                    }}
                >
                    <source src="/videos/gameplay-hero.webm" type="video/webm" />
                </video>
            )}
            <div className="hero-media-overlay" aria-hidden="true" />
            <div className="hero-identity">
                <p className="hero-greeting">{content.me.heroGreeting}</p>
                <h1>{content.me.fullName}</h1>
                <p className="hero-role">
                    {content.me.heroRoleLeadIn} {content.me.role}
                </p>
            </div>
        </section>
    );
};

export default CurrentProjectHero;
