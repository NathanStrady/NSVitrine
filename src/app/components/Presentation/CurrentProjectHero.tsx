'use client'

import {useLanguage} from "@/contexts/MainProvider";
import GameplayVideoBackground from "@/app/components/Presentation/GameplayVideoBackground";

const CurrentProjectHero = () => {
    const {content} = useLanguage();

    return (
        <section
            id="Home"
            data-nav-theme="dark"
            className="section-backdrop section-backdrop-tone-1 current-project-hero"
        >
            <GameplayVideoBackground />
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
