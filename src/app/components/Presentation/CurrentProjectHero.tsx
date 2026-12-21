'use client'

import Image from "next/image";
import Reveal from "@/app/components/Reveal/Reveal";
import {useLanguage} from "@/contexts/MainProvider";

const portfolioTechnologies = [
    {name: "Next.js", icon: "/icons/nextjs-icon-white.svg"},
    {name: "React", icon: "/icons/react-icon.svg"},
    {name: "TypeScript", icon: "/icons/typescript-icon.svg"},
    {name: "Tailwind CSS", icon: "/icons/tailwindcss-icon.svg"},
];

const CurrentProjectHero = () => {
    const {content} = useLanguage();

    return (
        <section
            id="Home"
            className="section-backdrop section-backdrop-tone-1 current-project-hero relative grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-12"
        >
            <div className="flex flex-col items-center gap-5 text-center">
                <Reveal initialY={20} delay={0.1}>
                    <h1 className="whitespace-nowrap text-[clamp(2rem,5.5vw,5.5rem)] font-bold leading-none tracking-tight text-[var(--foreground)]">
                        {content.me.fullName}
                    </h1>
                </Reveal>
                <Reveal initialY={20}>
                    <p className="hero-role text-xl font-semibold sm:text-2xl lg:text-3xl">
                        {content.me.role}
                    </p>
                </Reveal>
                <Reveal initialY={20} delay={0.1}>
                    <div className="hero-stack">
                        <p>{content.me.portfolioTechStack}</p>
                        <ul className="hero-stack-list">
                            {portfolioTechnologies.map((technology) => (
                                <li className="hero-stack-item" key={technology.name}>
                                    <Image src={technology.icon} alt="" width={28} height={28} />
                                    <span>{technology.name}</span>
                                </li>
                            ))}
                        </ul>
                        <p className="hero-deployment">
                            {content.me.portfolioDeployment}
                            <Image src="/icons/vercel-icon.svg" alt="" width={20} height={20} />
                            <span>Vercel</span>
                        </p>
                    </div>
                </Reveal>
            </div>

            <Reveal initialY={20} delay={0.15}>
                <figure className="current-project-preview">
                    <figcaption className="current-project-caption">
                        {content.ui.currentProject}
                    </figcaption>
                    <div className="current-project-gif-placeholder">
                        <span>{content.ui.currentProjectGifPlaceholder}</span>
                    </div>
                </figure>
            </Reveal>
        </section>
    );
};

export default CurrentProjectHero;
